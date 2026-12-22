/*
  Everything is static assets except the paths in wrangler.jsonc
  `run_worker_first`:

  - POST /api/contact: the contact form. Checks the Turnstile token with
    Cloudflare (TURNSTILE_SECRET), stores the message in D1, then
    emails it through Cloudflare Email Routing to CONTACT_TO (a verified
    destination, kept as a secret so it isn't in this public repo).
  - Exact-path .html URLs other systems link to (the App Store's privacy
    policy link), served in place with a 200 instead of the assets'
    auto-trailing-slash redirect.
  - POST /api/event: anonymous click counts (App Store links) from the
    analytics beacon, via the shared site-analytics kit.
*/
import { EmailMessage } from 'cloudflare:email';
import { countEvent, handleEventBeacon, type EventDataset } from 'site-analytics/counter';
import { ANALYTICS_SITE, PRODUCTION_HOSTS } from '../src/consts';
import { contactTopics } from '../src/data/products';

interface Env {
	ASSETS: Fetcher;
	DB: D1Database;
	EMAIL: SendEmail;
	CONTACT_TO: string;
	TURNSTILE_SECRET: string;
	EVENTS?: EventDataset;
}

/** Click events the browser may report. Anything else is ignored. */
const BROWSER_EVENTS = ['app_store_click'];

const FROM = 'contact-form@martianrover.com';
const topics = new Map(contactTopics.map((t) => [t.slug, t.name]));

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname === '/api/contact') return contact(request, env);
		if (url.pathname === '/api/event')
			return handleEventBeacon(request, env.EVENTS, { site: ANALYTICS_SITE, hosts: PRODUCTION_HOSTS, events: BROWSER_EVENTS });
		if (url.pathname.endsWith('.html')) {
			url.pathname = url.pathname.slice(0, -'.html'.length);
			return env.ASSETS.fetch(new Request(url, request));
		}
		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;

async function contact(request: Request, env: Env): Promise<Response> {
	if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
	const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
	const fail = (error: string, status = 400) =>
		wantsJson
			? Response.json({ error }, { status })
			: new Response(error, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
	const done = () =>
		wantsJson ? Response.json({ ok: true }) : Response.redirect(new URL('/contact/thanks/', request.url).toString(), 303);

	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return fail('That form submission could not be read.');
	}
	const field = (name: string) => String(form.get(name) ?? '').trim();
	const topic = field('topic');
	const name = field('name').replace(/[\r\n]+/g, ' ');
	const email = field('email');
	const message = field('message');

	// Bots: a filled honeypot, or a scripted form sent under two seconds after
	// the page loaded. Answer as if it worked, so they learn nothing.
	const started = Number(field('started'));
	if (field('website') || (started > 0 && Date.now() - started < 2000)) return done();

	if (!topics.has(topic)) return fail('Please choose a topic.');
	if (name.length < 1 || name.length > 120) return fail('Please enter your name.');
	if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > 254) return fail('Please enter a valid email address.');
	if (message.length < 10 || message.length > 5000) return fail('Please write a message of at least 10 characters.');

	// Last, because a token works only once: a typo above shouldn't spend it.
	const human = await verifyTurnstile(field('cf-turnstile-response'), env.TURNSTILE_SECRET, request.headers.get('CF-Connecting-IP'));
	if (human === 'unavailable') return fail('The spam check is unavailable right now.', 503);
	if (human === 'failed') return fail('The spam check did not pass. Please try again.', 403);

	const id = crypto.randomUUID();
	const createdAt = new Date().toISOString();
	try {
		await env.DB.prepare('INSERT INTO messages (id, created_at, topic, name, email, message) VALUES (?, ?, ?, ?, ?, ?)')
			.bind(id, createdAt, topic, name, email, message)
			.run();
	} catch (error) {
		console.error('contact: store failed', error);
		return fail('Your message could not be sent right now.', 500);
	}
	// v1: a real (non-bot) message was stored. The topic is a fixed slug, not
	// anything the visitor typed.
	countEvent(env.EVENTS, { site: ANALYTICS_SITE, event: 'contact_accepted', detail: topic, requestUrl: request.url, hosts: PRODUCTION_HOSTS });

	try {
		const topicName = topics.get(topic)!;
		const raw = mime({
			from: `MartianRover contact form <${FROM}>`,
			to: env.CONTACT_TO,
			replyTo: `${encodeWord(name)} <${email}>`,
			subject: `[${topicName}] ${name}`,
			id,
			text: `${message}\n\n--\nFrom: ${name} <${email}>\nTopic: ${topicName}\nSent: ${createdAt}\nReply to this email to answer them.\n`,
		});
		await env.EMAIL.send(new EmailMessage(FROM, env.CONTACT_TO, raw));
		await env.DB.prepare('UPDATE messages SET emailed = 1 WHERE id = ?').bind(id).run();
	} catch (error) {
		// Stored already, so the message isn't lost; it shows as emailed = 0.
		console.error('contact: email failed', error);
	}
	return done();
}

/** Fails closed: a message is accepted only when Cloudflare confirms the token. */
async function verifyTurnstile(token: string, secret: string | undefined, ip: string | null): Promise<'passed' | 'failed' | 'unavailable'> {
	if (!token || token.length > 2048) return 'failed';
	if (!secret) {
		console.error('contact: TURNSTILE_SECRET is not set');
		return 'unavailable';
	}
	try {
		const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
			signal: AbortSignal.timeout(8000),
		});
		const result = await res.json<{ success: boolean; 'error-codes'?: string[] }>();
		if (result.success === true) return 'passed';
		const codes = result['error-codes'] ?? [];
		console.warn('contact: turnstile rejected', codes);
		// Our key or Cloudflare's service is at fault, not the visitor.
		return codes.some((c) => c === 'internal-error' || c.endsWith('-input-secret')) ? 'unavailable' : 'failed';
	} catch (error) {
		console.error('contact: turnstile check failed', error);
		return 'unavailable';
	}
}

function encodeWord(text: string): string {
	return /^[\x20-\x7e]*$/.test(text) ? text.replace(/["\\]/g, '') : `=?UTF-8?B?${base64(text)}?=`;
}

function base64(text: string): string {
	let binary = '';
	for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
	return btoa(binary);
}

function mime(m: { from: string; to: string; replyTo: string; subject: string; id: string; text: string }): string {
	const body = base64(m.text).replace(/.{76}/g, '$&\r\n');
	return [
		`From: ${m.from}`,
		`To: <${m.to}>`,
		`Reply-To: ${m.replyTo}`,
		`Subject: ${encodeWord(m.subject)}`,
		`Message-ID: <${m.id}@martianrover.com>`,
		`Date: ${new Date().toUTCString()}`,
		'MIME-Version: 1.0',
		'Content-Type: text/plain; charset=utf-8',
		'Content-Transfer-Encoding: base64',
		'',
		body,
	].join('\r\n');
}

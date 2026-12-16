// These public values are read at Astro build time. Worker event counts use
// the existing binding and host allowlist in worker/index.ts.
const token = import.meta.env.PUBLIC_WEB_ANALYTICS_TOKEN?.trim();
if (token && !/^[0-9a-f]{32}$/i.test(token)) {
	throw new Error('PUBLIC_WEB_ANALYTICS_TOKEN must be the 32-character public Cloudflare beacon token.');
}
export const WEB_ANALYTICS_TOKEN = token || undefined;
export const BROWSER_EVENTS_ENABLED = import.meta.env.PUBLIC_ANALYTICS_EVENTS === '1';

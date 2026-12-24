import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { XMLParser } from 'fast-xml-parser';

const root = resolve('dist');
const read = (path) => readFile(resolve(root, path), 'utf8');
const parser = new XMLParser();
const sitemap = parser.parse(await read('sitemap-0.xml'));
const urls = sitemap.urlset.url.map((entry) => new URL(entry.loc));
assert(urls.length > 0, 'Sitemap must contain pages');

for (const url of urls) {
  assert.equal(url.origin, 'https://martianrover.com');
  assert(!/^\/(contact\/thanks\/?|404(?:\.html|\/)?$)/.test(url.pathname), `Unexpected sitemap entry: ${url}`);
  const path = url.pathname.endsWith('.html')
    ? url.pathname.slice(1)
    : `${url.pathname.slice(1).replace(/\/$/, '')}/index.html`.replace(/^\//, '');
  assert((await stat(resolve(root, path))).isFile(), `Missing page: ${url}`);
  const html = await read(path);
  assert(html.includes(`rel="canonical" href="${url.href}"`), `Canonical mismatch: ${url}`);
  assert(!/<script\b[^>]*src=["'][^"']*cloudflareinsights\.com/i.test(html), `Analytics beacon: ${url}`);
  assert(!/<script\b[^>]*>[\s\S]*?\/api\/event[\s\S]*?<\/script>/i.test(html), `Event tracking script: ${url}`);
  assert(!/mailto:/i.test(html), `Public mailto link: ${url}`);
  assert(!/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')), `Public email: ${url}`);
}

for (const path of ['404.html', 'contact/thanks/index.html']) {
  assert((await read(path)).includes('content="noindex"'), `Missing noindex: ${path}`);
}
const home = await read('index.html');
const schemas = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const types = schemas.flatMap((schema) => schema['@graph'] ?? []).map((item) => item['@type']);
for (const type of ['Organization', 'WebSite', 'Service']) assert(types.includes(type), `Missing ${type}`);
assert((await read('contact/index.html')).includes('action="/api/contact"'));
assert((await read('midi-opener/privacy_policy.html')).includes('https://martianrover.com/midi-opener/privacy_policy.html'));
assert((await read('releases/rss.xml')).includes('<rss'));
const robots = await read('robots.txt');
assert(robots.includes('Disallow: /api/'));
assert(robots.includes('Sitemap: https://martianrover.com/sitemap-index.xml'));
console.log(`Checked ${urls.length} sitemap pages, privacy, RSS, schema, robots and contact form.`);

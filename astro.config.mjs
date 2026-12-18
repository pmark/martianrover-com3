// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

/*
  App Store Connect links to /midi-opener/privacy_policy.html, a real .html
  file on the old site. Astro builds that page as a folder
  (privacy_policy.html/index.html), so this moves it to the exact filename.
*/
const exactHtmlPaths = ['midi-opener/privacy_policy.html'];
/** @type {import('astro').AstroIntegration} */
const keepExactHtmlPaths = {
	name: 'keep-exact-html-paths',
	hooks: {
		'astro:build:done': async ({ dir }) => {
			for (const path of exactHtmlPaths) {
				const folder = fileURLToPath(new URL(`${path}/`, dir));
				const tmp = fileURLToPath(new URL(`${path}.tmp`, dir));
				await rename(`${folder}index.html`, tmp);
				await rmdir(folder);
				await rename(tmp, fileURLToPath(new URL(path, dir)));
			}
		},
	},
};

// Static output: the build is plain files that drop into Cloudflare Workers
// static assets. No adapter until something needs a server.
export default defineConfig({
	site: 'https://martianrover.com',
	trailingSlash: 'ignore',
	integrations: [
		sitemap({
			serialize(item) {
				if (/\/(contact\/thanks|404)\/?$/.test(new URL(item.url).pathname)) return undefined;
				for (const path of exactHtmlPaths) item.url = item.url.replace(`${path}/`, path);
				return item;
			},
		}),
		keepExactHtmlPaths,
	],
});

/*
  Everything is static assets. This Worker runs only for the paths listed in
  wrangler.jsonc `run_worker_first`: URLs other systems link to with a .html
  extension, which the assets' auto-trailing-slash handling would otherwise
  redirect to the extensionless form. It serves them in place with a 200.
*/
export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname.endsWith('.html')) {
			url.pathname = url.pathname.slice(0, -'.html'.length);
			return env.ASSETS.fetch(new Request(url, request));
		}
		return env.ASSETS.fetch(request);
	},
};

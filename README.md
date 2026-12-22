# martianrover.com

The website of MartianRover, LLC: its iOS apps, websites, Arcadia Mission Control, and a release log. Built with [Astro](https://astro.build) as a static site, to be hosted on Cloudflare.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview
```

Append `#dawn`, `#day`, `#dusk` or `#night` to any URL to freeze the sky at that phase for screenshots.

## Where things live

- `DESIGN.md`: how the site looks and why. Read it before changing any style.
- `src/styles/tokens.css`: every colour, size and duration. `global.css` uses only these.
- `src/data/products.ts`: the apps and sites, used by the home page, app pages and release notes.
- `src/content/releases/`: one Markdown file per release. Front matter: `title`, `date`, `product` (a slug from `products.ts`), optional `version`, `summary`, `status` (`done` or `working`), `draft`.
- `src/components/Backdrop.astro`, `src/lib/sol-phase.ts`, the ground in `Footer.astro`: the Martian sky, stars and ground, ported from [mission-control-site](https://github.com/pmark/mission-control-site).

## Deploy

Hosted on Cloudflare Workers Static Assets (`wrangler.jsonc`). `pnpm run deploy` builds and deploys; the preview address is https://martianrover-com.wayoutwest.workers.dev. A small Worker (`worker/index.ts`) runs only for `/api/*` and exact-path `.html` URLs. `POST /api/contact` stores each contact-form message in the `martianrover-contact` D1 database (`migrations/`) and emails it through Cloudflare Email Routing to the `CONTACT_TO` secret, which must be a verified Email Routing destination. Each message must first pass Cloudflare Turnstile: the site key is in `src/consts.ts`, and the Worker checks the token with the `TURNSTILE_SECRET` secret and refuses every message if that is missing, so set it with `npx wrangler secret put TURNSTILE_SECRET` before deploying. For local dev put `CONTACT_TO=…` and Cloudflare's test secret, `TURNSTILE_SECRET=1x0000000000000000000000000000000AA`, in `.dev.vars` (localhost uses the matching test site key) and run `npx wrangler d1 migrations apply martianrover-contact --local`.

## Permanent URLs

The App Store links to `/midi-opener/` and `/midi-opener/privacy_policy.html`. Keep both. A small build hook in `astro.config.mjs` writes the privacy policy as a real `.html` file.

## Related

- [Arcadia Mission Control](https://arcadiamissioncontrol.com)
- [Field Notes](https://pmark.github.io/arcadia/): Arcadia's build log

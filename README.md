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

Hosted on Cloudflare Workers Static Assets (`wrangler.jsonc`). `pnpm run deploy` builds and deploys; the preview address is https://martianrover-com.wayoutwest.workers.dev. A tiny Worker (`worker/index.js`) runs only for exact-path `.html` URLs so they return 200 instead of redirecting.

## Permanent URLs

The App Store links to `/midi-opener/` and `/midi-opener/privacy_policy.html`. Keep both. A small build hook in `astro.config.mjs` writes the privacy policy as a real `.html` file.

## Related

- [Arcadia Mission Control](https://arcadiamissioncontrol.com)
- [Field Notes](https://pmark.github.io/arcadia/): Arcadia's build log

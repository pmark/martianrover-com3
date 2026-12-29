# martianrover.com

The website of MartianRover, LLC, an independent studio offering hands-on help with agent-assisted software projects. Built with [Astro](https://astro.build) as a static site, to be hosted on Cloudflare.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview
pnpm pre-pr     # build, Astro diagnostics and offline site checks
```

Append `#dawn`, `#day`, `#dusk` or `#night` to a detail page URL to freeze the sky at that phase for screenshots.

## Where things live

- `DESIGN.md`: how the site looks and why. Read it before changing any style.
- `src/styles/tokens.css`: every colour, size and duration. `global.css` uses only these.
- `src/pages/index.astro` holds the editable consulting copy and contact invitation. All inquiries go through `/contact/`. Rates, timing and engagement terms are intentionally omitted. `src/styles/studio.css` styles this page.
- `src/lib/field-notes.ts` reads the public Atom feed during the build. Offline builds keep the archive and subscription links.
- `src/data/products.ts`: the apps and sites, used by the home page, app pages and release notes.
- `src/data/ditches.ts`: the ditches in Rover Rescue. One entry names a ditch in the game, explains it on `/rover-rescue/` and fills in the contact form (`/contact/?ditch=<slug>`). A real rescue makes a good new ditch.
- `src/lib/rover-rescue/`: the game. `sim.js` holds the driving rules and `scripts/check-rover.mjs` proves every ditch can be won. `game.js` draws it with three.js, which loads only when someone presses Play.
- `src/data/ai-concerns.ts`: the cards on `/ai-concerns/`, a public statement about AI. The front of a card states the worry at full strength and the back adds facts without arguing it away. Every number needs a source link; when you recheck them, update `CHECKED`.
- `src/content/releases/`: one Markdown file per release. Front matter: `title`, `date`, `product` (a slug from `products.ts`), optional `version`, `summary`, `status` (`done` or `working`), `draft`.
- `src/components/Backdrop.astro`, `src/lib/sol-phase.ts`, the ground in `Footer.astro`: the Martian sky, stars and ground, ported from [mission-control-site](https://github.com/pmark/mission-control-site).

## Deploy

Hosted on Cloudflare Workers Static Assets (`wrangler.jsonc`). `pnpm run deploy` builds and deploys; the preview address is https://martianrover-com.wayoutwest.workers.dev. A small Worker (`worker/index.ts`) runs only for `/api/*` and exact-path `.html` URLs. `POST /api/contact` stores each contact-form message in the `martianrover-contact` D1 database (`migrations/`) and emails it through Cloudflare Email Routing to the `CONTACT_TO` secret, which must be a verified Email Routing destination. Each message must first pass Cloudflare Turnstile: the site key is in `src/consts.ts`, and the Worker checks the token with the `TURNSTILE_SECRET` secret and refuses every message if that is missing, so set it with `npx wrangler secret put TURNSTILE_SECRET` before deploying. For local dev put `CONTACT_TO=…` and Cloudflare's test secret, `TURNSTILE_SECRET=1x0000000000000000000000000000000AA`, in `.dev.vars` (localhost uses the matching test site key) and run `npx wrangler d1 migrations apply martianrover-contact --local`.

## Analytics

The site uses [site-analytics](https://github.com/pmark/site-analytics). The Worker writes event counts to `site_events` under the `martianrover` key. The production host allowlist covers `martianrover.com` and `www.martianrover.com`. Browser tracking is also excluded from pages marked `noindex`.

For an approved rollout, select **Enable with JS Snippet installation** in [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/) for `martianrover.com`. Set `PUBLIC_WEB_ANALYTICS_TOKEN` to the public snippet token in the Astro build environment. Set `PUBLIC_ANALYTICS_EVENTS=1` to count App Store clicks. Each switch can be set independently, and both default to off for builds without those settings.

For the daily report, fill in the account ID and the Web Analytics **site tag** in a copy of `analytics.report.example.json` in the report runner’s config directory. The tag is separate from the browser token. The runner needs a read-only Cloudflare Account Analytics token supplied through its secret store or macOS Keychain. Use the shared kit's report runner with this config to collect completed UTC days.

## Permanent URLs

The App Store links to `/midi-opener/` and `/midi-opener/privacy_policy.html`. Keep both. A small build hook in `astro.config.mjs` writes the privacy policy as a real `.html` file.

## Related

- [Arcadia Mission Control](https://arcadiamissioncontrol.com)
- [Field Notes](https://pmark.github.io/arcadia/): Arcadia's build log

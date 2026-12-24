export const SITE_TITLE = 'MartianRover';
export const ORG_NAME = 'MartianRover, LLC';
export const SITE_DESCRIPTION =
	'AI software consulting for individuals and small teams building apps and websites with coding agents. Recover, ship and maintain your project with MartianRover.';
export const FIELD_NOTES_URL = 'https://pmark.github.io/arcadia/';
export const FIELD_NOTES_FEED = FIELD_NOTES_URL + 'feed.xml';
export const MISSION_CONTROL_URL = 'https://arcadiamissioncontrol.com';

/*
  Cloudflare Turnstile, the contact form's bot check. The site key is public by
  design; its secret is the Worker's TURNSTILE_SECRET. The widget only accepts
  martianrover.com and the workers.dev preview, so localhost uses Cloudflare's
  always-passes test key (pair it with the test secret in .dev.vars).
*/
export const TURNSTILE_SITE_KEY = '0x4AAAAAAG8shttXUeS6LHwZ';
export const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';

/*
  Analytics (shared kit: github.com/pmark/site-analytics). The beacon token is
  public by design: it is in every page's HTML. Empty = no beacon.
  Cloudflare → Analytics & Logs → Web Analytics → martianrover.com → Manage site.
*/
export const WEB_ANALYTICS_TOKEN = '';
/** Only these hosts are measured, so workers.dev previews stay out of the report. */
export const PRODUCTION_HOSTS = ['martianrover.com', 'www.martianrover.com'];
/** The site's key in the shared `site_events` Analytics Engine dataset. */
export const ANALYTICS_SITE = 'martianrover';

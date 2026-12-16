export const SITE_TITLE = 'MartianRover';
export const ORG_NAME = 'MartianRover, LLC';
export const SITE_DESCRIPTION =
	'I help individuals and small teams recover unfinished apps and websites built with AI coding agents, ship a release and keep improving it with Arcadia.';
export const CONTACT_EMAIL = 'mark@martianrover.com';
export const FIELD_NOTES_URL = 'https://pmark.github.io/arcadia/';
export const FIELD_NOTES_FEED = FIELD_NOTES_URL + 'feed.xml';
export const MISSION_CONTROL_URL = 'https://arcadiamissioncontrol.com';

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

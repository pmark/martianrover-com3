/*
  Everything MartianRover makes, in one list. Product pages, the home page
  and the release notes' `product` field all key off `slug`.
*/

export type ProductKind = 'ios' | 'web' | 'platform';

export interface Screenshot {
	src: string;
	alt: string;
	device: 'iphone' | 'ipad';
	width: number;
	height: number;
	framed?: boolean;
}

export interface Product {
	slug: string;
	name: string;
	kind: ProductKind;
	tagline: string;
	/** Where people get it. Omitted until the real link is known. */
	url?: string;
	/** Our own page for it on this site, when there is one. */
	page?: string;
	/** Its privacy policy, when it has its own. */
	privacy?: string;
	icon?: string;
	/** A website's own social preview image, shown as its card banner. */
	preview?: string;
	/** Real screenshots. The first iPad and first iPhone shot lead the app's
	 * hero; the rest fill its gallery. `framed` marks App Store artwork that
	 * already draws its own device, so the site adds no bezel. */
	screenshots?: Screenshot[];
}

export const products: Product[] = [
	{
		slug: 'midi-opener',
		name: 'MIDI Opener',
		kind: 'ios',
		tagline: 'Musicians can isolate a part, change its instrument and export a new mix on iPhone or iPad.',
		url: 'https://apps.apple.com/app/id1029373282',
		page: '/midi-opener/',
		privacy: '/midi-opener/privacy_policy.html',
		icon: '/apps/midi-opener-logo.webp',
		screenshots: [
			{ src: '/apps/midi-opener-screenshot1.jpg', device: 'ipad', width: 1286, height: 800, alt: 'MIDI Opener on iPad playing a song, with the instrument picker open over the track lanes.' },
			{ src: '/apps/midi-opener-iphone-instruments.jpg', device: 'iphone', width: 598, height: 1300, alt: 'MIDI Opener on iPhone, choosing Electric Bass Finger for a track from the instrument picker.' },
			{ src: '/apps/midi-opener-screenshot2.jpg', device: 'ipad', width: 1286, height: 800, alt: 'MIDI Opener’s retro 3D visualizer on iPad, with each track’s notes streaming toward a neon horizon.' },
			{ src: '/apps/midi-opener-iphone-focus.jpg', device: 'iphone', width: 598, height: 1300, alt: 'MIDI Opener’s Focus Mode on iPhone, showing the song title, tempo and key over ambient colour.' },
			{ src: '/apps/midi-opener-screenshot3.jpg', device: 'ipad', width: 1286, height: 800, alt: 'MIDI Opener showing synchronized lyrics, with the tempo picker open at 120 BPM and speed presets from 0.5x to 2x.' },
		],
	},
	{
		slug: 'choreoloop',
		name: 'Choreoloop',
		kind: 'ios',
		tagline: 'Musicians and dancers can mark a few bars of a song on iPhone or iPad and loop them for practice.',
		url: 'https://apps.apple.com/us/app/choreoloop/id1487830526',
		page: '/choreoloop/',
		icon: '/apps/choreoloop-logo.webp',
		screenshots: [
			{ src: '/apps/choreoloop-screenshot1.jpg', device: 'ipad', width: 1286, height: 800, alt: 'Choreoloop on iPad looping a section of a song, with the clip marked in yellow between its start and end times.' },
			{ src: '/apps/choreoloop-iphone-loop.jpg', device: 'iphone', width: 731, height: 1300, framed: true, alt: 'Choreoloop on iPhone looping part of West Coast Blues between 1:23.4 and 2:06.4, under the caption “Loop audio. Play or dance along.”' },
			{ src: '/apps/choreoloop-iphone-library.jpg', device: 'iphone', width: 731, height: 1300, framed: true, alt: 'Choreoloop on iPhone listing songs from the music library, under the caption “Practice with songs in your library.”' },
		],
	},
	{
		slug: 'arcadia',
		name: 'Arcadia Mission Control',
		kind: 'platform',
		tagline: 'A guide for people coordinating coding agents. See how Arcadia tracks work and pauses for decisions.',
		url: 'https://arcadiamissioncontrol.com',
		icon: '/sites/arcadia-logo.svg',
		preview: '/sites/arcadia-preview.jpg',
	},
	{
		slug: 'private-practice-now',
		name: 'Private Practice Now',
		kind: 'web',
		tagline: 'Website design and hosting for therapists running a solo practice. Explore the service and request a consultation.',
		url: 'https://privatepracticenow.com',
		icon: '/sites/ppn-logo.svg',
		preview: '/sites/ppn-preview.jpg',
	},
	{
		slug: 'number-trek',
		name: 'Number Trek',
		kind: 'web',
		tagline: 'A spoken, picture-first math adventure for ages 5 to 11. No ads, no accounts, no tracking.',
		url: 'https://numbertrek.com',
		icon: '/sites/numbertrek-logo.png',
		preview: '/sites/numbertrek-preview.jpg',
	},
	{
		slug: 'rover-rescue',
		name: 'Rover Rescue',
		kind: 'web',
		tagline: 'A free browser game about getting a stuck Mars rover out of a ditch.',
		url: '/rover-rescue/',
	},
	{
		slug: 'martianrover-com',
		name: 'martianrover.com',
		kind: 'web',
		tagline: 'This site.',
		url: '/',
	},
];

/*
  What someone can write to us about: every product and every service.
  The contact form offers these as topics, and app pages link to the form
  with their own slug preselected (/contact/?topic=midi-opener).
*/
export const services = [
	{ slug: 'consultation', name: 'Arcadia launch services' },
	{ slug: 'mobile-app', name: 'A mobile app project' },
	{ slug: 'website', name: 'A website or web app project' },
];

export const contactTopics: { slug: string; name: string; group: 'Products' | 'Services' | 'Other' }[] = [
	...products.filter((p) => p.slug !== 'martianrover-com').map((p) => ({ slug: p.slug, name: p.name, group: 'Products' as const })),
	...services.map((s) => ({ ...s, group: 'Services' as const })),
	{ slug: 'other', name: 'Something else', group: 'Other' },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productSlugs = products.map((p) => p.slug) as [string, ...string[]];

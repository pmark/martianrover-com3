/*
  Everything MartianRover makes, in one list. Product pages, the home page
  and the release notes' `product` field all key off `slug`.
*/

export type ProductKind = 'ios' | 'web' | 'platform';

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
	screenshots?: { src: string; alt: string }[];
}

export const products: Product[] = [
	{
		slug: 'midi-opener',
		name: 'MIDI Opener',
		kind: 'ios',
		tagline: 'Play, practice and export MIDI files on iPhone and iPad. Free and ad-free.',
		url: 'https://apps.apple.com/app/id1029373282',
		page: '/midi-opener/',
		privacy: '/midi-opener/privacy_policy.html',
		icon: '/apps/midi-opener-logo.webp',
		screenshots: [
			{ src: '/apps/midi-opener-screenshot1.jpg', alt: 'MIDI Opener playing a song, with the instrument picker open over the track lanes.' },
			{ src: '/apps/midi-opener-screenshot2.jpg', alt: 'MIDI Opener’s retro 3D visualizer, with each track’s notes streaming toward a neon horizon.' },
			{ src: '/apps/midi-opener-screenshot3.jpg', alt: 'MIDI Opener showing synchronized lyrics, with the tempo picker open at 120 BPM and speed presets from 0.5x to 2x.' },
		],
	},
	{
		slug: 'choreoloop',
		name: 'Choreoloop',
		kind: 'ios',
		tagline: 'Loop part of any song in your music library. Made for musicians and dancers.',
		url: 'https://apps.apple.com/us/app/choreoloop/id1487830526',
		page: '/choreoloop/',
		icon: '/apps/choreoloop-logo.webp',
		screenshots: [
			{ src: '/apps/choreoloop-screenshot1.jpg', alt: 'Choreoloop looping a section of a song, with the clip marked in yellow between its start and end times.' },
		],
	},
	{
		slug: 'arcadia',
		name: 'Arcadia Mission Control',
		kind: 'platform',
		tagline: 'Decides what your coding agents build next, stops for your approval, and checks the work.',
		url: 'https://arcadiamissioncontrol.com',
	},
	{
		slug: 'number-trek',
		name: 'Number Trek',
		kind: 'web',
		tagline: 'A spoken, picture-first math adventure for ages 5 to 11. No ads, no accounts, no tracking.',
		url: 'https://numbertrek.com',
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
	{ slug: 'consultation', name: 'Software consultation' },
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

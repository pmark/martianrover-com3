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
		tagline: 'A free, ad-free MIDI player for practice on iPhone and iPad.',
		url: 'https://apps.apple.com/app/id1029373282',
		page: '/midi-opener/',
		privacy: '/midi-opener/privacy_policy.html',
		icon: '/apps/midi-opener-logo.webp',
		screenshots: [
			{ src: '/apps/midi-opener-screenshot1.jpg', alt: 'MIDI Opener playing a song, with the instrument picker open over the track lanes.' },
			{ src: '/apps/midi-opener-screenshot2.jpg', alt: 'MIDI Opener showing a song’s tracks.' },
			{ src: '/apps/midi-opener-screenshot3.jpg', alt: 'MIDI Opener playback controls.' },
		],
	},
	{
		slug: 'choreoloop',
		name: 'Choreoloop',
		kind: 'ios',
		tagline: 'Loop part of any song in your music library. Made for musicians and dancers.',
		// TODO: the real App Store link. The old site only had a placeholder.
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
		slug: 'micronudge',
		name: 'MicroNudge',
		kind: 'web',
		tagline: 'AI-powered behavioral insights that gently challenge you to step outside your comfort zone.',
		url: 'https://micronudge.app',
	},
	{
		slug: 'tr3k',
		name: 'Tr3k',
		kind: 'web',
		tagline: 'Instant AI mind maps.',
		url: 'https://tr3k.com',
	},
	{
		slug: 'scamwise',
		name: 'ScamWise',
		kind: 'web',
		tagline: 'Coaches you through scam red flags, or gives an instant AI read on a suspicious message.',
		url: 'https://scamwise.info',
	},
	{
		slug: 'martianrover-com',
		name: 'martianrover.com',
		kind: 'web',
		tagline: 'This site.',
		url: '/',
	},
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productSlugs = products.map((p) => p.slug) as [string, ...string[]];

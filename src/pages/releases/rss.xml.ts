import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { productBySlug } from '../../data/products';

export async function GET(context: APIContext) {
	const releases = (await getCollection('releases', ({ data }) => !data.draft)).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
	return rss({
		title: 'MartianRover releases',
		description: 'What changed in each MartianRover product, newest first.',
		site: context.site ?? 'https://martianrover.com',
		items: releases.map((r) => ({
			title: `${productBySlug(r.data.product)?.name ?? r.data.product}: ${r.data.title}`,
			pubDate: r.data.date,
			description: r.data.summary,
			link: `/releases/${r.id}/`,
		})),
	});
}

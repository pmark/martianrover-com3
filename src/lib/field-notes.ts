import { XMLParser } from 'fast-xml-parser';
import { FIELD_NOTES_FEED, FIELD_NOTES_URL } from '../consts';

type Note = { title: string; url: string; date: Date };

// Read only the public Jekyll feed at build time. Never render remote HTML.
export async function recentNotes(): Promise<Note[]> {
	try {
		const response = await fetch(FIELD_NOTES_FEED, { signal: AbortSignal.timeout(5000) });
		if (!response.ok) throw new Error('HTTP ' + response.status);
		const xml = await response.text();
		if (/<!DOCTYPE/i.test(xml)) throw new Error('Unexpected document type');
		const parser = new XMLParser({
			ignoreAttributes: false,
			isArray: (_, path) => path === 'feed.entry' || path === 'feed.entry.link',
		});
		const notes: Note[] = [];
		for (const entry of parser.parse(xml).feed.entry) {
			const url = entry.link?.find((item: Record<string, string>) => item['@_rel'] === 'alternate')?.['@_href'];
			const title = entry.title?.['#text'] ?? entry.title;
			const date = new Date(entry.published);
			if (typeof url !== 'string' || !url.startsWith(FIELD_NOTES_URL) || !Number.isFinite(date.valueOf())) continue;
			if (typeof title === 'string' && title.trim()) notes.push({ url, title, date });
			if (notes.length === 3) break;
		}
		if (!notes.length) throw new Error('No valid entries');
		return notes;
	} catch (error) {
		console.warn('Field Notes unavailable, linking to archive only.', error);
		return [];
	}
}

/*
  The contact form's rules and error messages. The page and the Worker both use
  them, so a field is judged the same way in the browser and on the server.
*/
export const CONTACT_FIELDS = ['topic', 'name', 'email', 'message'] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];

/** What is wrong with a field's value, or '' when it is fine. */
export function contactFieldError(field: ContactField, raw: string): string {
	const value = raw.trim();
	switch (field) {
		case 'topic':
			return value ? '' : 'Please choose a topic.';
		case 'name':
			if (!value) return 'Please enter your name.';
			return value.length > 120 ? 'Please use a name under 120 characters.' : '';
		case 'email':
			if (!value) return 'Please enter your email address.';
			return value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)
				? ''
				: 'This email address doesn’t look right. Check for an @ and an ending like .com.';
		case 'message':
			if (!value) return 'Please write a message.';
			if (value.length < 10) return 'Please add a little more detail, at least 10 characters.';
			return value.length > 5000 ? 'Please keep your message under 5,000 characters.' : '';
	}
}

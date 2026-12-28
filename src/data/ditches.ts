/*
  The ditches in Rover Rescue. Each is a real way software projects get stuck,
  with the way out I offer. The game shows the name, /rover-rescue/ explains
  it, and the contact form opens with it filled in (?ditch=<slug>).
  Add one here and it appears in all three. The order is the game's order.
*/
export interface Ditch {
	slug: string;
	name: string;
	stuck: string;
	out: string;
}

export const ditches: Ditch[] = [
	{
		slug: 'works-on-my-machine',
		name: 'Works on my machine',
		stuck: 'It runs on your laptop and nowhere else.',
		out: 'We start from a clean copy, write down what the project needs and make the build repeatable.',
	},
	{
		slug: 'the-bug-that-came-back',
		name: 'The bug that came back',
		stuck: 'Every fix from your coding agent breaks something nearby.',
		out: 'We find the cause, fix it once and add a test that catches it next time.',
	},
	{
		slug: 'nobody-knows-what-changed',
		name: 'Nobody knows what changed',
		stuck: 'Many agent sessions later, you can’t tell which version worked.',
		out: 'We compare what works with what you meant to build, then keep a project log so each session starts where the last one ended.',
	},
	{
		slug: 'stuck-in-app-review',
		name: 'Stuck in app review',
		stuck: 'The app is finished, but the store keeps sending it back.',
		out: 'We read the rejection together, fix what it names and check the listing before you resubmit.',
	},
	{
		slug: 'almost-done-since-spring',
		name: 'Almost done since spring',
		stuck: 'The last bit has taken longer than everything before it.',
		out: 'We cut the list to what the first release needs and put a checklist in your hands. You decide when to ship.',
	},
	{
		slug: 'afraid-to-touch-it',
		name: 'Afraid to touch it',
		stuck: 'It’s live and people rely on it, so nobody dares to update it.',
		out: 'We test the parts that matter and plan upkeep alongside new features.',
	},
];

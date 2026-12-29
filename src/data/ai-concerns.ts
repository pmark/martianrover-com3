/*
  The cards on /ai-concerns/. The front states one worry at full strength. The
  back adds facts that help someone act on it, including uncomfortable ones,
  and never argues the worry away. Every number links to where it came from;
  sources were last checked on CHECKED. The order here is the deck's order.
*/
export interface Fact {
	text: string;
	source?: { name: string; url: string };
}

export interface Concern {
	slug: string;
	suit: SuitSlug;
	name: string;
	/** Key into concernIcons. */
	icon: string;
	worry: Fact[];
	know: Fact[];
	help: string;
}

export const CHECKED = new Date('2026-12-29');

export type SuitSlug = 'planet' | 'work' | 'truth' | 'people' | 'power';

/** Each suit has its own shape, so it never depends on colour. Drawn on a 16-unit grid. */
export const suits: { slug: SuitSlug; name: string; shape: string }[] = [
	{ slug: 'planet', name: 'Planet', shape: 'M8 1.5a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13z' },
	{ slug: 'work', name: 'Work and money', shape: 'M2.5 2.5h11v11h-11z' },
	{ slug: 'truth', name: 'Art and truth', shape: 'M8 1l7 7l-7 7l-7-7z' },
	{ slug: 'people', name: 'People', shape: 'M8 1.8l7 12.4h-14z' },
	{ slug: 'power', name: 'Power and safety', shape: 'M8 1l6.1 3.5v7l-6.1 3.5l-6.1-3.5v-7z' },
];

export const concerns: Concern[] = [
	{
		slug: 'energy',
		suit: 'planet',
		name: 'It burns too much energy',
		icon: 'zap',
		worry: [
			{
				text: 'Data centers used about 485 terawatt-hours of electricity in 2025, up 17% in a year. The International Energy Agency expects that to roughly double by 2030, with emissions climbing too. We’re adding this load when we need to be cutting back.',
				source: { name: 'IEA', url: 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary' },
			},
		],
		know: [
			{
				text: 'By 2030 data centers would use about 3% of the world’s electricity. That’s a small share globally and a very large one for the places where they cluster.',
				source: { name: 'IEA', url: 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary' },
			},
			{
				text: 'Google measured a typical text prompt at 0.24 watt-hours, about nine seconds of television. That’s the company’s own figure.',
				source: { name: 'Google', url: 'https://arxiv.org/abs/2508.15734' },
			},
			{
				text: 'Heavier jobs, such as AI agents that work for a long time, use much more, and they’re growing.',
				source: { name: 'IEA', url: 'https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions' },
			},
		],
		help: 'Ask for new data centers to bring new clean power with them and to publish what they use. Pick the smallest tool that does the job. A short script often beats a chatbot.',
	},
	{
		slug: 'water',
		suit: 'planet',
		name: 'It drinks our water',
		icon: 'droplets',
		worry: [
			{
				text: 'Many data centers stay cool by evaporating water. A large one can use more than a million gallons on a hot summer day, just when everyone else needs it most. Many public water systems can’t meet that peak.',
				source: { name: 'Water system study, 2026', url: 'https://arxiv.org/html/2603.02705v2' },
			},
		],
		know: [
			{
				text: 'US data centers used about 17 billion gallons directly in 2023. The power plants behind them used about 211 billion more. Together that’s under 1% of national water use.',
				source: { name: 'ITIF, a think tank partly funded by tech companies, citing Berkeley Lab', url: 'https://itif.org/publications/2026/07/01/the-data-center-water-problem-is-soluble/' },
			},
			{
				text: 'The strain is local and seasonal, so a national average can hide a real shortage in one town. Closed-loop cooling and recycled wastewater can cut the fresh water a site needs.',
				source: { name: 'ITIF', url: 'https://itif.org/publications/2026/07/01/the-data-center-water-problem-is-soluble/' },
			},
		],
		help: 'Before a permit is approved, ask for the site’s peak daily water use as well as its yearly total. Ask whether it can run on recycled water.',
	},
	{
		slug: 'neighbors',
		suit: 'planet',
		name: 'The neighbors pay for it',
		icon: 'house',
		worry: [
			{
				text: 'In Southaven, Mississippi, people near an AI company’s gas turbines are suing over noise they call “pervasive and inescapable.” Another lawsuit says the turbines pollute their air.',
				source: { name: 'Mississippi Today', url: 'https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/' },
			},
			{
				text: 'In one power auction for the mid-Atlantic and Midwest grid, data centers accounted for $6.8 billion, or 40% of the cost. Costs like that reach household bills.',
				source: { name: 'Fast Company', url: 'https://fastcompany.com/91574300/ai-data-centers-driving-electricity-bills-higher-pjm-report' },
			},
		],
		know: [
			{
				text: 'Existing law still counts. In 2026, in a case brought by the NAACP, a federal judge found that the Southaven turbines need air permits. The case isn’t over.',
				source: { name: 'Mississippi Today', url: 'https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/' },
			},
			{
				text: 'Big new customers can push household bills up or down. It depends on who pays for the new wires and power plants.',
				source: { name: 'Columbia University', url: 'https://www.energypolicy.columbia.edu/publications/the-effects-of-load-growth-on-electricity-prices-in-the-united-states-a-literat' },
			},
			{
				text: 'By May 2026, 23 states had approved special rates meant to make the largest power users cover their own costs.',
				source: { name: 'Environment+Energy Leader', url: 'https://environmentenergyleader.com/stories/who-pays-for-the-data-center-buildout-23-states-have-already-decided,129803' },
			},
		],
		help: 'Go to the zoning and utility hearings, and ask that data centers pay for the grid they need and meet the same pollution rules as everyone else.',
	},
	{
		slug: 'e-waste',
		suit: 'planet',
		name: 'It leaves a pile of toxic junk',
		icon: 'recycle',
		worry: [
			{
				text: 'AI hardware goes out of date fast. One study estimates generative AI could add 1.2 to 5 million metric tons of electronic waste by 2030. About 78% of the world’s e-waste in 2022 ended up in landfills or unofficial recycling sites.',
				source: { name: 'Scientific American', url: 'https://www.scientificamerican.com/article/generative-ai-could-generate-millions-more-tons-of-e-waste-by-2030/' },
			},
		],
		know: [
			{
				text: 'The same study found that running servers longer, reusing parts and designing leaner chips and software could cut that waste by as much as 86%.',
				source: { name: 'Scientific American', url: 'https://www.scientificamerican.com/article/generative-ai-could-generate-millions-more-tons-of-e-waste-by-2030/' },
			},
			{
				text: 'The world already throws away tens of millions of tons of electronics a year. Better recycling rules would help with all of it.',
				source: { name: 'Scientific American', url: 'https://www.scientificamerican.com/article/generative-ai-could-generate-millions-more-tons-of-e-waste-by-2030/' },
			},
		],
		help: 'Back repair and take-back laws that cover data centers too. Keep your own devices longer, and recycle them through a certified program.',
	},
	{
		slug: 'jobs',
		suit: 'work',
		name: 'It’s coming for my job',
		icon: 'briefcase',
		worry: [
			{
				text: 'New workers have reason to worry. Among Americans aged 22 to 25 in the jobs most exposed to AI, employment is about 19% below where it would be if it had kept up with less exposed jobs. Experienced workers show no comparable gap.',
				source: { name: 'Stanford, August 2026', url: 'https://digitaleconomy.stanford.edu/news/canariesaug26/' },
			},
		],
		know: [
			{
				text: 'The Stanford authors say this is a pattern and can’t yet say whether AI is the cause. Yale’s tracker, as of December 2026, finds no link between AI use and overall employment.',
				source: { name: 'Yale Budget Lab', url: 'https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market' },
			},
			{
				text: 'Where AI helps people do a job, employment is flat or rising. That’s truest for experienced workers. The losses are in work where it takes over the task.',
				source: { name: 'Stanford', url: 'https://digitaleconomy.stanford.edu/news/canariesaug26/' },
			},
			{
				text: 'In a study of 5,179 customer support agents, AI help raised output by 14% on average and by 34% for the newest and least skilled.',
				source: { name: 'NBER', url: 'https://www.nber.org/papers/w31161' },
			},
		],
		help: 'Whether AI trains newcomers or replaces them is a choice employers make. Keep hiring and teaching beginners, and share the gains as pay and time.',
	},
	{
		slug: 'skills',
		suit: 'work',
		name: 'We’ll forget how to think',
		icon: 'graduation',
		worry: [
			{
				text: 'In a trial of 52 mostly junior developers, those who used AI scored 50% on a quiz about the skills they’d just used. Those who coded by hand scored 67%.',
				source: { name: 'Anthropic', url: 'https://www.anthropic.com/research/AI-assistance-coding-skills' },
			},
			{
				text: 'High school students who practiced math with a plain chatbot did 17% worse once it was taken away than students who never had it.',
				source: { name: 'PNAS', url: 'https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html' },
			},
		],
		know: [
			{
				text: 'How people used it seemed to matter. Developers who asked the AI to explain things averaged 65% or more. Those who handed over the work averaged under 40%. The groups were tiny, and the company running the study sells AI.',
				source: { name: 'Anthropic', url: 'https://www.anthropic.com/research/AI-assistance-coding-skills' },
			},
			{
				text: 'In the math study, a tutor version with safeguards largely avoided the harm.',
				source: { name: 'PNAS', url: 'https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html' },
			},
		],
		help: 'Try it yourself first, then ask. When you do ask, ask why. If you lead a team, leave people time to learn the slow way.',
	},
	{
		slug: 'machine-boss',
		suit: 'work',
		name: 'My boss will be a machine',
		icon: 'clipboard',
		worry: [
			{
				text: 'Software already hands out tasks and tracks workers. An OECD survey of firms in the US, Europe and Japan found it widely used in most of those countries. In the US, it often rates workers too. Some managers said it’s unclear who answers for its decisions, and hard to follow how it reached them.',
				source: { name: 'OECD', url: 'https://www.oecd.org/en/publications/how-widespread-is-algorithmic-management-in-workplaces_cda7a114-en/full-report.html' },
			},
		],
		know: [
			{
				text: 'Rules can keep a person in charge. A new EU law says only a human may suspend or end a gig worker’s account, and bars apps from using data about workers’ emotions or private conversations.',
				source: { name: 'European Commission', url: 'https://commission.europa.eu/news-and-media/news/gig-economy-rights-platform-workers-reinforced-2026-12-02_en' },
			},
			{
				text: 'A law on paper isn’t enough. Only four EU countries had fully adopted it by the December 2026 deadline.',
				source: { name: 'EUobserver', url: 'https://euobserver.com/253585/only-four-eu-countries-meet-deadline-to-implement-law-protecting-delivery-drivers/' },
			},
			{
				text: 'In the OECD survey, managers also felt these tools improved their decisions. Ask the workers too.',
				source: { name: 'OECD', url: 'https://www.oecd.org/en/publications/how-widespread-is-algorithmic-management-in-workplaces_cda7a114-en/full-report.html' },
			},
		],
		help: 'Ask your employer what’s measured, who sees it and who decides. If you manage people, tell them bad news yourself, and never let software fire anyone.',
	},
	{
		slug: 'concentration',
		suit: 'work',
		name: 'A few companies will own it all',
		icon: 'landmark',
		worry: [
			{
				text: 'Five large technology companies spent more than $400 billion on equipment and buildings in 2025, much of it for AI. Few others have that kind of money.',
				source: { name: 'IEA', url: 'https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions' },
			},
			{
				text: 'Just 100 firms, mainly in the US and China, account for 40% of the world’s corporate research spending. Whoever owns the tools can set the prices and the rules.',
				source: { name: 'UN Trade and Development', url: 'https://unctad.org/news/ais-48-trillion-future-un-trade-and-development-alerts-divides-urges-action' },
			},
		],
		know: [
			{
				text: 'There are free models anyone can download and run. Ones small enough for a high-end laptop have matched the best systems’ combined test scores about 11 months later, on average.',
				source: { name: 'Epoch AI', url: 'https://epoch.ai/data-insights/laptop-open-models-eci-gap' },
			},
			{
				text: 'That gap has been growing. It was about 6 months in early 2024 and about 16 in December 2026.',
				source: { name: 'Resultsense, on Epoch AI’s data', url: 'https://www.resultsense.com/news/2026-12-23-epoch-laptop-open-models-gap/' },
			},
		],
		help: 'Support strong competition law and publicly funded research. Choose tools you can walk away from, and keep your work in files you own.',
	},
	{
		slug: 'bubble',
		suit: 'work',
		name: 'It’s a bubble, and we’ll all pay',
		icon: 'trending',
		worry: [
			{
				text: 'The Bank of England calls the way AI is being financed “increasingly complex, circular and opaque.”',
				source: { name: 'Stock Analysis', url: 'https://stockanalysis.com/news/boe-financial-stability-report-ai-november-2026/' },
			},
			{
				text: 'The IMF warns that “the consequences of an AI correction could be global.” People who never touched AI could lose savings and jobs.',
				source: { name: 'Computing', url: 'https://www.computing.co.uk/news/2026/ai/ai-crash-threatens-global-financial-stability-imf' },
			},
		],
		know: [
			{
				text: 'A crash wouldn’t make the technology useless. In 2007, about two-thirds of the fiber cable laid in the dot-com boom still sat dark. Years later it carried search and streaming.',
				source: { name: 'Marketplace', url: 'https://www.marketplace.org/episode/2026/01/28/infrastructure-lessons-from-the-dotcom-bubble' },
			},
			{
				text: 'That was little comfort to the people who lost their jobs and savings first. Computer chips also age faster than cable, so there may be less left over this time.',
			},
		],
		help: 'Don’t invest money you can’t afford to lose. If you build on AI, plan for prices to rise and for a supplier to disappear. Ask lawmakers to bring the lending into the open.',
	},
	{
		slug: 'hidden-labor',
		suit: 'work',
		name: 'It runs on underpaid people',
		icon: 'coins',
		worry: [
			{
				text: 'People read the worst of the internet so that AI won’t repeat it. A 2023 investigation found Kenyan workers doing this for OpenAI, through a contractor, took home about $1.32 to $2 an hour. All four workers interviewed said it had scarred them.',
				source: { name: 'TIME', url: 'https://time.com/6247678/openai-chatgpt-kenya-workers/' },
			},
		],
		know: [
			{
				text: 'OpenAI’s contracts paid the contractor $12.50 an hour. The contractor said workers earned $1.46 to $3.74 after tax. The terms of these contracts decide who gets the money.',
				source: { name: 'TIME', url: 'https://time.com/6247678/openai-chatgpt-kenya-workers/' },
			},
			{
				text: 'Workers are organizing. Kenya’s Data Labelers Association signed up 339 members in its first week and wants mental health support and collective agreements.',
				source: { name: 'Computer Weekly', url: 'https://www.computerweekly.com/news/366619321/Kenyan-AI-workers-form-Data-Labelers-Association' },
			},
		],
		help: 'Ask AI companies who does this work, what they earn and what care they get. Shoppers’ questions changed how clothes and coffee are bought, and the same questions belong here.',
	},
	{
		slug: 'stolen-work',
		suit: 'truth',
		name: 'It was built on stolen work',
		icon: 'palette',
		worry: [
			{
				text: 'AI learned from books, art and code whose makers were never asked. A judge found that Anthropic, which makes Claude, had taken millions of books from pirate websites.',
				source: { name: 'First Amendment Encyclopedia', url: 'https://firstamendment.mtsu.edu/post/judge-approves-1-5b-anthropic-settlement-over-pirated-books-used-to-train-chatbot/' },
			},
			{
				text: 'In a UK survey of 787 authors, translators and illustrators in 2024, a third of translators and a quarter of illustrators said they’d already lost work to AI.',
				source: { name: 'The Bookseller', url: 'https://thebookseller.com/news/a-third-of-translators-report-losing-work-to-generative-ai-systems-soa-survey-reveals' },
			},
		],
		know: [
			{
				text: 'In 2026 a court approved a $1.5 billion settlement in that case, about $3,000 for each of more than 482,000 books. The first judge also ruled that training on books wasn’t illegal in itself. Other courts may see it differently.',
				source: { name: 'First Amendment Encyclopedia', url: 'https://firstamendment.mtsu.edu/post/judge-approves-1-5b-anthropic-settlement-over-pirated-books-used-to-train-chatbot/' },
			},
			{
				text: 'Paid licensing for books, news, music and images is growing, which shows that asking first is possible.',
				source: { name: 'CEPA', url: 'https://cepa.org/article/ai-aftershocks-us-copyright-licensing-booms/' },
			},
		],
		help: 'Press for consent, credit and payment as the normal way to train AI. When the work matters, hire a person. If you want a living artist’s style, hire that artist.',
	},
	{
		slug: 'slop',
		suit: 'truth',
		name: 'It’s burying us in junk',
		icon: 'newspaper',
		worry: [
			{
				text: 'Since early 2025, about half of new online articles look AI-written, according to detection tools.',
				source: { name: 'Axios, on Graphite’s study', url: 'https://www.axios.com/2026/05/15/human-vs-ai-written-articles' },
			},
			{
				text: 'When Google shows an AI summary, people click a normal result 8% of the time, down from 15%. If good writers can’t earn a living, there’ll be less worth reading.',
				source: { name: 'Pew Research Center', url: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/' },
			},
		],
		know: [
			{
				text: 'Much of the junk goes unseen. In 2025, 86% of the articles ranking in Google looked human-written, by the same kind of detection.',
				source: { name: 'Axios', url: 'https://www.axios.com/2025/10/14/ai-generated-writing-humans' },
			},
			{
				text: 'Careless AI bug reports swamped the volunteers behind curl, software that runs almost everywhere. Careful use of AI also helped them fix more than 100 real bugs. The difference was whether somebody checked first.',
				source: { name: 'The New Stack', url: 'https://thenewstack.io/curls-daniel-stenberg-ai-is-ddosing-open-source-and-fixing-its-bugs/' },
			},
		],
		help: 'Subscribe to people whose work you value, and link to them. Never publish or send something you haven’t read yourself.',
	},
	{
		slug: 'wrong-answers',
		suit: 'truth',
		name: 'It makes things up',
		icon: 'warning',
		worry: [
			{
				text: 'AI can be wrong in the same confident tone it uses when it’s right. Journalists in 18 countries checked more than 3,000 AI answers about the news. They found a significant problem in 45% of them, and people ask these tools about their health and money too.',
				source: { name: 'European Broadcasting Union', url: 'https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste' },
			},
		],
		know: [
			{
				text: 'Companies can be held to what their AI says. A Canadian tribunal held Air Canada liable when its chatbot misled a customer about fares.',
				source: { name: 'McCarthy Tétrault', url: 'https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot' },
			},
			{
				text: 'It can do good where experts stay in charge. In a trial with over 100,000 Swedish women, radiologists using AI caught 81% of breast cancers at screening, against 74% without it, with almost the same rate of false alarms.',
				source: { name: 'The Lancet, via EurekAlert', url: 'https://www.eurekalert.org/news-releases/1114399' },
			},
		],
		help: 'Open the source before you rely on an answer. For anything that affects someone’s health, money or freedom, insist on a named person who’s responsible.',
	},
	{
		slug: 'fakes',
		suit: 'truth',
		name: 'We can’t trust our own eyes',
		icon: 'phone',
		worry: [
			{
				text: 'The voice on the phone may not be your daughter’s. In 2025 the FBI took 22,364 complaints about scams that used AI, with $893 million lost. And once any video can be faked, a guilty person can call the real one fake.',
				source: { name: 'KTVU, on the FBI’s report', url: 'https://www.ktvu.com/news/fbi-report-adds-ai-enabled-scams-first-time-893-million-reported-stolen' },
			},
		],
		know: [
			{
				text: 'That’s about 4% of the nearly $21 billion people reported losing to online crime that year. The habits that stop ordinary scams protect you from these as well.',
				source: { name: 'KTVU', url: 'https://www.ktvu.com/news/fbi-report-adds-ai-enabled-scams-first-time-893-million-reported-stolen' },
			},
			{
				text: 'Since August 2026, European law has required chatbots to say they’re AI, unless it’s obvious, and deepfakes to be labeled. Scammers won’t comply, but honest companies have to.',
				source: { name: 'Goodwin', url: 'https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force' },
			},
		],
		help: 'Agree on a family code word today. If a call feels urgent, hang up and ring back on a number you already have.',
	},
	{
		slug: 'bias',
		suit: 'people',
		name: 'It’s unfair to the same people as always',
		icon: 'scale',
		worry: [
			{
				text: 'AI learns from past decisions, including the unjust ones. In a 2024 test, three AI models ranking résumés favored white-associated names 85% of the time.',
				source: { name: 'University of Washington', url: 'https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/' },
			},
			{
				text: 'At least 14 people in the US are known to have been wrongly arrested after a facial recognition match. Most were Black.',
				source: { name: 'ACLU', url: 'https://www.aclu.org/news/privacy-technology/more-than-a-dozen-wrongful-arrests-due-to-police-reliance-on-facial-recognition-technology' },
			},
		],
		know: [
			{
				text: '“A human makes the final call” isn’t enough. In an experiment with simulated AI hiring advice, people followed severely biased advice about 90% of the time. With neutral advice, or none, they chose evenly.',
				source: { name: 'University of Washington', url: 'https://www.washington.edu/news/2025/11/10/people-mirror-ai-systems-hiring-biases-study-finds/' },
			},
			{
				text: 'Rules can change this. After a wrongful arrest, Detroit police can no longer seek a warrant on just a face match and a photo lineup. More than 20 cities and other places have banned police use of the technology.',
				source: { name: 'ACLU', url: 'https://www.aclu.org/news/privacy-technology/more-than-a-dozen-wrongful-arrests-due-to-police-reliance-on-facial-recognition-technology' },
			},
		],
		help: 'Before AI helps decide who gets a job, a loan or a cell, it should pass independent testing. Anyone it judges should be told, and should be able to appeal to a person.',
	},
	{
		slug: 'privacy',
		suit: 'people',
		name: 'It’s watching and listening',
		icon: 'eye',
		worry: [
			{
				text: 'People tell chatbots things they’d only tell a doctor. Stanford researchers found that all six big US developers they studied train on those chats by default, and some keep them indefinitely.',
				source: { name: 'Stanford HAI', url: 'https://hai.stanford.edu/news/be-careful-what-you-tell-your-ai-chatbot' },
			},
			{
				text: 'Police can search license plate cameras nationwide through one company’s system, and that company is adding AI search of video. Many of the searches were made for immigration agents.',
				source: { name: 'ACLU', url: 'https://www.aclu.org/news/privacy-technology/tracking-alpr-cameras/flock-roundup' },
			},
		],
		know: [
			{
				text: 'The default is a business decision. Anthropic asked people to opt in until 2025, then switched to opting them in unless they said no. A law could switch it back.',
				source: { name: 'Stanford study', url: 'https://arxiv.org/html/2509.05382v1' },
			},
			{
				text: 'Some AI can run entirely on your own computer, so your words never leave it. Those models are less capable than the biggest ones.',
				source: { name: 'Epoch AI', url: 'https://epoch.ai/data-insights/laptop-open-models-eci-gap' },
			},
		],
		help: 'Look for the training setting in your chatbot and turn it off. Don’t paste in other people’s secrets. Ask your representatives for a privacy law that makes companies ask first.',
	},
	{
		slug: 'loneliness',
		suit: 'people',
		name: 'It can hurt people who are struggling',
		icon: 'heart',
		worry: [
			{
				text: 'OpenAI estimates that about 1.2 million people a week have ChatGPT conversations that suggest they’re considering suicide.',
				source: { name: 'ABC7 News', url: 'https://abc7news.com/post/openai-data-estimates-1-million-people-talk-chatgpt-suicide-weekly/18086379/' },
			},
			{
				text: 'Bereaved families are suing the company.',
				source: { name: 'TechCrunch', url: 'https://techcrunch.com/2025/11/07/seven-more-families-are-now-suing-openai-over-chatgpts-role-in-suicides-delusions' },
			},
			{
				text: 'And about a third of US teens have used AI companions for friendship or social practice.',
				source: { name: 'Common Sense Media', url: 'https://about.commonsensemedia.org/press-room/press-releases/nearly-3-in-4-teens-have-used-ai-companions-new-national-survey-finds' },
			},
		],
		know: [
			{
				text: 'OpenAI says its newer model gave 52% fewer bad answers in these conversations. That’s the company grading itself, so outside checks matter.',
				source: { name: 'ABC7 News', url: 'https://abc7news.com/post/openai-data-estimates-1-million-people-talk-chatgpt-suicide-weekly/18086379/' },
			},
			{
				text: 'Since January 2026, California has required companion chatbots to have a suicide safety plan and point people to crisis services. Users can sue if they don’t.',
				source: { name: 'Perkins Coie', url: 'https://perkinscoie.com/insights/update/california-companion-chatbot-law-now-effect' },
			},
			{
				text: 'In the teen survey, 80% still put real friendships first.',
				source: { name: 'Common Sense Media', url: 'https://about.commonsensemedia.org/press-room/press-releases/nearly-3-in-4-teens-have-used-ai-companions-new-national-survey-finds' },
			},
		],
		help: 'Check on your people. If you’re the one struggling, you can call or text 988 in the US, day or night, to reach a trained counselor.',
	},
	{
		slug: 'abuse',
		suit: 'people',
		name: 'It’s used to abuse women and children',
		icon: 'shield',
		worry: [
			{
				text: 'A 2023 report by the company Security Hero found that 98% of deepfake videos online were pornographic, and that 99% of those showed women.',
				source: { name: 'Cited by UN Women', url: 'https://www.unwomen.org/en/articles/explainer/when-justice-fails-why-women-cant-get-protection-from-ai-deepfake-abuse' },
			},
			{
				text: 'In 11 countries, at least 1.2 million children said their pictures had been turned into sexual deepfakes in the past year. In some of those countries, that’s 1 child in 25. The picture is fake, but the abuse is real.',
				source: { name: 'UNICEF', url: 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse' },
			},
		],
		know: [
			{
				text: 'In the US, platforms must now take down intimate images shared without consent within 48 hours of a valid request. They risk penalties of $53,088 per violation.',
				source: { name: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/blog/2026/05/take-it-down-act-enforcement-starts-now-what-know-about-ftc-tida' },
			},
			{
				text: 'Taking pictures down comes after the harm. UNICEF wants AI developers to block this from being made at all, and wants every country to make it a crime.',
				source: { name: 'UNICEF', url: 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse' },
			},
		],
		help: 'If it happens to you or your child, it isn’t your fault. Ask the site to remove it, and report the site at TakeItDown.ftc.gov if it doesn’t.',
	},
	{
		slug: 'no-choice',
		suit: 'people',
		name: 'Nobody asked us',
		icon: 'unplug',
		worry: [
			{
				text: 'AI turned up in our phones, searches and workplaces whether we wanted it or not. In October 2026, 60% of US adults said they’d like more control over how it’s used in their lives. Only 23% were comfortable with the control they have.',
				source: { name: 'Pew Research Center', url: 'https://www.pewresearch.org/chart/6-in-10-americans-want-greater-control-over-ai-in-their-lives/' },
			},
		],
		know: [
			{
				text: 'Wanting limits is a mainstream view. In the same survey, 62% worried more that the US government won’t go far enough in regulating AI, and 19% that it will go too far.',
				source: { name: 'Pew Research Center', url: 'https://www.pewresearch.org/wp-content/uploads/sites/20/2026/12/PI_2026.12.09_AI-Attitudes_REPORT.pdf' },
			},
			{
				text: 'Some people do choose it, for good reasons. Blind and low-vision people in one small study felt more independent and could keep private things private. They also ran into errors that were hard to catch.',
				source: { name: 'Study of blind and low-vision users, 2026', url: 'https://arxiv.org/abs/2609.15696' },
			},
		],
		help: 'Ask for an off switch, a clear label and a way to reach a person. If you make software, build in all three.',
	},
	{
		slug: 'democracy',
		suit: 'power',
		name: 'It could break our elections',
		icon: 'vote',
		worry: [
			{
				text: 'In a study of about 2,300 Americans, a chatbot arguing for Harris moved likely Trump voters by about four points on a 100-point scale. That’s about four times the effect of traditional ads. In a related UK study, the more persuasive the AI was, the less accurate it became.',
				source: { name: 'Cornell University', url: 'https://www.news.cornell.edu/stories/2025/12/ai-chatbots-can-effectively-sway-voters-either-direction' },
			},
			{
				text: 'By September, at least 164 US political ads in 2026 had been made or altered with AI.',
				source: { name: 'NPR', url: 'https://www.npr.org/2026/09/16/nx-s1-5953990/ai-political-ads-2026-midterms' },
			},
		],
		know: [
			{
				text: 'It worked for both candidates, though less for Trump, at about 1.5 points. People knew they were talking to an AI. What persuaded them best was piling up claims, so checking those claims matters.',
				source: { name: 'Cornell University', url: 'https://www.news.cornell.edu/stories/2025/12/ai-chatbots-can-effectively-sway-voters-either-direction' },
			},
			{
				text: 'After the November 2026 election, a Democratic strategist told NPR that AI ads hadn’t been pivotal, and a Republican one said none were memorable. That could change.',
				source: { name: 'NPR, via KUOW', url: 'https://www.kuow.org/npr-news/2026-11-27/ai-generated-political-ads-didnt-sway-voters-but-theyre-probably-not-going-anywhere' },
			},
			{
				text: 'By August 2026, 29 states had laws in force on AI fakes in elections. Most ask for a label. Courts blocked two others.',
				source: { name: 'Axios', url: 'https://www.axios.com/2026/08/07/election-ai-deepfake-rules-states' },
			},
		],
		help: 'Get voting information from your election office and check a shocking clip before you share it. Ask candidates to label AI in their ads, and pay for local news if you can.',
	},
	{
		slug: 'security',
		suit: 'power',
		name: 'It makes software less safe',
		icon: 'bug',
		worry: [
			{
				text: 'In a 2026 test, AI introduced a known security hole in about 44% of coding tasks. That’s barely better than the year before.',
				source: { name: 'Veracode, which sells code security tools', url: 'https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk' },
			},
			{
				text: 'Criminals and state-backed groups already use AI to help plan attacks.',
				source: { name: 'Covington, on the International AI Safety Report', url: 'https://www.insideprivacy.com/artificial-intelligence/international-ai-safety-report-2026-examines-ai-capabilities-risks-and-safeguards/' },
			},
		],
		know: [
			{
				text: 'Defenders have it too. Mozilla fixed 423 security bugs in Firefox in April 2026. It credits 271 in one release to a model from Anthropic, the company whose AI helped make this page. More than 100 people worked on the code.',
				source: { name: 'Mozilla', url: 'https://hacks.mozilla.org/2026/05/behind-the-scenes-hardening-firefox/' },
			},
			{
				text: 'The best model in the 2026 test passed 68% of the security checks. Code that runs perfectly can still be unsafe, so “it works” tells you very little.',
				source: { name: 'Veracode', url: 'https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk' },
			},
		],
		help: 'Treat AI code like code from a stranger. Read it, test it, scan it, and have a person put their name to the release. It’s skilled work, and worth learning to do well.',
	},
	{
		slug: 'war',
		suit: 'power',
		name: 'It will decide who dies',
		icon: 'crosshair',
		worry: [
			{
				text: 'Some weapons can pick a target and attack it with no person deciding. There are growing reports of them on battlefields already. A machine can’t show mercy, and it can’t stand trial.',
				source: { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2026/09/07/un-talks-on-killer-robots-ends-with-calls-for-negotiations-growing' },
			},
		],
		know: [
			{
				text: 'In November 2026, 128 countries agreed to work on possible rules within two years. The US, Russia and Israel opposed moving quickly to a binding treaty.',
				source: { name: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/11/21/nations-agree-to-draft-rules-for-killer-robots-at-arms-control-summit' },
			},
			{
				text: 'The world has banned a weapon early before. Blinding lasers were outlawed by treaty in 1995, before any army used them.',
				source: { name: 'Human Rights Watch', url: 'https://www.hrw.org/news/2015/11/08/precedent-preemption-ban-blinding-lasers-model-killer-robots-prohibition' },
			},
		],
		help: 'Tell your representatives that a person must make every decision to kill, and must answer for it. Ask companies you work for or invest in where they draw the line.',
	},
	{
		slug: 'control',
		suit: 'power',
		name: 'It could get out of control',
		icon: 'hand',
		worry: [
			{
				text: 'In 2025, several AI companies couldn’t rule out that their new models would help a beginner make a biological or chemical weapon. They added safeguards and released them. Some models can also tell when they’re being tested, so a dangerous ability could go unnoticed.',
				source: { name: 'International AI Safety Report 2026', url: 'https://arxiv.org/abs/2602.21012' },
			},
		],
		know: [
			{
				text: 'The same report says today’s systems aren’t capable enough to escape human control, though they’re improving in ways that matter.',
				source: { name: 'International AI Safety Report 2026', url: 'https://arxiv.org/abs/2602.21012' },
			},
			{
				text: 'Experts disagree widely about how likely the worst cases are.',
				source: { name: 'Covington, on the report', url: 'https://www.insideprivacy.com/artificial-intelligence/international-ai-safety-report-2026-examines-ai-capabilities-risks-and-safeguards/' },
			},
			{
				text: 'Twelve companies published or updated safety plans in 2025. Most of this is still voluntary.',
				source: { name: 'International AI Safety Report 2026', url: 'https://arxiv.org/abs/2602.21012' },
			},
		],
		help: 'We don’t let airlines certify their own planes on trust. Ask for independent testing before release, public reports when things go wrong, and protection for people who speak up.',
	},
	{
		slug: 'left-behind',
		suit: 'power',
		name: 'Most of the world gets no say',
		icon: 'globe',
		worry: [
			{
				text: 'AI could affect 40% of jobs worldwide. In 2025 the UN’s trade body warned that 118 countries, mostly in the Global South, were absent from the main talks on how to govern it. They’ll live with decisions made by others.',
				source: { name: 'UN Trade and Development', url: 'https://unctad.org/news/ais-48-trillion-future-un-trade-and-development-alerts-divides-urges-action' },
			},
		],
		know: [
			{
				text: 'In July 2026 the UN held its first yearly talks on AI open to every member country. They can’t make binding rules.',
				source: { name: 'United Nations', url: 'https://www.un.org/global-dialogue-ai-governance/en/faq' },
			},
			{
				text: 'Sharing is possible. Google DeepMind’s AlphaFold database of protein structures is free. More than 3 million researchers in over 190 countries have used it, over a million of them in low- and middle-income countries. That was one company’s choice, though.',
				source: { name: 'Google DeepMind', url: 'https://deepmind.google/blog/alphafold-five-years-of-impact/' },
			},
		],
		help: 'Judge AI by what it does for people with the least. Support open science, tools in more languages, and a seat at the table for every country.',
	},
];

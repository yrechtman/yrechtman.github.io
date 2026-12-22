export const site = {
  origin: 'https://yrechtman.github.io',
  name: 'Yoni Rechtman',
  description: 'Yoni Rechtman is a partner at Slow Ventures and writes 99% Derisible. Explore his games, open-source tools, and personal projects.',
  slow: 'https://slow.co/about/',
  newsletter: 'https://99d.substack.com/',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/yrechtman' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yrechtman/' },
    { label: 'X', url: 'https://x.com/yrechtman' },
  ],
};

export const projects = [
  {
    slug: 'only-four-jobs',
    title: 'Only Four Jobs',
    kind: 'Browser game',
    summary: 'A two-minute startup personality test. Survive launch week and find out which of the four jobs is yours.',
    image: '/assets/only-four-jobs.png',
    imageAlt: 'Only Four Jobs artwork with a multicolored plot of the four job archetypes',
    links: [
      { label: 'Play the game', url: 'https://onlyfourjobs.com/' },
      { label: 'Read the build diary', url: 'https://99d.substack.com/p/onlyfourjobscom' },
      { label: 'View the source', url: 'https://github.com/yrechtman/onlyfourjobs' },
    ],
    notes: [
      'Only Four Jobs started as an essay about four ways people work at startups: Slop Cannons, SREs, Hot People, and Adults. The game turns those archetypes into decisions you make during a simulated launch week.',
      'The build diary follows what it took to turn the essay into a browser game, from writing the questions to making the result feel worth sharing.',
    ],
  },
  {
    slug: 'genizah',
    title: 'Genizah',
    kind: 'Open source',
    summary: 'A personal CRM that can file a deal, log a pass, and answer who you know from your email and meetings.',
    links: [{ label: 'View the source', url: 'https://github.com/yrechtman/genizah-crm' }],
    notes: [
      'Genizah started as a CRM built around the way I already work. I can forward a deal to add it to the pipeline or ask who I know at a company based on past meetings and mail.',
      'The public repository contains a reference implementation. It uses Notion as the interface, Postgres as the system of record, and a Claude agent that works over Telegram and email.',
    ],
  },
  {
    slug: 'ask-yoni',
    title: 'Ask Yoni',
    kind: 'MCP server',
    summary: 'Search 99% Derisible by meaning, down to the individual section, from an AI client.',
    links: [
      { label: 'Get setup instructions', url: 'https://yoni.fyi/mcp' },
      { label: 'View the source', url: 'https://github.com/yrechtman/ask-yoni' },
    ],
    notes: [
      'A single issue of 99% Derisible often covers several unrelated ideas. Ask Yoni indexes the sections of each issue so you can find the relevant passage even when the subject never appears in the headline.',
      'The public Model Context Protocol server lets a compatible AI client search the archive, fetch an issue or section, and list recent issues.',
    ],
  },
  {
    slug: 'ghola-terminal',
    title: 'Ghola Terminal',
    kind: 'Fantasy basketball',
    summary: 'A dynasty fantasy basketball workspace for roster planning, trades, and draft decisions.',
    links: [
      { label: 'Open Ghola Terminal', url: 'https://ghola-terminal.vercel.app/' },
      { label: 'View the source', url: 'https://github.com/yrechtman/ghola-terminal' },
    ],
    notes: [
      'In a dynasty league, a trade or draft pick can matter for several seasons. Ghola Terminal puts roster planning, trade research, and draft analysis in one place.',
    ],
  },
  {
    slug: 'fit-check',
    title: 'Fit Check',
    kind: 'Personal tool',
    summary: 'Compare vintage clothing listings with clothes I already own to see what might fit.',
    links: [{ label: 'View the source', url: 'https://github.com/yrechtman/fit-check' }],
    notes: [
      'Vintage clothing sizes vary across brands and eras. Fit Check uses actual garment measurements and pieces from my wardrobe as a reference for judging a listing.',
    ],
  },
  {
    slug: 'manny-tracker',
    title: 'Manny Tracker',
    kind: 'Personal tool',
    summary: 'A daily log for my dog Manny’s behavior.',
    links: [{ label: 'View the source', url: 'https://github.com/yrechtman/manny-tracker' }],
    notes: [
      'I built Manny Tracker to record observations about my dog in one place, so I could look back over time instead of relying on memory.',
    ],
  },
  {
    slug: 'tmb-training-tracker',
    title: 'TMB Training Tracker',
    kind: 'Personal tool',
    summary: 'A training tracker for the Tour du Mont Blanc, with a workout log and benchmarks.',
    links: [{ label: 'View the source', url: 'https://github.com/yrechtman/tmb-training' }],
    notes: [
      'The Tour du Mont Blanc is a multi-day trek. This tracker brings the training plan, completed workouts, and benchmarks together so progress is easy to see before leaving for the trail.',
    ],
  },
  {
    slug: 'tech-for-abundance',
    title: 'Tech for Abundance NYC',
    kind: 'Community',
    summary: 'A New York event and community for builders interested in making government work better.',
    links: [{ label: 'Read the launch post', url: 'https://99d.substack.com/p/launching-tech-for-abundance-in-nyc' }],
    notes: [
      'I helped organize the launch of Tech for Abundance NYC to bring together people who want to build technology that improves how government works. The launch post covers the first event and how to find the community.',
    ],
  },
];

export const writing = [
  { title: 'OnlyFourJobs.com', note: 'How I built the game', url: 'https://99d.substack.com/p/onlyfourjobscom' },
  { title: 'There is no internet for robots', note: 'Why robot data is a deployment business', url: 'https://99d.substack.com/p/building-the-robot-corpus' },
  { title: 'There will only be four jobs', note: 'The essay that became a game', url: 'https://99d.substack.com/p/there-will-only-be-four-jobs' },
];

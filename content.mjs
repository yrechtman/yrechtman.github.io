export const site = {
  origin: 'https://yoni.fyi',
  name: 'Yoni Rechtman',
  description: 'Yoni Rechtman is a partner at Slow Ventures and writes 99% Derisible. His projects include Only Four Jobs, Ask Yoni, and Genizah.',
  slow: 'https://slow.co/about/',
  newsletter: 'https://99d.substack.com/',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/yrechtman' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yrechtman/' },
    { label: 'X', url: 'https://x.com/yrechtman' },
  ],
};

const buildDiary = { label: 'Build diary', url: 'https://99d.substack.com/p/onlyfourjobscom' };

export const projects = [
  {
    slug: 'only-four-jobs',
    title: 'Only Four Jobs',
    summary: 'A two-minute startup personality test.',
    links: [
      { label: 'Play the game', url: 'https://onlyfourjobs.com/' },
      buildDiary,
      { label: 'Code', url: 'https://github.com/yrechtman/onlyfourjobs' },
    ],
    note: 'It started as an essay about four ways people work at startups: Slop Cannons, SREs, Hot People, and Adults. The game turns those archetypes into decisions you make during a simulated launch week.',
    marginNote: {
      text: 'This is probably the stupidest thing I’ve ever worked on. I love it.',
      source: buildDiary,
    },
  },
  {
    slug: 'ask-yoni',
    title: 'Ask Yoni',
    summary: 'An MCP server for searching the 99% Derisible archive.',
    links: [
      { label: 'Set it up', url: 'https://askyoni.fyi/mcp' },
      { label: 'Code', url: 'https://github.com/yrechtman/ask-yoni' },
    ],
    note: 'One issue of 99% Derisible can cover several unrelated things. Ask Yoni indexes the sections of each issue so you can find the relevant passage from an AI client, even when the subject never appears in the headline.',
    marginNote: {
      text: 'I do tons of copy and pasting links which is annoying.',
      source: { label: 'Launch post', url: 'https://99d.substack.com/p/slow-takeoff-2026#%C2%A7ask-yoni' },
    },
  },
  {
    slug: 'genizah',
    title: 'Genizah',
    summary: 'A personal CRM that works over email and Telegram.',
    links: [{ label: 'Code', url: 'https://github.com/yrechtman/genizah-crm' }],
    note: 'I can forward a deal to add it to the pipeline or ask who I know at a company. The public reference implementation uses Notion as the interface and Postgres as the system of record.',
    marginNote: {
      text: 'I definitely wouldn’t want to have to support multiple users or try to commercialize what I’ve done.',
      source: { label: 'Build note', url: 'https://99d.substack.com/p/open-models-for-open-america#%C2%A7i-made-a-new-crm' },
    },
  },
];

export const decks = [
  {
    title: 'There is no internet for robots',
    summary: 'Why robots need training data collected in the real world.',
    article: 'https://99d.substack.com/p/building-the-robot-corpus',
    deck: 'https://docsend.com/view/ep78qivf4anzyr4w',
    marginNote: {
      text: 'The best training data businesses start out looking more like Uber than a research lab.',
    },
  },
  {
    title: 'Data to deployment',
    summary: 'An outlook on the market for AI training data.',
    article: 'https://99d.substack.com/p/the-economy-is-the-corpus',
    deck: 'https://docsend.com/view/g9exx62erkxq2z2g',
    marginNote: {
      text: 'More people will train more models forever.',
    },
  },
  {
    title: 'Our SMB Thesis',
    summary: 'Why we back startups that help people start and run small businesses.',
    article: 'https://99d.substack.com/p/our-smb-thesis',
    deck: 'https://docsend.com/view/v86b4id6cddv4uvu',
    marginNote: {
      text: 'The next Ray Kroc will be a youtuber.',
    },
  },
  {
    title: 'Our Buyout Thesis',
    summary: 'How we underwrite buyouts from a venture fund.',
    article: 'https://99d.substack.com/p/our-buyout-thesis',
    deck: 'https://docsend.com/view/cc6cxd7va7nymk57',
    marginNote: {
      text: 'I think this is one of the most important ideas for scaling/deploying software over the next decade.',
    },
  },
];

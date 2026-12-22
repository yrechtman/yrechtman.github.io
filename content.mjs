export const site = {
  origin: 'https://yrechtman.github.io',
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

export const projects = [
  {
    slug: 'only-four-jobs',
    title: 'Only Four Jobs',
    summary: 'A two-minute startup personality test.',
    links: [
      { label: 'Play the game', url: 'https://onlyfourjobs.com/' },
      { label: 'Build diary', url: 'https://99d.substack.com/p/onlyfourjobscom' },
      { label: 'Code', url: 'https://github.com/yrechtman/onlyfourjobs' },
    ],
    note: 'It started as an essay about four ways people work at startups: Slop Cannons, SREs, Hot People, and Adults. The game turns those archetypes into decisions you make during a simulated launch week.',
  },
  {
    slug: 'ask-yoni',
    title: 'Ask Yoni',
    summary: 'An MCP server for searching the 99% Derisible archive.',
    links: [
      { label: 'Set it up', url: 'https://yoni.fyi/mcp' },
      { label: 'Code', url: 'https://github.com/yrechtman/ask-yoni' },
    ],
    note: 'One issue of 99% Derisible can cover several unrelated things. Ask Yoni indexes the sections of each issue so you can find the relevant passage from an AI client, even when the subject never appears in the headline.',
  },
  {
    slug: 'genizah',
    title: 'Genizah',
    summary: 'A personal CRM that works over email and Telegram.',
    links: [{ label: 'Code', url: 'https://github.com/yrechtman/genizah-crm' }],
    note: 'I can forward a deal to add it to the pipeline or ask who I know at a company. The public reference implementation uses Notion as the interface and Postgres as the system of record.',
  },
];

export const decks = [
  {
    title: 'There is no internet for robots',
    article: 'https://99d.substack.com/p/building-the-robot-corpus',
    deck: 'https://docsend.com/view/ep78qivf4anzyr4w',
  },
  {
    title: 'Data to deployment',
    article: 'https://99d.substack.com/p/the-economy-is-the-corpus',
    deck: 'https://docsend.com/view/g9exx62erkxq2z2g',
  },
  {
    title: 'Our SMB Thesis',
    article: 'https://99d.substack.com/p/our-smb-thesis',
    deck: 'https://docsend.com/view/v86b4id6cddv4uvu',
  },
  {
    title: 'Our Buyout Thesis',
    article: 'https://99d.substack.com/p/our-buyout-thesis',
    deck: 'https://docsend.com/view/cc6cxd7va7nymk57',
  },
];

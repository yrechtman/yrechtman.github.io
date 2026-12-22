import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { decks, projects, site } from './content.mjs';

const origin = new URL(process.env.SITE_ORIGIN || site.origin).origin;
const output = new URL('./dist/', import.meta.url);
const personId = origin + '/#person';
const siteId = origin + '/#website';
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const absolute = (path) => new URL(path, origin).href;
const projectPath = (project) => '/projects/' + project.slug + '/';

function link({ label, url }) {
  return `<a href="${escape(url)}">${escape(label)}</a>`;
}

function layout({ title, description, path, jsonLd, body }) {
  const metadata = path ? `
    <link rel="canonical" href="${escape(absolute(path))}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${escape(site.name)}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:url" content="${escape(absolute(path))}">
    <meta property="og:image" content="${escape(absolute('/assets/social.png'))}">
    <meta property="og:image:alt" content="Yoni Rechtman">
    <meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">';
  const json = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    ${metadata}
    <link rel="icon" href="/assets/favicon.png" type="image/png">
    <link rel="stylesheet" href="/styles.css">
    ${json}
</head>
<body>
    <main>${body}
    </main>
</body>
</html>
`;
}

function homepage() {
  return layout({
    title: site.name,
    description: site.description,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': siteId, url: absolute('/'), name: site.name, publisher: { '@id': personId } },
        { '@type': 'ProfilePage', '@id': origin + '/#profile', url: absolute('/'), isPartOf: { '@id': siteId }, mainEntity: { '@id': personId } },
        {
          '@type': 'Person',
          '@id': personId,
          name: site.name,
          alternateName: 'yrechtman',
          url: absolute('/'),
          description: site.description,
          jobTitle: 'Partner',
          worksFor: { '@type': 'Organization', name: 'Slow Ventures', url: 'https://slow.co/' },
          sameAs: site.profiles.map(({ url }) => url),
        },
      ],
    },
    body: `
      <h1>${escape(site.name)}</h1>
      <section id="about" aria-label="About">
        <p>I’m a partner at ${link({ label: 'Slow Ventures', url: site.slow })}, where I invest in seed and pre-seed companies. I write ${link({ label: '99% Derisible', url: site.newsletter })}.</p>
      </section>
      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <ul>
          ${projects.map((project) => `<li>${link({ label: project.title, url: projectPath(project) })}. ${escape(project.summary)} <small>${link(project.links[0])}</small></li>`).join('\n          ')}
        </ul>
      </section>
      <section id="writing" aria-labelledby="writing-title">
        <h2 id="writing-title">Writing</h2>
        <p>${link({ label: '99% Derisible archive', url: site.newsletter + 'archive' })}</p>
      </section>
      <section id="decks" aria-labelledby="decks-title">
        <h2 id="decks-title">Decks</h2>
        <ul>
          ${decks.map(({ title, article, deck }) => `<li>${link({ label: title, url: article })} <small>(<a href="${escape(deck)}" aria-label="${escape(title + ' deck')}">deck</a>)</small></li>`).join('\n          ')}
        </ul>
      </section>
      <footer><p>${site.profiles.map(link).join(' · ')}</p></footer>`,
  });
}

function projectPage(project) {
  const path = projectPath(project);
  return layout({
    title: project.title + ' | ' + site.name,
    description: project.summary,
    path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: project.title,
      url: absolute(path),
      description: project.summary,
      isPartOf: { '@id': siteId },
      author: { '@type': 'Person', '@id': personId, name: site.name, url: absolute('/') },
    },
    body: `
      <p><a href="/#projects">Yoni Rechtman</a></p>
      <h1>${escape(project.title)}</h1>
      <p>${escape(project.summary)}</p>
      <p>${escape(project.note)}</p>
      <p>${project.links.map(link).join(' · ')}</p>`,
  });
}

const files = {
  'index.html': homepage(),
  '404.html': layout({
    title: 'Page not found | ' + site.name,
    description: 'This page could not be found.',
    body: '<h1>Page not found</h1><p><a href="/">Yoni Rechtman</a></p>',
  }),
  'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...projects.map(projectPath)].map((path) => `  <url><loc>${escape(absolute(path))}</loc></url>`).join('\n')}
</urlset>
`,
};

for (const project of projects) files[projectPath(project).slice(1) + 'index.html'] = projectPage(project);

await rm(output, { recursive: true, force: true });
await cp(new URL('./public/', import.meta.url), output, { recursive: true });
await Promise.all(Object.entries(files).map(async ([path, contents]) => {
  const target = new URL(path, output);
  await mkdir(new URL('./', target), { recursive: true });
  await writeFile(target, contents, 'utf8');
}));

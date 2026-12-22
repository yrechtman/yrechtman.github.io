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

function link({ label, url, ariaLabel }) {
  const accessibleLabel = ariaLabel ? ` aria-label="${escape(ariaLabel)}"` : '';
  return `<a href="${escape(url)}"${accessibleLabel}>${escape(label)}</a>`;
}

function layout({ title, description, path, jsonLd, body, footer = '' }) {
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
    </main>${footer}
</body>
</html>
`;
}

function projectEntry({ title, summary, marginNote: note }, { url, action, id }) {
  const anchor = id ? ` id="${escape(id)}"` : '';
  const noteText = note?.quoted
    ? `<blockquote><p>“${escape(note.text)}”</p></blockquote>`
    : note && `<p>${escape(note.text)}</p>`;

  return `<li class="project"${anchor}>
            <div>
              <h3>${link({ label: title, url })}</h3>
              <p>${escape(summary)}</p>
              <p class="project-action">${link(action)}</p>
            </div>${note ? `
            <div class="margin-note">
              ${noteText}${note.source ? `
              <p class="note-source">${link(note.source)}</p>` : ''}
            </div>` : ''}
          </li>`;
}

function homepage() {
  const elsewhere = [{ label: '99% Derisible', url: site.newsletter }, ...site.profiles];
  const entries = [
    ...projects.map((project) => projectEntry(project, {
      url: projectPath(project),
      action: project.links[0],
    })),
    ...decks.map((deck, index) => projectEntry(deck, {
      url: deck.article,
      action: { label: 'Read the deck', url: deck.deck, ariaLabel: 'Read the deck for ' + deck.title },
      id: index === 0 ? 'decks' : undefined,
    })),
  ];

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
      <header class="intro" id="about">
        <h1>${escape(site.name)}</h1>
        <p>I’m a partner at ${link({ label: 'Slow Ventures', url: site.slow })}.</p>
      </header>
      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Things I made</h2>
        <ul class="project-list">
          ${entries.join('\n          ')}
        </ul>
      </section>`,
    footer: `
    <footer class="site-footer" id="writing">
      <nav aria-label="Elsewhere">
        <ul>
          ${elsewhere.map((destination) => `<li>${link(destination)}</li>`).join('\n          ')}
        </ul>
      </nav>
    </footer>`,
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
      <p class="back-link"><a href="/#projects">Yoni Rechtman</a></p>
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

import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { projects, site, writing } from './content.mjs';

const origin = new URL(process.env.SITE_ORIGIN || site.origin).origin;
const output = new URL('./dist/', import.meta.url);
const personId = origin + '/#person';
const siteId = origin + '/#website';
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const absolute = (path) => new URL(path, origin).href;
const projectPath = (project) => '/projects/' + project.slug + '/';

function link({ label, url }, className) {
  const css = className ? ' class="' + escape(className) + '"' : '';
  return `<a${css} href="${escape(url)}">${escape(label)}</a>`;
}

function layout({ title, description, path, image, imageAlt, jsonLd, body }) {
  const canonical = path ? `<link rel="canonical" href="${escape(absolute(path))}">` : '';
  const sharing = path ? `
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${escape(site.name)}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:url" content="${escape(absolute(path))}">
    <meta property="og:image" content="${escape(absolute(image || '/assets/social.png'))}">
    <meta property="og:image:alt" content="${escape(imageAlt || 'Yoni Rechtman, projects and writing')}">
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
    <meta name="theme-color" content="#eeeafb">
    ${canonical}${sharing}
    <link rel="icon" href="/assets/favicon.png" type="image/png">
    <link rel="preload" href="/assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/styles.css">
    ${json}
</head>
<body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="monogram" href="/" aria-label="Yoni Rechtman home">yr<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="/#projects">Projects</a>
          <a href="/#writing">Writing</a>
          <a href="/#about">About</a>
        </nav>
      </div>
    </header>
    <main id="main">${body}</main>
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <a href="/">Yoni Rechtman</a>
        <nav aria-label="Find Yoni elsewhere">${site.profiles.map((profile) => link(profile)).join(' ')}</nav>
      </div>
    </footer>
</body>
</html>
`;
}

function homepage() {
  const [featured, ...otherProjects] = projects;
  return layout({
    title: 'Yoni Rechtman — Projects, Writing & About',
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
      <section class="hero" aria-labelledby="name">
        <div class="wrap hero-inner">
          <h1 id="name">Yoni <em>Rechtman</em></h1>
          <p>I’m a partner at <a href="${site.slow}">Slow Ventures</a> and I write <a href="${site.newsletter}">99% Derisible</a>. Here’s what I make on the side.</p>
        </div>
      </section>
      <section class="wrap projects" id="projects" aria-labelledby="projects-title">
        <div class="section-heading">
          <h2 id="projects-title">Projects</h2>
        </div>
        <article class="featured">
          <a class="featured-art" href="${projectPath(featured)}" aria-label="About Only Four Jobs">
            <img src="${featured.image}" alt="" width="1200" height="630" fetchpriority="high">
          </a>
          <div class="featured-copy">
            <p class="label">${escape(featured.kind)}</p>
            <h3><a href="${projectPath(featured)}">${escape(featured.title)}</a></h3>
            <p>${escape(featured.summary)}</p>
            <div class="actions">
              ${link(featured.links[0], 'button')}
              ${link(featured.links[1], 'text-link')}
            </div>
          </div>
        </article>
        <ul class="project-list">
          ${otherProjects.map((project) => `
          <li>
            <a class="project-row" href="${projectPath(project)}">
              <h3>${escape(project.title)}</h3>
              <p>${escape(project.summary)}</p>
              <span>${escape(project.kind)}</span>
            </a>
          </li>`).join('')}
        </ul>
      </section>
      <section class="writing" id="writing" aria-labelledby="writing-title">
        <div class="wrap writing-inner">
          <div class="writing-intro">
            <h2 id="writing-title">99% <em>Derisible</em></h2>
            <p>My weekly newsletter about startups, investing, and the things I’m trying to figure out.</p>
            <a class="button" href="${site.newsletter}">Read on Substack</a>
          </div>
          <ul class="writing-list">
            ${writing.map((post) => `
            <li>
              <a href="${escape(post.url)}">
                <strong>${escape(post.title)}</strong>
                <span>${escape(post.note)}</span>
              </a>
            </li>`).join('')}
          </ul>
        </div>
      </section>
      <section class="wrap about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <div>
          <p>I invest in seed and pre-seed companies at <a href="${site.slow}">Slow Ventures</a>. Before Slow, I was at Tusk Ventures. I’ve been writing online since around 2015.</p>
          <p>If you’re building something, <a href="${site.newsletter}about">my Substack About page</a> is a good place to see what I look for and how I work with founders.</p>
        </div>
      </section>`,
  });
}

function projectPage(project) {
  const path = projectPath(project);
  return layout({
    title: project.title + ' — Yoni Rechtman',
    description: project.summary,
    path,
    image: project.image,
    imageAlt: project.imageAlt,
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
      <article class="detail">
        <div class="detail-hero">
          <div class="wrap detail-inner">
            <a class="text-link detail-back" href="/#projects">All projects</a>
            <p class="label">${escape(project.kind)}</p>
            <h1>${escape(project.title)}</h1>
            <p class="detail-summary">${escape(project.summary)}</p>
            <div class="actions">${project.links.map((item, i) => link(item, i === 0 ? 'button' : 'text-link')).join(' ')}</div>
          </div>
        </div>
        <div class="wrap detail-content">
          ${project.image ? `<img src="${escape(project.image)}" alt="${escape(project.imageAlt)}" width="1200" height="630">` : ''}
          <div class="prose">${project.notes.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}</div>
        </div>
      </article>`,
  });
}

const notFound = layout({
  title: 'Page not found — Yoni Rechtman',
  description: 'This page could not be found.',
  body: `<div class="wrap detail-inner missing">
    <h1>Page not found</h1>
    <p><a class="button" href="/">Back to the homepage</a></p>
  </div>`,
});

const files = {
  'index.html': homepage(),
  '404.html': notFound,
  'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...projects.map(projectPath)].map((path) => `  <url><loc>${escape(absolute(path))}</loc></url>`).join('\n')}
</urlset>
`,
};

for (const project of projects) files[join(projectPath(project).slice(1), 'index.html')] = projectPage(project);

await rm(output, { recursive: true, force: true });
await cp(new URL('./public/', import.meta.url), output, { recursive: true });
await Promise.all(Object.entries(files).map(async ([path, contents]) => {
  const target = new URL(path, output);
  await mkdir(new URL('./', target), { recursive: true });
  await writeFile(target, contents, 'utf8');
}));

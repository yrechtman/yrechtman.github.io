# Yoni Rechtman’s personal site

The site collects public projects, links to 99% Derisible and thesis decks, and a short bio. GitHub Pages builds the static HTML from `main`. [Yoni’s site](https://yoni.fyi/) serves that build through Nginx.

## Edit and preview

Edit `content.mjs` to change projects, deck links, or profile details. Each project has a `/projects/<slug>/` page. Styles and assets are in `public/`. The build generates HTML, search metadata, `robots.txt`, and `sitemap.xml` without browser JavaScript or runtime dependencies.

With Node 22 or later installed, run:

```sh
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Add a self-contained static demo under `public/` if it should run on this site. Link out to applications with their own backend or deployment.

## Hosting and discovery

- [The Nginx virtual host](https://github.com/yrechtman/ask-yoni/blob/main/scripts/nginx-ask-yoni.conf) proxies web traffic to the Pages origin and serves `/mcp` directly from Ask Yoni for existing clients. New clients use [askyoni.fyi/mcp](https://askyoni.fyi/mcp).
- The canonical origin in `content.mjs` is `https://yoni.fyi`. Set `SITE_ORIGIN` only when building for a different public origin. Keep the GitHub Pages origin at `yrechtman.github.io` so it can serve as the reverse proxy upstream.
- Submit the [sitemap](https://yoni.fyi/sitemap.xml) to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/about). Check that the homepage is indexed and review impressions for the full name.
- In [Substack’s navigation settings](https://support.substack.com/hc/en-us/articles/20512194655892-How-do-I-organize-the-navigation-bar-on-my-Substack-publication), use a **Projects** item pointing to the personal homepage. Use the same URL on GitHub and LinkedIn.

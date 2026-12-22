# Yoni Rechtman’s personal site

The site collects public projects, selected writing from 99% Derisible, and a short bio. GitHub Pages publishes the static HTML from `main` to [yrechtman.github.io](https://yrechtman.github.io/).

## Edit and preview

Edit `content.mjs` to add a project or change copy and links. Each project has a permanent `/projects/<slug>/` page, and the first project appears in the feature. Styles and assets are in `public/`. The build generates HTML, search metadata, `robots.txt`, and `sitemap.xml` without browser JavaScript or runtime dependencies.

With Node 22 or later installed, run:

```sh
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Add a self-contained static demo under `public/` if it should run on this site. Link out to applications with their own backend or deployment.

## Custom domain and discovery

- For a separate domain, [verify it with GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), then [configure DNS and HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). The workflow uses the configured Pages origin for canonical URLs. For an origin served by a separate host, set `SITE_ORIGIN` at build time.
- If serving the portfolio at `yoni.fyi`, preserve the live Ask Yoni MCP endpoint at `/mcp`. Its [nginx configuration](https://github.com/yrechtman/ask-yoni/blob/main/scripts/nginx-ask-yoni.conf) handles that route separately.
- On the final domain, confirm the homepage, project pages, `robots.txt`, and `sitemap.xml` serve the same origin. Submit the sitemap to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/about). Check that the homepage is indexed and review impressions for the full name.
- In [Substack’s navigation settings](https://support.substack.com/hc/en-us/articles/20512194655892-How-do-I-organize-the-navigation-bar-on-my-Substack-publication), add a **Projects** item pointing to the final homepage. Use the same URL on GitHub and LinkedIn.

The Only Four Jobs image is the game’s [published share artwork](https://onlyfourjobs.com/). The font licenses are included next to the font files.

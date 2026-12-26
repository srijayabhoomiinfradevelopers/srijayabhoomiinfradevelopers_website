import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderSeo, seoPages, siteOrigin, socialImagePath } from '../src/config/seo.js';

export default function seoPlugin() {
  return {
    name: 'site-seo',
    enforce: 'post',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        const path = url.pathname.replace(/\/+$/, '') || '/';
        if (path !== '/' && Object.hasOwn(seoPages, path)) {
          req.url = `${path}/index.html${url.search}`;
        } else if (!Object.hasOwn(seoPages, path) && !path.split('/').pop().includes('.')) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(readFileSync(resolve(server.config.root, server.config.build.outDir, '404.html')));
          return;
        }
        next();
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return html.replace('<!-- site-seo -->', renderSeo(context.path || '/'));
      },
    },
    generateBundle(_options, bundle) {
      const html = bundle['index.html'].source;
      // Replace only our metadata; preserve Vite's built script and stylesheet URLs.
      const template = html.replace(/<title data-site-seo>[\s\S]*?<\/title>|<meta data-site-seo[^>]*>|<link data-site-seo[^>]*>|<script data-site-seo[\s\S]*?<\/script>/g, '');
      for (const path of [...Object.keys(seoPages), '/404']) {
        const source = template.replace('</head>', `${renderSeo(path)}\n</head>`);
        if (path === '/') bundle['index.html'].source = source;
        else this.emitFile({ type: 'asset', fileName: path === '/404' ? '404.html' : `${path.slice(1)}/index.html`, source });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + Object.keys(seoPages).map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n') + '\n</urlset>\n' });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n` });
      this.emitFile({ type: 'asset', fileName: socialImagePath.slice(1), source: readFileSync(new URL('../src/assets/images/office/reception-sign.jpg', import.meta.url)) });
    },
  };
}

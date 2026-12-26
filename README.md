# Sri Jaya Bhoomi Infra and Developers (Vihanga)

React + Vite frontend for Sri Jaya Bhoomi Infra and Developers' Mancherial-area plotted developments (**Luxettipet**, **Mandamarri**, and **Bhimaram**).

## Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Create production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

## Routes

- `/` — Home
- `/about` — About Us
- `/venture` — Our Ventures (`#luxettipet`, `#mandamarri`, `#bhimaram` hash anchors)
- `/contact` — Contact & Enquiry Form (supports `?venture=<slug>` preselection)

## Static Hosting & SPA Fallback

The build generates `index.html`, `about/index.html`, `venture/index.html`, and `contact/index.html`, each with its own metadata for crawlers and social previews. Configure the host to serve those files for their clean routes **before** any fallback. Do not rewrite every request to the home page. Serve `404.html` with HTTP status 404 for unknown paths. Page bodies still render through React; this is static metadata generation, not full content prerendering.

## SEO configuration and launch

`src/config/seo.js` is the shared source for page metadata, canonicals, Open Graph/Twitter cards, and JSON-LD. Business information comes from `src/config/site.js`. The build also emits `sitemap.xml`, `robots.txt`, and a social preview using the existing office reception photograph. Client navigation updates the same metadata. Query strings and venture hash anchors canonicalize to the containing page.

The intended origin is `https://srijayabhoomiinfraanddevelopers.in`; purchase is pending. Nothing in this setup purchases the domain, deploys the site, or submits it to search engines. Before launch, acquire the domain, configure HTTPS, redirect alternate hosts and trailing-slash variants to the canonical URLs, and verify that clean routes serve their own generated HTML. Keep any public staging site access-controlled or apply a host-level `X-Robots-Tag: noindex` header.

The Organization schema uses only the business name, description, address, phone, email, and social links already displayed on the site. Opening days, coordinates, prices, ratings, and approval claims are intentionally absent because they are not confirmed. Validate the live URLs in Schema.org Validator and Google Search Console after launch, then submit the sitemap.

Run `npm run check:seo` after building to verify generated metadata, schema, canonical URLs, sitemap coverage, and preview asset output.

## Google Forms integration

The home and contact pages both render `src/pages/Contact/EnquiryForm.jsx`, sharing fields, validation, and the confirmation message.

Both submit through `sendEnquiryToGoogle` in `src/config/enquiryForm.js` to the same Google Form and its linked response sheet. That configuration owns the endpoint, field IDs, and option mappings. Preferred visit dates are included in additional notes. The cross-origin Google response cannot be inspected by the browser; a loaded response is not independent verification that a row was stored in the sheet.

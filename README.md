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

The intended origin is `https://srijayabhoomiinfradevelopers.in`; purchase is pending. Nothing in this setup purchases the domain, deploys the site, or submits it to search engines. Before launch, acquire the domain, configure HTTPS, redirect alternate hosts and trailing-slash variants to the canonical URLs, and verify that clean routes serve their own generated HTML. Keep any public staging site access-controlled or apply a host-level `X-Robots-Tag: noindex` header.

The Organization schema uses only the business name, description, address, phone, email, and social links already displayed on the site. Opening days, coordinates, prices, ratings, and approval claims are intentionally absent because they are not confirmed. Validate the live URLs in Schema.org Validator and Google Search Console after launch, then submit the sitemap.

Run `npm run check:seo` after building to verify generated metadata, schema, canonical URLs, sitemap coverage, and preview asset output.

## Pending Google Forms Integration

Online enquiry submission is intentionally deferred in Phase 1:

- `src/pages/Contact/EnquiryForm.jsx` validates inputs client-side, prevents network requests and data storage, preserves user input, and displays a notice that online enquiries are not available yet.
- The `handleSubmit` function in `EnquiryForm.jsx` is the single integration entry point for wiring the future Google Forms → Google Sheets endpoint and field IDs.

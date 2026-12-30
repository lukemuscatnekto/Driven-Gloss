# DrivenGloss Detailing

This is the review build for the existing DrivenGloss Vite site. Mobile service covers all of Malta and indoor work in Mosta is by appointment. No public scheduling, CRM access, automated confirmation or payment flow is included.

## Development

Use Node.js 24 and run the following from the project root.

```bash
npm ci
npm test
npm run lint
npm run build
npm run preview
```

For hot reload run `npm run dev`. Use the complete build for search metadata and static output. Vercel uses the Vite preset, build command `npm run build` and output directory `dist`. Keep the existing domain, redirects and verification. Obtain owner approval before promoting any preview.

## Content

- `src/constants.ts` holds contact links, operational details and the editable rain advisory. Set WEATHER.active to true for a rain notice.
- `src/pricing.ts` defines packages, durations, paint care, extras and exclusion logic. A change to fees should also be checked against the hero, FAQs and service guides.
- `src/components/QuoteForm.tsx` prepares a WhatsApp draft in the browser. The service and appointment links use /#book- followed by the catalogue ID or the mobile or garage preference.
- `src/guides.ts` and `src/components/Guide.tsx` supply the eight permanent service routes. `src/prerender.tsx` and `scripts/prerender.mjs` generate their HTML, the homepage, policy page, 404, sitemap and schema. The generated sitemap replaces the development copy.
- `src/gallery.ts` defines genuine comparisons and filter categories. Use a same-angle WebP pair in `public/gallery` with permission and blurred plates. Use toggle mode for different viewpoints. Only add the paint categories to verified jobs.
- `src/reviews.ts` accepts a verified Google rating, count, date and attributed reviews with source links. Leave them empty until verified. The Stampet QR code in `public/rewards-qr.svg` and registration URL must match.
- `src/components/Policies.tsx` contains drafts for owner and professional review. Confirm the controller, data retention and third-party processing details before release.

## Measurement

Optional Google Analytics and Meta Pixel loading is limited to the canonical production hostname following separate consent. The review build does not send preview traffic. Do not set public environment variables containing credentials. Verify vendor settings for enhanced measurement, automatic advanced matching and automatic event detection before release. The site uses service selections and handoffs as distinct events. Neither represents a sent WhatsApp message, confirmed booking or sale.

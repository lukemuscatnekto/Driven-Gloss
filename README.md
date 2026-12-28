# Driven Gloss website

Driven Gloss provides mobile detailing across Malta, based in Mosta. Appointments take place at the customer’s location. The homepage uses React, TypeScript, Vite and Tailwind CSS. The four service guides are static HTML in `public/` and retain their existing URLs.

## Mobile bookings

All package and service booking links lead to the homepage form at `/#book` or `/#book-<service id>`. The choices are in `src/constants.ts` and `src/pricing.ts`. Customer details go into a WhatsApp draft only on form submission. The customer sends the message, then Driven Gloss confirms availability, location and price. No appointment is automatically created.

## Production

Run `npm ci`, `npm run lint`, `npm run build` and `npm run preview`. The build also renders the homepage to HTML for search engines, then React hydrates it in the browser. Use the complete build command on Vercel. When changing a price or contact, also check the four service guides and structured data in `index.html`.

## Running it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Phone, WhatsApp, Instagram, Facebook links | `src/constants.ts` |
| Packages and prices | `src/pricing.ts` |
| Before & after gallery content | `src/gallery.ts` |
| Google reviews content | `src/reviews.ts` |
| Page sections (in display order) | `src/App.tsx` |
| Colours, fonts, shared styles | `src/index.css` |
| Search / social preview text | `index.html` |

## Placeholders never go live

Gallery items and reviews marked `placeholder: true` are shown only while
developing (`npm run dev`). On the live site they are hidden, and a section
with nothing real in it (plus its menu link) is not shown at all. To see
placeholders in a production build: `VITE_SHOW_PLACEHOLDERS=true npm run build`.

## Adding a before & after project

1. Copy the photos or video into `public/gallery/`
   (see `public/gallery/README.md` for sizes and formats).
2. Open `src/gallery.ts` and add an entry to `GALLERY_ITEMS`. Copy one of the
   commented examples in that file.
   - `type: 'compare'` — a before photo and an after photo. Add
     `orientation: 'portrait'` for upright phone photos. By default visitors
     drag a slider across the photo, which needs both photos taken from the
     same spot. If they were taken from different angles, add `mode: 'toggle'`
     so visitors tap Before / After instead.
   - `type: 'video'` — a video with playback controls. Set
     `orientation: 'portrait'` for vertical phone footage.
3. Delete the placeholder entries once real ones exist.

Items appear on the page in the order they are listed.

## Adding Google reviews

Open `src/reviews.ts`.

1. Set `GOOGLE_REVIEWS_URL` to the Driven Gloss Google reviews link. This
   switches on the "Read All Reviews on Google" button.
2. Add each review to `REVIEWS`, copied exactly from Google: name, star
   rating and text. Do not edit or invent reviews.
3. Optionally set `GOOGLE_RATING` to the overall rating and review count
   shown on Google.
4. Delete the placeholder entries.

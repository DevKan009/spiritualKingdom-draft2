# Rebrand plan: Divine Hindu → Spiritual Kingdom

Scope: logo, icon and brand name. Colours, fonts, layout and catalogue stay as they are.
From the brand guidelines we take only the logo and submark files, plus the rules for using them.
Status: plan only. No site files have been changed.

## 1. Logo files

Take the images embedded in the guidelines PDF (transparent PNG) and save them in `assets/img/brand/`.
Do not redraw or retype them (a guideline rule).

| New file | Source size | Use |
|---|---|---|
| `sk-lockup-ink.png` | 1130×261 | light backgrounds |
| `sk-lockup-ivory.png` | 1130×261 | dark backgrounds |
| `sk-mark-ink.png` | 240×261 | submark, light backgrounds |
| `sk-mark-ivory.png` | 240×261 | submark, dark backgrounds |
| `sk-icon-192.png`, `sk-icon-180.png`, `sk-icon-32.png` | generated | ivory submark centred on an Ink square |

If the brand owner has SVG masters, use those instead.

Rules: lockup at least 140px wide, submark at least 24px, clear space equal to the head ring, never stretched.

## 2. Logo and icon slots

| Slot | Where | Now | Change to |
|---|---|---|---|
| Header | `js/data.js:17`, `js/render.js:48` | `divineHinduLogo` | ivory lockup at the top of the page, ink lockup once scrolled |
| Mobile drawer (dark head) | `js/data.js:245` | `favicon2` | ivory submark |
| Testimonials (light) | `js/data.js:7235` | `PDP_DESIGNS` (dH monogram) | ink submark |
| Footer (dark) | `js/data.js:7391`, `js/render.js:401` | `footerLogo` | ivory lockup |
| "Services" icon, nav and drawer | `js/data.js:235`, `:484` | `dh-services-icon` (DH mark) | bare submark with `object-fit: contain`, at least 24px (the drawer currently crops it to a 30px circle) |
| Favicon and touch icon | `index.html` | none | add `<link rel="icon">` and `apple-touch-icon` |

**Off-guideline point.** The header and footer are maroon/red, and ivory on red is not one of the six approved logo versions. It stays off-guideline unless those two backgrounds change (for example to Ink, the approved reversed version).

Code changes this needs:
- **Header colour swap.** `css/styles.css:662` and `:797` turn the logo pure white with a filter. Replace the filter with an ivory/ink file swap driven by `data-tone`.
- **Sizes.** Update the `width`/`height` attributes (180×54 header, 260×117 footer). The new lockup is about 4.33:1.
- **Header height.** About 34px on mobile (147px wide) and 40px on desktop (173px wide). Check the rules at `css/styles.css:73, 158, 587, 705, 835, 837`.

`PDP_DESIGNS_89` is a generic flame icon, not a logo. It stays.

## 3. Brand name text

Edit by hand. Do not run a global find-and-replace.

**Swap "Divine Hindu" for "Spiritual Kingdom"**
- `index.html`: `<title>` and meta description
- `js/render.js`: the four `alt="Divine Hindu"` attributes (lines 48, 82, 353, 401)
- `js/data.js`: hidden H1 (line 2), the "Explore", "Journey" and "Why Choose" headings, FAQ answers, the SEO text block (line 7366)
- `js/app.js:299`: "Shop on divinehindu.in"

Where a sentence states a fact about the company (history, certification, services), it needs confirmation before it carries the new name. See section 4.

**"Divine" phrases to consider renaming:** "Namaskar Divine Parivaar" (drawer title), "Divine Picks", "Divine Days Sale", "Divine Rakhi" (the last two are also printed in images).

**Links (needs your decision).** `SITE` (`js/render.js:4`, `js/app.js:6`) builds the product, collection and search links. Product and collection paths copied from Divine Hindu are unlikely to exist on spiritualkingdom.in, and leaving them sends visitors to Divine Hindu. Option: send product and collection links to `https://spiritualkingdom.in/collections/all`, search to `/search`, contact to `/pages/contact`, and fix the absolute `divinehindu.in` links in `js/data.js`.

**Product titles.** 15 title entries start with "Divine Hindu", and the mega-menu HTML (`js/data.js:7747`) repeats them. Proposed: drop the prefix.

**Leave alone.** Image filenames, `dh-*` CSS classes and IDs, `window.DH`. Visitors don't read these as branding.

## 4. Divine Hindu facts that must not be renamed

These describe another business. Each needs real Spiritual Kingdom content or removal before the site goes public.

| Item | Where | What Spiritual Kingdom's site provides |
|---|---|---|
| Company name, GST, CIN | footer `legal` | none found |
| Gurugram and Bengaluru addresses | footer paragraphs | 528 Sheetal Sppartment (as spelled there), Khatiwala Tank, Indore 452014 |
| Emails | footer, FAQ | spiritualkingdomglobal@gmail.com |
| WhatsApp number | footer | phone +91-7869059464 (WhatsApp not confirmed) |
| Instagram, Facebook, YouTube | footer | instagram.com/spiritual.kingdom, facebook.com/spiritualkingdomindia, no YouTube found |
| Copyright line | footer | © Spiritual Kingdom |
| Forbes DGEMS claim, "In News" press logos | footer, press section | none found |
| "10 Lakh+" banner, team and award photos | testimonials, journey | none found |
| Customer reviews | testimonials | none taken |

## 5. Branding printed inside images

A text edit cannot fix these. Each needs a new image or removal.
- Footer village art (`Group_1321314665`): Divine Hindu signboards and boxes
- Incense sticks packaging shots (`Frame2147232915`–`2918`, `Frame_2147232917`–`2931`)
- Karungali photo with a branded box and `divinehindu.in` (`DH-CO-036_3`)
- "10 Lakh+" banner (`Upscale_and_keep_everything…`)
- A customer photo showing the branded card
- Campaign art such as "Divine Days Sale" and "Divine Rakhi"

This list comes from a thumbnail review, so do a full-size pass during the build.

## 6. Rights check

The site is a copy of divinehindu.in. Unless you have Divine Hindu's permission, their product photos, banners, illustrations and written copy also need replacing before publishing, not only the logo and name. Treat the current build as a private mock-up until then.

## 7. Order of work

1. Export the logo files and icons.
2. Swap the logo slots and favicon.
3. Edit the brand name text and links.
4. Apply your decisions on sections 4 and 5.
5. Verify: search for `Divine Hindu|divinehindu` (only filenames and identifiers may remain), then screenshot at 1440px and 390px, with the header both unscrolled and scrolled, drawer and footer included.

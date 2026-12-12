# Plan: trim the site to the 24-product catalog without making it look empty

Status: **built** (Dec 2026). Answers: A = own checkout (cart kept); B = prices taken from each product's Amazon.in listing; C = listing photos downloaded to `assets/img/products/` (brand-owned).

Built differently from the plan below:
- Product data lives in `js/products.js` (`window.SK_PRODUCTS`); `js/catalog.js` renders every card from it.
- #021's sheet link is dead and #023/#024 had none: they use the nearest REBUY listings (B0HTJTG7RD, B0B8W23N92, B08FHYHQHB). The tree listings have 350 beads, not 100 as in the sheet.
- The "Know your crystal" strip became the Crystal tab inside Shop by What Matters (one-line meaning per stone). The Vastu placement guide is the "Place it right" rail (Pyrite Tortoise feature + 8 décor pieces with their placement).
- The reels section was removed: all 6 videos showed products we don't sell.
- Testimonials are real 5-star Amazon reviews (first names only); the summary shows the real Amazon average (4.1 from 3,800+ ratings).
- The hero keeps 2 slides (Rudraksha, crystal bracelets). The pyrite slide's image showed pyrite frames.
- Still open: the "Quality You Can Trust" section's videos are hotlinked from astrotalk.store, and the claims "Energised by top astrologers" and "Certified by Govt. labs" still need owner confirmation.
Source: `Product, Astrologer & Influencer Sheet - Spiritual Kingdom - Product List.csv` (rows #001–#024 are filled; #025–#030 are empty, so leave room to grow to 30).

## 0. What we actually sell

| Group | Products |
|---|---|
| **Crystal bracelets** (10) | #002 Ruby Chips · #003 Clear Quartz · #008 Money Magnet · #009 Dhanyog · #014 Money Magnet Kada · #016 Triple Protection Karungali Damru · #017 Black Metal Dhanyog · #019 Black Tourmaline Evil Eye ("6mm 32+1", needs a real name) · #020 Rose & Clear Quartz · #015 5 Mukhi Silver Capping |
| **Rudraksha** (3) | #004 5 Mukhi Mala · #015 5 Mukhi Silver Capping Bracelet · #018 5 Mukhi Bead |
| **Pyrite** (4) | #005 Pyrite Zibu · #007 Natural Raw Pyrite · #012 Pyrite Tortoise · #021 Pyrite Anklet |
| **Vastu & home décor** (8) | #001 Citrine Orgonite Pyramid · #005 Pyrite Zibu · #006 Green Jade Zibu · #007 Raw Pyrite · #010 Money Magnet Pyramid · #011 Money Magnet Tortoise · #012 Pyrite Tortoise · #013 Rose Quartz Sphere |
| **Crystal trees** (3) | #022 7 Chakra Tree · #023 Black Tourmaline Tree · #024 Citrine Tree |
| **Anklet** (1) | #021 Pyrite Anklet |

Groups overlap on purpose: one product can sit in two groups. That makes 24 SKUs fill six collections.

**Purpose map: proposed, needs owner sign-off.** It comes from keywords in each product's "Product Info" text. The "Use Cases" column is filled for only #001, #003, #004 and #005.
- **Wealth** (13): 001, 005, 006, 007, 008, 009, 010, 011, 012, 014, 017, 021, 024 (info text says wealth / prosperity / abundance / money)
- **Love & harmony** (2): 013, 020. Thin, so merge with Peace as one tile
- **Protection** (4–5): 016, 019, 023 (+ 007, 012, 021, which mention protection)
- **Peace & meditation** (6): 003, 004, 015, 018, 022, 013
- **Confidence & vitality** (1): 002 Ruby. Too thin for a tile; Ruby lives under Crystals only
- **Vastu / home & office**: 001, 005, 006, 010, 011, 012, 013, 022–024
- **Gifting**: the sheet tags only 001, 003, 004 and the info text mentions gifting for 017, 020 and 022. Not a tile unless the owner names more gift picks

**Crystals we stock (7):** Pyrite, Citrine, Rose Quartz, Clear Quartz, Black Tourmaline, Ruby, Green Jade.
**Sacred materials (not crystals):** Rudraksha (seed), Karungali (ebony wood, one product only). Keep these out of any "crystal" label, and call that tab **"By material"** instead.

**Not in the catalog:** pujas and temple bookings, astrologer chat, Kundli reports, Vedic calculators, zodiac/rashi products, idols and murtis, Karungali malas, Tulsi/Chandan/Navratna malas, yantras, pyrite frames, gemstones (Rashi Ratna), rings, necklaces, pendants, 925 silver, perfumes, coins, combos, puja essentials.

---

## 1. Remove

### 1.1 Head (`index.html`)
- `<title>` "Rudraksha, Karungali Malas & Online Puja": rewrite (e.g. "Crystal Bracelets, Rudraksha, Pyrite & Vastu Décor | Spiritual Kingdom").
- Meta description that mentions "online puja bookings": rewrite.
- The hidden `<h1 class="sr">` in `index.html` already reads "spiritual and healing products", so it can stay. `DH.h1` isn't rendered (§1.6).

### 1.2 Header (`js/data.js → DH.header`, rendered by `render.js`/`app.js`)
| Part | Remove | Keep / replace with |
|---|---|---|
| Announce bar | "Temple pujas in your name and gotra" | One confirmed promise (see open question F) |
| Search placeholder words | Puja booking, Tulsi mala, Shri Yantra, Ganesh idol, Karungali mala, Pyrite frame | Money Magnet bracelet, Rudraksha, Pyrite tortoise, Crystal tree, Rose quartz |
| Desktop nav | **Pujas (Book)**, Karungali, Jewellery, Mala, Stones, Daily Essentials, Idols, **Services** | Shop All · Bracelets · Rudraksha · Pyrite · Vastu & Décor · Crystal Trees |
| Mega menus `art.a20–a28` | All nine (they list 100+ products we don't sell, plus puja/app/astrologer services) | **One "Shop" mega menu** with a column per group (Bracelets · Rudraksha · Pyrite · Vastu & Décor · Crystal Trees) holding all 24 products + 1 image tile. Separate menus would leave Rudraksha and Trees with 3 links each, which looks empty. The other nav items link straight to their filtered grid |
| Mobile tabs | Pujas, Festivals, Mala, Jewellery, Idols, Essentials, Combos, New Arrivals, Karungali, Stones | All · Bracelets · Rudraksha · Pyrite · Vastu · Trees |
| Drawer | Every category/sub that isn't ours, "Build Your Own Combo", "🧮 Vedic Calculators" | The 5 groups with real product subs, plus "Shop by purpose" |
| "Cow Shelter / Donation" (header row + drawer) | Remove unless it is a real programme (open question G) | — |

### 1.3 Hero (`DH.hero.slides`)
- Remove **"Book a puja"** slide (temple pujas image).
- Remove **"Shop Karungali"** slide (we only have one Karungali-bead bracelet).
- Keep **Crystal bracelets** ("Energy In Every Bead", `Frame_2147233431`): it shows plain crystal bracelets, which fits.
- Keep **Rudraksha** (`Frame_2147233429`) with care: the image shows a 5 Mukhi bead, malas and a Rudraksha kada. Fine as a category image.
- **Replace the Pyrite slide image** (`Frame_2147233432`, "Stone of Wealth Energy"). It shows three **pyrite frames** (7 horses, Shiva, Lakshmi), which we don't sell. Keep the headline and swap in a photo of the pyrite tortoise, Zibu or raw pyrite.
- Add a fourth: **Money Magnet / Vastu** (new image needed; until then, 3 slides).
- Remove the matching `ambi` images, and fix the alt texts that mention "pyrite frames" and "rashi bracelets".

### 1.4 Body (`index.html`, static HTML, lines 25–38)
| Section | Action |
|---|---|
| Category strip `nav.cats` (23 tiles, hotlinked from astrotalk CDN) | Remove: Men/Women Store, Crystal Perfumes, Kundli Reports, Zodiac, Mulank, Gemstone consultation, Gemstones, Frames, Siddh range, Murtis, Pendants, Yantras, Divine Wear, Blogs, Karungali. Replace with 8 tiles (§2) |
| Bestsellers (`best-h`), 20 cards | Remove every card; tabs "Zodiac Bracelets" and "Karungali" go |
| Shop by What Matters (`sb-h`) | Remove **Planet** and **Shop by Rashi** tabs; Purpose and Crystal tabs remain but get rebuilt (§2) |
| **Payday Sale / Free Raw Selenite Plate** band (`cb-h`) | Remove. We don't sell Selenite and there's no offer in the sheet |
| **Newly Launched** (`new-h`): copper coins, ₹1.7 lakh mala, 2026 combos | Remove |
| Testimonials (`t-h`) | Remove reviews that name products we don't sell (Leo bracelet, Pyrite Sun Ring, etc.) and the "4.9 from 429,320 reviews" line unless the user confirms it |
| All products (`all-h`), 50 cards | Remove all; chips "Karungali, Murti, Combos" go; "Showing 16 of 50" becomes computed |
| About / FAQ / SEO | Remove Karungali Mala, Zodiac, Yantra and puja copy; remove "200+ products across 8 categories" (false now) |

### 1.5 Footer (`DH.footer`, `DH.usp`) and bottom nav
- Footer paragraph: drop "puja essentials, idols, malas, gemstones and spiritual jewellery" wording.
- Columns: drop links for Karungali Mala, 7 Mukhi Rudraksha, Zodiac, Gemstones for Health, Tulsi Mala, Frames, Idols & Murti, Japa Mala, Combos, Necklaces, Rings, Stone/Zodiac Pendants, Hallmarked Silver, Talk to an Acharya, Android App, Festivals & Occasions, Build Your Own Combo, Cow Shelter.
- Rebuild as: **Shop by Purpose** (Wealth, Love, Protection, Peace, Vastu, Gifting) · **Collections** (the 5 groups + Best Sellers) · **Crystals** (the 9 stones) · **Policies** (keep) · **Help** (Support, FAQ, Contact).
- Bottom nav: replace **Pujas** and **Reports** with **Shop by Purpose** and **Vastu**.
- `DH.usp`: "Delivery across India / COD·UPI·Cards" are true only if we ship ourselves (open question A).

### 1.6 Dead data cleanup (optional, no visual change)
`data.js` is ~500 KB. A grep of `app.js`, `render.js` and `body.js` (dot access, bracket access, destructuring) found reads only of `header`, `hero`, `footer`, `usp`, `bottomNav`, `art`, plus `combo` inside the drawer. `h1` is **not** read; the page's `<h1>` is hard-coded in `index.html`. The other keys (`deals, picks, slots, festive, marquee, saleGrid, rashi, sliders, dharma, videos, pujaBlocks, press, banners, trust, impact, founder, journey, why, faq, seo, h1`) look like leftovers. Re-run that grep right before deleting.
Images: delete a file in `assets/img` only after grepping its filename across `index.html`, `css/` and `js/` and finding no hits. Never delete anything in `assets/img/brand/`.

---

## 2. Keep the page full: the new home page, top to bottom

Rule: **24 products, but never the same 6 cards three times.** Repetition makes a small store look smaller. Each product rail gets a different slice, and the gaps get filled with editorial content that this catalog naturally supports (placement, stone meaning, rituals).

| # | Section | Content | Why it isn't thin |
|---|---|---|---|
| 1 | Header + hero (3–4 slides) | §1.2–1.3 | unchanged layout |
| 2 | **Category strip**, 8 tiles | Bracelets (10) · Money Magnet (6) · Pyrite (4) · Vastu & Décor (8, incl. both Zibu) · Rudraksha (3) · Crystal Trees (3) · Rose & Clear Quartz (4) · Anklets (1 → "Pyrite Anklet" product tile) | 8 tiles fill one desktop row, as today. Tiles are about browsing, so 3-item tiles are fine here. Not fine are tabs or mega columns that show only 1–3 items |
| 3 | Marquee | Rewritten trust points (confirmed ones only) | unchanged |
| 4 | **Bestsellers**, 8 cards, tabs All / To wear / For home & Vastu | Pick 8: 4 wearables + 4 décor, none of them Money Magnet items (those go in row 7) | Each tab shows at least 4 cards. A Rudraksha tab would show 1–2, so it's not used |
| 5 | **Shop by What Matters** | Purpose tab: 5 tiles (Wealth, Protection, Peace & Love, Vastu for Home, Meditation). By-material tab: the 7 crystals + Rudraksha + Karungali. Each tile shows a product count | Two tabs, 14 tiles, no product cards repeated |
| 6 | Reels / "Loved by You" | Keep the section. **All 6 current videos must be replaced**: their frames show shells/conch, brass idols, Karungali malas, pyrite frames and a puja thali/bell, none of which we sell. Fill from the **Influencer** sheet (open question D). Until then, hide the section rather than show wrong products | Video carries the space |
| 7 | **Money Magnet collection band** (reuse the Payday Sale `cb-band` layout) | 6 products: 008, 009, 010, 011, 014, 017, with a short "How the Money Magnet set works together" intro | Replaces the deleted Selenite band 1:1 in size |
| 8 | Promise ("Quality You Can Trust") | Keep layout, confirm the four claims | unchanged |
| 9 | **New: Vastu placement guide** (replaces Newly Launched) | 4–6 cards: "Tortoise: entrance, facing in", "Pyramid: office desk / north-east", "Crystal tree: living room", "Zibu: wallet / locker", "Sphere: bedroom". Each card links to its product | Editorial; uses the "Home/Office Placement, Vastu" use-cases from the sheet. **Copy needs owner sign-off** (traditional-belief wording, no guarantees) |
| 10 | Testimonials | Real reviews for these 24 (Amazon reviews are a source, with permission) | unchanged layout |
| 11 | **New: Know your crystal** strip | 7 crystals (no Rudraksha/Karungali), one line each from the CSV "Product Info" + "Shop Pyrite (4) →" | Fills width; good for SEO |
| 12 | **All products** | 24 cards, page size 12 + "View more", chips = the 5 groups + Anklet, sort kept | Two pages instead of a half-empty grid |
| 13 | **New (optional): Astrologer-recommended** | 3–4 astrologer cards from the **Astrologer** sheet, each with "recommends: …" picks | Only if that sheet is meant for the site (open question D) |
| 14 | Founder | Keep | — |
| 15 | About · FAQ · SEO | Rewrite for crystals, Rudraksha, pyrite, Vastu. New FAQs: how to cleanse/charge crystals, where to place a pyrite tortoise, can I wear Rudraksha daily, how delivery works | Same length as today |

**Same height, less repetition:** the page goes from 12 body sections to 14, but three of the new ones are editorial and need no new SKUs. Bestsellers (8) and the Money Magnet band (6) should not share products, so no card appears more than twice on the page (once in a rail, once in All products).

**Product cards:** with no prices in the CSV (open question B), a card is image, name, stone/purpose tag, and the CTA. If prices come, keep the current price/MRP/discount row.

---

## 3. How to build it (once questions are answered)

1. **One source of truth.** Add `DH.products` to `data.js` from the CSV: `id, name, displayName, link, groups[], purposes[], stone, info, useCases, img, price?`. Today every body section is hand-written HTML in `index.html`, so the same product would otherwise be typed up to four times. Render bestsellers, the band, the purpose counts and the All grid from this list in `body.js`.
2. Header/nav/mega/drawer/footer/bottomNav rewrites in `data.js` (`art.a20–a28` replaced).
3. Hero slides trimmed.
4. Body sections per §2; reuse existing CSS components (`sec`, `cb-band`, `sb-sec`, `why`, `testi`, `all`). Only the placement guide and the crystal strip need new CSS, styled from existing tokens.
5. Copy rewrite: title, meta, About, FAQ, SEO, footer.
6. Dead data/asset cleanup (§1.6).
7. Check at 375 / 768 / 1280 px with `impeccable shot`; run `impeccable detect`.

Subagents (as offered): **Haiku** for step 1 (CSV → `DH.products`) and step 6 (find unused assets); **Sonnet** for steps 2 and 5 (rewrites). Layout work (step 4) stays in the main session.

---

## 4. Open questions (need answers before building)

- **A. Where does a customer buy?** Every link is `amazon.in` (#023 and #024 have none). Does "Add to cart" become "Buy on Amazon", or will the site have its own checkout? This decides the card CTA, the cart icon in the header, and the delivery/COD/returns/cashback claims.
- **B. Prices.** The CSV has none. Show prices (and MRP/discount), or no prices?
- **C. Product photos.** None in the sheet. Amazon listing images can't simply be copied. Do you have your own photos for all 24?
- **D. Astrologer & Influencer tabs.** The workbook has them, but I only have the Product tab. Should astrologers and influencer reels appear on the site (sections 6 and 13)?
- **E. Karungali.** Only one product (#016) uses Karungali. Drop Karungali from navigation entirely (my suggestion) or keep a small mention?
- **F. Trust claims.** Do these still hold: "Energised by top astrologers", "Certified by Govt. labs", "100% cashback on prepaid", "7-day returns", "4.9 from 429,320 reviews"?
- **G. Cow Shelter / Donation.** Real programme to keep, or remove?
- **I. Purpose map (§0).** Is it OK to group products by Wealth / Protection / Peace & Love / Vastu / Meditation as proposed? Which products count as gift picks?
- **H. Display names.** "6mm 32+1" → e.g. "Black Tourmaline Evil Eye Bracelet"? Also fix the "Caping" typo in #015.

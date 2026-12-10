# Plan: keep this site's header and footer, use the astrotalkcopy body (v2)

Status: **built** (uncommitted), with the suggested answers to decisions A–E. This revision changes what counts as the header (section 1). Section 0 describes the working tree before the build.

## 0. Working tree right now

Another session has already started building v1 of this plan. Those edits are uncommitted.

| File | State |
|---|---|
| `index.html` | Done per v1: two mounts, astrotalk body inside `<main id="main" class="sk-body">`, sprite, status region, fonts |
| `css/sk-body.css` | Done per v1: scoped, `.sk-hero`/`.sk-faq` renamed, `#app-header, #app-footer { display: contents }` |
| `js/render.js` | **Broken.** Line `document.getElementById('app-footer').innerHTML = ;` is a syntax error. The `hero()` function has been deleted |
| `js/app.js` | Body code removed and `window.SKCart` added. **The hero carousel code has been deleted** |
| `js/body.js` | Loaded by `index.html` but does not exist yet |

Stop that session before building v2. Otherwise both sessions will be writing the same files. v2 keeps most of its work and changes the points below.

## 1. What "header" now means

From your screenshot, everything above the scalloped gold edge belongs to the header:

1. Top bar: announcement and "Track Your Order"
2. Main row: logo, search with mic, Cow Shelter / Donation, account, cart
3. Category nav: Pujas (Book), Shop All, Karungali … Services, including the mega menus. On phones this is the tab row
4. **The hero scene**:
   - maroon backdrop with the mandala pattern and blurred ambient image
   - the banner carousel card ("Energy In Every Bead")
   - the gold CTA ("Shop crystal bracelets →")
   - the scalloped gold trim at the bottom
5. Mobile drawer (opened from the header's burger)

The header keeps floating dark over the hero and turns light once scrolled, as it does now. This settles v1's decision 6: no top padding on `main`, and no light tone from the start.

The astrotalk body starts directly below the scallop.

## 2. Changes compared with v1

### 2.1 Bring the hero back into the header mount (`js/render.js`)

Restore `hero()` from the last commit (`git show HEAD:js/render.js`, lines 93–109) unchanged, and render it straight after the header:

```js
document.getElementById('app-header').innerHTML =
  section('header', header(), 'shopify-section-group-header-group dh-sticky-header gnav-sticky', 'sections--28421127995699') +
  section('hero', hero());
```

- The hero must be the next sibling after the sticky header section. Its `margin-top: calc(-1 * var(--gnav-h))` (`styles.css:669`, `:805`) pulls it up under the floating header. `#app-header { display: contents }` is already in place, so sticky positioning still works.
- None of the hero's CSS depends on `#MainContent` or `.template-index`, so it works outside `main`.
- `D.hero` (`js/data.js:522`), the trim SVG `a29`, and the arrow art stay in `data.js`.
- Fix the broken footer line at the same time:

```js
document.getElementById('app-footer').innerHTML = footer() + bottomNav() + '<button id="dhb-bubble" type="button" aria-label="Chat with Pandit Ji">🪔</button>';
```

### 2.2 Bring the hero carousel code back (`js/app.js`)

Restore the hero block from the last commit (`git show HEAD:js/app.js`, lines 157–180): slide tracking, ambient image swap, CTA text and link sync, 4.5s autoplay, pause on hover. Put it straight after the header and drawer code.

### 2.3 Remove astrotalk's own hero carousel (body)

With this site's hero kept, the astrotalk carousel (`<section class="sk-hero">`, 12 offer slides) would be a second hero directly below the first. Remove:
- the section from `index.html`
- its `.sk-hero`, `.hero-vp`, `.hero-track`, `.slide` and dot rules from `sk-body.css`
- the hero carousel block from `body.js` (astrotalk `main.js` lines 38–69)

This is decision A below. If you'd rather keep it, it stays, and nothing else in this plan changes.

### 2.4 The seam under the scallop

The area under and around the scallop shows the page background, `#FFFAF1` (this site's cream). The body starts on astrotalk ivory `#efebe3`, so there would be a visible colour step just below the gold trim. Fix it in `sk-body.css` (not in this site's hero CSS), using one of:
- `body.template-index { background: var(--ivory); }` (the simplest; the footer has its own backgrounds)
- or `.sk-body` pulled up under the scallop with a matching negative margin

Check it at 1440px and 390px, because the scallop height differs (46px trim on mobile, 24px pattern on desktop).

### 2.5 The first body section under the hero

Without its carousel, the astrotalk body opens with the round category strip (`nav.cats`: Men Store, Women Store…). The hero's gold CTA overhangs the scallop by about 19px (`bottom: -19px` on mobile), so `nav.cats` needs enough top padding that the button doesn't cover the first row of circles. The strip also repeats the header's category nav. That is decision B.

## 3. Unchanged from v1

- Static body markup in `index.html` between `#app-header` and `#app-footer`.
- `css/sk-body.css` scoped under `.sk-body`, this site's `h1–h6` and `img` globals undone inside it, `.faq`/`.now` renamed. `.hero` is renamed too, or removed with 2.3.
- `.why-grid` sticky `top` and the promise-scroll math recalculated against `--gnav-pin` instead of 88px.
- One cart: astrotalk buttons use `data-sk-add` and call `window.SKCart.add()`, which updates the header badge, cart drawer and toast. Already added to `app.js`.
- `js/body.js` = astrotalk `main.js` without the announcement bar, menus, drawer, footer collapse, its own cart counter, and (per 2.3) its hero.
- Footer: USP strip, footer, bottom nav and the 🪔 bubble. Astrotalk's `.wa` chat button is dropped.

## 4. Decisions for you

| # | Question | My suggestion |
|---|---|---|
| A | Remove astrotalk's own hero carousel now that this site's hero stays? | Remove it |
| B | Keep astrotalk's round category strip as the first body section? It repeats the header nav. | Keep it and judge it on screen |
| C | Does the Diwali strip above the footer stay? | Drop it |
| D | Founder section: astrotalk's (already in the body) or this site's? | Astrotalk's |
| E | Page background under the scallop: ivory to match the body (2.4)? | Yes |

## 5. Still open before publishing

- About 230 body images load from `astrotalk.store`.
- The reviews and reels show Astrotalk's customers.
- Support hours in the body copy differ from the footer.

## 6. Order of work

1. Stop the other session (or take its edits as the starting point).
2. `render.js`: restore `hero()`, render it after the header, fix the footer line.
3. `app.js`: restore the hero block.
4. Apply decision A: remove `.sk-hero` from the HTML, CSS and planned `body.js`.
5. Write `js/body.js`.
6. `sk-body.css`: the background under the scallop, `nav.cats` top spacing, `.why-grid` sticky offset.
7. Verify:
   - Console shows zero errors.
   - The header and hero match your screenshot at 1440px: dark tone, ambient backdrop, carousel autoplay, CTA text following the slide, gold scallop.
   - Scrolling flips the header to light and hides the tab row. The mega menus open over the body.
   - No colour step under the scallop.
   - Every body interaction works, and add to cart updates the header badge.
   - The footer is unchanged.
   - Screenshots at 1440px and 390px with the header unscrolled and pinned, plus the drawer and the cart.
8. Impeccable pass on the hero/body and body/footer seams.

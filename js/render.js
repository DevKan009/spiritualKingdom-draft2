/* Builds the home page from window.DH (js/data.js). One function per component. */
(() => {
  const D = window.DH;

  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const art = (k) => (k ? D.art[k] || '' : '');
  const map = (list, fn) => (list || []).map(fn).join('');
  const when = (v, fn) => (v ? fn(v) : '');
  /* Private mock-up: store pages are dead links until Spiritual Kingdom URLs exist. */
  const link = (h) => {
    if (!h) return '#';
    if (h === '/') return '#top';
    return esc(/^\/|divinehindu\.in/i.test(h) ? '#' : h);
  };
  const img = (src, alt = '', extra = '') => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>` : '');
  const section = (name, html, cls = '', group = 'template--28421153784115') =>
    `<div id="shopify-section-${group}__${name}" class="shopify-section ${cls}">${html}</div>`;

  /* Variant lists are looked up by key when an ADD button is pressed. */
  const products = (window.DH_PRODUCTS = []);
  const register = (p) => products.push(p) - 1;

  const addControl = (p, inner, extra = '', after = '') => `
    <div class="dpx-row__act ${extra}">
      <button type="button" class="dpx-add" data-add aria-label="ADD: ${esc(p.title)}">${inner}</button>
      <div class="dpx-step" hidden>
        <button type="button" data-dec aria-label="One less: ${esc(p.title)}">−</button>
        <span data-qty aria-live="polite">0</span>
        <button type="button" data-inc aria-label="One more: ${esc(p.title)}">+</button>
      </div>${after}
    </div>`;

  /* ---------------- header ---------------- */
  const H = D.header;
  const header = () => `
  <div class="site-header-shell gnav-js gnav-voice" data-gnav data-gnav-d data-tone="dark">
    <div class="topbar"><div class="topbar__inner">
      <span class="topbar__msg">${esc(H.announce)}</span>
      <a class="topbar__track" href="${link(H.track)}">${art(H.trackIcon)} Track Your Order</a>
    </div></div>
    <div class="gnav-body">
      <header class="site-header"><div class="site-header__inner">
        <div class="header-left">
          <button class="hamburger" type="button" aria-label="Open menu" data-mnav-open>${art(H.icons.burger)}</button>
          <div class="header-utility desktop-only"><a href="${link('/pages/donation')}">${img(H.donateIcon, '', 'width="16" height="16"')} Cow Shelter / Donation</a></div>
        </div>
        <a class="site-header__logo" href="#top"><span class="sk-swap"><img class="sk-ink" src="${H.logo}" alt="Spiritual Kingdom" width="173" height="40"><img class="sk-ivory" src="${H.logoDark}" alt="" width="173" height="40"></span></a>
        <div class="header-right"><div class="site-header__icons">
          <button type="button" class="header-icon-btn" data-search-toggle aria-label="Search">${art(H.icons.search)}</button>
          <a href="${link('/account')}" aria-label="Account">${art(H.icons.account)}</a>
          <a href="#cart" aria-label="Cart" data-cart-open>${art(H.icons.cart)}<span class="header-cart-count">0</span></a>
        </div></div>
      </div></header>
      <div class="header-searchbar">
        <form role="search" class="header-searchbar__form">
          ${art(H.icons.formSearch)}
          <input type="search" name="q" placeholder=" " aria-label="Search" autocomplete="off">
          <span class="gnav-ph" aria-hidden="true"><span class="gnav-ph__s">Search </span><span class="gnav-ph__w"><span class="is-in">“${esc(H.words[0])}”</span></span></span>
          <button type="button" class="gnav-mic" aria-label="Search by voice" data-mic>${art(H.icons.mic)}</button>
          <button type="submit" class="header-searchbar__go">Search</button>
        </form>
      </div>
      <nav class="gnav-tabs" aria-label="Shop by category"><div class="gnav-tabs__row">
        ${map(H.tabs, (t) => `<a class="gnav-tab${t.on ? ' is-on' : ''}" href="${link(t.href)}"><span class="gnav-tab__ic">${art(t.icon)}</span><span class="gnav-tab__lb">${esc(t.label)}</span>${t.on ? '<span class="gnav-tab__bar" aria-hidden="true"></span>' : ''}${when(t.badge, (b) => `<span class="gnav-tab__badge">${esc(b)}</span>`)}</a>`)}
      </div></nav>
      <nav class="site-nav desktop-only"><div class="site-nav__inner">
        ${map(H.nav, (n) => `<div class="${n.cls}"><a href="${link(n.href)}">${when(n.img, () => (n.imgDark ? `<span class="sk-swap sk-swap--nav">${img(n.img, '', `class="${n.imgCls} sk-ink"`)}${img(n.imgDark, '', `class="${n.imgCls} sk-ivory"`)}</span>` : img(n.img, '', `class="${n.imgCls}"`)))}${when(n.hlIcon, () => `<span class="nav-hl-ic" aria-hidden="true">${art(n.hlIcon)}</span>`)}${esc(n.label)} ${n.caret ? '<span class="caret">▼</span>' : ''}${when(n.badge, (b) => `<span class="nav-badge">${esc(b)}</span>`)}</a>${art(n.mega)}</div>`)}
      </div></nav>
    </div>
  </div>
  ${drawer()}`;

  const drawer = () => {
    const M = H.drawer;
    return `
    <div class="mnav" aria-hidden="true">
      <div class="mnav__overlay" data-mnav-close></div>
      <aside class="mnav__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="mnav2__head">
          <button class="mnav2__back" type="button" data-mnav-close aria-label="Close menu">←</button>
          ${img(M.logo, 'Spiritual Kingdom', 'class="mnav-logo"')}<strong>${esc(M.title)}</strong>
        </div>
        <a class="mnav2__combo" href="${link(M.combo.href)}"><span class="t">${esc(M.combo.t)}</span><span class="b">${esc(M.combo.b)}</span></a>
        <ul class="mnav2__utils">${map(M.utils, (u) => `<li><a href="${link(u.href)}">${when(u.icon, () => img(u.icon, '', 'width="16" height="16"'))}${art(u.svg)} ${esc(u.label)}</a></li>`)}</ul>
        <ul class="mnav2">${map(M.cats, (c) => c.subs
          ? `<li class="mnav2__cat"><button class="mnav2__catbtn" type="button">${when(c.icon, () => img(c.icon, '', 'class="ic"'))}<span class="name">${esc(c.label)}</span><span class="pm">+</span></button>
             <ul class="mnav2__subs">${map(c.subs, (s) => `<li class="mnav2__sub"><a class="mnav2__subbtn" href="${link(s.href)}">${esc(s.label)} <span class="chev">›</span></a></li>`)}</ul></li>`
          : `<li><a class="mnav2__plain" href="${link(c.href)}">${esc(c.label)}</a></li>`)}</ul>
      </aside>
    </div>`;
  };

  /* ---------------- hero ---------------- */
  const hero = () => {
    const h = D.hero;
    return `
    <div class="${h.cls}" style="${esc(h.style)}" data-hero-scene>
      <div class="hero-scene__amb" aria-hidden="true">${map(h.ambi, (u, i) => `<span class="hero-scene__ambi${i ? '' : ' is-on'}" style="background-image:url('${u}')"></span>`)}</div>
      <div class="hero" data-hero style="${esc(h.heroStyle)}">
        <div class="hero__track" data-hero-track>${map(h.slides, (s, i) => `
          <a class="hero__slide" href="${link(s.href)}" data-cta="${esc(s.cta)}"><picture><source media="(max-width:767px)" srcset="${s.mob}">
          <img class="hero__img" src="${s.desk}" alt="${esc(s.alt)}" width="1300" height="540" ${i ? 'loading="lazy"' : ''}></picture></a>`)}</div>
        <div class="hero__dots" data-hero-dots></div>
      </div>
      ${art(h.trim)}
      <a class="hero-scene__cta" href="${link(h.slides[0].href)}" data-hero-cta><span>${esc(h.slides[0].cta)}</span>${art(h.arrow)}</a>
    </div>`;
  };

  /* ---------------- today's specials + divine picks ---------------- */
  const navButtons = (prev, next) => `
    <button type="button" class="dpx__nav dpx__nav--prev" data-prev aria-label="Previous cards" hidden>${art(prev)}</button>`;
  const navNext = (next) => `<button type="button" class="dpx__nav dpx__nav--next" data-next aria-label="More cards">${art(next)}</button>`;

  const specials = () => {
    const d = D.deals;
    return `
    <div class="${d.cls}" style="${esc(d.style)}"><div class="ddl__in">
      <div class="ddl__head">
        <div class="ddl__hl">
          <h2 class="ddl__title"><span class="ddl__live" aria-hidden="true"></span>${esc(d.title)}</h2>
          <div class="ddl__sub"><a class="ddl__explore" href="${link(d.exploreHref)}">${esc(d.explore)}${art(d.chev)}</a></div>
        </div>
        <div class="ddl__timer" role="timer" aria-label="Time left until 12 AM (India time)"><span class="ddl__clock" aria-hidden="true">${art(d.clock)}</span><span class="ddl__t"><b data-clock>00:00:00</b></span></div>
      </div>
      <div class="ddl__daybar"><span class="ddl__day">${art(d.dayIcon)}<span>${esc(d.day)}</span></span></div>
      <div class="ddl__wrap" data-rail-wrap>
        ${navButtons(d.prev)}
        <div class="ddl__rail" data-rail>${map(d.cards, (c) => `
          <article class="dpx-row ddl-card" data-pid="${register(c)}">
            <div class="ddl-card__media">
              <a class="ddl-card__img" href="${link(c.href)}" tabindex="-1">${img(c.img, c.title)}</a>
              ${when(c.badge, () => `<span class="${c.badgeCls}">${esc(c.badge)}</span>`)}
              ${addControl(c, art(d.plus), 'ddl-card__act')}
            </div>
            ${when(c.chip, (x) => `<span class="ddl-card__chip">${esc(x)}</span>`)}
            <div class="ddl-card__price"><b>${esc(c.price)}</b><s>${esc(c.was)}</s></div>
            <span class="ddl-card__off">${esc(c.off)}</span>
            <a class="dpx-row__title ddl-card__title" href="${link(c.href)}">${esc(c.title)}</a>
            ${when(c.rate, () => `<span class="ddl-card__rate">${art(d.star)}<b>${esc(c.rate)}</b><small>${esc(c.count)}</small></span>`)}
          </article>`)}</div>
        ${navNext(d.next)}
      </div>
      <a class="ddl__all" href="${link(d.allHref)}"><span>${esc(d.all)}</span>${art(d.chev)}</a>
    </div></div>`;
  };

  const pickRow = (r) => `
    <div class="dpx-row" data-pid="${register(r)}">
      <a class="dpx-row__img" href="${link(r.href)}" tabindex="-1">${img(r.img, r.title)}${when(r.off, (x) => `<span class="dpx-row__off">${esc(x)}</span>`)}</a>
      <div class="dpx-row__info"><a class="dpx-row__title" href="${link(r.href)}">${esc(r.title)}</a><div class="dpx-row__price"><b>${esc(r.price)}</b><s>${esc(r.was)}</s></div></div>
      ${addControl(r, 'ADD', '', when(r.opts, (x) => `<span class="dpx-row__opts">${esc(x)}</span>`))}
    </div>`;

  const picks = () => {
    const p = D.picks;
    const foot = (c) => `<a class="dpx-card__foot" href="${link(c.footHref)}">${esc(c.foot)}${art(p.chev)}</a>`;
    return `
    <section class="${p.cls}" style="${esc(p.style)}">
      <div class="dpx__head">${art(p.sparks[0])}<h2 class="dpx__title"><span class="dpx__t1">${esc(p.t1)}</span> <span class="dpx__t2">${esc(p.t2)}${art(p.swash)}</span></h2><p class="dpx__sub">${esc(p.sub)}</p>${art(p.sparks[1])}</div>
      <div class="dpx__wrap" data-rail-wrap>
        ${navButtons(D.deals.prev)}
        <div class="dpx__rail" data-rail>${map(p.cards, (c, ci) => c.type === 'offer' ? `
          <article class="${c.cls}" style="${esc(c.style)}">${art(c.deco)}
            <div class="dpx-offer__head"><h3 class="dpx-offer__title"><span>${esc(c.kicker)}</span><strong>${esc(c.title)}</strong></h3><p class="dpx-offer__sub">${esc(c.sub)}</p></div>
            <div class="dpx-offer__grid">${map(c.tiles, (t) => `<a class="dpx-tile" href="${link(t.href)}"><span class="dpx-tile__pic">${img(t.img, t.label)}</span><span class="dpx-tile__label">${esc(t.label)}</span><span class="dpx-tile__offer">${esc(t.offer)}</span></a>`)}</div>
            ${foot(c)}
          </article>` : `
          <article class="${c.cls}" style="${esc(c.style)}" data-card>
            <header class="dpx-card__head"><div class="dpx-card__htext"><h3 class="dpx-card__title">${esc(c.title)}</h3><p class="dpx-card__sub">${esc(c.sub)}</p></div><span class="dpx-card__art">${art(c.art)}</span></header>
            ${when(c.tabs.length, () => `<div class="dpx-tabs" role="tablist">${map(c.tabs, (t, i) => `<button type="button" class="dpx-tab${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-budget="${i}" data-see="${link(t.see)}"><span>${esc(t.small)}</span><b>${esc(t.big)}</b></button>`)}</div>`)}
            ${map(c.lists, (l, i) => `<div class="dpx-card__list" ${i ? 'hidden' : ''} data-list="${i}">${map(l, pickRow)}</div>`)}
            ${foot(c)}
          </article>`)}</div>
        ${navNext(D.deals.next)}
      </div>
    </section>`;
  };

  /* ---------------- festive banner + product / puja rails ---------------- */
  const banner = (b) => {
    const parts = {
      dfb__head: () => `<div class="dfb__head">
        ${when(b.kicker, (x) => `<p class="dfb__kicker">${esc(x)}</p>`)}
        <h2 class="dfb__title">${esc(b.title)}</h2>
        ${when(b.date, (x) => `<p class="dfb__date">${art(b.dateIcon)}<span>${esc(x)}</span></p>`)}
        ${when(b.sub, (x) => `<p class="dfb__sub">${esc(x)}</p>`)}${art(b.headLotus)}</div>`,
      dfb__panel: () => `<div class="${b.panelCls}">${art(b.lotus)}<div class="${b.tilesCls}">${map(b.tiles, (t) => `
        <a class="dfb-tile" href="${link(t.href)}"><span class="dfb-tile__pic">${img(t.img, t.label)}</span><span class="dfb-tile__label">${esc(t.label)}</span>${when(t.line, (x) => `<span class="dfb-tile__line">${esc(x)}</span>`)}</a>`)}</div></div>`,
      dfb__chips: () => `<div class="dfb__chips">${map(b.chips, (c) => `<a class="${c.cls}" href="${link(c.href)}">${art(c.icon)}${esc(c.label)}</a>`)}</div>`,
      dfb__foot: () => '<div class="dfb__foot" aria-hidden="true"></div>'
    };
    return `<section class="${b.cls}" style="${esc(b.style)}"><div class="dfb__card">${art(b.deco)}${map(b.order, (k) => parts[k]())}</div></section>`;
  };

  const productTile = (p) => `
    <article class="dpx-row dfb-pc" data-pid="${register(p)}">
      <div class="dfb-pc__box">
        <a class="dfb-pc__img" href="${link(p.href)}" tabindex="-1">${img(p.img, p.title)}${when(p.badge, (x) => `<span class="dfb-pc__badge">${esc(x)}</span>`)}${when(p.offBadge, (x) => `<span class="dfb-pc__off">${esc(x)}</span>`)}</a>
        <div class="dfb-pc__bar"><span class="dfb-pc__meta">${esc(p.meta)}</span>${addControl(p, `ADD${when(p.opts, (x) => `<small class="dfb-pc__opts">${esc(x)}</small>`)}`, 'dfb-pc__act')}</div>
      </div>
      <div class="dfb-pc__body">
        <div class="dfb-pc__price"><b>${esc(p.price)}</b>${when(p.was, (x) => `<s>${esc(x)}</s>`)}</div>
        ${when(p.save, (x) => `<span class="dfb-pc__save">${esc(x)}</span>`)}
        <a class="dpx-row__title dfb-pc__title" href="${link(p.href)}">${esc(p.title)}</a>
        ${when(p.hls.length, () => `<span class="dfb-pc__hls">${map(p.hls, (h) => `<span class="dfb-pc__hl">${esc(h)}</span>`)}</span>`)}
      </div>
    </article>`;

  const pujaCard = (p) => `
    <a class="dpc" href="${link(p.href)}">
      <span class="dpc__img">${img(p.img, p.title)}</span>
      <span class="dpc__body">
        <span class="dpc__tags">${map(p.tags, (t) => `<span class="${t.cls}">${esc(t.t)}</span>`)}</span>
        <h3 class="dpc__title"${p.tw ? ` style="--tw:${p.tw}"` : ''}>${esc(p.title)}</h3>
        ${when(p.place, (x) => `<span class="dpc__place">${esc(x)}</span>`)}
        <span class="${p.whenCls}">${esc(p.when)}</span>
        <span class="dpc__price">${when(p.from, (x) => `<small>${esc(x)}</small>`)}<b>${esc(p.price)}</b></span>
      </span>
    </a>`;

  const allTile = (a) => `<a class="dfb-pc dfb-pc--all" href="${link(a.href)}"><span class="dfb-pc__allic" aria-hidden="true">${art(a.icon)}</span><b>${esc(a.label)}</b><small>${esc(a.small)}</small></a>`;

  const chevron = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const rail = (r) => `
    <div class="${r.cls}">
      ${when(r.head, (h) => `<div class="dfb-row__head"><h3>${esc(h.title)}</h3><a href="${link(h.href)}">${esc(h.link)} <span aria-hidden="true">›</span></a></div>${when(h.sub, (s) => `<p class="dfb-row__sub">${esc(s)}</p>`)}`)}
      <div class="dfb-row__wrap" data-rail-wrap>
        <div class="dfb-row__rail" data-rail>${map(r.items, (i) => i.puja ? pujaCard(i.puja) : i.product ? productTile(i.product) : allTile(i.all))}</div>
        <button type="button" class="dfb-row__nav dfb-row__nav--prev" data-prev aria-label="Previous" hidden>${chevron('m15 6-6 6 6 6')}</button>
        <button type="button" class="dfb-row__nav dfb-row__nav--next" data-next aria-label="Next">${chevron('m9 6 6 6-6 6')}</button>
      </div>
      <div class="dfb-row__bar" aria-hidden="true"><i data-thumb></i></div>
    </div>`;

  const block = (b, i) => `<div class="dfb-slot">${when(b.banner, banner)}${map(b.rows, rail)}</div>`;

  /* ---------------- marquee, sale grid, rashi ---------------- */
  const marquee = () => `<div class="marquee" id="mq-template--28421153784115__marquee"><div class="marquee__inner">${map(D.marquee, (m) => `<span>${esc(m)}</span>`)}</div></div>`;

  const saleGrid = () => {
    const s = D.saleGrid;
    return `
    <section class="${s.cls}" style="${esc(s.style)}">${art(s.extra)}<div class="dsg__wrap">
      <header class="dsg__head">${art(s.diya[0])}<div class="dsg__logo"><p class="dsg__kicker">${esc(s.kicker)}</p><h2 class="dsg__title">${esc(s.title)}</h2><p class="dsg__pill"><span>${esc(s.pill)}</span></p></div>${art(s.diya[1])}<p class="dsg__sub">${esc(s.sub)}</p></header>
      <div class="${s.gridCls}">
        <a class="dsg-deal" href="${link(s.deal.href)}"><span class="dsg-deal__k"><b>${esc(s.deal.k1)}</b><i>${esc(s.deal.k2)}</i></span><span class="dsg-deal__prices"><s>${esc(s.deal.was)}</s><b>${esc(s.deal.now)}</b></span><span class="dsg-deal__name">${esc(s.deal.name)}</span><span class="dsg-deal__pic">${img(s.deal.img, s.deal.name)}</span></a>
        ${map(s.cats, (c) => `<a class="dsg-cat" href="${link(c.href)}"><span class="dsg-rib"><span>${esc(c.save)}</span><b>${esc(c.pct)}</b></span><span class="dsg-cat__t">${esc(c.title)}</span><span class="dsg-cat__pics">${map(c.imgs, (u) => img(u, c.title))}</span></a>`)}
      </div>
      <a class="dsg-ticket" href="${link(s.ticket.href)}"><span class="dsg-ticket__pics">${map(s.ticket.imgs, (u) => img(u))}</span><span class="dsg-ticket__txt"><b>${esc(s.ticket.b)}</b><span>${esc(s.ticket.s)}</span></span>${art(s.ticket.go)}</a>
    </div></section>`;
  };

  const heading = (title, accent, extra = '', attrs = '') => `<h2 class="section-heading ${extra}" ${attrs}>${esc(title)}${when(accent, (a) => ` <span class="accent">${esc(a)}</span>`)}</h2>`;

  const rashi = () => `
    <div class="section"><div class="page-width">${heading(D.rashi.title, D.rashi.accent)}</div>
      <div class="rashi-wrap">
        <div class="rashi-row" data-loop>${map(D.rashi.items, (r) => `<a class="rashi-card" href="${link(r.href)}" draggable="false"><span class="rashi-card__circle">${img(r.img, r.label, 'width="78" height="78" draggable="false"')}</span><small>${esc(r.label)}</small></a>`)}</div>
        <div class="rashi-dots" data-dots></div>
      </div>
    </div>`;

  /* ---------------- large product sliders ---------------- */
  const productCard = (c) => `
    <div class="product-card">
      <a class="product-card__media" href="${link(c.href)}">${img(c.img, c.title, 'width="600" height="600"')}${when(c.chip, (x) => `<span class="product-card__vchip">${esc(x)}</span>`)}</a>
      <div class="product-card__body">
        <a href="${link(c.href)}"><div class="product-card__title">${esc(c.title)}</div></a>
        ${when(c.rate, () => `<a class="product-card__rating" href="${link(c.href)}" style="display:flex;align-items:center;gap:6px;margin:2px 0 6px;justify-content:center;text-decoration:none">
          <span style="position:relative;display:inline-block;color:#ddd3c2;font-size:12px;letter-spacing:1px;line-height:1">★★★★★<span style="position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:#f08804;width:${esc(c.pct)}">★★★★★</span></span>
          <span style="font-size:11.5px;font-weight:700;color:#470601">${esc(c.rate)}</span><span style="font-size:11.5px;color:#8a8474">${esc(c.count)}</span></a>`)}
        <div class="product-card__price">${when(c.off, (x) => `<span class="off">${esc(x)}</span>`)}${when(c.was, (x) => `<span class="was">${esc(x)}</span>`)}<span class="now">${esc(c.now)}</span></div>
        ${c.options
          ? `<a class="btn btn--sm btn--block" href="${link(c.href)}">${esc(c.btn)}</a>`
          : `<div class="product-card__form"><button type="button" class="btn btn--sm btn--block" data-buy="${register({ title: c.title, img: c.img, href: c.href, price: c.now })}">${esc(c.btn)}</button></div>`}
      </div>
    </div>`;

  const slider = (key) => {
    const s = D.sliders[key];
    return `
    <div class="${s.cls}" data-pslider>
      <div class="page-width">${heading(s.title, s.accent, 'section-heading--ornament', 'style="margin-bottom:18px;"')}</div>
      ${when(s.tabs.length, () => `<div class="pc-tabs">${map(s.tabs, (t, i) => `<button type="button" class="${i ? '' : 'is-active'}" data-tab="${i}">${esc(t)}</button>`)}</div>`)}
      ${map(s.panels, (p, i) => `<div class="ptrack${s.tabs.length ? ' pc-panel' : ''}${i ? '' : ' is-active'}" data-panel="${i}" data-viewall="${link(p.viewall)}">${map(p.cards, productCard)}</div>`)}
      <div class="view-all-pill"><a href="${link(s.panels[0].viewall)}" data-viewbtn>${esc(s.viewLabel)}</a></div>
    </div>`;
  };

  /* ---------------- festivals, videos, combo, pujas ---------------- */
  const dharma = () => {
    const d = D.dharma;
    return `
    <section class="dhdo" id="dhdo-template--28421153784115__dharma_offers" style="${esc(d.style)}">
      <div class="dhdo__band" aria-hidden="true"></div>
      <div class="dhdo__in">
        <p class="dhdo__slogan-text">${esc(d.slogan)}</p><h2 class="dhdo__title">${esc(d.title)}</h2><p class="dhdo__sub">${d.sub}</p>
        <div class="dhdo__grid">${map(d.cards, (c) => `<a class="dhdo__card" href="${link(c.href)}"><span class="dhdo__txt"><span class="dhdo__kick">${esc(c.kick)}</span><span class="dhdo__big">${esc(c.big)}</span><span class="dhdo__small">${esc(c.small)}</span><span class="dhdo__cta">${esc(c.cta)}</span></span></a>`)}</div>
      </div>
      <div class="dhdo__band" aria-hidden="true"></div>
    </section>`;
  };

  const videos = () => {
    const v = D.videos, I = v.icons;
    return `
    <section class="dvr" style="${esc(v.style)}"><div class="dvr__wrap">
      <div class="dvr__head"><div><h2 class="dvr__h">${esc(v.title)}</h2><p class="dvr__sub">${esc(v.sub)}</p></div>
        <div class="dvr__nav"><button type="button" class="dvr__arrow" data-vnav="-1" aria-label="Previous video" disabled>${art(I.prev)}</button><button type="button" class="dvr__arrow" data-vnav="1" aria-label="Next video">${art(I.next)}</button></div></div>
      <div class="dvr__rail">${map(v.items, (x) => `
        <article class="dvr-card">
          <div class="dvr-media is-ctl">
            <video playsinline muted loop preload="none" poster="${x.poster}" data-src="${x.src}" aria-label="${esc(x.title)}"></video>
            <button type="button" class="dvr-snd" aria-label="Turn sound on" aria-pressed="false">${art(I.off)}${art(I.on)}</button>
            <button type="button" class="dvr-pp" aria-label="Play video">${art(I.play)}${art(I.pause)}</button>
            <div class="dvr-bar"><input type="range" class="dvr-seek" min="0" max="1000" step="1" value="0" aria-label="Video position"><span class="dvr-time">00:00</span></div>
          </div>
          <div class="dvr-cap"><span class="dvr-cap__t">${esc(x.title)}</span><a class="dvr-cap__a" href="${link(x.href)}">${esc(x.cta)}${art(I.go)}</a></div>
        </article>`)}</div>
      <div class="dvr__dots" aria-hidden="true">${map(v.items, (_, i) => `<span class="dvr__dot${i ? '' : ' is-on'}"></span>`)}</div>
    </div></section>`;
  };

  const combo = () => `<a class="dhcb" href="${link(D.combo.href)}" style="text-decoration:none;"><span class="dhcb__in"><span class="dhcb__title">${esc(D.combo.title)}</span><span class="dhcb__btn">${esc(D.combo.btn)}</span></span></a>`;

  const pujaBlocks = () => `<div class="dpb">${map(D.pujaBlocks.items, (b) => `<div class="dpb__item">${when(b.banner, banner)}${map(b.rows, rail)}</div>`)}
    <div class="dpb__all"><a href="${link(D.pujaBlocks.allHref)}">${esc(D.pujaBlocks.all)} <span aria-hidden="true">›</span></a></div></div>`;

  /* ---------------- brand story sections ---------------- */
  const press = () => `
    <div class="section section-bg pl2" id="pl-template--28421153784115__press">
      <div class="page-width"><h2 class="section-heading">${esc(D.press.title)}</h2><p class="section-subtext">${esc(D.press.sub)}</p></div>
      <div class="pl2__track" data-loop>${map(D.press.logos, (l) => `<div class="pl2__item">${img(l.img, l.alt)}</div>`)}</div>
      <div class="pl2__dots" data-dots></div>
    </div>`;

  const imageBanner = (b) => {
    const inner = `<picture>${when(b.mob, (m) => `<source media="(max-width:767px)" srcset="${m}">`)}<img src="${b.desk}" alt="${esc(b.alt)}" loading="lazy"></picture>`;
    return `<div class="section--tight">${b.href ? `<a class="image-banner page-width" href="${link(b.href)}">${inner}</a>` : `<div class="image-banner page-width">${inner}</div>`}</div>`;
  };

  const trust = () => `<div class="section section-bg"><div class="page-width"><div class="feature-grid feature-grid--slider">${map(D.trust, (t) => `<div class="feature-card">${img(t.img, t.title, 'width="54" height="54"')}<h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`)}</div></div></div>`;

  const impact = () => {
    const x = D.impact;
    return `
    <section class="it" id="it-template--28421153784115__impact">
      <div class="it-impact"><h2 class="it-impact__h">${esc(x.title)}</h2><p class="it-impact__sub">${esc(x.sub)}</p>
        <div class="it-stats">${map(x.stats, (s) => `<div class="it-stat"><b>${esc(s.b)}</b><span>${esc(s.s)}</span></div>`)}</div></div>
      <div class="it-t">
        <div class="it-t__left"><h3 class="it-t__h">${x.th}</h3>${img(x.logo, 'Spiritual Kingdom', 'class="it-t__logo"')}<div class="it-t__nav"><button type="button" data-it="-1" aria-label="Previous review">‹</button><button type="button" data-it="1" aria-label="Next review">›</button></div></div>
        <div class="it-t__main"><div class="it-t__bannerwrap">${img(x.banner, '')}</div>
          <div class="it-t__slider"><div class="it-t__track">${map(x.reviews, (r) => `<div class="it-card"><div class="it-card__body"><div class="it-card__head">${img(r.img, r.name)}<div><b>${esc(r.name)}</b><div class="it-card__stars">${esc(r.stars)}</div></div></div><p class="it-card__q">${esc(r.q)}</p></div><a class="it-card__prod" href="${link(r.href)}"><span class="pn">${esc(r.pn)}</span><span class="pp">${esc(r.pp)}</span></a></div>`)}</div></div>
        </div>
      </div>
    </section>`;
  };

  const founder = () => {
    const f = D.founder;
    return `
    <section class="skf" aria-labelledby="skf-name">
      <div class="skf__in">
        <figure class="skf__portrait">
          <div class="skf__arch">${img(f.img, f.alt, 'width="800" height="1000"')}</div>
          <figcaption>${esc(f.caption)}</figcaption>
        </figure>
        <div class="skf__text">
          ${img(f.mark, '', 'class="skf__mark" width="48" height="52"')}
          <h2 class="skf__name" id="skf-name">${esc(f.name)}</h2>
          <p class="skf__role">${esc(f.role)}</p>
          <p class="skf__note">${esc(f.note)}</p>
        </div>
      </div>
    </section>`;
  };

  const journey = () => {
    const j = D.journey;
    return `
    <div class="section cr-sec" id="cr-template--28421153784115__journey" style="${esc(j.style.replace('BG', j.bg))}">
      <div class="cr-wrap">
        <div class="cr-head"><h2 class="section-heading">${esc(j.title)}</h2><p class="section-subtext">${esc(j.sub)}</p></div>
        <div class="cr-body"><div class="cards-row">${map(j.cards, (c) => `<div class="cr-card">${img(c.img, c.cap)}<span class="cr-cap">${esc(c.cap)}</span></div>`)}</div>
          <div class="cr-arrows"><button type="button" data-cr="-1" aria-label="Previous">←</button><button type="button" data-cr="1" aria-label="Next">→</button></div></div>
      </div>
    </div>`;
  };

  const why = () => {
    const w = D.why;
    return `
    <div class="section wc2" id="wc-template--28421153784115__why">
      <div class="page-width"><h2 class="section-heading">${esc(w.title)}</h2><p class="section-subtext">${esc(w.sub)}</p></div>
      <div class="wc2__wrap">
        <div class="wc2__tabs" role="tablist">${map(w.tabs, (t, i) => `<button type="button" class="wc2__tab${i ? '' : ' is-active'}" role="tab" aria-selected="${!i}" data-why="${i}">${img(t.img, '', 'width="28" height="27"')}<span>${esc(t.label)}</span></button>`)}</div>
        <div class="wc2__track">${map(w.slides, (s) => `<div class="wc2__slide">${img(s.img, s.title)}<div class="wc2__card"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`)}</div>
        <div class="wc2__dots">${map(w.slides, (_, i) => `<button type="button" class="${i ? '' : 'is-active'}" data-why="${i}" aria-label="Go to slide ${i + 1}"></button>`)}</div>
      </div>
    </div>`;
  };

  const faq = () => `
    <div class="section section-bg"><div class="page-width"><h2 class="section-heading">${esc(D.faq.title)}</h2></div>
      <div class="faq">${map(D.faq.items, (f) => `<details><summary>${esc(f.q)}</summary>${f.a}</details>`)}</div>
      <div class="view-all-pill"><a href="${link(D.faq.moreHref)}">${esc(D.faq.more)}</a></div>
    </div>`;

  /* ---------------- footer ---------------- */
  const footer = () => {
    const f = D.footer;
    return `
    ${section('usp', `<div class="uspx"><div class="uspx__wrap">${map(D.usp, (u) => `<div class="uspx__card"><span class="uspx__ic">${img(u.img, u.t, 'width="54" height="54"')}</span><h3 class="uspx__t">${esc(u.t)}</h3><p class="uspx__p">${esc(u.p)}</p></div>`)}</div></div>`, 'shopify-section-group-footer-group', 'sections--28421127897395')}
    ${section('diwali_strip_footer', '<div class="dh-dstrip" id="dh-dstrip-sections--28421127897395__diwali_strip_footer" aria-hidden="true"></div>', 'shopify-section-group-footer-group', 'sections--28421127897395')}
    ${section('footer', `
      <footer class="dhf" id="dhf-sections--28421127897395__footer">
        <div class="dhf__main">
          <div class="dhf__brand"><a href="#top">${img(f.logo, 'Spiritual Kingdom', 'width="208" height="48"')}</a>${map(f.paras, (p) => `<p>${p}</p>`)}
            <div class="dhf__social">${map(f.social, (s) => `<a href="${link(s.href)}" aria-label="${esc(s.label)}" target="_blank" rel="noopener">${art(s.icon)}</a>`)}</div></div>
          ${map(f.cols, (c) => `<div class="${c.cls}"><h2>${esc(c.title)}</h2><ul>${map(c.links, (l) => `<li><a href="${link(l.href)}">${esc(l.label)}</a></li>`)}</ul></div>`)}
        </div>
        <div class="dhf__art">${img(f.art, f.artAlt, 'width="1200" height="289"')}</div>
        <p class="dhf__shloka">${esc(f.shloka)}</p><p class="dhf__legal">${esc(f.legal)}</p><p class="dhf__copy">${esc(f.copy)}</p>
      </footer>`, 'shopify-section-group-footer-group', 'sections--28421127897395')}`;
  };

  const bottomNav = () => {
    const b = D.bottomNav;
    return `<nav class="${b.cls}" id="bn-sections--28421127897395__sticky" style="${esc(b.style)}" data-act="0" aria-label="Bottom navigation">${map(b.items, (i) => `<a href="${link(i.href)}" class="${i.on ? 'is-active' : ''}"><span class="bn__in"><span class="bn__ic" aria-hidden="true">${art(i.icon)}</span><span class="bn__lb">${esc(i.label)}</span></span></a>`)}</nav>`;
  };

  /* ---------------- assemble, in page order ---------------- */
  const S = D.slots;
  const main = [
    `<h1 class="visually-hidden">${esc(D.h1)}</h1>`,
    section('hero', hero()),
    section('divine_picks', specials() + picks(), 'dh-divine-picks-section'),
    block(S[0]),
    section('marquee', marquee()),
    section('sale_grid', saleGrid(), 'dsg-section'),
    section('rashi', rashi()),
    section('best_seller', slider('best_seller')),
    block(S[1]),
    section('dharma_offers', dharma()),
    block(S[2]),
    block(S[3]),
    section('videos', videos(), 'dvr-section'),
    block(S[4]),
    section('rudraksha', slider('rudraksha')),
    section('idols', slider('idols')),
    block(S[5]),
    section('anklets', slider('anklets')),
    section('dh_combo', combo()),
    section('gif1', pujaBlocks(), 'dpb-wrap'),
    section('shop_by_collection', slider('shop_by_collection')),
    section('press', press()),
    section('talknow', imageBanner(D.banners[0])),
    section('trust', trust()),
    section('gif2', imageBanner(D.banners[1])),
    section('impact', impact()),
    section('founder', founder()),
    section('journey', journey()),
    section('why', why()),
    section('faq', faq()),
    `<div id="shopify-section-dh-seo-home" class="shopify-section"><div class="dhsh">${D.seo.html}</div></div>`
  ].join('');

  document.getElementById('app').innerHTML = `
    ${section('header', header(), 'shopify-section-group-header-group dh-sticky-header gnav-sticky', 'sections--28421127995699')}
    <main id="MainContent" class="content-for-layout">${main}</main>
    ${footer()}
    ${bottomNav()}
    <button id="dhb-bubble" type="button" aria-label="Chat with Pandit Ji">🪔</button>`;

  /* Mega-menu and SEO markup carry their own store links. */
  document.querySelectorAll('#app a[href^="/"], #app a[href*="divinehindu.in"]').forEach((a) => a.setAttribute('href', '#'));
  document.addEventListener('click', (e) => { if (e.target.closest('a')?.href.endsWith('#')) e.preventDefault(); });
})();

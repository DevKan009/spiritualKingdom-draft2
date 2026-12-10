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

  /* ---------------- hero: part of the header, the banner the header floats over ---------------- */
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

  /* ---------------- footer ---------------- */
  const footer = () => {
    const f = D.footer;
    return `
    ${section('usp', `<div class="uspx"><div class="uspx__wrap">${map(D.usp, (u) => `<div class="uspx__card"><span class="uspx__ic">${img(u.img, u.t, 'width="54" height="54"')}</span><h3 class="uspx__t">${esc(u.t)}</h3><p class="uspx__p">${esc(u.p)}</p></div>`)}</div></div>`, 'shopify-section-group-footer-group', 'sections--28421127897395')}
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

  /* ---------------- assemble: the body is static HTML in index.html ---------------- */
  /* The hero must follow the sticky header directly: it slides up under it by --gnav-h. */
  document.getElementById('app-header').innerHTML =
    section('header', header(), 'shopify-section-group-header-group dh-sticky-header gnav-sticky', 'sections--28421127995699') +
    section('hero', hero());
  document.getElementById('app-footer').innerHTML =
    footer() + bottomNav() + '<button id="dhb-bubble" type="button" aria-label="Chat with Pandit Ji">🪔</button>';

  /* Mega-menu markup carries its own store links. */
  document.querySelectorAll(':is(#app-header, #app-footer) a[href^="/"], :is(#app-header, #app-footer) a[href*="divinehindu.in"]').forEach((a) => a.setAttribute('href', '#'));
  document.addEventListener('click', (e) => { if (e.target.closest('a')?.href.endsWith('#')) e.preventDefault(); });
})();

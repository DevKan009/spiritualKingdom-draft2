/* Home page behaviour: header, carousels, tabs, videos, cart. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.DH;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduced ? 'auto' : 'smooth';
  const html = document.documentElement;

  /* ---------- header: floats over the hero, turns light on scroll ---------- */
  const headerSection = $('.dh-sticky-header');
  const shell = $('.site-header-shell');
  headerSection.classList.add('gnav-float');
  const measure = () => {
    const h = shell.offsetHeight;
    const topbar = $('.topbar').offsetHeight;
    html.style.setProperty('--gnav-h', h + 'px');
    html.style.setProperty('--gnav-pin', h - topbar + 'px');
    headerSection.style.top = -topbar + 'px';
  };
  const bottomNav = $('.dh-bottomnav');
  let lastY = scrollY;
  const onScroll = () => {
    if (scrollY < 120) shell.classList.remove('gnav-tabs-off');
    else if (Math.abs(scrollY - lastY) > 6) shell.classList.toggle('gnav-tabs-off', scrollY > lastY);
    lastY = scrollY;
    shell.dataset.tone = scrollY > 40 ? 'light' : 'dark';
    bottomNav.classList.toggle('bn--away', scrollY > 300 && innerWidth >= 990);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', measure);
  measure();
  onScroll();

  /* rotating search hint */
  const form = $('.header-searchbar__form');
  const input = $('input', form);
  form.addEventListener('submit', (e) => e.preventDefault());
  input.addEventListener('input', () => form.classList.toggle('has-text', !!input.value));
  const wordBox = $('.gnav-ph__w');
  let word = 0;
  const showWord = () => {
    word = (word + 1) % D.header.words.length;
    const old = $('.is-in', wordBox);
    const next = document.createElement('span');
    next.className = 'is-in';
    next.textContent = `“${D.header.words[word]}”`;
    old.className = 'is-out';
    wordBox.append(next);
    setTimeout(() => old.remove(), 460);
  };
  if (!reduced) setInterval(showWord, 2600);

  /* voice search, where the browser supports it */
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  $('[data-mic]').addEventListener('click', () => {
    if (!Speech) return input.focus();
    const rec = new Speech();
    rec.lang = 'en-IN';
    rec.onresult = (e) => { input.value = e.results[0][0].transcript; form.classList.add('has-text'); };
    rec.start();
  });

  /* mega menu category switching */
  $$('.mega').forEach((mega) => {
    const show = (tab) => {
      $$('.mega__cat', mega).forEach((c) => c.classList.toggle('is-active', c === tab));
      $$('.mega__panel', mega).forEach((p) => p.classList.toggle('is-active', p.dataset.megaPanel === tab.dataset.megaTab));
    };
    $$('.mega__cat', mega).forEach((t) => {
      t.addEventListener('mouseenter', () => show(t));
      t.addEventListener('focus', () => show(t));
    });
  });

  /* mobile drawer */
  const drawer = $('.mnav');
  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    drawer.inert = !open;
    html.classList.toggle('mnav-open', open);
  };
  drawer.inert = true;
  $$('[data-mnav-open]').forEach((b) => b.addEventListener('click', () => setDrawer(true)));
  $$('[data-mnav-close]').forEach((b) => b.addEventListener('click', () => setDrawer(false)));
  $$('.mnav2__catbtn').forEach((b) => b.addEventListener('click', () => {
    const open = b.parentElement.classList.toggle('is-open');
    $('.pm', b).textContent = open ? '−' : '+';
  }));

  /* ---------- horizontal carousel helpers ---------- */
  /* Dots for a scroller: one per "page" of content. */
  const dots = (track, box, auto) => {
    let timer;
    const pages = () => Math.max(1, Math.ceil((track.scrollWidth - 4) / track.clientWidth));
    const max = () => track.scrollWidth - track.clientWidth;
    const current = () => (max() <= 0 ? 0 : Math.round((track.scrollLeft / max()) * (pages() - 1)));
    const go = (i) => track.scrollTo({ left: (max() * i) / Math.max(1, pages() - 1), behavior });
    const paint = () => $$('button', box).forEach((b, i) => b.classList.toggle('is-active', i === current()));
    const build = () => {
      const n = pages();
      box.innerHTML = n > 1 ? Array.from({ length: n }, (_, i) => `<button type="button" aria-label="Go to slide ${i + 1}"></button>`).join('') : '';
      $$('button', box).forEach((b, i) => b.addEventListener('click', () => go(i)));
      paint();
    };
    track.addEventListener('scroll', paint, { passive: true });
    addEventListener('resize', build);
    build();
    if (auto && !reduced) {
      const start = () => { clearInterval(timer); timer = setInterval(() => go((current() + 1) % pages()), auto); };
      track.addEventListener('pointerenter', () => clearInterval(timer));
      track.addEventListener('pointerleave', start);
      start();
    }
  };
  dots($('.rashi-row'), $('.rashi-dots'), 3500);
  dots($('.pl2__track'), $('.pl2__dots'), 3000);

  /* drag to scroll with a mouse */
  $$('.rashi-row, .ptrack').forEach((row) => {
    let x = null, moved = false;
    row.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) { x = e.clientX; moved = false; } });
    addEventListener('pointermove', (e) => {
      if (x === null) return;
      if (Math.abs(e.clientX - x) > 4) { moved = true; row.classList.add('is-dragging'); row.style.scrollSnapType = 'none'; }
      if (moved) { row.scrollLeft -= e.clientX - x; x = e.clientX; }
    });
    addEventListener('pointerup', () => { x = null; row.classList.remove('is-dragging'); row.style.scrollSnapType = ''; });
    row.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    row.addEventListener('dragstart', (e) => e.preventDefault());
  });

  /* rails with arrow buttons and a progress thumb */
  $$('[data-rail-wrap]').forEach((wrap) => {
    const rail = $('[data-rail]', wrap);
    const prev = $('[data-prev]', wrap);
    const next = $('[data-next]', wrap);
    const bar = wrap.nextElementSibling?.matches('.dfb-row__bar') ? wrap.nextElementSibling : null;
    const paint = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      prev.hidden = rail.scrollLeft <= 4;
      next.hidden = rail.scrollLeft >= max - 4;
      if (!bar) return;
      bar.style.visibility = max > 4 ? '' : 'hidden';
      const thumb = $('[data-thumb]', bar);
      const w = rail.clientWidth / rail.scrollWidth;
      thumb.style.width = w * 100 + '%';
      thumb.style.transform = `translateX(${(rail.scrollLeft / rail.scrollWidth / w) * 100}%)`;
    };
    prev.addEventListener('click', () => rail.scrollBy({ left: -rail.clientWidth * 0.85, behavior }));
    next.addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * 0.85, behavior }));
    rail.addEventListener('scroll', paint, { passive: true });
    new ResizeObserver(paint).observe(rail);
  });

  /* ---------- hero ---------- */
  const track = $('.hero__track');
  const slides = $$('.hero__slide', track);
  const cta = $('[data-hero-cta]');
  const ambi = $$('.hero-scene__ambi');
  let heroIndex = 0, heroTimer;
  const heroPaint = () => {
    const i = Math.round(track.scrollLeft / track.clientWidth) || 0;
    if (i === heroIndex || !slides[i]) return;
    heroIndex = i;
    ambi.forEach((a, n) => a.classList.toggle('is-on', n === i));
    $('span', cta).textContent = slides[i].dataset.cta;
    cta.href = slides[i].href;
  };
  const heroStart = () => {
    clearInterval(heroTimer);
    if (!reduced) heroTimer = setInterval(() => track.scrollTo({ left: ((heroIndex + 1) % slides.length) * track.clientWidth, behavior }), 4500);
  };
  track.addEventListener('scroll', heroPaint, { passive: true });
  track.addEventListener('pointerenter', () => clearInterval(heroTimer));
  track.addEventListener('pointerleave', heroStart);
  heroStart();

  /* ---------- countdown to midnight, India time ---------- */
  const clock = $('[data-clock]');
  const tick = () => {
    const ist = new Date(Date.now() + 5.5 * 3600e3);
    const left = 86400 - (ist.getUTCHours() * 3600 + ist.getUTCMinutes() * 60 + ist.getUTCSeconds());
    clock.textContent = [left / 3600, (left % 3600) / 60, left % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- tabs ---------- */
  $$('[data-budget]').forEach((tab) => tab.addEventListener('click', () => {
    const card = tab.closest('[data-card]');
    $$('[data-budget]', card).forEach((t) => { t.classList.toggle('is-on', t === tab); t.setAttribute('aria-selected', t === tab); });
    $$('[data-list]', card).forEach((l) => (l.hidden = l.dataset.list !== tab.dataset.budget));
    $('.dpx-card__foot', card).href = tab.dataset.see;
  }));

  $$('[data-pslider]').forEach((s) => {
    $$('[data-tab]', s).forEach((tab) => tab.addEventListener('click', () => {
      $$('[data-tab]', s).forEach((t) => t.classList.toggle('is-active', t === tab));
      $$('[data-panel]', s).forEach((p) => {
        const on = p.dataset.panel === tab.dataset.tab;
        p.classList.toggle('is-active', on);
        if (on) { p.scrollLeft = 0; $('[data-viewbtn]', s).href = p.dataset.viewall; }
      });
    }));
  });

  /* On narrow screens the card nearest the centre is full size. */
  $$('.ptrack').forEach((row) => {
    const paint = () => {
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best, gap = Infinity;
      [...row.children].forEach((c) => {
        const d = Math.abs(c.offsetLeft - row.offsetLeft + c.offsetWidth / 2 - mid);
        if (d < gap) { gap = d; best = c; }
      });
      [...row.children].forEach((c) => c.classList.toggle('is-current', c === best));
    };
    row.addEventListener('scroll', paint, { passive: true });
    new ResizeObserver(paint).observe(row);
  });

  /* ---------- videos ---------- */
  const videoRail = $('.dvr__rail');
  const cards = $$('.dvr-card', videoRail);
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const load = (v) => { if (!v.src) v.src = v.dataset.src; };
  cards.forEach((card) => {
    const media = $('.dvr-media', card), v = $('video', card), seek = $('.dvr-seek', card);
    const toggle = () => { load(v); v.paused ? v.play() : v.pause(); };
    v.muted = true;
    v.addEventListener('play', () => media.classList.add('is-playing'));
    v.addEventListener('pause', () => media.classList.remove('is-playing'));
    v.addEventListener('timeupdate', () => {
      const p = v.duration ? v.currentTime / v.duration : 0;
      seek.value = p * 1000;
      seek.style.setProperty('--p', p * 100 + '%');
      $('.dvr-time', card).textContent = mmss(v.currentTime);
    });
    seek.addEventListener('input', () => { if (v.duration) v.currentTime = (seek.value / 1000) * v.duration; });
    $('.dvr-pp', card).addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    $('.dvr-snd', card).addEventListener('click', (e) => {
      v.muted = !v.muted;
      media.classList.toggle('is-sound', !v.muted);
      e.currentTarget.setAttribute('aria-pressed', !v.muted);
    });
  });
  /* autoplay the first visible film only */
  new IntersectionObserver(([entry]) => {
    const i = activeVideo();
    cards.forEach((c, n) => {
      const v = $('video', c);
      if (entry.isIntersecting && n === i && !reduced) { load(v); v.play().catch(() => {}); } else v.pause();
    });
  }, { threshold: 0.35 }).observe(videoRail);
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const activeVideo = () => Math.max(0, Math.min(cards.length - 1, Math.round(videoRail.scrollLeft / step())));
  videoRail.addEventListener('scroll', () => {
    const i = activeVideo();
    $$('.dvr__dot').forEach((d, n) => d.classList.toggle('is-on', n === i));
    $('[data-vnav="-1"]').disabled = videoRail.scrollLeft <= 4;
    $('[data-vnav="1"]').disabled = videoRail.scrollLeft >= videoRail.scrollWidth - videoRail.clientWidth - 4;
  }, { passive: true });
  $$('[data-vnav]').forEach((b) => b.addEventListener('click', () => videoRail.scrollBy({ left: step() * Number(b.dataset.vnav), behavior })));

  /* ---------- testimonials, journey, why-us ---------- */
  const arrows = (attr, row) => $$(`[data-${attr}]`).forEach((b) => b.addEventListener('click', () => {
    const item = row.firstElementChild;
    row.scrollBy({ left: Number(b.dataset[attr]) * (item.offsetWidth + 14), behavior });
  }));
  arrows('it', $('.it-t__track'));
  arrows('cr', $('.cards-row'));

  const why = $('.wc2__track');
  const whyPaint = () => {
    const i = Math.round(why.scrollLeft / why.clientWidth);
    $$('.wc2__tab').forEach((t, n) => { t.classList.toggle('is-active', n === i); t.setAttribute('aria-selected', n === i); });
    $$('.wc2__dots button').forEach((t, n) => t.classList.toggle('is-active', n === i));
  };
  why.addEventListener('scroll', whyPaint, { passive: true });
  $$('[data-why]').forEach((b) => b.addEventListener('click', () => why.scrollTo({ left: b.dataset.why * why.clientWidth, behavior })));

  /* ---------- cart (stored in this browser only; no checkout) ---------- */
  const cart = new Map();
  const rupees = (n) => '₹ ' + n.toLocaleString('en-IN');
  const amount = (s) => Number(String(s).replace(/\.00$/, '').replace(/[^\d]/g, '')) || 0;
  try { JSON.parse(localStorage.getItem('dh-cart') || '[]').forEach((l) => cart.set(l.key, l)); } catch { /* storage blocked */ }

  document.body.insertAdjacentHTML('beforeend', `
    <div id="CartDrawer" class="cart-drawer cd3" aria-hidden="true">
      <div class="cart-drawer__overlay" data-cart-close></div>
      <aside class="cart-drawer__panel" role="dialog" aria-modal="true" aria-label="Your Cart">
        <header class="cd3-head"><h3>Your Cart <span class="cd3-head__n">(<span data-cart-count>0</span> items)</span></h3>
          <button type="button" class="cd3-close" data-cart-close aria-label="Close">✕</button></header>
        <div class="clone-cart__items"></div>
        <div class="clone-cart__foot"><div class="clone-cart__total"><span>Subtotal</span><span data-total></span></div>
          <a class="btn btn--block" href="#">Shop on spiritualkingdom.in</a></div>
      </aside>
    </div>
    <div class="dpx-toast" role="status"><span class="dpx-toast__t">Added to cart</span><button type="button" class="dpx-toast__btn">View cart</button></div>
    <div class="dpx-sheet"><div class="dpx-sheet__bg" data-sheet-close></div>
      <div class="dpx-sheet__panel" role="dialog" aria-modal="true" aria-label="Choose an option"></div></div>`);

  const drawerCart = $('#CartDrawer'), toast = $('.dpx-toast'), sheet = $('.dpx-sheet');
  const qtyFor = (pid) => [...cart.values()].filter((l) => l.pid === pid).reduce((a, l) => a + l.qty, 0);
  const paintCart = () => {
    const lines = [...cart.values()];
    const count = lines.reduce((a, l) => a + l.qty, 0);
    $('.header-cart-count').textContent = count;
    $('[data-cart-count]').textContent = count;
    $('[data-total]').textContent = rupees(lines.reduce((a, l) => a + l.qty * amount(l.price), 0));
    $('.clone-cart__items').innerHTML = lines.length ? lines.map((l) => `
      <div class="clone-cart__line" data-key="${l.key}"><img src="${l.img}" alt="">
        <div><b></b><small></small></div>
        <div class="clone-cart__qty"><button type="button" data-line="-1" aria-label="One less">−</button><span>${l.qty}</span><button type="button" data-line="1" aria-label="One more">+</button></div></div>`).join('')
      : '<p class="clone-cart__empty">Your cart is empty.</p>';
    $$('.clone-cart__line').forEach((el) => {
      const l = cart.get(el.dataset.key);
      $('b', el).textContent = l.title;
      $('small', el).textContent = [l.variant, l.price].filter(Boolean).join(' · ');
    });
    $$('[data-pid]').forEach((row) => {
      const n = row.dataset.vid !== undefined ? (cart.get(`${row.dataset.pid}:${row.dataset.vid}`)?.qty || 0) : qtyFor(Number(row.dataset.pid));
      const add = $('.dpx-add', row), box = $('.dpx-step', row);
      if (!add) return;
      add.hidden = n > 0;
      box.hidden = n === 0;
      $('[data-qty]', box).textContent = n;
    });
    try { localStorage.setItem('dh-cart', JSON.stringify(lines)); } catch { /* storage blocked */ }
  };

  const variantsOf = (p) => (p.variants || []).filter((v) => v.a !== false);
  let toastTimer;
  const change = (pid, vid, delta) => {
    const p = window.DH_PRODUCTS[pid];
    const v = variantsOf(p)[vid];
    const key = `${pid}:${vid}`;
    const line = cart.get(key) || { key, pid, title: p.title, img: p.img, price: v ? v.p : p.price, variant: v && v.t !== 'Default Title' ? v.t : '', qty: 0 };
    line.qty += delta;
    line.qty > 0 ? cart.set(key, line) : cart.delete(key);
    paintCart();
    if (delta > 0) {
      toast.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2500);
    }
  };

  const openSheet = (pid) => {
    const p = window.DH_PRODUCTS[pid];
    const panel = $('.dpx-sheet__panel');
    panel.innerHTML = `<div class="dpx-sheet__grip"></div>
      <div class="dpx-sheet__top"><img src="${p.img}" alt="" width="56" height="56"><div class="dpx-sheet__ttl"><small>Choose an option</small><strong></strong></div><button type="button" class="dpx-sheet__x" data-sheet-close aria-label="Close">×</button></div>
      <div class="dpx-sheet__list">${variantsOf(p).map((v, i) => `<div class="dpx-row" data-pid="${pid}" data-vid="${i}">
        <div class="dpx-row__info"><span class="dpx-row__title"></span><div class="dpx-row__price"><b>${v.p}</b>${v.c ? `<s>${v.c}</s>` : ''}${v.o ? `<em>${v.o}% off</em>` : ''}</div></div>
        <div class="dpx-row__act"><button type="button" class="dpx-add" data-add>ADD</button><div class="dpx-step" hidden><button type="button" data-dec aria-label="One less">−</button><span data-qty>0</span><button type="button" data-inc aria-label="One more">+</button></div></div></div>`).join('')}</div>`;
    $('strong', panel).textContent = p.title;
    $$('.dpx-sheet__list .dpx-row__title').forEach((el, i) => (el.textContent = variantsOf(p)[i].t));
    sheet.classList.add('is-open');
    requestAnimationFrame(() => sheet.classList.add('is-in'));
    paintCart();
  };
  const closeSheet = () => { sheet.classList.remove('is-in', 'is-open'); };
  const setCart = (open) => {
    drawerCart.classList.toggle('is-open', open);
    drawerCart.setAttribute('aria-hidden', !open);
    drawerCart.inert = !open;
  };
  drawerCart.inert = true;

  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a, [data-cart-close], [data-sheet-close]');
    if (!t) return;
    if (t.matches('[data-sheet-close]')) return closeSheet();
    if (t.matches('[data-cart-close]')) return setCart(false);
    if (t.matches('[data-cart-open], .dpx-toast__btn')) { e.preventDefault(); return setCart(true); }
    if (t.matches('[data-buy]')) return change(Number(t.dataset.buy), 0, 1);
    if (t.matches('[data-line]')) {
      const l = cart.get(t.closest('[data-key]').dataset.key);
      return change(l.pid, Number(l.key.split(':')[1]), Number(t.dataset.line));
    }
    if (!t.matches('[data-add], [data-inc], [data-dec]')) return;
    const row = t.closest('[data-pid]');
    const pid = Number(row.dataset.pid);
    const many = variantsOf(window.DH_PRODUCTS[pid]).length > 1;
    if (row.dataset.vid !== undefined) return change(pid, Number(row.dataset.vid), t.matches('[data-dec]') ? -1 : 1);
    if (many && !t.matches('[data-dec]')) return openSheet(pid);
    const existing = [...cart.values()].find((l) => l.pid === pid);
    change(pid, existing ? Number(existing.key.split(':')[1]) : 0, t.matches('[data-dec]') ? -1 : 1);
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeSheet(); setCart(false); setDrawer(false);
  });
  /* product ids are positional, so drop saved lines that no longer match */
  cart.forEach((l, key) => { if (window.DH_PRODUCTS[l.pid]?.title !== l.title) cart.delete(key); });
  paintCart();

  setTimeout(() => $('#dhb-bubble').classList.add('dh-say'), 8000);
})();

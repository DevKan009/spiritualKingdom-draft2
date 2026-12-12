/* Header, hero, drawer, search and cart behaviour. The page body has its own script, js/body.js. */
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
          <a class="btn btn--block" href="#">Proceed to checkout</a></div>
      </aside>
    </div>
    <div class="dpx-toast" role="status"><span class="dpx-toast__t">Added to cart</span><button type="button" class="dpx-toast__btn">View cart</button></div>
    <div class="dpx-sheet"><div class="dpx-sheet__bg" data-sheet-close></div>
      <div class="dpx-sheet__panel" role="dialog" aria-modal="true" aria-label="Choose an option"></div></div>`);

  const drawerCart = $('#CartDrawer'), toast = $('.dpx-toast'), sheet = $('.dpx-sheet');
  const qtyFor = (pid) => [...cart.values()].filter((l) => l.pid === pid).reduce((a, l) => a + l.qty, 0);
  /* Every order ships with a free 5 Mukhi Rudraksha (index.html, .gift section) */
  const giftLine = '<div class="clone-cart__line clone-cart__gift"><img src="assets/img/products/free-rudraksha-2.jpg" alt=""><div><b>5 Mukhi Rudraksha</b><small>Free gift with every order</small></div><span class="clone-cart__free">Free</span></div>';
  const paintCart = () => {
    const lines = [...cart.values()];
    const count = lines.reduce((a, l) => a + l.qty, 0);
    $('.header-cart-count').textContent = count;
    $('[data-cart-count]').textContent = count;
    $('[data-total]').textContent = rupees(lines.reduce((a, l) => a + l.qty * amount(l.price), 0));
    $('.clone-cart__items').innerHTML = lines.length ? lines.map((l) => `
      <div class="clone-cart__line" data-key="${l.key}"><img src="${l.img}" alt="">
        <div><b></b><small></small></div>
        <div class="clone-cart__qty"><button type="button" data-line="-1" aria-label="One less">−</button><span>${l.qty}</span><button type="button" data-line="1" aria-label="One more">+</button></div></div>`).join('') + giftLine
      : '<p class="clone-cart__empty">Your cart is empty.</p>';
    $$('.clone-cart__line[data-key]').forEach((el) => {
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

  /* Products from the page body carry no catalogue id; they are keyed by title. */
  const skChange = (line, delta) => {
    line.qty += delta;
    line.qty > 0 ? cart.set(line.key, line) : cart.delete(line.key);
    paintCart();
  };
  window.SKCart = {
    add({ title, img, price }) {
      const key = 'sk:' + title;
      skChange(cart.get(key) || { key, sk: true, title, img, price, variant: '', qty: 0 }, 1);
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
      if (l.sk) return skChange(l, Number(t.dataset.line));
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
  cart.forEach((l, key) => { if (!l.sk && window.DH_PRODUCTS[l.pid]?.title !== l.title) cart.delete(key); });
  paintCart();

  setTimeout(() => $('#dhb-bubble').classList.add('dh-say'), 8000);
})();

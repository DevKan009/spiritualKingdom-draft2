/* Page body behaviour (from astrotalkcopy). The header, hero, drawer, cart and footer are app.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const body = $('.sk-body');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const status = $('#status');
  const announce = (msg) => { status.textContent = msg; };

  /* Tabs: bestsellers and shop-by */
  $$('[data-tabs]', body).forEach((root) => {
    const buttons = $$('[data-tab]', root);
    const link = $('[data-tab-more]', root);
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn));
      $$('[data-panel]', root).forEach((p) => { p.hidden = p.dataset.panel !== btn.dataset.tab; });
      $('span', link).textContent = btn.dataset.more;
      link.href = btn.dataset.url;
      if (btn.dataset.desc) $('.sb-sub', root).textContent = btn.dataset.desc;
    }));
  });

  /* Add to cart: goes into the header's cart (window.SKCart, app.js) */
  body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sk-add]');
    if (!btn) return;
    const card = btn.closest('article');
    const title = $('h3', card).textContent.trim();
    window.SKCart.add({ title, img: $('img', card)?.currentSrc || $('img', card)?.src || '', price: $('.sk-now', card)?.textContent.trim() || '' });
    announce(`${title} added to cart`);
    btn.classList.add('done');
    btn.textContent = 'Added';
    clearTimeout(btn.timer);
    btn.timer = setTimeout(() => { btn.classList.remove('done'); btn.textContent = 'Add to cart'; }, 1600);
  });

  /* Stories */
  const reels = $$('.reel', body);
  reels.forEach((reel) => {
    const video = $('video', reel);
    const play = $('.reel-play', reel);
    play.addEventListener('click', () => {
      if (!video.paused) return video.pause();
      reels.forEach((r) => $('video', r).pause());
      video.play().catch(() => announce('This video could not be played.'));
    });
    video.addEventListener('play', () => { reel.classList.add('playing'); play.firstElementChild.style.opacity = 0; });
    video.addEventListener('pause', () => { reel.classList.remove('playing'); play.firstElementChild.style.opacity = ''; });
    $('[data-like]', reel).addEventListener('click', (e) => {
      const b = e.currentTarget;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    });
    $('[data-share]', reel).addEventListener('click', () => {
      if (navigator.share) navigator.share({ url: video.src }).catch(() => {});
      else navigator.clipboard?.writeText(video.src).then(() => announce('Video link copied'));
    });
  });

  /* Promise section: scroll position drives the active step. The sticky top follows the header (sk-body.css). */
  const why = $('[data-why]', body);
  const grid = why.firstElementChild;
  const points = $$('.wp', why);
  const media = $$('.med-media', why);
  const bars = $$('.med-steps i', why);
  let step = -1;
  let whyVisible = false;
  const setStep = (i) => {
    if (i === step) return;
    step = i;
    points.forEach((p) => {
      const on = Number(p.dataset.step) === i;
      p.classList.toggle('on', on);
      p.setAttribute('aria-current', on);
    });
    bars.forEach((b, k) => b.classList.toggle('on', k === i));
    media.forEach((el, k) => el.classList.toggle('on', k === i));
    playStep();
  };
  const playStep = () => media.forEach((el, k) => {
    const v = $('video', el);
    if (!v) return;
    if (k === step && whyVisible && !reduced) v.play().catch(() => {});
    else v.pause();
  });
  const travel = () => why.offsetHeight - grid.offsetHeight;
  const stickTop = () => parseFloat(getComputedStyle(grid).top) || 0;
  const onScroll = () => {
    const done = (stickTop() - why.getBoundingClientRect().top) / travel();
    setStep(Math.min(3, Math.max(0, Math.floor(done * 4))));
  };
  addEventListener('scroll', onScroll, { passive: true });
  new IntersectionObserver(([entry]) => { whyVisible = entry.isIntersecting; playStep(); }).observe(grid);
  points.forEach((p) => p.addEventListener('click', () => {
    const i = Number(p.dataset.step);
    scrollTo({ top: why.getBoundingClientRect().top + scrollY - stickTop() + travel() * (i + 0.5) / 4, behavior: reduced ? 'auto' : 'smooth' });
  }));
  onScroll();

  /* Sliders: new launches and reviews */
  $$('[data-slider]', body).forEach((root) => {
    const vp = $('.slider-vp', root);
    const prev = $('[data-prev]', root);
    const next = $('[data-next]', root);
    const fill = $('.progress i', root);
    const stepWidth = () => vp.firstElementChild.firstElementChild.offsetWidth + parseFloat(getComputedStyle(vp.firstElementChild).columnGap);
    const update = () => {
      const max = vp.scrollWidth - vp.clientWidth;
      prev.disabled = vp.scrollLeft <= 2;
      next.disabled = vp.scrollLeft >= max - 2;
      if (fill) fill.style.width = `${Math.min(100, ((vp.scrollLeft + vp.clientWidth) / vp.scrollWidth) * 100)}%`;
    };
    prev.addEventListener('click', () => vp.scrollBy({ left: -stepWidth(), behavior: reduced ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => vp.scrollBy({ left: stepWidth(), behavior: reduced ? 'auto' : 'smooth' }));
    vp.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(vp);
  });

  /* All products: filter, sort, view more */
  const all = $('[data-all]', body);
  const page = Number(all.dataset.page);
  const productGrid = $('.all-grid', all);
  const products = $$('.pc', productGrid);
  const chips = $$('.chip', all);
  const select = $('select', all);
  const loadMore = $('[data-more]', all);
  let types = [];
  let typeLabel = '';
  let limit = page;
  const has = (p) => !types.length || p.dataset.type.split(' ').some((t) => types.includes(t));
  const sorters = {
    featured: (a, b) => products.indexOf(a) - products.indexOf(b),
    low: (a, b) => a.dataset.price - b.dataset.price,
    high: (a, b) => b.dataset.price - a.dataset.price,
    disc: (a, b) => b.dataset.off - a.dataset.off,
  };
  const render = () => {
    const sorted = [...products].sort(sorters[select.value]);
    const matches = sorted.filter(has);
    products.forEach((p) => { p.hidden = true; });
    matches.slice(0, limit).forEach((p) => { p.hidden = false; });
    productGrid.append(...sorted);
    $('.count', all).textContent = `Showing ${Math.min(limit, matches.length)} of ${matches.length}${typeLabel ? ` · ${typeLabel}` : ''}`;
    $('.empty', all).hidden = matches.length > 0;
    loadMore.hidden = limit >= matches.length;
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip));
    types = chip.dataset.values.split(' ').filter(Boolean);
    typeLabel = '';
    limit = page;
    render();
  }));
  /* Category tiles, purpose cards and collection links elsewhere on the page (catalog.js) */
  all.addEventListener('sk:filter', (e) => {
    const { values, label } = e.detail;
    const chip = chips.find((c) => c.dataset.values === values);
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip));
    types = values.split(' ').filter(Boolean);
    typeLabel = chip ? '' : label;
    limit = page;
    render();
    announce(`Showing ${label || 'all'} products`);
  });
  select.addEventListener('change', render);
  loadMore.addEventListener('click', () => { limit += page; render(); });
  render();

  /* SEO read more */
  const readMore = $('[data-readmore]', body);
  readMore.addEventListener('click', () => {
    const more = $('#seo-more');
    more.hidden = !more.hidden;
    readMore.setAttribute('aria-expanded', !more.hidden);
    readMore.textContent = more.hidden ? 'Read More' : 'Read Less';
  });
})();

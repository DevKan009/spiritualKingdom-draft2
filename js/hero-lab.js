/* Hero lab: preview-only. Swaps the hero between the live version and the concepts. */
(() => {
  const scene = document.querySelector('[data-hero-scene]');
  if (!scene) return;
  const img = (id, n = 1) => `assets/img/products/p${id}-${n}.jpg`;
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  const every = (fn, ms) => { if (!reduced) timers.push(setInterval(fn, ms)); };

  /* ---------- A: editorial split ---------- */
  const picks = [
    ['004', '5 Mukhi Rudraksha Mala', '₹448'],
    ['008', 'Money Magnet Bracelet', '₹449'],
    ['024', 'Citrine Crystal Tree', '₹698'],
  ];
  const editorial = (items) => `
  <div class="hl hl-a"${items.length > 1 ? ' data-rotate' : ''}>
    <div class="hl-a__copy">
      <h1 class="hl-a__h">Sacred beads.<br>Honest stones.</h1>
      <p class="hl-a__p">Natural Rudraksha, crystal bracelets and pyrite, delivered across India. Every order comes with a free 5 Mukhi Rudraksha.</p>
      <div class="hl-a__ctas">
        <a class="hl-btn hl-btn--solid" href="#">Shop Rudraksha ${arrow}</a>
        <a class="hl-btn hl-btn--line" href="#">Shop crystal bracelets</a>
      </div>
    </div>
    <figure class="hl-a__arch">
      ${items.map(([id, name], i) => `<img class="${i ? '' : 'is-on'}" src="${img(id)}" alt="${name}" width="600" height="600">`).join('')}
      <a class="hl-a__tag" href="#">${items.map(([, name, price], i) => `<span class="hl-a__tagi${i ? '' : ' is-on'}"><span>${name}</span><b>${price}</b></span>`).join('')}${arrow}</a>
      ${items.length > 1 ? `<div class="hl-a__dots">${items.map(([, name], i) => `<button aria-label="${name}" aria-pressed="${!i}"></button>`).join('')}</div>` : ''}
    </figure>
  </div>`;
  const initA = (root) => {
    if (!root.hasAttribute('data-rotate')) return;
    const imgs = [...root.querySelectorAll('.hl-a__arch img')];
    const tags = [...root.querySelectorAll('.hl-a__tagi')];
    const dots = [...root.querySelectorAll('.hl-a__dots button')];
    let i = 0;
    const go = (n) => {
      i = (n + imgs.length) % imgs.length;
      [imgs, tags].forEach((set) => set.forEach((el, k) => el.classList.toggle('is-on', k === i)));
      dots.forEach((d, k) => d.setAttribute('aria-pressed', k === i));
    };
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    every(() => go(i + 1), 4500);
  };

  /* ---------- D: jharokha (temple windows) ---------- */
  /* An ogee arch in a 100 x 140 box; drawn twice: as the window clip and as the gold frame. */
  const OGEE = 'M2,138 L2,58 C2,36 26,30 40,18 Q48,11 50,2 Q52,11 60,18 C74,30 98,36 98,58 L98,138 Z';
  const OGEE_IN = 'M8,132 L8,60 C8,42 30,36 43,25 Q49,19 50,12 Q51,19 57,25 C70,36 92,42 92,60 L92,132 Z';
  const windowSet = (side, items) => `
    <figure class="hl-d__win hl-d__win--${side}">
      <svg class="hl-d__clipdef" width="0" height="0" aria-hidden="true"><clipPath id="ogee-${side}" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .00714)" d="${OGEE}"/></clipPath></svg>
      <div class="hl-d__glass" style="clip-path:url(#ogee-${side})">
        ${items.map(([id, name], i) => `<img class="${i ? '' : 'is-on'}" src="${img(id)}" alt="${name}" width="600" height="600">`).join('')}
      </div>
      <svg class="hl-d__frame" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="${OGEE}"/><path class="in" d="${OGEE_IN}"/>
      </svg>
      <span class="hl-d__finial" aria-hidden="true"></span>
      <figcaption class="hl-d__cap">${items.map(([, name, price], i) => `<span class="${i ? '' : 'is-on'}">${name} <b>${price}</b></span>`).join('')}</figcaption>
    </figure>`;
  const D = `
  <div class="hl hl-d">
    ${windowSet('l', [['004', '5 Mukhi Rudraksha Mala', '₹448'], ['015', 'Rudraksha Silver Capping Bracelet', '₹1,889'], ['018', '5 Mukhi Rudraksha Bead', '₹199']])}
    <div class="hl-d__copy">
      <svg class="hl-d__orn" viewBox="0 0 160 20" aria-hidden="true"><path d="M0 10h62M98 10h62" /><path d="M80 2l8 8-8 8-8-8z" /><circle cx="68" cy="10" r="2"/><circle cx="92" cy="10" r="2"/></svg>
      <h1 class="hl-d__h">Where every bead<br>carries a blessing</h1>
      <p class="hl-d__p">Rudraksha, crystals and pyrite, chosen piece by piece and delivered across India.</p>
      <div class="hl-d__ctas">
        <a class="hl-btn hl-btn--solid" href="#">Shop Rudraksha ${arrow}</a>
        <a class="hl-btn hl-btn--line" href="#">Shop crystals</a>
      </div>
      <p class="hl-d__gift"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg>Free 5 Mukhi Rudraksha with every order</p>
    </div>
    ${windowSet('r', [['008', 'Money Magnet Bracelet', '₹449'], ['013', 'Rose Quartz Sphere', '₹998'], ['024', 'Citrine Crystal Tree', '₹698']])}
  </div>`;
  const initD = (root) => {
    const wins = [...root.querySelectorAll('.hl-d__win')];
    let n = 0;
    every(() => {
      const w = wins[n % 2];
      const imgs = [...w.querySelectorAll('.hl-d__glass img')];
      const caps = [...w.querySelectorAll('.hl-d__cap span')];
      const cur = imgs.findIndex((x) => x.classList.contains('is-on'));
      const nx = (cur + 1) % imgs.length;
      [imgs, caps].forEach((set) => set.forEach((el, k) => el.classList.toggle('is-on', k === nx)));
      n++;
    }, 2600);
  };

  /* ---------- E: mandala of intentions ---------- */
  const intents = [
    { k: 'Devotion', id: '004', name: '5 Mukhi Rudraksha Mala', price: '₹448', line: 'Five-faced Rudraksha for japa, prayer and a steadier mind.', cta: 'Shop Rudraksha' },
    { k: 'Wealth', id: '008', name: 'Money Magnet Bracelet', price: '₹449', line: 'Citrine, pyrite and tiger eye, strung together for abundance.', cta: 'Shop wealth' },
    { k: 'Love', id: '013', name: 'Rose Quartz Sphere', price: '₹998', line: 'The stone of the heart, for warmth at home and in relationships.', cta: 'Shop love' },
    { k: 'Protection', id: '019', n: 4, name: 'Black Tourmaline Evil Eye Bracelet', price: '₹297', line: 'Black tourmaline with an evil-eye bead, worn as a quiet shield.', cta: 'Shop protection' },
    { k: 'Vastu', id: '024', name: 'Citrine Crystal Tree', price: '₹698', line: 'A citrine tree for the south-east corner of your home or desk.', cta: 'Shop Vastu' },
  ];
  const petals = Array.from({ length: 16 }, (_, i) => `<ellipse cx="200" cy="112" rx="15" ry="48" transform="rotate(${i * 22.5} 200 200)"/>`).join('');
  const petals2 = Array.from({ length: 32 }, (_, i) => `<path d="M200 22 q9 22 0 40 q-9 -18 0 -40z" transform="rotate(${i * 11.25} 200 200)"/>`).join('');
  const dots = Array.from({ length: 64 }, (_, i) => `<circle cx="200" cy="8" r="1.6" transform="rotate(${i * 5.625} 200 200)"/>`).join('');
  const E = `
  <div class="hl hl-e" style="--n:${intents.length}">
    <div class="hl-e__copy" aria-live="polite">
      <h1 class="hl-e__h">What are you<br>seeking today?</h1>
      <div class="hl-e__pick" role="tablist" aria-label="Intentions">${intents.map((t, i) => `<button role="tab" aria-selected="${!i}" data-i="${i}">${t.k}</button>`).join('')}</div>
      <div class="hl-e__info">
        <p class="hl-e__name"></p>
        <p class="hl-e__line"></p>
        <div class="hl-e__buy"><span class="hl-e__price"></span><a class="hl-btn hl-btn--solid" href="#"><span></span> ${arrow}</a></div>
      </div>
    </div>
    <div class="hl-e__stage">
      <svg class="hl-e__mandala" viewBox="0 0 400 400" aria-hidden="true">
        <g class="spin-slow"><g class="dotring">${dots}</g><g class="p2">${petals2}</g></g>
        <circle class="ring" cx="200" cy="200" r="150"/><circle class="ring thin" cx="200" cy="200" r="166"/>
        <g class="spin-rev"><g class="p1">${petals}</g></g>
        <circle class="ring" cx="200" cy="200" r="104"/>
      </svg>
      <div class="hl-e__core">${intents.map((t, i) => `<img class="${i ? '' : 'is-on'}" src="${img(t.id, t.n || 1)}" alt="${t.name}" width="600" height="600">`).join('')}</div>
      <div class="hl-e__orbit">${intents.map((t, i) => `<button class="hl-e__bead${i ? '' : ' is-on'}" data-i="${i}" style="--a:${i * (360 / intents.length) - 90}deg" aria-label="${t.k}: ${t.name}"><img src="${img(t.id, t.n || 1)}" alt="" width="120" height="120"><span>${t.k}</span></button>`).join('')}</div>
    </div>
  </div>`;
  const initE = (root) => {
    let i = 0;
    const tabs = [...root.querySelectorAll('.hl-e__pick button')];
    const beads = [...root.querySelectorAll('.hl-e__bead')];
    const cores = [...root.querySelectorAll('.hl-e__core img')];
    const info = root.querySelector('.hl-e__info');
    const set = (n, auto) => {
      i = (n + intents.length) % intents.length;
      const t = intents[i];
      tabs.forEach((b, k) => b.setAttribute('aria-selected', k === i));
      beads.forEach((b, k) => b.classList.toggle('is-on', k === i));
      cores.forEach((im, k) => im.classList.toggle('is-on', k === i));
      info.classList.remove('in'); void info.offsetWidth; info.classList.add('in');
      root.querySelector('.hl-e__name').textContent = t.name;
      root.querySelector('.hl-e__line').textContent = t.line;
      root.querySelector('.hl-e__price').textContent = t.price;
      root.querySelector('.hl-e__buy a span').textContent = t.cta;
      if (!auto) { timers.forEach(clearInterval); timers = []; }
    };
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) set(+b.dataset.i); });
    set(0, true);
    every(() => set(i + 1, true), 5000);
  };

  /* ---------- switcher ---------- */
  const views = { current: null, a: [editorial(picks.slice(0, 1)), initA], a2: [editorial(picks), initA], d: [D, initD], e: [E, initE] };
  const names = { current: 'Current', a: 'A · Editorial', a2: 'A2 · Editorial rotating', d: 'D · Jharokha', e: 'E · Mandala' };
  const hero = scene.querySelector('[data-hero]');
  const cta = scene.querySelector('[data-hero-cta]');
  let host = null;

  const show = (key) => {
    timers.forEach(clearInterval); timers = [];
    host?.remove(); host = null;
    const live = key === 'current';
    hero.hidden = !live;
    if (cta) cta.style.display = live ? '' : 'none';
    scene.dataset.lab = key;
    if (!live) {
      const t = document.createElement('div');
      t.innerHTML = views[key][0];
      host = t.firstElementChild;
      hero.after(host);
      views[key][1](host);
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === key));
    try { localStorage.setItem('heroLab', key); } catch (e) {}
  };

  const bar = document.createElement('div');
  bar.className = 'hl-bar';
  bar.innerHTML = `<span>Hero</span>${Object.keys(views).map((k) => `<button data-k="${k}">${names[k]}</button>`).join('')}`;
  bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.k); });
  document.body.append(bar);

  let start = new URLSearchParams(location.search).get('v');
  try { start = start || localStorage.getItem('heroLab'); } catch (e) {}
  show(views[start] !== undefined ? start : 'a');
})();

/* Renders product cards from window.SK_PRODUCTS (js/products.js) into the home page.
   Runs before body.js, which wires up tabs, sliders, add-to-cart and the All products filter.
   [data-cards="019 003 …" | "all"]  card list; data-cat="place" shows the Vastu placement, "none" hides the label
   [data-feat="012"]                 large feature card
   [data-count="purposes:wealth"]    "N pieces" counter (also "groups:vastu", "u500")
   [data-filter="money"]             link that filters All products (see body.js, sk:filter) */
(() => {
  const P = window.SK_PRODUCTS || [];
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rs = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
  const off = (p) => (p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0);
  const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
  const tags = (p) => [...p.groups, ...p.purposes, `s-${slug(p.stone)}`, p.price < 500 ? 'u500' : ''].filter(Boolean).join(' ');
  const price = (p) => `<div class="pc-price"><span class="sk-now">${rs(p.price)}</span>${off(p) ? `<s class="mrp"><span class="sr">MRP </span>${rs(p.mrp)}</s><span class="save">${off(p)}% off</span>` : ''}</div>`;
  const label = (p, mode) => {
    if (mode === 'none') return '';
    if (mode === 'place' && p.place) return `<p class="pc-cat pc-place"><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg><span class="sr">Place: </span>${esc(p.place)}</p>`;
    return `<p class="pc-cat">${esc(p.cat)}</p>`;
  };
  const card = (p, mode) => `<article class="pc" data-type="${tags(p)}" data-price="${p.price * 100}" data-off="${off(p)}">
    <div class="pc-media"><a href="#" tabindex="-1" aria-hidden="true"><img src="${esc(p.imgs[0])}" alt="" width="600" height="600" loading="lazy"></a></div>
    <div class="pc-body">${label(p, mode)}<h3 class="pc-name"><a href="#" title="${esc(p.name)}">${esc(p.name)}</a></h3>${price(p)}
    <button type="button" class="btn-add" data-sk-add>Add to cart</button></div></article>`;

  document.querySelectorAll('[data-cards]').forEach((el) => {
    const ids = el.dataset.cards === 'all' ? P.map((p) => p.id) : el.dataset.cards.split(/\s+/);
    el.innerHTML = ids.map((id) => byId[id]).filter(Boolean).map((p) => card(p, el.dataset.cat)).join('');
  });

  document.querySelectorAll('[data-feat]').forEach((el) => {
    const p = byId[el.dataset.feat];
    if (!p) return;
    el.innerHTML = `<a class="feat-media" href="#" tabindex="-1" aria-hidden="true"><img src="${esc(p.imgs[1] || p.imgs[0])}" alt="" loading="lazy"></a>
      <div class="feat-body"><p class="pc-cat">${esc(p.place ? `Place: ${p.place}` : p.cat)}</p><h3><a href="#">${esc(p.name)}</a></h3>${price(p)}
      <button type="button" class="btn-add light" data-sk-add>Add to cart</button></div>`;
  });

  document.querySelectorAll('[data-count]').forEach((el) => {
    const [key, val] = el.dataset.count.split(':');
    const n = key === 'u500' ? P.filter((p) => p.price < 500).length : P.filter((p) => (p[key] || []).includes(val)).length;
    el.innerHTML = `${n} pieces<span class="sb-d"> · ${esc(el.textContent)}</span>`;
  });

  /* Filter links: scroll to All products and apply the filter */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-filter]');
    if (!a) return;
    const all = document.querySelector('[data-all]');
    if (!all) return;
    e.preventDefault();
    all.dispatchEvent(new CustomEvent('sk:filter', { detail: { values: a.dataset.filter, label: a.dataset.label || '' } }));
    all.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
})();

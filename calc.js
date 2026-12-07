// Shared math + settings for every design variant.
(function () {
  const KEY = 'wax-melter-settings';
  const DEFAULTS = { count: 1, fo: 8, ratio: 0.9 };

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }

  // Container holds `water` g of water. Total fill = water * ratio * count.
  // With fragrance, the total stays the same: fragrance = fo% of wax weight.
  function compute(v) {
    const water = parseFloat(v.water);
    const count = Math.max(1, parseInt(v.count) || 1);
    const fo = parseFloat(v.fo);
    const ratio = parseFloat(v.ratio);
    if (!(water > 0) || !(ratio > 0)) return null;
    const total = water * ratio * count;
    const p = fo > 0 ? fo / 100 : 0;
    const wax = total / (1 + p);
    return { water, count, fo: p * 100, ratio, total, wax, oil: total - wax, share: p / (1 + p) };
  }

  const fmt = n => (Math.round(n * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 });

  // ids: { water, count, fo, ratio } element ids (count/fo/ratio optional)
  function bind(ids, render) {
    const el = k => ids[k] && document.getElementById(ids[k]);
    const saved = load();
    if (saved.ratio === "0.86") delete saved.ratio; // old default
    ['count', 'fo', 'ratio'].forEach(k => { if (el(k)) el(k).value = saved[k] ?? DEFAULTS[k]; });
    const qw = new URLSearchParams(location.search).get('water');
    if (qw && el('water')) el('water').value = qw;

    function update() {
      const v = {};
      ['water', 'count', 'fo', 'ratio'].forEach(k => { v[k] = el(k) ? el(k).value : DEFAULTS[k]; });
      localStorage.setItem(KEY, JSON.stringify({ count: v.count, fo: v.fo, ratio: v.ratio }));
      render(compute(v), v);
    }
    ['water', 'count', 'fo', 'ratio'].forEach(k => { if (el(k)) el(k).addEventListener('input', update); });
    update();
  }

  // Small bar to hop between design variants.
  function switcher(current) {
    const pages = [['jar.html', 'Jar'], ['recipe.html', 'Recipe'], ['flame.html', 'Flame'], ['original.html', 'Original']];
    const nav = document.createElement('nav');
    nav.innerHTML = pages.map(([href, name]) =>
      `<a href="${href}" style="padding:6px 12px;border-radius:99px;text-decoration:none;color:${name === current ? '#fff' : '#555'};background:${name === current ? '#333' : 'transparent'}">${name}</a>`
    ).join('');
    nav.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:4px;border-radius:99px;background:rgba(255,255,255,.85);backdrop-filter:blur(8px);box-shadow:0 2px 12px rgba(0,0,0,.15);font:13px -apple-system,sans-serif;z-index:99';
    document.body.appendChild(nav);
  }

  window.Wax = { compute, fmt, bind, switcher };
})();

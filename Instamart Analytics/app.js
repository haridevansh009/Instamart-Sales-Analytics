let s = 7;
const R = () => (s = s * 16807 % 2147483647) / 2147483647,
  pick = (a, w) => {
    let r = R() * w.reduce((x, y) => x + y), i = 0;
    while ((r -= w[i]) > 0) i++;
    return a[i];
  };
const cats = {
  'Fruits & Vegetables': ['Fresh produce', ['Bananas 1 kg', 60], ['Onions 1 kg', 45], ['Tomatoes 500 g', 35], ['Apples 4 pc', 180], ['Spinach bunch', 30]],
  'Dairy & Breakfast': ['Fresh & chilled', ['Toned milk 1 L', 68], ['Eggs 12 pc', 95], ['Curd 400 g', 45], ['Butter 500 g', 285], ['Brown bread', 55]],
  'Snacks & Beverages': ['Ready to consume', ['Potato chips', 40], ['Cola 2 L', 99], ['Instant coffee', 320], ['Biscuits pack', 35], ['Mixed juice 1 L', 125]],
  'Household Essentials': ['Non-food', ['Detergent 2 kg', 420], ['Dishwash gel', 125], ['Floor cleaner', 210], ['Garbage bags', 99], ['Tissue rolls', 180]],
  'Personal Care': ['Non-food', ['Shampoo 340 ml', 340], ['Toothpaste', 110], ['Soap 4 pack', 160], ['Face wash', 220], ['Deodorant', 250]],
  'Packaged Foods': ['Staples & pantry', ['Atta 5 kg', 290], ['Basmati rice 1 kg', 160], ['Noodles 12 pack', 168], ['Sunflower oil 1 L', 155], ['Tomato ketchup', 120]]
};
const P = [];
Object.entries(cats).forEach(([c, [t, ...l]]) => l.forEach(([n, p]) => P.push({ n, p, c, t, q: 3.5 + R() * 1.3, w: .3 + R() * R() * 3 })));
const O = [['Bengaluru', 1, 'Large', 2019], ['Bengaluru', 1, 'Medium', 2022], ['Mumbai', 1, 'Large', 2020], ['Delhi', 1, 'Medium', 2021], ['Hyderabad', 1, 'Medium', 2022], ['Pune', 2, 'Medium', 2021], ['Jaipur', 2, 'Small', 2023], ['Lucknow', 2, 'Small', 2023], ['Agra', 3, 'Small', 2024], ['Indore', 3, 'Small', 2024]].map(([city, tier, size, year], i) => ({ id: 'IM-' + city.slice(0, 3).toUpperCase() + (i + 1), city, tier: 'Tier ' + tier, size, year }));
const D0 = Date.UTC(2026, 0, 1), N = 359, day = i => new Date(D0 + i * 864e5).toISOString().slice(0, 10), rows = [];
let oid = 0;
for (let d = 0; d < N; d++) {
  const we = [0, 6].includes(new Date(D0 + d * 864e5).getUTCDay()), n = Math.round((22 + d / 18) * (we ? 1.3 : 1) * (d > 285 && d < 315 ? 1.25 : 1) * (.85 + R() * .3));
  for (let j = 0; j < n; j++) {
    const o = pick(O, [9, 7, 9, 8, 6, 5, 3, 3, 2, 2]), h = pick([7, 9, 12, 15, 18, 20, 22], [10, 14, 12, 8, 20, 26, 10]), u = Math.floor(R() ** 2 * 1400), used = new Set;
    oid++;
    for (let l = 1 + Math.floor(R() * 4); l > 0; l--) {
      const p = pick(P, P.map(x => x.w));
      if (used.has(p)) continue;
      used.add(p);
      const qty = pick([1, 2, 3], [7, 2, 1]);
      rows.push({ d, oid, u, h, o, p, qty, v: p.p * qty, r: R() < .7 ? Math.max(1, Math.min(5, Math.round(p.q + R() * 1.6 - .8))) : null });
    }
  }
}
const F = { city: r => r.o.city, category: r => r.p.c, 'product type': r => r.p.t, 'outlet size': r => r.o.size, 'location tier': r => r.o.tier, established: r => String(r.o.year) };
let from = N - 90, to = N - 1, sel = {}, tab = 'Overview', gran = 'Weekly', sk = 3, dir = -1, charts = [];
const $ = i => document.getElementById(i), inr = x => '₹' + Math.round(x).toLocaleString('en-IN'), sum = a => a.reduce((t, r) => t + r.v, 0);
function group(a, key) {
  const m = new Map;
  a.forEach(r => {
    const k = key(r);
    let g = m.get(k);
    if (!g) m.set(k, g = { k, v: 0, q: 0, o: new Set, rs: 0, rn: 0, x: r });
    g.v += r.v;
    g.q += r.qty;
    g.o.add(r.oid);
    if (r.r) {
      g.rs += r.r;
      g.rn++;
    }
  });
  return [...m.values()].sort((a, b) => b.v - a.v);
}
const match = r => Object.entries(sel).every(([k, v]) => !v || F[k](r) === v);
function kpi(a) {
  const o = new Set(a.map(r => r.oid)).size, g = group(a, () => 1)[0];
  return [sum(a), o, o ? sum(a) / o : 0, g ? g.q : 0, g && g.rn ? g.rs / g.rn : 0];
}
function filters() {
  $('f').innerHTML = `<label>From<input type="date" id="a" min="${day(0)}" max="${day(N - 1)}" value="${day(from)}"></label><label>To<input type="date" id="b" min="${day(0)}" max="${day(N - 1)}" value="${day(to)}"></label><label>Period<select id="per"><option value="">Choose</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="${N}">2026 to date</option></select></label>` + Object.entries(F).map(([k, f]) => `<label>${k[0].toUpperCase() + k.slice(1)}<select data-k="${k}"><option value="">All</option>${[...new Set(rows.map(f))].sort().map(v => `<option ${sel[k] === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`).join('') + '<button id="reset">Reset filters</button>';
  const idx = v => Math.round((Date.parse(v) - D0) / 864e5);
  ['a', 'b'].forEach(i => $(i).onchange = () => {
    const x = idx($('a').value), y = idx($('b').value);
    if (x >= 0 && y < N && x <= y) {
      from = x;
      to = y;
    }
    filters();
    draw();
  });
  $('per').onchange = e => {
    if (!e.target.value) return;
    to = N - 1;
    from = N - e.target.value;
    filters();
    draw();
  };
  document.querySelectorAll('[data-k]').forEach(e => e.onchange = () => {
    sel[e.dataset.k] = e.target.value;
    draw();
  });
  $('reset').onclick = () => {
    sel = {};
    from = N - 90;
    to = N - 1;
    filters();
    draw();
  };
}
const card = (t, body, note = '') => `<section class="c"><h2>${t}</h2>${body}<div class="m">${note}</div></section>`,
  cv = i => `<div class="h"><canvas id="${i}" role="img" aria-label="${i} chart"></canvas></div>`;
function chart(id, type, labels, sets, extra = {}) {
  const c = getComputedStyle(document.body).color;
  Chart.defaults.color = c;
  Chart.defaults.borderColor = 'rgba(128,140,170,.2)';
  charts.push(new Chart($(id), {
    type,
    data: { labels, datasets: sets },
    options: { maintainAspectRatio: false, animation: false, plugins: { legend: { display: sets.length > 1 || type === 'doughnut' } }, ...extra }
  }));
}
const bar = (id, g, key, val = x => x.v, h) => chart(id, 'bar', g.map(x => x.k), [{ label: 'Value', data: g.map(val), backgroundColor: '#f26a1b' }], {
  indexAxis: h ? 'y' : 'x',
  onClick: (e, el) => {
    if (key && el[0]) {
      sel[key] = g[el[0].index].k;
      filters();
      draw();
    }
  }
});
function draw() {
  charts.forEach(c => c.destroy());
  charts = [];
  const all = rows.filter(match), a = all.filter(r => r.d >= from && r.d <= to), len = to - from + 1, has = from - len >= 0, prev = has ? all.filter(r => r.d >= from - len && r.d < from) : [];
  const now = kpi(a), was = kpi(prev), delta = i => has && was[i] ? (now[i] / was[i] - 1) * 100 : null,
    tag = x => x === null ? '<span class="m">N/A</span>' : `<span class="${x < 0 ? 'dn' : 'up'}">${x < 0 ? '▼' : '▲'} ${Math.abs(x).toFixed(1)}%</span> <span class="m">vs previous ${len} days</span>`;
  $('k').innerHTML = ['Total sales', 'Total orders', 'Average order value', 'Units sold', 'Average rating'].map((t, i) => card(t, `<div class="v">${i == 0 || i == 2 ? inr(now[i]) : i == 4 ? (now[4] ? now[4].toFixed(2) + ' / 5' : 'N/A') : now[i].toLocaleString('en-IN')}</div>${tag(delta(i))}`)).join('') + card('Sales growth', `<div class="v">${delta(0) === null ? 'N/A' : delta(0).toFixed(1) + '%'}</div>`, 'Against the previous equal period');
  $('tabs').innerHTML = ['Overview', 'Products', 'Outlets & locations', 'Customers', 'Insights', 'About'].map(t => `<button aria-pressed="${t === tab}">${t}</button>`).join('');
  [...$('tabs').children].forEach(b => b.onclick = () => {
    tab = b.textContent;
    draw();
  });
  const V = $('view');
  if (!a.length) {
    V.innerHTML = '<p>No sales match these filters. Reset or widen them.</p>';
    return;
  }
  const C = group(a, r => r.p.c), PR = group(a, r => r.p.n), T = sum(a), pc = x => (x / T * 100).toFixed(1) + '%';
  const bk = d => gran === 'Daily' ? day(d) : gran === 'Weekly' ? 'Wk ' + day(from + Math.floor((d - from) / 7) * 7).slice(5) : day(d).slice(0, 7),
    series = (data, shift) => {
      const m = new Map;
      for (let d = from; d <= to; d++) m.set(bk(d), 0);
      data.forEach(r => {
        const k = bk(r.d + shift);
        m.set(k, m.get(k) + r.v);
      });
      return m;
    },
    cur = series(a, 0), E = [...cur].sort((x, y) => y[1] - x[1]);
  if (tab === 'Overview') {
    V.innerHTML = `<div class="g" style="grid-template-columns:1fr">${card('Are sales rising, and when do they peak?', `<div class="f">${['Daily', 'Weekly', 'Monthly'].map(g => `<button data-g="${g}" aria-pressed="${g === gran}">${g}</button>`).join('')}</div>` + cv('trend'), `Peak: ${E[0][0]} (${inr(E[0][1])}). Low: ${E.at(-1)[0]} (${inr(E.at(-1)[1])}). First and last buckets may be partial.`)}</div><div class="g">${card('Sales by category', cv('cat'), 'Click a bar to filter by category.')}${card('Contribution to sales', cv('don'), C.map(x => `${x.k}: ${pc(x.v)}, ${x.q} units`).join('<br>'))}</div>`;
    const sets = [{ label: 'Selected period', data: [...cur.values()], borderColor: '#f26a1b', pointRadius: 2 }];
    if (has) sets.push({ label: 'Previous period', data: [...series(prev, len).values()], borderColor: '#8290ad', borderDash: [5, 5], pointRadius: 0 });
    chart('trend', 'line', [...cur.keys()], sets);
    bar('cat', C, 'category', x => x.v, true);
    chart('don', 'doughnut', C.map(x => x.k), [{ data: C.map(x => x.v), backgroundColor: ['#f26a1b', '#3b5998', '#f9a66c', '#8290ad', '#15803d', '#c9a227'] }]);
    document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      gran = b.dataset.g;
      draw();
    });
  }
  if (tab === 'Products') {
    const val = [x => x.k, x => x.x.p.c, x => x.q, x => x.v, x => x.rn ? x.rs / x.rn : 0],
      rowsT = [...PR].sort((x, y) => (val[sk](x) > val[sk](y) ? 1 : -1) * dir);
    let cum = 0;
    V.innerHTML = `<div class="g">${card('Top 10 by revenue', cv('tr'))}${card('Top 10 by units', cv('tu'))}${card('Lowest 10 by revenue', cv('lo'))}${card('Pareto: cumulative share of sales (%)', cv('pa'))}${card('Revenue vs rating', cv('sc'), 'Horizontal: sales in ₹. Vertical: average rating.')}${card('All products', `<div class="w"><table><tr>${['Product', 'Category', 'Units', 'Sales', 'Rating'].map((h, i) => `<th data-s="${i}">${h} ↕</th>`).join('')}</tr>${rowsT.map(x => `<tr><td>${x.k}</td><td>${x.x.p.c}</td><td>${x.q}</td><td>${inr(x.v)}</td><td>${x.rn ? (x.rs / x.rn).toFixed(2) : 'N/A'}</td></tr>`).join('')}</table></div>`, 'Click a heading to sort.')}</div>`;
    bar('tr', PR.slice(0, 10), null, x => x.v, true);
    bar('tu', [...PR].sort((x, y) => y.q - x.q).slice(0, 10), null, x => x.q, true);
    bar('lo', PR.slice(-10).reverse(), null, x => x.v, true);
    bar('pa', PR, null, x => (cum += x.v) / T * 100);
    chart('sc', 'scatter', [], [{ data: PR.map(x => ({ x: x.v, y: x.rn ? x.rs / x.rn : null, n: x.k })), backgroundColor: '#f26a1b' }], { plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `${c.raw.n}: ${inr(c.raw.x)}, ${c.raw.y?.toFixed(2)}` } } } });
    document.querySelectorAll('[data-s]').forEach(h => h.onclick = () => {
      const i = +h.dataset.s;
      dir = i === sk ? -dir : -1;
      sk = i;
      draw();
    });
  }
  if (tab.startsWith('Outlets')) {
    const ti = group(a, r => r.o.tier), sz = group(a, r => r.o.size), yr = group(a, r => String(r.o.year)), ou = group(a, r => r.o.id), ci = group(a, r => r.o.city), hm = group(a, r => r.o.tier + '|' + r.o.size), mx = Math.max(...hm.map(x => x.v));
    V.innerHTML = `<div class="g">${card('Sales by city', cv('ci'), `Best: ${ci[0].k}. Weakest: ${ci.at(-1).k}. No map, as there are no coordinates.`)}${card('Orders by city', cv('co'))}${card('Sales by location tier', cv('ti'))}${card('Sales by outlet size', cv('sz'))}${card('Sales by establishment year', cv('yr'))}${card('Heatmap: tier × size', `<table><tr><th>Tier</th><th>Large</th><th>Medium</th><th>Small</th></tr>${['Tier 1', 'Tier 2', 'Tier 3'].map(t => `<tr><td>${t}</td>${['Large', 'Medium', 'Small'].map(z => {
      const g = hm.find(x => x.k === t + '|' + z);
      return `<td style="background:rgba(242,106,27,${g?.v / mx * .6 || 0})">${g ? inr(g.v) : '–'}</td>`;
    }).join('')}</tr>`).join('')}</table>`)}${card('Outlet ranking', `<div class="w"><table><tr><th>Outlet</th><th>Sales</th><th>Orders</th><th>AOV</th></tr>${ou.map(x => `<tr><td>${x.k}</td><td>${inr(x.v)}</td><td>${x.o.size}</td><td>${inr(x.v / x.o.size)}</td></tr>`).join('')}</table></div>`)}</div>`;
    bar('ci', ci, 'city', x => x.v, true);
    bar('co', ci, 'city', x => x.o.size, true);
    bar('ti', ti, 'location tier');
    bar('sz', sz, 'outlet size');
    bar('yr', yr, 'established');
  }
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], W = group(a, r => new Date(D0 + r.d * 864e5).getUTCDay()), H = group(a, r => r.h), cu = group(a, r => r.u), rep = cu.filter(x => x.o.size > 1).length / cu.length * 100;
  if (tab === 'Customers') {
    const by = (g, k) => g.find(x => x.k === k)?.o.size || 0,
      seg = group(a, r => {
        const n = cu.find(x => x.k === r.u).o.size;
        return n > 5 ? 'Loyal (6+)' : n > 1 ? 'Repeat (2–5)' : 'One-time';
      });
    V.innerHTML = `<div class="g">${card('Orders by day of week', cv('wd'))}${card('Orders by time slot (starting hour)', cv('hr'))}${card('Sales by customer segment', cv('sg'), `Repeat customer rate: ${rep.toFixed(1)}% of ${cu.length} customers ordered more than once in this selection.`)}</div>`;
    bar('wd', wd.map((k, i) => ({ k, n: by(W, i) })), null, x => x.n);
    bar('hr', [7, 9, 12, 15, 18, 20, 22].map(h => ({ k: h + ':00', n: by(H, h) })), null, x => x.n);
    bar('sg', seg);
  }
  if (tab === 'Insights') {
    const lo = C.at(-1), city = group(a, r => r.o.city), top = PR.slice(0, 5), low = PR.slice(-5),
      recs = [
        ['Protect stock of best sellers', `${top[0].k} leads; top 5 products bring ${pc(sum5(top))} of sales.`, 'Set safety stock and daily replenishment checks for these five.', `Avoiding a 3% stock-out loss would protect about ${inr(sum5(top) * .03)}.`],
        ['Grow the weakest category', `${lo.k} contributes ${pc(lo.v)} (${inr(lo.v)}).`, 'Test bundles with top-category items and in-app placement.', `A 10% lift would add about ${inr(lo.v * .1)}.`],
        ['Time promotions to peak demand', `${H[0].k}:00 slot and ${wd[W[0].k]} have the highest sales.`, 'Staff riders and pickers ahead of these windows and run offers in quieter slots.', `A 2% sales lift would add about ${inr(T * .02)}.`],
        ['Close the city gap', `${city[0].k}: ${inr(city[0].v)}. ${city.at(-1).k}: ${inr(city.at(-1).v)}.`, 'Pilot local assortment and first-order offers in the weakest city.', `A 15% lift there would add about ${inr(city.at(-1).v * .15)}.`],
        ['Review slow products', `Bottom 5 products bring ${pc(sum5(low))} of sales.`, `Review margins for ${low.map(x => x.k).join(', ')}; reduce depth where margins are weak.`, 'Less tied-up stock; value needs cost data, which is not included.']
      ];
    V.innerHTML = `<p>Top category: <b>${C[0].k}</b> (${pc(C[0].v)}). Strongest ${gran.toLowerCase()} bucket: <b>${E[0][0]}</b>. Top outlet: <b>${group(a, r => r.o.id)[0].k}</b>. Impact figures are estimates on the selected period.</p><div class="g">${recs.map(([t, o, x, i]) => card(t, `<p><b>Observation and metric:</b> ${o}</p><p><b>Action:</b> ${x}</p><p><b>Estimated impact:</b> ${i}</p>`)).join('')}</div>`;
  }
  if (tab === 'About') V.innerHTML = `<div class="g">${card('KPI definitions', `<p><b>Total sales</b> = Σ(price × quantity).<br><b>Total orders</b> = distinct order IDs, so multi-product orders count once.<br><b>AOV</b> = sales ÷ orders. With a product filter, only matching lines count.<br><b>Units sold</b> = Σ quantity.<br><b>Sales growth</b> = (current ÷ previous equal period − 1) × 100; N/A if that period starts before 1 Jan 2026.<br><b>Category contribution</b> = category sales ÷ total sales.<br><b>Average rating</b> = mean of rated order lines.</p>`)}${card('Project README', `<p><b>Objective:</b> show sales, product, outlet and purchase patterns for decisions.<br><b>Tools:</b> HTML, JavaScript, Chart.js.<br><b>Data:</b> seeded simulation of ${oid.toLocaleString('en-IN')} orders and ${rows.length.toLocaleString('en-IN')} lines, 1 Jan to 25 Dec 2026. Generated clean, so it has no duplicates, gaps or invalid values apart from optional ratings.<br><b>Method:</b> filter, aggregate, compare with the previous period. Patterns reflect simulation assumptions, not the real market.</p>`)}</div>`;
}
function sum5(g) {
  return g.reduce((t, x) => t + x.v, 0);
}
filters();
draw();

// HTML for each page, built from the deal data. Every value is escaped before it
// goes into the page. No external resources: the whole look is local CSS.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => Math.round((d.was - d.price) * 100) / 100;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

const VERDICTS = {
  "new-low": { label: "New low", cls: "v-new", hint: "Lowest price yet" },
  strong: { label: "Strong price", cls: "v-strong", hint: "A steep, real cut" },
  routine: { label: "Routine cut", cls: "v-routine", hint: "A real discount, but small" },
  "inflated-was": {
    label: "Inflated was-price",
    cls: "v-inflated",
    hint: "The headline % overstates the saving",
  },
};

export function verdictBadge(d) {
  const v = VERDICTS[d.verdict] || VERDICTS.strong;
  return `<span class="badge ${v.cls}" title="${escape(v.hint)}">${escape(v.label)} · ${pct(d)}% off</span>`;
}

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="save">save ${usd(saved(d))}</span></p>
  <p class="checked">Checked ${day(d.checked)}</p>
  <p class="actions"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">Why this is a deal</a>
  <a class="btn ghost" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listPage(deals, stats) {
  return `<section class="hero">
  <p class="kicker">Black Friday · Cyber Monday 2026 — checked today</p>
  <h1>Real deals, checked this morning.</h1>
  <p class="lede">Every price below was read from a published Black Friday roundup on
  Saturday 28 November 2026 and given a verdict: <strong>new low</strong>,
  <strong>strong price</strong>, <strong>routine cut</strong> or
  <strong>inflated was-price</strong>. No deal here is a guess — each one links
  to the store that sells it, and each one says when it was checked and where
  it was read.</p>
  <ul class="stats">
    <li><b>${stats.total}</b> deals checked</li>
    <li><b>${stats.newLows}</b> new lows</li>
    <li><b>${stats.stores}</b> stores</li>
    <li><b>${stats.avgPct}%</b> average cut</li>
    <li><b>${usd(stats.totalSaved)}</b> total saving if you bought one of each</li>
  </ul>
</section>
<section class="filters" aria-label="Search and filters">
  <label class="search">Search <input id="q" type="search" placeholder="Try “airpods”, “TV”, “LEGO”…"></label>
  <label>Category <select id="cat"><option value="">All categories</option></select></label>
  <label>Store <select id="store"><option value="">All stores</option></select></label>
  <label>Discount <select id="min">
    <option value="0">Any discount</option>
    <option value="20">20% off or more</option>
    <option value="30">30% off or more</option>
    <option value="40">40% off or more</option>
    <option value="50">50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="pct">Biggest discount first</option>
    <option value="saved">Biggest saving ($) first</option>
    <option value="price">Lowest price first</option>
    <option value="az">A–Z</option>
  </select></label>
  <label class="check"><input id="lows" type="checkbox"> New lows only</label>
</section>
<p class="count" id="count" aria-live="polite"></p>
<div class="grid" id="grid"></div>
<section class="method">
  <h2>How a deal earns its verdict</h2>
  <dl>
    <dt><span class="badge v-new">New low</span></dt>
    <dd>The roundup that reported it says this is the lowest price yet for the product — a first-ever drop or a new record low.</dd>
    <dt><span class="badge v-strong">Strong price</span></dt>
    <dd>A steep cut (usually 25% or more) on a product worth buying at that price.</dd>
    <dt><span class="badge v-routine">Routine cut</span></dt>
    <dd>A real discount, but a small one, or one the product sees often. The Switch 2 bundle is the example: 9% off a console that is almost never discounted.</dd>
    <dt><span class="badge v-inflated">Inflated was-price</span></dt>
    <dd>The “was” price is a list price the product almost never sells at, so the headline percentage overstates the saving. We still list it — with the warning on the card.</dd>
  </dl>
  <p>Prices move fast on Black Friday weekend. Every deal says when it was checked and where it was read; confirm the price at the store before you buy. This site takes no payment and runs entirely from its own files — no tracking, no network requests.</p>
</section>`;
}

export function dealPage(d, related) {
  const v = VERDICTS[d.verdict] || VERDICTS.strong;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</p>
  <h1>${escape(d.title)}</h1>
  <p class="store big">${escape(d.store)}</p>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="save-line">That is ${pct(d)}% off — a saving of ${usd(saved(d))}.</p>
  <div class="verdict-box ${v.cls}">
    <h2>Verdict: ${escape(v.label)}</h2>
    <p>${escape(d.note)}</p>
  </div>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices change during Black Friday weekend — this was the price when checked, above. Confirm it at the store before buying.</p>
</article>
${related.length ? `<section class="related"><h2>More ${escape(d.category)} deals</h2><div class="grid">${related.map(card).join("")}</div></section>` : ""}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export { pct, saved, day, usd, escape };

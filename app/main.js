// Deal Scout: a deal finder that runs from static files, no network at run time.
// Routes:
//   #/                 the board, with search + filters
//   #/?cat=Audio&min=40&sort=pct   the board with filters preset (used by screenshots)
//   #/deal/<id>        one deal, with its verdict and related deals
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals, categories, stores, CHECKED_AT } from "./data.js";
import { card, listPage, dealPage, missing, pct, saved } from "./views.js";

const app = document.getElementById("app");
const $ = (sel, root = app) => root.querySelector(sel);

function stats() {
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const avgPct = Math.round(deals.reduce((s, d) => s + pct(d), 0) / deals.length);
  return {
    total: deals.length,
    newLows: deals.filter((d) => d.verdict === "new-low").length,
    stores: stores.length,
    avgPct,
    totalSaved: Math.round(totalSaved),
  };
}

function readState() {
  const q = new URLSearchParams(location.hash.split("?")[1] || "");
  return {
    q: q.get("q") || "",
    cat: q.get("cat") || "",
    store: q.get("store") || "",
    min: Number(q.get("min") || 0),
    sort: q.get("sort") || "pct",
    lows: q.get("lows") === "1",
  };
}

function applyFilters(state) {
  const needle = state.q.trim().toLowerCase();
  let shown = deals.filter(
    (d) =>
      (state.cat === "" || d.category === state.cat) &&
      (state.store === "" || d.store === state.store) &&
      pct(d) >= state.min &&
      (!state.lows || d.verdict === "new-low") &&
      (needle === "" ||
        `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(needle)),
  );
  const by = {
    pct: (a, b) => pct(b) - pct(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(by[state.sort] || by.pct);
  return shown;
}

function renderList(state) {
  app.innerHTML = listPage(deals, stats());
  const grid = $("#grid");
  const count = $("#count");
  const q = $("#q");
  const cat = $("#cat");
  const store = $("#store");
  const min = $("#min");
  const sort = $("#sort");
  const lows = $("#lows");

  for (const c of categories) cat.insertAdjacentHTML("beforeend", `<option>${c}</option>`);
  for (const s of stores) store.insertAdjacentHTML("beforeend", `<option>${s}</option>`);
  q.value = state.q;
  cat.value = state.cat;
  store.value = state.store;
  min.value = String(state.min);
  sort.value = state.sort;
  lows.checked = state.lows;

  const draw = () => {
    const s = {
      q: q.value,
      cat: cat.value,
      store: store.value,
      min: Number(min.value),
      sort: sort.value,
      lows: lows.checked,
    };
    const shown = applyFilters(s);
    grid.innerHTML = shown.length
      ? shown.map(card).join("")
      : "<p class=\"empty\">No deal matches. Try a different search or filter.</p>";
    count.textContent =
      shown.length === deals.length
        ? `Showing all ${deals.length} deals, checked ${new Date(CHECKED_AT).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })} (UTC).`
        : `Showing ${shown.length} of ${deals.length} deals.`;
  };
  for (const el of [q, cat, store, min, sort, lows]) el.addEventListener("input", draw);
  draw();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Scout`;
    if (!found) {
      app.innerHTML = missing();
    } else {
      const related = deals
        .filter((d) => d.category === found.category && d.id !== found.id)
        .sort((a, b) => pct(b) - pct(a))
        .slice(0, 4);
      app.innerHTML = dealPage(found, related);
    }
  } else {
    document.title = "Deal Scout — Black Friday 2026 deals, checked";
    renderList(readState());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();

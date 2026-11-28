// Friday Verdict v3 — wiring. Reads the deals from data.js, filters and
// sorts them with filters.js, and renders them with views.js. Runs entirely
// in the browser with no network request: the whole site is static files.

import { deals, checkedLabel } from "./data.js";
import { pickDeals, orderDeals, topSavers, comparedDeals, totals } from "./filters.js";
import { cardHTML, heroHTML, compareHTML, detailHTML, statsHTML } from "./views.js";

const state = {
  text: "",
  cat: "all",
  store: "all",
  minPct: 0,
  verdict: "all",
  newLowsOnly: false,
  sort: "best",
  detailId: null,
};

const $ = (id) => document.getElementById(id);

function fillSelect(el, values, label) {
  el.innerHTML = `<option value="all">${label}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join("");
}

function render() {
  const q = {
    text: state.text,
    cat: state.cat,
    store: state.store,
    minPct: state.minPct,
    verdict: state.verdict,
    newLowsOnly: state.newLowsOnly,
  };
  const picked = pickDeals(deals, q);
  const ordered = orderDeals(picked, state.sort);
  $("grid").innerHTML = ordered.map(cardHTML).join("") ||
    `<p class="empty">No deals match these filters. Loosen the search or the minimum discount.</p>`;
  $("count").textContent = `${ordered.length} of ${deals.length} deals`;
  // The hero strip and the comparison strip only change with the category
  // and store filters, not with the search text, so they stay put while the
  // user types. They are rendered once below; this render only touches the
  // grid and the count.
  const detail = $("detail");
  if (state.detailId) {
    const d = deals.find((x) => x.id === state.detailId);
    if (d) {
      detail.innerHTML = detailHTML(d);
      detail.classList.add("open");
      $("close-detail").addEventListener("click", () => {
        state.detailId = null;
        render();
      });
    }
  } else {
    detail.innerHTML = "";
    detail.classList.remove("open");
  }
}

function renderStatic() {
  const t = totals(deals);
  $("stats").innerHTML = statsHTML(t);
  $("checked").textContent = `All prices checked ${checkedLabel} against the store page or a named deals source.`;
  const heroes = topSavers(deals, 3);
  $("heroes").innerHTML = heroes.map((d, i) => heroHTML(d, i + 1)).join("");
  const cmp = comparedDeals(deals);
  $("compare").innerHTML = cmp.map(compareHTML).join("");
  $("compare-count").textContent = `${cmp.length} products priced at 2–4 stores`;
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  fillSelect($("cat"), cats, "All categories");
  fillSelect($("store"), stores, "All stores");
}

function bind() {
  $("search").addEventListener("input", (e) => { state.text = e.target.value; render(); });
  $("cat").addEventListener("change", (e) => { state.cat = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("minpct").addEventListener("change", (e) => { state.minPct = Number(e.target.value); render(); });
  $("verdict").addEventListener("change", (e) => { state.verdict = e.target.value; render(); });
  $("newlows").addEventListener("change", (e) => { state.newLowsOnly = e.target.checked; render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-detail]");
    if (btn) {
      state.detailId = btn.getAttribute("data-detail");
      render();
    }
  });
  $("clear").addEventListener("click", () => {
    state.text = "";
    state.cat = "all";
    state.store = "all";
    state.minPct = 0;
    state.verdict = "all";
    state.newLowsOnly = false;
    state.sort = "best";
    $("search").value = "";
    $("cat").value = "all";
    $("store").value = "all";
    $("minpct").value = "0";
    $("verdict").value = "all";
    $("newlows").checked = false;
    $("sort").value = "best";
    render();
  });
}

// Shareable links: a URL may carry the initial filter state, so a filtered
// view or a single deal can be linked to directly, e.g.
//   ?cat=TVs&minpct=50&sort=saving
//   ?verdict=new-low
//   ?detail=airpods-pro-3
// Unknown values are ignored and the defaults apply.
function readParams() {
  const p = new URLSearchParams(window.location.search);
  const text = p.get("q");
  if (text) state.text = text;
  const cat = p.get("cat");
  if (cat) state.cat = cat;
  const store = p.get("store");
  if (store) state.store = store;
  const minPct = Number(p.get("minpct"));
  if ([0, 20, 30, 40, 50].includes(minPct)) state.minPct = minPct;
  const verdict = p.get("verdict");
  if (["new-low", "strong", "routine"].includes(verdict)) state.verdict = verdict;
  if (p.get("newlows") === "1") state.newLowsOnly = true;
  const sort = p.get("sort");
  if (["best", "saving", "pct", "low", "high"].includes(sort)) state.sort = sort;
  const detail = p.get("detail");
  if (detail && deals.some((d) => d.id === detail)) state.detailId = detail;
}

// Push the initial state back into the controls so the UI matches the URL.
function syncControls() {
  $("search").value = state.text;
  $("cat").value = state.cat;
  $("store").value = state.store;
  $("minpct").value = String(state.minPct);
  $("verdict").value = state.verdict;
  $("newlows").checked = state.newLowsOnly;
  $("sort").value = state.sort;
}

readParams();
renderStatic();
syncControls();
bind();
render();
// A link may ask for the grid in view (e.g. a filtered view), so the
// filtered cards — not the hero — are what a screenshot or a shared link
// shows first.
if (new URLSearchParams(window.location.search).get("scroll") === "grid") {
  $("grid").scrollIntoView({ block: "start" });
}

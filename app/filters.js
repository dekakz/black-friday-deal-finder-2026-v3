// Friday Verdict v3 — deal math and filtering.
// All numbers come from data.js (sale price, usual price, verdict). Nothing
// here invents a price: pctOff and saved are pure arithmetic on the two
// prices, and dealScore is a transparent 0-100 ranking of how good a deal
// is, so the best deals sort first and every card can show its score.

export function pctOff(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}

export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

// Deal score, 0-100. Rewards a big percentage cut, rewards big cash saved
// (capped so a $1,700 TV does not swamp everything), and adds a bonus for a
// verified lowest price. A routine 7%-off laptop scores ~19; a 68%-off TV
// that saves $1,700 scores 100.
export function dealScore(d) {
  const p = pctOff(d);
  const s = saved(d);
  const raw = p * 0.9 + Math.min(s, 400) / 4 + (d.verdict === "new-low" ? 8 : 0);
  return Math.min(100, Math.round(raw));
}

export function verdictLabel(v) {
  if (v === "new-low") return "New low";
  if (v === "strong") return "Strong deal";
  return "Routine cut";
}

// Filter the deals by the user's controls. q is a free-text search over
// title, store and category. minPct is the minimum percentage off (0 = any).
// newLowsOnly keeps only verdict === "new-low".
export function pickDeals(deals, q) {
  const needle = (q.text || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q.cat !== "all" && d.category !== q.cat) return false;
    if (q.store !== "all" && d.store !== q.store) return false;
    if (q.verdict !== "all" && d.verdict !== q.verdict) return false;
    if (q.newLowsOnly && d.verdict !== "new-low") return false;
    if (pctOff(d) < q.minPct) return false;
    if (needle) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

// Sort a filtered list. "best" sorts by dealScore, then by cash saved, so
// the strongest deals lead. "saving" sorts by cash saved. "pct" by
// percentage off. "low" / "high" by sale price.
export function orderDeals(list, key) {
  const out = list.slice();
  if (key === "best") {
    out.sort((a, b) => dealScore(b) - dealScore(a) || saved(b) - saved(a));
  } else if (key === "saving") {
    out.sort((a, b) => saved(b) - saved(a));
  } else if (key === "pct") {
    out.sort((a, b) => pctOff(b) - pctOff(a));
  } else if (key === "low") {
    out.sort((a, b) => a.price - b.price);
  } else if (key === "high") {
    out.sort((a, b) => b.price - a.price);
  }
  return out;
}

// The n deals that save the most cash — the hero strip.
export function topSavers(deals, n) {
  return deals.slice().sort((a, b) => saved(b) - saved(a)).slice(0, n);
}

// Deals that have a cross-store price table.
export function comparedDeals(deals) {
  return deals.filter((d) => d.compare && d.compare.length > 1);
}

// Totals for the header stats bar.
export function totals(deals) {
  const saving = deals.reduce((s, d) => s + (d.was - d.price), 0);
  return {
    count: deals.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.category)).size,
    newLows: deals.filter((d) => d.verdict === "new-low").length,
    compared: comparedDeals(deals).length,
    saving: Math.round(saving * 100) / 100,
  };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

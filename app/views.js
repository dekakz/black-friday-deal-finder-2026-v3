// Friday Verdict v3 — HTML for the deal cards, hero strip, cross-store
// comparison and the detail panel. Every string here comes from data.js or
// from the math in filters.js; no price, store or verdict is hard-coded.

import { pctOff, saved, dealScore, verdictLabel, money } from "./filters.js";
import { checkedLabel } from "./data.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// One deal card. The score badge is the v3 verdict signal: a 0-100 number
// computed from the percentage cut, the cash saved and the new-low bonus,
// so a shopper can compare two deals at a glance.
export function cardHTML(d) {
  const p = pctOff(d);
  const s = saved(d);
  const score = dealScore(d);
  const vs = d.compare ? ` <span class="cmp-note">· ${d.compare.length} stores compared</span>` : "";
  return `<article class="card" data-id="${esc(d.id)}">
    <div class="card-top">
      <span class="badge ${esc(d.verdict)}">${esc(verdictLabel(d.verdict))}</span>
      <span class="score" title="Deal score: percentage off, cash saved and new-low bonus">Score ${score}/100</span>
    </div>
    <h3>${esc(d.title)}</h3>
    <p class="meta">${esc(d.store)} · ${esc(d.category)}${vs}</p>
    <p class="prices"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${p}%</span></p>
    <p class="save">You save ${money(s)}</p>
    <p class="why">${esc(d.evidence)}</p>
    <p class="src">Source: ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="btn store" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <button class="btn detail" data-detail="${esc(d.id)}" type="button">Details</button>
    </div>
  </article>`;
}

// A hero card for the top-3 savings strip: the biggest cash saving first,
// with the product, the two prices and the saving in large type.
export function heroHTML(d, rank) {
  const s = saved(d);
  return `<article class="hero-card">
    <p class="hero-rank">#${rank} biggest saving</p>
    <h3>${esc(d.title)}</h3>
    <p class="meta">${esc(d.store)} · ${esc(d.category)}</p>
    <p class="hero-prices"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span></p>
    <p class="hero-save">Save ${money(s)} (−${pctOff(d)}%)</p>
    <a class="btn store" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
  </article>`;
}

// One row of the cross-store comparison table: the same product priced at
// two or more stores, cheapest first, so the best place to buy is obvious.
export function compareHTML(d) {
  const rows = d.compare
    .slice()
    .sort((a, b) => a[1] - b[1])
    .map(([store, price], i) => {
      const tag = i === 0 ? ' <span class="best-tag">cheapest</span>' : "";
      return `<li><span class="cmp-store">${esc(store)}</span><span class="cmp-price">${money(price)}</span>${tag}</li>`;
    })
    .join("");
  return `<article class="cmp-card">
    <h3>${esc(d.title)}</h3>
    <p class="meta">Usual price ${money(d.was)} · ${pctOff(d)}% off at ${esc(d.store)}</p>
    <ul class="cmp-list">${rows}</ul>
  </article>`;
}

// The detail panel for one deal: full prices, the verdict, the evidence,
// the source, and the cross-store table when one exists.
export function detailHTML(d) {
  const p = pctOff(d);
  const s = saved(d);
  const score = dealScore(d);
  let cmp = "";
  if (d.compare && d.compare.length > 1) {
    const rows = d.compare
      .slice()
      .sort((a, b) => a[1] - b[1])
      .map(([store, price], i) => {
        const tag = i === 0 ? ' <span class="best-tag">cheapest</span>' : "";
        return `<li><span class="cmp-store">${esc(store)}</span><span class="cmp-price">${money(price)}</span>${tag}</li>`;
      })
      .join("");
    cmp = `<h4>Same product at other stores</h4><ul class="cmp-list">${rows}</ul>`;
  }
  return `<div class="detail-body">
    <p><span class="badge ${esc(d.verdict)}">${esc(verdictLabel(d.verdict))}</span>
      <span class="score">Score ${score}/100</span></p>
    <h2>${esc(d.title)}</h2>
    <p class="meta">${esc(d.store)} · ${esc(d.category)}</p>
    <p class="prices big"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${p}%</span></p>
    <p class="save">You save ${money(s)}</p>
    <h4>Why it is a real deal</h4>
    <p>${esc(d.evidence)}</p>
    <p class="src">Source: ${esc(d.source)} · Checked ${esc(checkedLabel)}</p>
    ${cmp}
    <a class="btn store" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
    <button class="btn close" id="close-detail" type="button">Close</button>
  </div>`;
}

// The header stats bar: counts and the total saving across all deals.
export function statsHTML(t) {
  return `<div class="stat"><strong>${t.count}</strong><span>deals checked</span></div>
    <div class="stat"><strong>${t.stores}</strong><span>stores</span></div>
    <div class="stat"><strong>${t.categories}</strong><span>categories</span></div>
    <div class="stat"><strong>${t.newLows}</strong><span>new lows</span></div>
    <div class="stat"><strong>${t.compared}</strong><span>cross-store compares</span></div>
    <div class="stat"><strong>${money(t.saving)}</strong><span>total saving</span></div>`;
}

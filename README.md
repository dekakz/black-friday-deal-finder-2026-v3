# Friday Verdict v3

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dekakz/black-friday-deal-finder-2026-v3/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dekakz/black-friday-deal-finder-2026-v3/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**The best real Black Friday deals — every price checked, nothing invented.**

Friday Verdict v3 is a static deal finder for the [make.fun black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01). It lists **118 real Black Friday deals** checked on 28 Nov 2026 (10:00 WIB) across **7 stores** and **12 categories**, with a total saving of **$31,619.23**.

## What makes v3 better than v2

- **118 deals, not 78** — 40 new deals verified against fresh live sources (The Verge, Tom's Guide, CNET, and the QRazy Deals "23 Black Friday Deals Checked LIVE" video, every price checked live on the store's own page on 27 Nov).
- **10 cross-store comparisons, not 3** — the same product priced at 2–4 stores (AirPods Pro 3, AirPods Max 2, Beats Solo 4, Beats Studio Buds Plus, Switch 2 bundle, DualSense, iPad A16, Apple Watch Series 12, Apple Watch SE 3, Dyson V9), cheapest first.
- **7 direct product links** — real `walmart.com/ip/…` links from the live-check video (VIZIO 75" TV, FF7 Rebirth, JBL Flip 6, Dell touch laptop, Keurig K-Express, LEGO Jesko, Shark Lift-Away), plus a direct Bambu Lab store link for the H2D printer.
- **A deal score on every card (0–100)** — computed from the percentage off, the cash saved and a new-low bonus, so the best deals sort first and a shopper can compare two deals at a glance. Verdicts: New low (9), Strong deal (106), Routine cut (3).
- **A hero strip of the three biggest savings** — Hisense 98" QD5 saves $1,700, TCL 75" QM8L saves $1,602, TCL 55" QM8 saves $1,400 (70% off).
- **A clearer first screen** — stats bar (deals, stores, categories, new lows, compares, total saving), hero strip, a plain-English legend for the verdicts and the score, then the filters and the deal grid.

## How a deal gets in

A deal is listed only when a named source showed its product, store, sale price and usual price. The discount is (usual − sale) ÷ usual. Every card names its source and its check time. Store links go to the product page where a source gave a direct link, otherwise to the store's search for that product. Prices can change or sell out — check the store page before you buy.

## The site

- `app/index.html` — the page (search, category/store/discount/verdict filters, sort by best deal / saving / % off / price, deal detail view, phone layout).
- `app/data.js` — all 118 deals: product, store, category, sale price, usual price, store link, source, verdict, evidence, and cross-store prices where checked.
- `app/filters.js` — the deal math (percentage off, cash saved, deal score) and the filtering/sorting.
- `app/views.js` — the card, hero, comparison and detail HTML.
- `app/main.js` — the wiring; runs entirely in the browser, no network request.
- `app/style.css` — the look; no framework, no web fonts.
- `screenshots/` — 4 real renders of the site (desktop cover, filtered view, phone, deal detail).
- `main.ts` — the hand-in program: copies `app/` + `screenshots/` to the output dir and writes `dossier.json`.
- `serve.ts` — a tiny static server for local testing (`node serve.ts`, then http://localhost:8080).

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Hand it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

SPDX-License-Identifier: MIT — see [LICENSE](LICENSE).

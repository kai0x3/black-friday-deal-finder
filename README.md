# Deal Scout — Black Friday 2026 deals, checked

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kai0x3/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kai0x3/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Entry for the [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01) bounty on make.fun.

**Deal Scout** is a static Black Friday / Cyber Monday deal finder with **53 real
deals**, each checked on Saturday 28 November 2026 from published Black Friday
roundups (TechSpot, The Shortcut, TradingView, Popular Science, Good Housekeeping,
Product Bible, PC Guide, FINCHANNEL, My Subscription Addiction, Houston News
Network, Mashable). Every deal shows the product, the store, a link to the
product at that store, the sale price, the usual price, when the price was
checked, where it was read — and a verdict on whether it is really a deal:

- **New low** — the lowest price yet for the product (10 deals)
- **Strong price** — a steep, real cut (41 deals)
- **Routine cut** — a real discount, but small or frequent (1 deal: the Switch 2 bundle)
- **Inflated was-price** — the "was" price is a list price almost never paid, so the headline % overstates the saving (1 deal: the 98-inch Hisense TV, flagged honestly on its card)

## What it does

- Search by product, store or category
- Filter by category, store and minimum discount (20 / 30 / 40 / 50%+)
- "New lows only" toggle
- Sort by biggest discount, biggest dollar saving, lowest price, or A–Z
- A detail page per deal with the verdict, the evidence, the full facts
  (store, prices, check time, source) and related deals in the same category
- Live stats: deals checked, new lows, stores, average cut, total saving
- Works on desktop and on a phone; runs entirely from its own files, no
  network requests, no tracking

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library.

## Files

- `app/` — the site: `index.html`, `style.css`, `main.js`, `views.js`, `data.js` (53 deals)
- `screenshots/` — real renders of the site
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — vendored make.fun library, unchanged from the kit
- `LICENSE` — MIT

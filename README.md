# FutureSports concept demos

A concept portfolio by Virginia Shipp (Chicago), built for her application to FutureSports. Six small demos show how she would approach education, onboarding, and distribution around the NBA team index futures launch.

This is not an official FutureSports product. It is not affiliated with or endorsed by FutureSports, CME Group, or the NBA.

**Live site:** https://thevc3477.github.io/futuresports-demos/

## The six demos

1. **Index Explainer Desk** (`explainer.html`): pick an NBA team, see an example index and chart, and read what moved it, including a win where the index falls.
2. **Daily Movers Recap for X** (`movers.html`): the biggest example gainers and losers, a ready post with a copy button, and a share card.
3. **Women's Sports Index Concept** (`womens.html`): a mock index for an invented women's league with a methodology sketch. A candidate's idea, not an announced product.
4. **Retail Onboarding Hub** (`retail.html`): plain-language basics, standard vs micro sizing, a P&L calculator, risks, FAQs, and a launch-week checklist.
5. **Trading-Firm Onboarding Kit** (`firms.html`): a one-page pitch for market makers and prop firms, with a sample timeline and a readiness checklist.
6. **ETF & Media Partner Kit** (`partners.html`): use cases, an embeddable widget mockup, talking points, and co-marketing ideas.

## Example data only

> Concept demo. All numbers are example data, not real FSPI data.

- Every index level, move, score, and chart is invented. The numbers are generated in the browser from a fixed seed in `js/data.js`, around an example base level of 1,000.
- The site does not fetch, embed, or redistribute any FutureSports or CME data, and it uses no FutureSports or CME logos.
- The example scoring model is made up for these demos. It is not the FSPI methodology.
- Contract math uses only the publicly announced $10 standard and $0.10 micro sizes and is marked illustrative. The December 15, 2026 launch is pending regulatory review.
- The women's league and its teams are invented.

## Run it locally

There is no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

All pages share `css/site.css`, `js/data.js` (example data), and `js/site.js` (charts and interactions).

## GitHub Pages

After this is on `main`, enable Pages once: **Settings > Pages > Build and deployment > Source: Deploy from a branch**, branch `main`, folder `/ (root)`. A `.nojekyll` file is included so Pages serves the files as they are. The site should then be at the live link above.

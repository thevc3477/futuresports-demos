# FutureSports concept demos

A concept portfolio by Virginia Shipp (Chicago), built for her application to FutureSports. Seven demos show how she would approach education, onboarding, and distribution around team index futures.

The story on the site: MLB and NHL team index futures are live on CME now. NHL was effective September 28, 2026, for all 32 teams. NBA team index futures are set to launch December 15, 2026, pending regulatory review. More leagues would be a later conversation. This site does not claim NFL, soccer, or any other league is live.

This is not an official FutureSports product. It is not affiliated with or endorsed by FutureSports, CME Group, the NBA, MLB, or the NHL.

**Live site:** https://thevc3477.github.io/futuresports-demos/

## The seven demos

1. **Index Explainer Desk** (`explainer.html`)
   - Problem: a team can win and its index can still fall, and that is hard to explain.
   - What it is: a desk for all 30 MLB clubs, all 32 NHL teams, and all 30 NBA teams, with an example chart and the drivers behind one game. MLB and NHL are marked Live. NBA is marked Launching Dec 15.
   - Why it helps: people trade what they can explain, in the leagues that are live and the one that is next.

2. **Daily Movers Recap for X** (`movers.html`)
   - Problem: index moves are easy to miss, and a daily post has to cover more than one league.
   - What it is: a post and a share card for the biggest example gainers and losers, with a copy button and the same league switch.
   - Why it helps: a steady recap keeps the indexes in the sports conversation and gives brokers something to repost.

3. **Women's Sports Index Concept** (`womens.html`)
   - Problem: the live products do not reach women's sports fans or their partners.
   - What it is: a mock index for an invented league, with a methodology sketch and an example chart.
   - Why it helps: it is a later product line, once MLB, the NHL, and the NBA launch have their footing.

4. **Athlete Index Concept** (`athletes.html`)
   - Problem: fans often follow players more closely than teams.
   - What it is: a mock index for invented players (not real athletes), with an example chart and a methodology sketch.
   - Why it helps: it opens fan engagement and athlete or creator partnerships as a new product line. It is a concept, not an announced product.

5. **Retail Onboarding Hub** (`retail.html`)
   - Problem: everyday fans need a plain explanation before they trade a micro contract.
   - What it is: what an index future is, standard versus micro sizing, a P&L calculator, risks, FAQs, and a launch-week checklist.
   - Why it helps: the lesson is not tied to one league. The near-term moment is the NBA launch, and the same pages serve MLB and the NHL now.

6. **Trading-Firm Onboarding Kit** (`firms.html`)
   - Problem: volume is thin, and desks need a short path to quote.
   - What it is: a contract summary, a reason to provide liquidity, a sample timeline, and a checklist.
   - Why it helps: education does not fill a book. December 15 is the near-term push, on top of the live MLB and NHL books.

7. **ETF & Media Partner Kit** (`partners.html`)
   - Problem: issuers and media will describe the indexes in public and need one consistent way to do it.
   - What it is: use cases, a widget mockup on example data, talking points, and co-marketing ideas.
   - Why it helps: partners reach audiences FutureSports does not, for MLB and the NHL now and the NBA launch next.

## Example data only

> Concept demo. All numbers are example data, not real FSPI data.

- Every index level, move, score, and chart is invented. The numbers are generated in the browser from a fixed seed in `js/data.js`, around an example base of 7,500. That base is the seasonal reset CME describes. The levels are not real FSPI values.
- The site does not fetch, embed, or redistribute any FutureSports or CME data, and it uses no FutureSports or CME logos.
- NHL driver categories follow CME's public description: goals, saves, and takeaways add; goals allowed, giveaways, and penalties subtract. The weights are an example, not the official formula. The baseball and basketball models are invented examples.
- Contract math uses the CME sizes for MLB and the NHL, and the announced NBA sizes: $10 standard and $0.10 micro. NHL listing details follow CME SER-9801 (effective September 28, 2026). The December 15, 2026 NBA launch is pending regulatory review.
- NFL and soccer appear only as grey "Possible future" tabs. The site does not claim those leagues are live.
- The women's league, its teams, and the player names are invented.

## Run it locally

There is no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

All pages share `css/site.css`, `js/data.js` (example data), and `js/site.js` (charts and interactions).

## GitHub Pages

Pages is set to deploy from `main`, folder `/ (root)`. A `.nojekyll` file is included so Pages serves the files as they are. The live site is https://thevc3477.github.io/futuresports-demos/

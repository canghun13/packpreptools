# Weekly growth review — 2026-12-22

Sources supplied by the user on 2026-12-22 (index judged from these files only):
GSC Performance (web, last 3 months), GSC Coverage drilldowns (Crawled / Discovered — not indexed),
GA4 overview (2026-11-24 to 2026-12-21), Bing Webmaster page and keyword reports (period not stated in export).

## Index and search state

- GSC Performance: 0 clicks / 201 impressions, average position 68.97. Every impression is on the homepage. Top queries are broad heads ("calculator packaging" 52 impressions, position 83).
- GSC Coverage: Crawled — not indexed 46 URLs (last crawl dates 2026-07-26 to 2026-09-28); Discovered — not indexed 41 URLs (no crawl record, shown as 1970-01-01).
  46 + 41 = 87 of 89 indexable URLs. Only the homepage (and possibly one other URL) is indexed in Google.
- Every "crawled" date predates the 2026-12-22 template cleanup, so Google's current judgement is of the old, boilerplate-heavy pages.
- Bing: 64 pages with impressions, about 18 clicks. Leaders: carton-count 236 impressions (pos 5.7, 0 clicks), carton-cube 153 (5 clicks), master-carton-dimensions 131 (2), case-pack 68 (0), master-carton-weight 52 (1).
- GA4: 266 active users, 263 direct. Singapore 117 users with 95.7% homepage bounce = automated traffic. Real organic sessions are a handful; Bing clicks are not attributed as organic in GA4.

## Monetization reading

AdSense review and any ad revenue depend on Google indexing real content pages. Priority order:
1. Get the cleaned pages recrawled (accurate sitemap lastmod; user requests indexing for the top pages).
2. Add tools that match long-tail intents already proven by Bing queries, in the master-carton cluster that has the most demand.
3. Reinforce the existing high-impression pages rather than open new, unproven clusters.

## Long-tail intents found in Bing queries (not served by an existing tool)

- Two-level pack breakdown: "10pcs per inner and 250pcs per master", "how to calculate inner and master units",
  "math for the number of units in a casepack with inner packs", "3 pc inners; 60 pc master carton".
- Rounding to full cases: "open qty 8,900 isn't a full-carton multiple (mc 24). nearest full-carton quantities?",
  "at least 504 units must be ordered in full cartons (6 per carton)", "match 2 different carton qty 225 & 160 per carton",
  "round up, partial carton required", "convert loose units to cases in decimal form".
- Glossary: "flap seal and seam seal", "the part line where the flap of the box is bent, what is it called" (score line), inner pack terms.

## Duplicate check against the project

- carton-count: units -> full cartons + one partial carton (single level). Does not keep inner packs, does not choose an order quantity.
- case-pack: cases x units + loose reserve -> total units. Opposite direction, single level.
- master-carton-dimensions / weight / cube: physical size, weight, volume — not counts.
Result: a two-level breakdown and a full-case order-quantity tool are not duplicates.

## SERP / competition check (web search 2026-12-22)

- Inner/master: results are glossary articles (Fulfyld, SPS Commerce, Infoplus) and ERP docs; no free calculator that returns masters + inners + eaches.
- Case-pack rounding: results are ERP documentation (SAP rounding profiles, Oracle, RestockPro) and an Excel CEILING formula article; no dedicated free calculator.
- Avoided: head terms "master carton calculator" (SoStocked and others) and container-loading calculators (crowded).

Competition-avoidance rules used: target the long-tail phrasing seen in Bing, keep each tool's job distinct from the existing ones in its first paragraph,
show the arithmetic with the worked example, and cross-link the four count tools so they read as one set.

## Decision

GO — two new calculators: Inner Pack and Master Carton Calculator, Full Case Order Quantity Calculator.
EXISTING UPGRADE — Master Carton Terms (inner pack, pack configuration, full-case quantity), Box Style and Closure Glossary (score line),
sitemap lastmod from real Git change dates.

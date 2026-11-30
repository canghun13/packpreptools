# Weekly growth review — 2026-11-30

**EXISTING-UPGRADE GO — Carton Cube.** Preserve a positive displayed cube when the original fixed decimal rounding would show zero. No new tool, cluster, title, slug, or indexability change.

## Repository and sources

- Existing product checkout `repo/`, origin `https://github.com/canghun13/packpreptools.git`, branch `main`, initially clean. Starting local HEAD, tracking origin/main and direct remote ref all `a61e386da9cceda52914efdd18d36acef3051bdc`. Checked remote before fetch; after fetch 0 ahead/0 behind, no pull or integration necessary. Starting Pages run [44242813502](https://github.com/canghun13/packpreptools/actions/runs/44242813502) completed/success for that SHA. No reset, environment reconfiguration, installation, or inference about another computer's local work.
- Read the six exact current-session attachments. The pasted request defines the workflow; report cells and ZIP metadata are evidence only. No directory search, old raw file substitution, or raw private identifiers retained in Git.
- GSC Performance ZIP: seven CSVs, Web (text-based), last three months, **Aug 29–Nov 28, 2026**, 92 days. Coverage ZIPs: **Sep 4–Nov 27** charts. Suffix-less metadata says Crawled; (1) says Discovered. Bing Page and Keyword CSVs do not specify date ranges; the export filename date is not the measurement period. GA4 labelled overview: **Nov 2–29, 2026**. No inaccessible attachment.
- Actual inventory unchanged: **90 public HTML / 89 sitemap-indexable / 42 calculators / 4 record tools / 4 Film tools / 15 guides / 13 references / 12 hub-other (including 404) / 11 JS**. Latest cluster remains Nov 6 Film & Seal Test Data; previous Existing Upgrade Nov 18 Weight.

## Search and traffic evidence

| Measure | Current | Prior committed Nov 18 and comparison |
|---|---|---|
| Google property/day | **0 clicks / 154 impressions / 0% CTR / position 76.81** | 0/154/78.23, Aug 16–Nov 15. Rolling start and end both move 13 days; not zero weekly growth. New Nov 16–28: 0/22. |
| Google adjacent 7-day periods | **Nov 22–28: 0/13**, position 78.36; **Nov 15–21: 0/9**, position 88.80 | Same export, +4 impressions, 0 click change. Small counts. |
| Bing landing pages | **59 rows, 20/1,079, CTR 1.85%, position 5.31** | 55 rows, 21/924/5.23; −1 click/+155 impressions in undated exports, not a matched week |
| Bing queries | **658 rows, 20/887, CTR 2.25%, position 5.27** | 569 rows, 21/783/5.19; −1/+104; no dates or query-to-landing join |
| Coverage Discovered / Crawled | **41 / 37** | 41/37 unchanged; chart end Nov 13→27 |
| GA4 active/new, engagement, events | **262/261, 15.29 s per active user, 1,208 events** | 126/123, 43.29 s, 743; overlapping 28-day periods, not comparable weeks |
| GA4 Direct / Bing organic | **252/268 Direct; 4/5 Bing** (first-user active/session) | 114/129 and 5/7, respectively |
| GA4 Google organic / other | **no Google row**, DDG and Yahoo organic each 1/1; Yahoo India referral, Findly.tools, BoostDomainRating, Twelve Tools each 1/1 | Prior Google session 1, no first-user row. Absence is not a reported zero. Findly/Boost medium not set, Twelve directory. No quality or conversion inference. |

- Google property daily totals independently match country/device (0/154). Page rows sum 0/158 and query rows 0/110; distinct aggregation, not headline substitutes. Positions are weighted by row impressions. Top query groups: calculator packaging 0/44/93.2, packaging tools 0/16/91.81, packing calculator 0/12/88.50, stand up pouch volume calculator 0/6/85.50, master carton calculator 0/3/68.33. Pouch query is sparse, low position, not a new tool decision. Home 0/150/78.82, Count 0/3/1, five other URLs one impression each; Cube and Film absent from page rows.
- Bing validation: trailing four numeric fields parsed on all Page and Keyword rows (0 unparsed); no page/query summation. Landing clicks/impressions/position: Count 0/203/5.57 (0/161), Dimensions 3/152/5.17 (5/172), Cube **6/146/4.66 (4/132)**, CasePack 0/50/5.64 (0/42), Weight 2/47/4.66 (2/41), InternalExternal ref 0/47/6.47 (0/39), Bubble 1/33/4.97 (1/20), Clearance Guide 1/30/4.13 (1/9). Query examples: carton count 0/27/4.41 (0/20/4.50), carton cube calculator 1/21/3.57 (unchanged), carton cube calculator in cm 1/1/1, how to calculate carton cube 1/2/1.50, carton cube calculation 0/4/3.75. Independent search-intent evidence only; don't assign query clicks to a specific landing page.
- Coverage: exact positive-Performance join **0/41 Discovered, 5/37 Crawled** versus 0/41 and 6/37 in another window. Not proof of deindexing. Film hub + four tools remain Discovered with 1970 missing-crawl sentinel; none in Crawled, GSC Performance page or Bing Page rows. No submission, sitemap rewrite, or bulk crawl based on these counts.
- GA4 Singapore 50, Ashburn 19. Direct accounts for 252 of 262 active users by the first-user source table. Known recent QA and tiny organic/referral rows prevent attributing the large overview increase to search or people count. Film tool views 8–11 each, hub 4, also not independent demand evidence. No key-event rows were supplied.

## Technical health and choice

Representative Home, Cube, Count, Film hub, robots and sitemap returned HTTPS apex 200 with expected types. HTML had self-canonical, no noindex or X-Robots-Tag. Normal and simulated Googlebot Cube responses were identical 200; this is not an actual Google crawl. Static graph 89 reachable, zero orphans, max depth 2. Baseline tests passed. No sitewide access, indexability, or hard arithmetic issue established.

1. **Carton Cube — GO.** Posted conversion logic from Oct 15 works, but the displayed total can contradict the nonzero per-carton value. A 10 × 5 × 5 cm carton is 250 cm³ or 0.00025 m³; the old test-before-change returns `0 m³ total`. The highest repeated clicked candidate in this export also has distinct cm and cube-intent queries. Improve readability of valid results without reopening conversion arithmetic.
2. **Carton Count — preserve.** 203 impressions and the count query rose to 27 impressions. Existing partial-carton count and unused capacity directly answer the observed primary intent; no additional decision gap established from zero CTR alone.
3. **Case Pack — observe.** 50 impressions, no clicks. General input guidance can improve, but the existing case-plus-loose total addresses that workflow and supplies no stronger observed gap than Cube.

Expansion considered: **No — Priority B**, not a new NO-GO. Retain Nov 6's 44-family discovery and earlier exclusions/HOLD decisions, latest launched Film cluster, and previously completed Weight/Count/Dimensions/Height work. No new family screen or SERP score claimed. Do not treat low Google traffic as a future disqualifier.

## Changes and QA

- `assets/calculators.js`: only `cartonCube()` display. The existing rounding is used unless it returns zero for a positive calculated value; then retain up to three significant digits, with scientific notation when needed. Applied consistently to the raw per-carton cube, m³ and ft³ per carton, and m³/ft³ totals. Keep conversions, whole counts, units, labels, other engines and normal outputs.
- `scripts/generate-site.js`, generated `tools/carton-cube.html`: target interpretation and worked small-volume example, Nov 30 review date, scoped JS cache key `20261130-cube-small-volume`. Only one public HTML changed. No CSS, title/H1/canonical, URL, navigation, robots, sitemap, analytics or footer changes.
- `scripts/verify-calculators.js` / `scripts/qa.js`: old zero expectation replaced, new regression shown failing before change, five added assertions cover positive mm-scale notation, low totals in both units, normal boundary and exact metric output. Existing in/cm equivalence and standard totals retained. Build, static/content/responsive, **42 calculators / 159,218 checks**, record workflow 46 and Film 30 pass. Diff check clean.
- Real local browser at **1440/1280/1024/900/768/600/480/390**: six cases per width (in default 1.51 m³, cm 0.00025, standard-rounding boundary, small ft³, fractional-count and zero-dimension errors), plus Reset/default rerun. Zero horizontal overflow, measured escape/clipping/header overlap, console errors/warnings. Mobile menu and screenshot checked. At 390, verified Weight 24 lb, Count 6 cartons, Dimensions 25.5 × 11.25 × 7.25 in, Height 68 in, Home/Tools/Trial Guide/Internal-vs-External Reference layout. Complete automated suite also covers unaffected engines.
- User-managed homepage unchanged versus HEAD after line-ending normalization; same exact five anchors, markup, images/hrefs, order and footer-adjacent position. Badge hash `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`. No rebuild of unrelated content committed.

## Remaining limits and next state

High: none found in changed scope. Medium: undated Bing extracts, tiny Google sample and GA4 Direct/QA. Low: cube is geometric occupied volume, not pallet fit, measured carrier billed volume, or freight price.

1. Preserve Cube small-volume, default and unit-equivalence checks; compare matched search periods when available.
2. Observe Film discovery to crawl/search without interpreting QA views as indexing.
3. When no higher priority user-facing issue remains, resume broad genuinely new discovery from the retained exclusion ledger.

## Deployment closing

- Implementation `36f12f6f61ba9928ac441f3fc48ef2a0e8e33af1` pushed normally to main; all three hashes matched, working tree clean. Pages [46382025545](https://github.com/canghun13/packpreptools/actions/runs/46382025545) completed/success for the implementation SHA.
- Real live Chrome-based browser at 1440 and 390 repeated the six local cases plus Reset/default rerun, PASS. Mobile menu open/close and 390 screenshot verified, saved outside the repo. No measured layout issue or browser console errors/warnings in the target checks. Other-page browser regressions were run locally, not claimed as a second live sweep.
- Production HTML and versioned script both returned HTTPS200 and matched local content after line-ending normalization, no X-Robots-Tag. Home's post-footer badge markup matched exactly and still has five anchors. This closing only changes documentation; final commit and Pages run are reported after they are observed.

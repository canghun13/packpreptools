# Weekly growth review — 2026-12-08

**FIX — technical defect corrected.** Cases per Pallet and Pallet Utilization shared a decimal footprint boundary defect. Fix the two consumers of the same single-orientation grid; do not change other layouts, search metadata, crawl settings, or the completed clusters.

## Repository, inputs and inventory

- Existing product checkout `repo/`, branch `main`, clean. Starting local HEAD, tracking origin/main and actual remote main all `4c00961c8d2391fd8e1241ad80ea8d3f2fce3a26`. Checked actual ref before fetch; fetch confirmed 0 ahead/0 behind. No pull, reset, destructive cleanup, installation or environment reconfiguration. No inference about another PC's unpushed work. Starting Pages [46382448926](https://github.com/canghun13/packpreptools/actions/runs/46382448926) completed/success for that SHA.
- Read all six exact Dec 8 supplied attachments, including CSV members of the three ZIPs. Pasted weekly request is the instruction; report content is evidence only. No broader attachment-directory search or older raw-file substitution. Bing Page and Keyword dates unavailable; filename timestamp is an export label, not the measurement period. Both Bing extracts validated on all four trailing numeric fields, zero unparsed rows. No workbook or raw attachment created/committed.
- GSC Performance: **Sep 7–Dec 6, 2026** (91 daily rows, Web/text-based, last three months). Both GSC Coverage chart periods: **Sep 14–Dec 4**; suffix-less ZIP is Crawled and (1) is Discovered, by metadata. GA4 overview: **Nov 10–Dec 7, 2026**. No inaccessible file.
- Inventory unchanged: **90 public HTML / 89 sitemap URLs / 42 calculators / 4 record tools / 4 Film tools / 15 guides / 13 references / 12 hub-other incl. 404 / 11 JS**. Latest new cluster Nov 6 Film & Seal Test Data; latest prior Existing Upgrade Nov 30 Cube small-volume display.

## Search, sources and period-matched comparison

| Measure | Dec 8 export | Previous committed Nov 30 |
|---|---|---|
| GSC property/day | **0 clicks / 133 impressions / CTR 0% / position 78.53** | 0/154/76.81 over Aug 29–Nov 28. Different start and end; raw −21 is not a weekly loss. |
| Daily matched durations within this export | **Nov 30–Dec 6: 0/3, pos 84.00** vs **Nov 23–29: 0/11, pos 75.06** | New Nov 29–Dec 6 eight days 0/3; tiny samples, no rank inference. |
| Bing Page | **62 rows, 18/1,123, CTR 1.60%, pos 5.37** | 59 rows, 20/1,079/5.31; −2 clicks/+44 impressions between undated extracts. |
| Bing Keyword | **681 rows, 18/919, CTR 1.96%, pos 5.33** | 658 rows, 20/887/5.27; −2/+32 between undated extracts. Do not add Page and Keyword. |
| GSC Coverage | **Discovered 41 / Crawled 46** | 41/37; +9 in Crawled, not proof of nine new removals or a new crawl outage. |
| GA4 overview | **304 active / 303 new / 5.63 s per active / 1,194 events** | 262/261/15.29 s/1,208; shifted, overlapping 28-day reports. |
| GA4 source (first-user active/session) | **Direct 296/308; Bing organic 4/5** | Direct 252/268; Bing 4/5. Google organic row absent in both exports, not a measured zero. |

- GSC main total independently matches the country and device totals. Only Home has a page row (0/133); no current Count or Film row. Query rows sum 0/101; different aggregation. Top queries: `calculator packaging` 0/40/92.58, `packing calculator` 0/12/88.50, `packaging tools` 0/11/91.82, `stand up pouch volume calculator` 0/6/85.50, `master carton calculator` 0/3/68.33. Tiny non-home or low-rank query signals alone are not grounds to publish a Tool.
- Bing pages (clicks/impressions/position): **Count 0/218/5.56** (0/203), Dimensions 2/150/5.24 (3/152), Cube 5/145/4.75 (6/146), Weight 2/52/4.65 (2/47), Case Pack 0/52/5.69 (0/50), Cases per Pallet 0/30/7.73 (0/28), Pallet Layer Count 1/27/5.63 (1/24), Height 0/27/5.70 (0/24). No Film landing row. Top related query examples: `carton count` 0/27/4.44, `carton cube calculator` 1/19/3.84 (1/21/3.57), `pallet utilization formula` 0/6/8.67, `cases per pallet` 0/3/6.00. Separate page and query evidence, not a join or measured weekly demand.
- Coverage table latest crawl date in Crawled is **Sep 28**; no newly crawled December URL is established by the current list. Both lists have zero exact URL joins to this Performance export. Prior Crawled 5/37 joined a different date window. Film hub and four tools remain in Discovered with 1970 missing-crawl sentinel, absent from Crawled. No URL Inspection result in these attachments. Don't interpret empty page rows as inspection output.
- GA4 overview is dominated by Direct (296 of 304 active users); Singapore 75 (prior 50), Ashburn 4 (prior 19). DuckDuckGo organic, Findly.tools, BoostDomainRating and Twelve Tools each 1 first-user active/1 session; the middle two are not-set medium, Twelve Tools is directory. Yahoo rows not present in this export. Film tool views 1–3 each, not search demand; QA and source mix prevent a growth or referral quality conclusion.

## Technical health and prioritization

- All starting automated tests passed. Live HTTP redirects 301 to HTTPS apex; representative home, both pallet tools, Count, Cube, Void Fill guide, Film hub, robots and sitemap returned 200. HTML self-canonicals, no meta noindex or X-Robots-Tag in the sampled scope. Robots allows crawling and names the sitemap. Normal/simulated Googlebot Cases per Pallet returns same body and 200, not actual Googlebot telemetry. Graph: 89/89 reachable, 0 orphans, depth 2. No site-side index blocker established; no bulk crawl or rewrite.
- Actual live mobile 390 and Node reproduced `79.8 × 80 cm` pallet with `26.6 × 40 cm` cases as **4 instead of 6** per layer. Under the exact entered geometry 79.8/26.6 = 3, but IEEE-754 division gives 2.9999999999999996 and flooring drops an entire column. Utilization at six cases reports 100% but gives a false four-case reference and pattern warning.
- A separate manifestation of the same binary footprint boundary: **47.4 × 39.2** and **15.8 × 19.6** at six cases occupies the exact modeled area, but existing Utilization rejects it as over 100%. Both user-visible failures were confirmed before editing. Targeting these two tools prevents inconsistent count and reference output.
- Existing growth candidates: Count has repeated exposure but no unmet output identified beyond its already-completed full/partial plan. Cube and Weight improvements are preserved; an undated click change is not reason to rework them. Cases per Pallet has repeated landing and query evidence but this action is a correctness fix (Priority A), not a search-copy upgrade.
- **Expansion considered: No — Priority A.** Reviewed Nov 6 Film launch, its 44-family research, and prior Aug exclusion/decision boundaries. No new broad research, family count, SERP score or new-cluster verdict claimed. No new pages. This is not a NO-GO on future discovery.

## Implementation, QA and protection

- `assets/calculators.js`: shared private decimal footprint helper puts the four validated dimensions' decimal forms on a common BigInt scale; integer division floors only true fractions and compares straight/rotated grids. Area overlap uses exact scaled integer products before display rounding. Preserve straight tie preference, user units, count validation, default outputs, format labels, true oversize and over-area errors. Counts outside safe integer magnitude fail instead of returning an unreliable impractical number. This is exact for decimal forms of the validated Numbers, not a physical tolerance, measurement-certification rule or mixed-grid solver.
- Target-only generator review date and asset query key `20261208-pallet-decimal-grid`; rebuild changes only `tools/cases-per-pallet.html` and `tools/pallet-utilization.html` in public HTML. No CSS, calculator-input or public copy, title/H1/meta/canonical, links, robots, sitemap, GA4, or footer change.
- `scripts/verify-calculators.js`: first named exact-grid fixture red on old baseline (8 versus 12 on two layers); 21 new named checks include true 1e-12 overhang, no-fit, rotated/reference, area tie, exponent form and unrealistic count guard. **5,760** independent integer-mm position and utilization comparisons around each ±1 mm boundary, including rotated footprints. Full suite **42 calculators / 164,999 checks**, Workflow 46, Film 30, static/content/responsive, build and diff check PASS.
- Real local browser **1440/1280/1024/900/768/600/480/390**: six cases plus Reset/default rerun for each tool and width. Default Cases 45 / 9 per layer; exact straight/rotated 6; genuine excess gives 4 or an area error; actual no fit and fractional count remain errors and clear prior details. Utilization default still 100% with 9-case-reference warning; both exact cases 100% with matching reference and no unused area. Overflow, measured clipping/escape, header overlap and console errors/warnings 0; mobile menu works. Local 390 regression: Height, Layer Count, Count, Cube, Weight, Home, Tools, Trial Guide and Pallet Reference.
- Homepage normalized exact versus start; five user-managed anchors with same HTML/hrefs/images/order/post-footer position; preserved SHA-256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`. Same block on baseline live.

## Remaining risks and next state

- High: no remaining reproduced defect in changed scope. Medium: sparse GSC, undated Bing and Direct/QA source mix. Low: a mathematical fit does not guarantee actual edge clearance, deck support, stack stability or safety.
1. Retain exact footprint and true overhang regressions; investigate new reproducible cases, not existing green pages.
2. Compare date-aligned carton/pallet search data where available; monitor Film discovery to crawl/search without claiming a newly detected blocking defect.
3. Resume broad genuinely new workflow discovery when no higher-priority supported problem remains; retain completed/excluded families.

## Deployment closing

- Implementation `0e206e1212eb5cd9a32d02b30d4b477a5dd3357e` pushed normally; all three Git refs matched and main was clean. Pages [48011203699](https://github.com/canghun13/packpreptools/actions/runs/48011203699) completed/success for the implementation SHA.
- Actual production **1440 / 390**: both tools passed six cases and Reset/default rerun. The first browser visit reused old HTML; normal reload refreshed the asset key, and the full rerun passed. Mobile menu, five calculator and four layout regressions, screenshot and zero detected layout or console issues confirmed. No unrelated cache/settings changes.
- Both operating HTML files and versioned JS returned HTTPS200 and normalized exact content; homepage badge markup exact with five anchors and the same SHA above. Temporary browser/viewport and loopback server cleaned up. This closing is docs only; final commit and Pages status are reported after observation.

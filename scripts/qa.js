"use strict";

const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://packpreptools.com";
const EXPECTED_GA = "G-XR7JWJ36CD";
const errors = [];
const targetedCalculatorCopyRules = {
  "tools/master-carton-weight.html": {
    forbidden: [/Validate the .* manifest/i, /Weigh maximum planned weight/i],
    required: ["Record a supplied ceiling, not a scale reading", "Count each packaging component once", "Product weight includes the entered unit packaging", "12 × 1.8 = 21.6 lb", "21.6 + 2.4 = 24 lb", "30 − 24 = 6 lb", "not dimensional or billable weight", "Convert measurements to pounds before entry"]
  },
  "tools/master-carton-dimensions.html": {
    forbidden: [/Validate the .* manifest/i, /Next action:<\/strong>\s*After:/i],
    required: ["Calculate internal length", "Calculate internal width", "Calculate internal height", "An axis with one unit has no between-unit gap", "8 × 3 + 0.25 × 2 + 2 × 0.5 = 25.5 in", "external shipping cube", "exclude board thickness"]
  },
  "tools/carton-count.html": {
    forbidden: [/Validate the .* manifest/i, /Next action:<\/strong>\s*After:/i],
    required: ["Separate full cartons from the remainder", "Add a partial carton only when needed", "5 full cartons hold 120 units", "2 full cartons and 0 partial cartons", "already included in Full cartons", "not cubic void space or missing stock"]
  },
  "tools/carton-cube.html": {
    forbidden: [/Validate the .* manifest/i, /Count carton count/i],
    required: ["CBM means cubic meters", "divide cm³ by 1,000,000", "divide in³ by 1,728", "Twenty identical cartons total 53.333 ft³ and 1.510 m³", "calculate each size group separately", "0.00025 m³ total", "rounding would hide a positive volume"]
  },
  "tools/label-cost.html": {
    forbidden: [/Validate the .* manifest/i, /Next action:<\/strong>\s*After:/i, /Count order count/i],
    required: ["Calculate good-label demand", "Convert the planned label quantity into whole supplier rolls"]
  },
  "tools/bundle-packing-cost.html": {
    forbidden: [/Validate the .* manifest/i, /Next action:<\/strong>\s*After:/i],
    required: ["Calculate packing labor", "multiply the displayed per-bundle total and labor subtotal by the planned number of bundles"]
  }
};

function fail(message) {
  errors.push(message);
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === ".git" || entry.name === "node_modules") return [];
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function rel(file) {
  return path.relative(ROOT, file).replaceAll("\\", "/");
}

function matches(source, expression) {
  return [...source.matchAll(expression)];
}

function targetFor(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (clean === "/") return path.join(ROOT, "index.html");
  return path.join(ROOT, clean.replace(/^\//, ""));
}

function pageUrlForQa(file) {
  return file === "index.html" ? `${SITE}/` : `${SITE}/${file}`;
}

const allFiles = walk(ROOT);
const htmlFiles = allFiles.filter((file) => file.endsWith(".html"));
if (htmlFiles.length !== 90) fail(`Expected exactly 90 public HTML files; found ${htmlFiles.length}.`);
const toolFiles = htmlFiles.filter((file) => rel(file).startsWith("tools/"));
const guideFiles = htmlFiles.filter((file) => rel(file).startsWith("guides/"));
const referenceFiles = htmlFiles.filter((file) => rel(file).startsWith("reference/"));
if (toolFiles.length !== 50) fail(`Expected exactly 50 tool pages; found ${toolFiles.length}.`);
if (guideFiles.length !== 15) fail(`Expected exactly 15 guides; found ${guideFiles.length}.`);
if (referenceFiles.length !== 13) fail(`Expected exactly 13 reference pages; found ${referenceFiles.length}.`);

const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();
const indexableCanonicals = [];
const contentWarnings = [];
const paragraphOwners = new Map();
const sentenceOwners = new Map();
let calculatorInputTableCount = 0;
let calculatorPageCount = 0;
let workflowToolPageCount = 0;
let filmTestPageCount = 0;

function plainText(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z0-9#]+;/gi, " ").replace(/\s+/g, " ").trim();
}

function addDuplicateCandidate(map, text, owner) {
  const clean = plainText(text);
  if (!clean || clean.length < 100) return;
  if (!map.has(clean)) map.set(clean, []);
  map.get(clean).push(owner);
}

for (const file of htmlFiles) {
  const name = rel(file);
  const html = fs.readFileSync(file, "utf8");
  if (!/^<!doctype html>/i.test(html) || !/<html\b/i.test(html) || !/<head\b/i.test(html) || !/<body\b/i.test(html)) {
    fail(`${name}: incomplete HTML document structure.`);
  }

  const title = matches(html, /<title>([\s\S]*?)<\/title>/gi);
  const description = matches(html, /<meta\s+name="description"\s+content="([^"]+)"/gi);
  const canonical = matches(html, /<link\s+rel="canonical"\s+href="([^"]+)"/gi);
  const h1 = matches(html, /<h1\b[^>]*>/gi);
  if (title.length !== 1) fail(`${name}: expected one title, found ${title.length}.`);
  if (description.length !== 1) fail(`${name}: expected one meta description, found ${description.length}.`);
  if (canonical.length !== 1) fail(`${name}: expected one canonical, found ${canonical.length}.`);
  if (h1.length !== 1) fail(`${name}: expected one H1, found ${h1.length}.`);
  if (!/<meta\s+name="viewport"/i.test(html)) fail(`${name}: viewport missing.`);
  if (!/<meta\s+property="og:title"/i.test(html) || !/<meta\s+property="og:description"/i.test(html) || !/<meta\s+property="og:url"/i.test(html)) fail(`${name}: Open Graph metadata incomplete.`);
  if (!/<link\s+rel="icon"[^>]+\/favicon\.png/i.test(html)) fail(`${name}: favicon missing.`);

  if (title[0]) {
    const value = title[0][1];
    if (titles.has(value)) fail(`${name}: duplicate title with ${titles.get(value)}.`);
    titles.set(value, name);
  }
  if (description[0]) {
    const value = description[0][1];
    if (descriptions.has(value)) fail(`${name}: duplicate description with ${descriptions.get(value)}.`);
    descriptions.set(value, name);
  }
  if (canonical[0]) {
    const value = canonical[0][1];
    if (canonicals.has(value)) fail(`${name}: duplicate canonical with ${canonicals.get(value)}.`);
    canonicals.set(value, name);
    const expected = name === "index.html" ? `${SITE}/` : `${SITE}/${name}`;
    if (value !== expected) fail(`${name}: canonical is ${value}, expected ${expected}.`);
    if (name !== "404.html") indexableCanonicals.push(value);
  }

  const gaIds = matches(html, /G-[A-Z0-9]+/g).map((match) => match[0]);
  if (!gaIds.includes(EXPECTED_GA)) fail(`${name}: GA4 ID missing.`);
  const wrongGa = gaIds.filter((id) => id !== EXPECTED_GA);
  if (wrongGa.length) fail(`${name}: unexpected GA4 ID ${[...new Set(wrongGa)].join(", ")}.`);

  const ids = matches(html, /\sid="([^"]+)"/gi).map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicateIds.length) fail(`${name}: duplicate IDs ${[...new Set(duplicateIds)].join(", ")}.`);

  const jsonLd = matches(html, /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
  if (jsonLd.length !== 1) fail(`${name}: expected one JSON-LD block.`);
  jsonLd.forEach((block) => {
    try { JSON.parse(block[1]); } catch (error) { fail(`${name}: invalid JSON-LD (${error.message}).`); }
  });

  if (!/<header\s+class="site-header"/i.test(html) || !/<footer\s+class="site-footer"/i.test(html)) fail(`${name}: shared header or footer missing.`);
  if (name === "404.html" && !/<meta\s+name="robots"\s+content="noindex,follow"/i.test(html)) fail("404.html: noindex missing.");
  ["/tools.html", "/guides.html", "/reference.html", "/about.html", "/contact.html", "/privacy.html"].forEach((href) => {
    if (!html.includes(`href="${href}"`)) fail(`${name}: required navigation link ${href} missing.`);
  });

  const urls = matches(html, /(?:href|src)="([^"]+)"/gi).map((match) => match[1]);
  for (const url of urls) {
    if (url.startsWith("#") || url.startsWith("mailto:") || url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) continue;
    if (!url.startsWith("/")) {
      fail(`${name}: non-root-relative internal reference ${url}.`);
      continue;
    }
    const target = targetFor(url);
    if (!fs.existsSync(target)) fail(`${name}: broken internal reference ${url}.`);
  }

  if (/(localhost|127\.0\.0\.1|example\.com|makerprinttools|lorem ipsum|\bTODO\b|placeholder)/i.test(html)) {
    fail(`${name}: temporary, foreign-project, or placeholder text found.`);
  }
  if (/(workbench|on the bench|bench sequence|packing bench calculators|field notes|start with the package decision in front of you|measure the pack\. plan the materials\.)/i.test(html)) {
    fail(`${name}: retired creator-lab or bench language found.`);
  }
  const retiredClasses = /(?:^|\s)(?:hero-grid|specimen|section-heading|tool-link|document-link|calculator-layout|worksheet-head|result-sheet|section-ink|workflow-step)(?:\s|$)/i;
  if ([...html.matchAll(/\bclass="([^"]*)"/gi)].some((match) => retiredClasses.test(match[1]))) {
    fail(`${name}: retired layout class found.`);
  }

  const articleMatch = html.match(/<article class="article-body">([\s\S]*?)<\/article>/i);
  if (articleMatch) {
    const article = articleMatch[1];
    const wordCount = (plainText(article).match(/[A-Za-z0-9][A-Za-z0-9’'%-]*/g) || []).length;
    const threshold = name.startsWith("tools/") ? 330 : name.startsWith("guides/") ? 600 : name.startsWith("reference/") ? 450 : 0;
    if (threshold && wordCount < threshold) contentWarnings.push(`${name}: ${wordCount} words (review target ${threshold}+).`);
    const sections = article.split(/<h2\b[^>]*>/i).slice(1);
    sections.forEach((section, index) => {
      const parts = section.split(/<\/h2>/i);
      if (!plainText(parts[0])) fail(`${name}: empty H2 at article section ${index + 1}.`);
      if (plainText(parts.slice(1).join("</h2>")).length < 35) fail(`${name}: empty or negligible section after ${plainText(parts[0])}.`);
    });
    matches(article, /<p\b[^>]*>([\s\S]*?)<\/p>/gi).forEach((match) => addDuplicateCandidate(paragraphOwners, match[1], name));
    const articleForSentences = article
      .replace(/<nav class="document-toc"[\s\S]*?<\/nav>/gi, " ")
      .replace(/<ul class="related-register"[\s\S]*?<\/ul>/gi, " ")
      .replace(/<table class="content-table calculator-input-table"[\s\S]*?<\/table>/gi, " ")
      .replace(/<p class="meta-line"[\s\S]*?<\/p>/gi, " ");
    const articleText = plainText(articleForSentences);
    articleText.split(/(?<=[.!?])\s+/).forEach((sentence) => addDuplicateCandidate(sentenceOwners, sentence, name));
  }

  if (name.startsWith("tools/")) {
    const boilerplate = [/Validate the .{1,80} manifest/i, /Next action:<\/strong>\s*After:/i, /(Calculator|Tool|Checker) estimate only:/i, /surface named here/i, /record, or container label named here/i];
    for (const pattern of boilerplate) if (pattern.test(html)) fail(`${name}: retired template phrase ${pattern} found.`);
  }
  if (name.startsWith("tools/")) {
    const isCalculator = /data-calculator="[^"]+"/.test(html);
    const isWorkflowTool = /data-workflow-tool="[^"]+"/.test(html);
    const isFilmTest = /data-film-test="[^"]+"/.test(html);
    if ([isCalculator, isWorkflowTool, isFilmTest].filter(Boolean).length !== 1) fail(`${name}: expected exactly one tool marker.`);
    if (isCalculator) calculatorPageCount += 1;
    if (isWorkflowTool) workflowToolPageCount += 1;
    if (isFilmTest) {
      filmTestPageCount += 1;
      if (!html.includes("data-film-result") || !html.includes("/assets/film-tests.js") || !html.includes('href="/film-testing.html"')) {
        fail(`${name}: film-test engine, result region or cluster link missing.`);
      }
    }
    ["solves", "inputs", "method", "example", "interpretation", "mistakes", "limits", "workflow"].forEach((id) => {
      if (!html.includes(`id="${id}"`)) fail(`${name}: content section #${id} missing.`);
    });
    if (!/<h2 id="example">Worked example<\/h2>/i.test(html)) fail(`${name}: worked example missing.`);
    if (!/<h2 id="limits">Assumptions and limitations<\/h2>/i.test(html)) fail(`${name}: assumptions missing.`);
    if (!/<h2 id="mistakes">Common mistakes<\/h2>/i.test(html) || !/<h2 id="inputs">How to choose the inputs<\/h2>/i.test(html)) fail(`${name}: mistakes or input guidance missing.`);
    if ((matches(html, /<ul class="related-register">[\s\S]*?<\/ul>/gi)[0]?.[0].match(/href=/g) || []).length < 3) fail(`${name}: related workflow links incomplete.`);
    if (!html.includes(`Last reviewed:`)) fail(`${name}: last reviewed missing.`);
    if (isCalculator) {
      const calculatorInputTables = matches(html, /<table class="content-table calculator-input-table">[\s\S]*?<\/table>/gi);
      if (calculatorInputTables.length !== 1) {
        fail(`${name}: expected one calculator input-definition table; found ${calculatorInputTables.length}.`);
      } else {
        calculatorInputTableCount += 1;
        if (/<td>[^<]*Calculator:\s/i.test(calculatorInputTables[0][0])) fail(`${name}: repeated calculator title found in input guidance.`);
      }
      const copyRules = targetedCalculatorCopyRules[name];
      if (copyRules) {
        copyRules.forbidden.forEach((pattern) => {
          if (pattern.test(html)) fail(`${name}: targeted calculator boilerplate remains (${pattern}).`);
        });
        copyRules.required.forEach((phrase) => {
          if (!html.includes(phrase)) fail(`${name}: targeted calculator guidance missing: ${phrase}.`);
        });
      }
    }
    if (isWorkflowTool) {
      if (!html.includes("data-workflow-output") || !html.includes("/assets/workflow-tools.js")) fail(`${name}: workflow result region or browser logic missing.`);
      if (!html.includes("planning boundary")) fail(`${name}: workflow planning boundary missing.`);
    }
  }
  if (name.startsWith("guides/")) {
    ["prepare", "scenario", "decisions", "mistakes", "closeout", "evidence", "checklist"].forEach((id) => {
      if (!html.includes(`id="${id}"`)) fail(`${name}: guide section #${id} missing.`);
    });
  }
  if (name.startsWith("reference/")) {
    ["overview", "definitions", "example", "differences", "use", "maintenance", "verification"].forEach((id) => {
      if (!html.includes(`id="${id}"`)) fail(`${name}: reference section #${id} missing.`);
    });
  }
}

if (calculatorPageCount !== 42) fail(`Expected exactly 42 calculator pages; found ${calculatorPageCount}.`);
if (workflowToolPageCount !== 4) fail(`Expected exactly 4 workflow tool pages; found ${workflowToolPageCount}.`);
if (filmTestPageCount !== 4) fail(`Expected exactly 4 film test pages; found ${filmTestPageCount}.`);

for (const [paragraph, owners] of paragraphOwners) {
  if (owners.length > 1) fail(`Repeated long body paragraph in ${[...new Set(owners)].join(", ")}: ${paragraph.slice(0, 90)}…`);
}
for (const [sentence, owners] of sentenceOwners) {
  if (new Set(owners).size > 1) fail(`Repeated long body sentence in ${[...new Set(owners)].join(", ")}: ${sentence.slice(0, 90)}…`);
}

const scriptFiles = allFiles.filter((file) => file.endsWith(".js"));
const cartonCountPage = fs.readFileSync(path.join(ROOT, "tools", "carton-count.html"), "utf8");
const { wholeCountFields } = require("../assets/calculators.js");
for (const [slug, fields] of Object.entries(wholeCountFields)) {
  const html = fs.readFileSync(path.join(ROOT, "tools", `${slug}.html`), "utf8");
  for (const [id, settings] of Object.entries(fields)) {
    const input = html.match(new RegExp(`<input id="${id}"[^>]*>`))?.[0] || "";
    for (const attribute of ['inputmode="numeric"', `min="${settings.allowZero ? 0 : 1}"`, `max="${settings.max}"`, 'step="1"']) {
      if (!input.includes(attribute)) fail(`tools/${slug}.html: ${id} discrete-count constraint missing: ${attribute}.`);
    }
  }
}
for (const [id, max] of [["units", 100000000], ["perCarton", 1000000]]) {
  const input = cartonCountPage.match(new RegExp(`<input id="${id}"[^>]*>`))?.[0] || "";
  for (const attribute of ['inputmode="numeric"', 'min="1"', `max="${max}"`, 'step="1"']) {
    if (!input.includes(attribute)) fail(`tools/carton-count.html: ${id} whole-count constraint missing: ${attribute}.`);
  }
}
if (!cartonCountPage.includes("Do not enter a fractional unit or an average case quantity.")) fail("tools/carton-count.html: whole-count input guidance missing.");
for (const file of scriptFiles) {
  try {
    childProcess.execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (error) {
    fail(`${rel(file)}: JavaScript syntax error.`);
  }
}

const stylesheet = fs.readFileSync(path.join(ROOT, "assets", "styles.css"), "utf8");
["#25473c", "#163128", "#e86f3d", "#f4f0e6", ".specimen", ".calculator-layout", ".result-sheet"].forEach((pattern) => {
  if (stylesheet.toLowerCase().includes(pattern.toLowerCase())) fail(`assets/styles.css: retired visual pattern ${pattern} found.`);
});
if (!stylesheet.includes("--navy-950") || !stylesheet.includes("--blue-600") || !stylesheet.includes("--amber-600")) {
  fail("assets/styles.css: dispatch-control palette tokens missing.");
}
if (!/\.content-table\.calculator-input-table tbody th\s*{\s*width:\s*100%;\s*}/i.test(stylesheet)) {
  fail("assets/styles.css: calculator input-table mobile first-cell override missing.");
}
if (!/\.content-table\.workflow-record-table tbody th\s*{\s*width:\s*100%;\s*}/i.test(stylesheet)) {
  fail("assets/styles.css: workflow document-table mobile first-cell override missing.");
}
if (!/\.workflow-document-index\s*{[^}]*margin-top:/i.test(stylesheet)) {
  fail("assets/styles.css: pack-instruction document-index spacing rule missing.");
}

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const sitemapUrls = matches(sitemap, /<loc>([^<]+)<\/loc>/g).map((match) => match[1]);
if (sitemapUrls.length !== 89) fail(`sitemap.xml: expected exactly 89 URLs; found ${sitemapUrls.length}.`);
if (new Set(sitemapUrls).size !== sitemapUrls.length) fail("sitemap.xml: duplicate URL.");
if (sitemapUrls.includes(`${SITE}/404.html`)) fail("sitemap.xml: 404 must not be listed.");
for (const url of indexableCanonicals) if (!sitemapUrls.includes(url)) fail(`sitemap.xml: missing ${url}.`);
for (const url of sitemapUrls) if (!indexableCanonicals.includes(url)) fail(`sitemap.xml: URL has no matching indexable HTML ${url}.`);

const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt: sitemap link missing or incorrect.");

const pagesConfigPath = path.join(ROOT, "_config.yml");
const pagesConfig = fs.existsSync(pagesConfigPath) ? fs.readFileSync(pagesConfigPath, "utf8") : "";
for (const internal of ["handover.md", "README.md", "research", "scripts", "package.json"]) {
  if (!pagesConfig.includes(`  - ${internal}`)) fail(`_config.yml: internal path ${internal} must be excluded from the published site.`);
}
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
for (const file of [...toolFiles, ...guideFiles, ...referenceFiles]) {
  const url = pageUrlForQa(rel(file));
  if (!llms.includes(url)) fail(`llms.txt: missing ${url}.`);
}
const toolsHub = fs.readFileSync(path.join(ROOT, "tools.html"), "utf8");
for (const file of toolFiles) if (!toolsHub.includes(`href="/${rel(file)}"`)) fail(`tools.html: tool ${rel(file)} is unreachable.`);
const guidesHub = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
for (const file of guideFiles) if (!guidesHub.includes(`href="/${rel(file)}"`)) fail(`guides.html: guide ${rel(file)} is unreachable.`);
const referenceHub = fs.readFileSync(path.join(ROOT, "reference.html"), "utf8");
for (const file of referenceFiles) if (!referenceHub.includes(`href="/${rel(file)}"`)) fail(`reference.html: reference ${rel(file)} is unreachable.`);
if (fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim() !== "packpreptools.com") fail("CNAME: domain is incorrect.");

const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const userManagedBadgeLinks = [
  "https://kittylaunch.com/p/packprep-tools",
  "https://sellwithboost.com",
  "https://twelve.tools",
  "https://findly.tools/packpreptools?utm_source=packpreptools",
  "https://boostdomainrating.com/item/packpreptools.com?utm_source=badge"
];
userManagedBadgeLinks.forEach((url) => {
  if (!home.includes(url)) fail(`index.html: user-managed directory badge link missing: ${url}`);
});
const badgePositions = userManagedBadgeLinks.map((url) => home.indexOf(`href="${url}"`));
if (badgePositions.some((position) => position < 0) || badgePositions.some((position, index) => index && position <= badgePositions[index - 1])) fail("index.html: user-managed directory badge order changed.");
[
  "https://kittylaunch.com/api/public/badges/launch_badge.svg?theme=light&name=PackPrep%20Tools",
  "https://sellwithboost.com/badge/listing.svg",
  "https://twelve.tools/badge0-white.svg",
  "https://findly.tools/badges/findly-tools-badge-light.svg",
  "https://boostdomainrating.com/api/badge/packpreptools.com"
].forEach((src) => { if (!home.includes(`src="${src}"`)) fail(`index.html: user-managed directory badge image missing: ${src}`); });
const qualityHub = fs.readFileSync(path.join(ROOT, "quality.html"), "utf8");
for (const slug of ["shipping-damage-rate", "packaging-failure-cost", "packaging-trial-comparison", "package-weight-dimension-variance"]) {
  if (!qualityHub.includes(`href="/tools/${slug}.html"`)) fail(`quality.html: quality tool ${slug} missing.`);
}
const instructionHub = fs.readFileSync(path.join(ROOT, "pack-instructions.html"), "utf8");
for (const slug of ["pack-instruction-readiness", "pack-instruction-builder", "pack-variant-routing", "pack-job-traveler"]) {
  if (!instructionHub.includes(`href="/tools/${slug}.html"`)) fail(`pack-instructions.html: workflow tool ${slug} missing.`);
}
if (!instructionHub.includes('class="document-index workflow-document-index"')) fail("pack-instructions.html: scoped workflow document-index spacing hook missing.");
for (const file of ["guides/writing-pack-instructions.html", "reference/pack-instruction-record-fields.html"]) {
  const workflowDocument = fs.readFileSync(path.join(ROOT, file), "utf8");
  if (!workflowDocument.includes('class="content-table workflow-record-table"')) fail(`${file}: scoped responsive workflow record table missing.`);
}

if (errors.length) {
  console.error(`AUTO QA FAIL (${errors.length})`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

if (contentWarnings.length) {
  console.warn(`CONTENT WORD-COUNT WARNINGS (${contentWarnings.length})`);
  contentWarnings.forEach((warning) => console.warn(`- ${warning}`));
}
console.log(`AUTO QA PASS — ${htmlFiles.length} HTML, ${sitemapUrls.length} sitemap URLs, ${scriptFiles.length} JavaScript files`);
console.log(`CONTENT QA PASS — ${calculatorPageCount} calculators, ${workflowToolPageCount} record tools, ${filmTestPageCount} film tests, ${guideFiles.length} guides, ${referenceFiles.length} references; duplicate long paragraphs 0; duplicate long sentences 0`);
console.log(`RESPONSIVE TABLE QA PASS — ${calculatorInputTableCount} calculator input-definition tables use the scoped mobile override`);

"use strict";

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { wholeCountFields } = require("../assets/calculators.js");
const filmTests = require("./film-test-content.js");
const filmTestPages = require("./film-test-pages.js");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://packpreptools.com";
const REVIEWED = "July 26, 2026";
const PILOT = process.argv.includes("--pilot");

const tools = [
  {
    slug: "dimensional-weight",
    title: "Dimensional Weight Calculator",
    short: "Compare package volume with the DIM divisor used for billing.",
    description: "Calculate dimensional weight in pounds or kilograms from package dimensions and a carrier divisor.",
    unit: true,
    fields: [
      ["length", "Length", "12", "length"],
      ["width", "Width", "10", "length"],
      ["height", "Height", "8", "length"],
      ["divisor", "DIM divisor", "139", "divisor"]
    ],
    formula: "Dimensional weight = length × width × height ÷ DIM divisor",
    example: "A 12 × 10 × 8 in carton has 960 in³ of volume. Using a 139 divisor, its DIM weight is 6.91 lb, commonly rounded up to 7 lb for rating.",
    interpretation: "Compare the rounded DIM weight with the scale weight. A carrier may bill whichever is greater, subject to its current service rules.",
    assumptions: "The calculator does not select a divisor for you or quote a shipment. Confirm the divisor, rounding method, and minimums with the carrier or marketplace you use.",
    related: ["box-volume", "length-girth"],
    doc: "/reference/dimensional-weight-divisors.html"
  },
  {
    slug: "length-girth",
    title: "Length + Girth Calculator",
    short: "Measure the longest side plus the distance around the two shorter sides.",
    description: "Calculate package length plus girth in inches or centimeters for shipping size checks.",
    unit: true,
    fields: [
      ["length", "Side 1", "30", "length"],
      ["width", "Side 2", "18", "length"],
      ["height", "Side 3", "12", "length"]
    ],
    formula: "Length + girth = longest side + 2 × (second side + shortest side)",
    example: "For a 30 × 18 × 12 in carton, the longest side is 30 in and girth is 60 in. Length plus girth is 90 in.",
    interpretation: "Use the result to compare the package with a published carrier size limit. Carrier definitions and limits can change.",
    assumptions: "The longest dimension is treated as length automatically. Bulges and irregular shapes must be measured at their widest points.",
    related: ["dimensional-weight", "box-size"],
    doc: "/guides/how-to-measure-a-box.html"
  },
  {
    slug: "box-size",
    title: "Box Size Calculator",
    short: "Add protective wrap and working clearance to product dimensions.",
    description: "Estimate minimum internal box dimensions from product size, cushioning thickness, and clearance.",
    unit: true,
    fields: [
      ["length", "Product length", "10", "length"],
      ["width", "Product width", "6", "length"],
      ["height", "Product height", "4", "length"],
      ["clearance", "Clearance per side", "0.5", "length"],
      ["wrap", "Wrap thickness per side", "0.25", "length"]
    ],
    formula: "Internal dimension = product dimension + 2 × (clearance + wrap thickness)",
    example: "A 10 × 6 × 4 in product with 0.5 in clearance and 0.25 in wrap on every side needs at least 11.5 × 7.5 × 5.5 in internally.",
    interpretation: "Round each result up to an available internal box size. Check the manufacturer’s internal dimensions, not only the external carton label.",
    assumptions: "This is a rectangular fit estimate. Compressible, irregular, fragile, or orientation-sensitive products need a physical pack test.",
    related: ["box-volume", "void-fill"],
    doc: "/guides/how-much-packaging-clearance.html"
  },
  {
    slug: "box-volume",
    title: "Box Volume Calculator",
    short: "Find cubic capacity and convert it to liters and cubic feet.",
    description: "Calculate rectangular box volume in cubic inches or cubic centimeters, liters, and cubic feet.",
    unit: true,
    fields: [
      ["length", "Internal length", "12", "length"],
      ["width", "Internal width", "10", "length"],
      ["height", "Internal height", "8", "length"]
    ],
    formula: "Box volume = internal length × internal width × internal height",
    example: "A 12 × 10 × 8 in box has 960 in³ of internal volume, equal to about 15.73 L or 0.56 ft³.",
    interpretation: "Internal volume helps compare cartons and estimate unused space. It does not by itself prove that a product shape will fit.",
    assumptions: "The box is treated as a perfect rectangular prism. Use internal dimensions when estimating usable capacity.",
    related: ["void-fill", "dimensional-weight"],
    doc: "/reference/internal-vs-external-box-dimensions.html"
  },
  {
    slug: "void-fill",
    title: "Void Fill Calculator",
    short: "Estimate empty carton volume after products are placed inside.",
    description: "Estimate package void volume and cushioning fill needs from box size, product size, quantity, and a fill factor.",
    unit: true,
    fields: [
      ["boxLength", "Box internal length", "14", "length"],
      ["boxWidth", "Box internal width", "10", "length"],
      ["boxHeight", "Box internal height", "8", "length"],
      ["productLength", "Product length", "10", "length"],
      ["productWidth", "Product width", "6", "length"],
      ["productHeight", "Product height", "4", "length"],
      ["quantity", "Product quantity", "1", "count"],
      ["factor", "Fill factor", "1", "ratio"]
    ],
    formula: "Estimated fill = (box volume − total product volume) × fill factor",
    example: "A 14 × 10 × 8 in box around one 10 × 6 × 4 in product leaves 880 in³. At a 1.0 fill factor, estimate 880 in³ of loose filled volume.",
    interpretation: "Use the empty-space share to spot oversized cartons. Convert the estimate into bags, paper, or dispensing settings with a production trial.",
    assumptions: "Product volume is simplified to a rectangular block. The fill factor is an operational adjustment, not a material density specification.",
    related: ["packing-paper", "box-volume"],
    doc: "/guides/how-much-packaging-clearance.html"
  },
  {
    slug: "bubble-wrap",
    title: "Bubble Wrap Calculator",
    short: "Estimate wrap area from product surface, layer count, and overlap.",
    description: "Estimate bubble wrap area for a rectangular product using layers and overlap allowance.",
    unit: true,
    fields: [
      ["length", "Product length", "10", "length"],
      ["width", "Product width", "6", "length"],
      ["height", "Product height", "4", "length"],
      ["layers", "Wrap layers", "2", "count"],
      ["overlap", "Overlap allowance", "15", "percent"]
    ],
    formula: "Wrap area = product surface area × layers × (1 + overlap percentage)",
    example: "A 10 × 6 × 4 in product has 248 in² of surface. Two layers plus 15% overlap require about 570.4 in², or 3.96 ft².",
    interpretation: "Divide the required area by your roll width to estimate a cut length, then round up for handling and corner coverage.",
    assumptions: "The product is modeled as a rectangular prism. Seams, corner bunching, fragile projections, and operator technique can increase use.",
    related: ["void-fill", "packing-paper"],
    doc: "/reference/common-packaging-materials.html"
  },
  {
    slug: "packing-paper",
    title: "Packing Paper Calculator",
    short: "Convert carton void into an estimated whole-sheet requirement.",
    description: "Estimate packing paper sheet count from box void and an operator-tested crumpled yield depth.",
    unit: true,
    fields: [
      ["boxLength", "Box internal length", "14", "length"],
      ["boxWidth", "Box internal width", "10", "length"],
      ["boxHeight", "Box internal height", "8", "length"],
      ["productLength", "Product length", "10", "length"],
      ["productWidth", "Product width", "6", "length"],
      ["productHeight", "Product height", "4", "length"],
      ["sheetLength", "Paper sheet length", "24", "length"],
      ["sheetWidth", "Paper sheet width", "18", "length"],
      ["yieldDepth", "Crumpled yield depth", "2", "length"]
    ],
    formula: "Sheets = round up [void volume ÷ (sheet length × sheet width × tested yield depth)]",
    example: "An 880 in³ void divided by an estimated 864 in³ crumpled yield per 24 × 18 in sheet rounds up to 2 sheets.",
    interpretation: "Calibrate yield depth by packing several real orders with your paper weight and operator method.",
    assumptions: "Paper does not fill space like a solid block. This planning estimate must be calibrated with repeatable packing trials.",
    related: ["void-fill", "bubble-wrap"],
    doc: "/reference/common-packaging-materials.html"
  },
  {
    slug: "tape-usage",
    title: "Tape Usage Calculator",
    short: "Plan carton-sealing tape for center-seam or H-seal patterns.",
    description: "Estimate tape use per carton and across a batch using center-seam or H-seal patterns.",
    unit: true,
    fields: [
      ["length", "Box length", "14", "length"],
      ["width", "Box width", "10", "length"],
      ["overhang", "End overhang", "2", "length"],
      ["cartons", "Carton count", "100", "count"]
    ],
    select: ["pattern", "Seal pattern", [["center", "Center seam — top and bottom"], ["h", "H-seal — top and bottom"]]],
    formula: "Center seam = 2 × (length + 2 × overhang); H-seal adds 4 × (width + 2 × overhang)",
    example: "For 100 cartons measuring 14 × 10 in with 2 in overhang, a center seam uses 3,600 in, or 300 ft, of tape.",
    interpretation: "Compare the total with roll length and add a shop-specific setup and waste allowance before ordering.",
    assumptions: "The model covers top and bottom seals. Reinforcement, poor adhesion, rework, tabs, and dispenser losses are excluded.",
    related: ["packaging-cost", "box-size"],
    doc: "/guides/reduce-packaging-cost.html"
  },
  {
    slug: "poly-mailer-size",
    title: "Poly Mailer Size Calculator",
    short: "Allow for product thickness, insertion clearance, and seal flap.",
    description: "Estimate minimum internal poly mailer width and length for a rectangular soft or boxed product.",
    unit: true,
    fields: [
      ["length", "Product length", "10", "length"],
      ["width", "Product width", "8", "length"],
      ["height", "Product thickness", "2", "length"],
      ["clearance", "Insertion clearance", "0.5", "length"],
      ["flap", "Seal flap allowance", "2", "length"]
    ],
    formula: "Mailer width = product width + thickness + 2 × clearance; mailer length = product length + thickness + clearance + flap",
    example: "A 10 × 8 × 2 in item with 0.5 in clearance and a 2 in flap needs about 11 × 14.5 in of usable internal mailer space.",
    interpretation: "Round up to a stocked mailer size and confirm the published usable dimensions below the adhesive seal.",
    assumptions: "The estimate assumes a flexible mailer and a regular product. Rigid corners, compression, seams, and gussets change fit.",
    related: ["box-size", "packaging-cost"],
    doc: "/reference/package-measurement-terms.html"
  },
  {
    slug: "packaging-cost",
    title: "Packaging Cost per Order Calculator",
    short: "Combine materials, waste allowance, and packing labor.",
    description: "Calculate packaging cost per order from supplies, waste percentage, labor minutes, and hourly labor rate.",
    currency: true,
    fields: [
      ["container", "Box or mailer", "0.85", "currency"],
      ["fill", "Cushioning or fill", "0.32", "currency"],
      ["tape", "Tape and closure", "0.08", "currency"],
      ["label", "Label and paperwork", "0.12", "currency"],
      ["other", "Other materials", "0.05", "currency"],
      ["minutes", "Packing labor", "4", "minutes"],
      ["hourly", "Hourly labor rate", "18", "currency-hour"],
      ["waste", "Material waste allowance", "5", "percent"]
    ],
    formula: "Cost per order = materials × (1 + waste %) + labor minutes ÷ 60 × hourly rate",
    example: "Materials totaling $1.42 with 5% waste become $1.49. Four minutes at $18/hour adds $1.20, for about $2.69 per order.",
    interpretation: "Use the total as an internal packing-cost baseline. Compare it by SKU, pack method, or month to find repeatable savings.",
    assumptions: "Postage, product cost, marketplace fees, rent, equipment depreciation, and taxes are excluded unless entered as other materials.",
    related: ["tape-usage", "void-fill"],
    doc: "/guides/reduce-packaging-cost.html"
  }
];

const phaseTools = [
  ["carton-count", "Carton Count Calculator", "Calculate how many cartons are needed from required units and units per carton, including the quantity in a partial final carton.", [["units","Units required","125","count"],["perCarton","Units per carton","24","count"]], "Cartons = round up (units required ÷ units per carton)", "For 125 units at 24 units per carton, plan 6 cartons with 5 units in the final carton.", ["case-pack","case-order-quantity","inner-pack-breakdown","master-carton-dimensions"], "/guides/master-carton-planning.html"],
  ["case-pack", "Case Pack Calculator", "Convert case quantities and loose reserve units into a total unit plan.", [["cases","Sealed case quantity","12","count"],["unitsPerCase","Units per case","24","count"],["reserve","Loose reserve units","6","count"]], "Total units = cases × units per case + reserve units", "Twelve cases of 24 plus 6 reserve units produce a 294-unit availability plan.", ["carton-count","inner-pack-breakdown","case-order-quantity","master-carton-dimensions"], "/reference/master-carton-terms.html"],
  ["box-utilization", "Box Utilization Calculator", "Compare total rectangular item volume with internal box volume.", [["boxLength","Box internal length","16","length"],["boxWidth","Box internal width","12","length"],["boxHeight","Box internal height","10","length"],["itemLength","Item length","7","length"],["itemWidth","Item width","5","length"],["itemHeight","Item height","3","length"],["quantity","Item quantity","4","count"]], "Utilization = total item volume ÷ internal box volume × 100", "Four 7 × 5 × 3 in item blocks occupy 420 in³ of a 1,920 in³ box, or 21.9%.", ["multi-item-box-fit","void-fill"], "/guides/how-to-choose-void-fill.html"],
  ["multi-item-box-fit", "Multi-item Box Fit Calculator", "Estimate orthogonal grid capacity across six item orientations.", [["boxLength","Box internal length","16","length"],["boxWidth","Box internal width","12","length"],["boxHeight","Box internal height","10","length"],["itemLength","Item length","7","length"],["itemWidth","Item width","5","length"],["itemHeight","Item height","3","length"],["quantity","Required quantity","8","count"]], "Grid capacity = maximum of floor(box side ÷ rotated item side) products", "A 7 × 5 × 3 in item is checked in six orthogonal orientations inside a 16 × 12 × 10 in box.", ["box-utilization","master-carton-dimensions"], "/guides/master-carton-planning.html"],
  ["packaging-material-budget", "Packaging Material Budget Calculator", "Budget variable packaging materials with waste and contingency allowances.", [["orders","Planned orders","1000","count"],["materialCost","Material cost per order","1.35","currency"],["waste","Waste allowance","5","percent"],["contingency","Contingency reserve","3","percent"]], "Budget = orders × material cost × (1 + waste % + contingency %)", "One thousand orders at $1.35 each with 5% waste and 3% contingency require a $1,458 budget.", ["monthly-packaging-spend","packaging-cost"], "/reference/packaging-cost-components.html"],
  ["monthly-packaging-spend", "Monthly Packaging Spend Calculator", "Project monthly and planning-period packaging spend.", [["orders","Monthly orders","1500","count"],["costPerOrder","Variable cost per order","1.45","currency"],["fixedCost","Monthly fixed packaging cost","250","currency"],["months","Planning months","3","count"]], "Monthly spend = monthly orders × cost per order + fixed packaging cost", "At 1,500 orders, $1.45 variable cost, and $250 fixed cost, monthly spend is $2,425.", ["packaging-material-budget","packaging-cost"], "/guides/packaging-cost-reduction-checklist.html"],
  ["label-cost", "Label Cost Calculator", "Estimate label quantity and cost with a changeable waste allowance.", [["orders","Order count","1000","count"],["labelsPerOrder","Labels per order","2","count"],["unitCost","Cost per label","0.04","currency"],["waste","Waste allowance","3","percent"]], "Label cost = round up [orders × labels per order × (1 + waste %)] × unit cost", "One thousand orders using two $0.04 labels with 3% waste require 2,060 labels costing $82.40.", ["packaging-supply-reorder-point","packaging-material-budget"], "/reference/packaging-cost-components.html"],
  ["insert-quantity", "Insert Quantity Calculator", "Plan cards, leaflets, and instructions with a spoilage allowance.", [["orders","Order count","1200","count"],["insertsPerOrder","Inserts per order","1","count"],["spoilage","Spoilage allowance","4","percent"]], "Inserts = round up [orders × inserts per order × (1 + spoilage %)]", "For 1,200 orders and 4% spoilage, plan 1,248 single inserts.", ["label-cost","packaging-waste-allowance"], "/guides/packaging-inventory-basics.html"],
  ["packaging-waste-allowance", "Packaging Waste Allowance Calculator", "Add an adjustable waste percentage to a base supply requirement.", [["baseQuantity","Base material quantity","1000","count"],["waste","Waste allowance","7","percent"]], "Planned quantity = round up [base quantity × (1 + waste %)]", "A base requirement of 1,000 units with 7% waste becomes 1,070 units.", ["packaging-supply-reorder-point","insert-quantity"], "/reference/void-fill-yield-factors.html"],
  ["packaging-supply-reorder-point", "Packaging Supply Reorder Point Calculator", "Set a packaging supply reorder trigger from use, lead time, and safety stock.", [["dailyUse","Average daily use","80","count"],["leadDays","Supplier lead time","10","count"],["safetyStock","Safety stock","300","count"],["onHand","Current stock","950","count"]], "Reorder point = average daily use × lead days + safety stock", "Using 80 units daily, 10 lead days, and 300 safety units produces a 1,100-unit reorder point.", ["packaging-waste-allowance","monthly-packaging-spend"], "/guides/packaging-inventory-basics.html"],
  ["order-packing-time", "Order Packing Time Calculator", "Estimate batch duration from setup time and minutes per order.", [["orders","Orders to pack","120","count"],["minutesPerOrder","Minutes per order","3.5","minutes"],["setupMinutes","Setup minutes","20","minutes"]], "Total time = setup minutes + orders × minutes per order", "A 120-order run at 3.5 minutes each plus 20 minutes setup takes 440 minutes.", ["labor-capacity-per-shift","prep-batch-time"], "/guides/packing-station-workflow.html"],
  ["labor-capacity-per-shift", "Labor Capacity per Shift Calculator", "Estimate completed orders from staffing, shift time, utilization, and pack time.", [["workers","Packing workers","3","count"],["shiftHours","Shift hours","8","hours"],["utilization","Productive utilization","80","percent"],["minutesPerOrder","Minutes per order","4","minutes"]], "Capacity = workers × shift hours × 60 × utilization % ÷ minutes per order", "Three workers on an eight-hour shift at 80% utilization and four minutes per order can plan 288 orders.", ["order-packing-time","prep-batch-time"], "/guides/packing-station-workflow.html"],
  ["prep-batch-time", "Prep Batch Time Calculator", "Combine setup, per-unit preparation, and quality-check time.", [["units","Batch units","250","count"],["secondsPerUnit","Seconds per unit","35","seconds"],["setupMinutes","Setup minutes","15","minutes"],["checkMinutes","Quality check minutes","20","minutes"]], "Batch time = setup + checks + units × seconds per unit ÷ 60", "Preparing 250 units at 35 seconds each plus 35 minutes of setup and checks takes about 180.8 minutes.", ["order-packing-time","kitting-cost"], "/guides/packing-station-workflow.html"],
  ["kitting-cost", "Kitting Cost Calculator", "Estimate component, packaging, waste, and assembly labor cost per kit.", [["componentCost","Average component cost","1.20","currency"],["components","Components per kit","3","count"],["packaging","Kit packaging cost","0.65","currency"],["minutes","Assembly minutes","4","minutes"],["hourly","Hourly labor rate","18","currency-hour"],["waste","Material waste allowance","2","percent"]], "Kit cost = (components × component cost + packaging) × (1 + waste %) + assembly labor", "Three $1.20 components, $0.65 packaging, 2% waste, and four minutes at $18/hour cost about $5.54 per kit.", ["bundle-packing-cost","prep-batch-time"], "/reference/packaging-cost-components.html"],
  ["bundle-packing-cost", "Bundle Packing Cost Calculator", "Estimate item handling, bundle materials, and packing labor per bundle.", [["items","Items per bundle","4","count"],["handlingCost","Handling cost per item","0.18","currency"],["bundleMaterials","Bundle materials","0.55","currency"],["minutes","Packing minutes","3","minutes"],["hourly","Hourly labor rate","18","currency-hour"]], "Bundle packing cost = items × handling cost + materials + packing labor", "Four items at $0.18 handling, $0.55 materials, and three minutes at $18/hour cost $2.17 per bundle.", ["kitting-cost","packaging-cost","monthly-packaging-spend"], "/guides/packaging-cost-reduction-checklist.html"],
  ["master-carton-dimensions", "Master Carton Dimensions Calculator", "Estimate minimum internal master carton dimensions from a row, column, and layer layout.", [["itemLength","Packed unit length","8","length"],["itemWidth","Packed unit width","5","length"],["itemHeight","Packed unit height","3","length"],["columns","Layout columns","3","count"],["rows","Layout rows","2","count"],["layers","Layout layers","2","count"],["clearance","Outer clearance per side","0.5","length"],["gap","Gap between units","0.25","length"]], "Master dimension = unit dimension × layout count + internal gaps + two outer clearances", "A 3 × 2 × 2 layout of 8 × 5 × 3 in units with 0.25 in gaps and 0.5 in clearance needs 25.5 × 11.25 × 7.25 in internally.", ["master-carton-weight","carton-cube","carton-count"], "/guides/master-carton-planning.html"],
  ["master-carton-weight", "Master Carton Weight Calculator", "Check estimated packed carton weight against a user-entered planning maximum.", [["units","Units per carton","12","count"],["unitWeight","Weight per unit","1.8","weight"],["tareWeight","Carton and packing weight","2.4","weight"],["maxWeight","Maximum planned weight","30","weight"]], "Packed carton weight = units × unit weight + carton and packing tare", "Twelve 1.8 lb units plus 2.4 lb tare produce a 24 lb master carton, leaving 6 lb to a 30 lb planning maximum.", ["master-carton-dimensions","cases-per-pallet"], "/reference/master-carton-terms.html"],
  ["carton-cube", "Carton Cube Calculator", "Calculate cube per carton and total shipment cube.", [["length","Carton external length","24","length"],["width","Carton external width","16","length"],["height","Carton external height","12","length"],["cartons","Carton count","20","count"]], "Total cube = length × width × height × carton count", "Twenty 24 × 16 × 12 in cartons total about 1.51 m³ or 53.33 ft³.", ["box-volume","cases-per-pallet"], "/reference/master-carton-terms.html"],
  ["cases-per-pallet", "Cases per Pallet Calculator", "Estimate straight-grid cases per pallet across a user-entered layer count.", [["palletLength","Pallet length","48","length"],["palletWidth","Pallet width","40","length"],["caseLength","Case length","16","length"],["caseWidth","Case width","12","length"],["layers","Layer count","5","count"]], "Cases per pallet = best straight or rotated grid per layer × layers", "A 48 × 40 in pallet with 16 × 12 in cases fits 9 cases per layer and 45 across five layers in a single-orientation grid.", ["pallet-layer-count","pallet-utilization"], "/guides/pallet-planning-basics.html"],
  ["pallet-layer-count", "Pallet Layer Count Calculator", "Calculate required pallet layers within a user-entered maximum.", [["cases","Case quantity","86","count"],["casesPerLayer","Cases per layer","10","count"],["maxLayers","Maximum layers","10","count"]], "Layers = round up (case quantity ÷ cases per layer)", "Eighty-six cases at 10 per layer require nine layers, with six cases on the top layer.", ["cases-per-pallet","pallet-height"], "/guides/pallet-planning-basics.html"],
  ["pallet-height", "Pallet Height Calculator", "Check pallet, load, and top allowance against a user-entered height maximum.", [["palletHeight","Empty pallet height","6","length"],["caseHeight","Case height","10","length"],["layers","Layer count","6","count"],["topAllowance","Top cap allowance","2","length"],["maxHeight","Maximum planned height","72","length"]], "Total height = empty pallet height + case height × layers + top allowance", "A 6 in pallet with six 10 in layers and 2 in top allowance totals 68 in, below a 72 in planning maximum.", ["pallet-layer-count","pallet-utilization"], "/reference/pallet-and-unit-load-terms.html"],
  ["pallet-utilization", "Pallet Utilization Calculator", "Estimate pallet footprint utilization from case footprint and cases per layer.", [["palletLength","Pallet length","48","length"],["palletWidth","Pallet width","40","length"],["caseLength","Case length","16","length"],["caseWidth","Case width","12","length"],["casesPerLayer","Cases per layer","10","count"]], "Footprint utilization = case footprint × cases per layer ÷ pallet footprint × 100; simple-grid reference = the better of straight and 90° rotated single-orientation grids", "Ten 16 × 12 in case footprints use 100% of a 48 × 40 in pallet footprint by area, but exceed the nine-case single-orientation grid reference. That result requires a verified mixed-orientation or engineered layer pattern.", ["cases-per-pallet","pallet-height"], "/reference/pallet-and-unit-load-terms.html"]
  ,["inner-pack-breakdown", "Inner Pack and Master Carton Calculator", "Break a unit quantity into full master cartons, extra inner packs, and loose eaches from a two-level case pack.", [["units","Units to pack","1457","count"],["unitsPerInner","Units per inner pack","6","count"],["innersPerMaster","Inner packs per master carton","4","count"]], "Units per master = units per inner × inners per master; masters = whole part of units ÷ units per master; the remainder splits into whole inner packs and loose eaches", "1,457 units packed 6 per inner and 4 inners per master (24 units per master) make 60 master cartons (1,440 units), 2 extra inner packs (12 units), and 5 loose eaches.", ["case-order-quantity","carton-count","case-pack"], "/reference/master-carton-terms.html"]
  ,["case-order-quantity", "Full Case Order Quantity Calculator", "Round a requested unit quantity to full cases, apply a minimum order, and find a quantity that fits two different case packs.", [["requested","Requested units","8900","count"],["perCase","Units per case","24","count"],["minimum","Minimum order units (0 if none)","0","count"],["secondPack","Second case pack (0 if none)","0","count"]], "Round down = whole part of requested ÷ case pack × case pack; round up = next whole case × case pack; order = the larger of round up and the minimum rounded up to full cases", "8,900 units in cases of 24 round down to 370 cases (8,880 units, 20 short) or up to 371 cases (8,904 units, 4 over). Cases of 225 and 160 both divide evenly into 7,200 units.", ["inner-pack-breakdown","carton-count","case-pack"], "/reference/master-carton-terms.html"]
].map(([slug,title,description,fields,formula,example,related,doc]) => ({
  slug, title, short: description, description, unit: fields.some((field) => field[3] === "length"), currency: fields.some((field) => field[3] === "currency"),
  reviewed: ["label-cost", "bundle-packing-cost"].includes(slug) ? "September 25, 2026" : ["inner-pack-breakdown", "case-order-quantity"].includes(slug) ? "December 22, 2026" : undefined,
  fields, formula, example,
  interpretation: "Use the result as an operating plan, compare it with the relevant capacity or budget, and record the assumptions used for the batch.",
  assumptions: slug === "multi-item-box-fit"
    ? "This is an orthogonal grid estimate, not a complete 3D bin-packing optimizer. It excludes nesting, irregular shapes, cushioning, loading sequence, compression, and orientation restrictions."
    : slug.includes("pallet")
      ? "This planning estimate does not verify load stability, overhang, compression strength, weight distribution, equipment clearance, or regulatory compliance. Confirm the physical unit load."
      : "Inputs describe a simplified repeatable process. Validate yields, labor pace, fit, supplier lead time, and operating limits with current production data.",
  related, doc
}));
tools.push(...phaseTools);

phaseTools.find(({ slug }) => slug === "pallet-utilization").reviewed = "December 8, 2026";
phaseTools.find(({ slug }) => slug === "master-carton-dimensions").reviewed = "November 3, 2026";
phaseTools.find(({ slug }) => slug === "pallet-height").reviewed = "November 10, 2026";
phaseTools.find(({ slug }) => slug === "master-carton-dimensions").example = "A 3 × 2 × 2 layout holds 12 finished 8 × 5 × 3 in packs. With 0.25 in between units and 0.5 in clearance at each wall: length = 8 × 3 + 0.25 × 2 + 2 × 0.5 = 25.5 in; width = 5 × 2 + 0.25 × 1 + 2 × 0.5 = 11.25 in; height = 3 × 2 + 0.25 × 1 + 2 × 0.5 = 7.25 in. These are minimum internal dimensions for the chosen layout, not external carton dimensions or a guarantee of physical fit.";
phaseTools.find(({ slug }) => slug === "master-carton-weight").reviewed = "November 18, 2026";
phaseTools.find(({ slug }) => slug === "master-carton-weight").example = "Each finished retail pack weighs 1.8 lb, including its own packaging. For 12 packs: 12 × 1.8 = 21.6 lb. The outer carton, dividers, tape and other shared packing add 2.4 lb: 21.6 + 2.4 = 24 lb estimated packed weight. Against an entered 30 lb ceiling, 30 − 24 = 6 lb remaining allowance. Do not add the retail packaging again in the 2.4 lb tare.";
phaseTools.find(({ slug }) => slug === "master-carton-dimensions").exampleNote = "Columns, rows, and layers must each be whole numbers from 1 to 10,000. Packed-unit dimensions, clearance, and gaps may use decimals.";
phaseTools.find(({ slug }) => slug === "carton-count").reviewed = "October 23, 2026";
phaseTools.find(({ slug }) => slug === "carton-count").example = "For 125 units at 24 units per carton, 5 full cartons hold 120 units and 1 partial carton holds the remaining 5. Plan 6 cartons in total, with 19 unused unit places in the final carton (144 total capacity minus 125 required). For an exact 48-unit run at the same case pack, plan 2 full cartons and 0 partial cartons: the final carton holds 24 units and has 0 unused capacity.";
phaseTools.find(({ slug }) => slug === "carton-count").exampleNote = "Enter whole counts: units required from 1 to 100,000,000 and units per carton from 1 to 1,000,000. Do not enter a fractional unit or an average case quantity.";
phaseTools.find(({ slug }) => slug === "carton-cube").reviewed = "November 30, 2026";
phaseTools.find(({ slug }) => slug === "cases-per-pallet").reviewed = "December 8, 2026";
phaseTools.find(({ slug }) => slug === "carton-cube").example = "One 24 × 16 × 12 in carton has 4,608 in³ of external cube: 4,608 ÷ 1,728 ≈ 2.666667 ft³, or about 0.075512 m³ (CBM). Twenty identical cartons total 53.333 ft³ and 1.510 m³. The totals use unrounded per-carton volumes.";

const qualityTools = [
  {
    slug: "shipping-damage-rate",
    title: "Shipping Damage Rate Calculator",
    reviewed: "August 2, 2026",
    short: "Calculate an observed shipment damage rate from a defined review period.",
    description: "Calculate an observed shipping damage rate, unaffected shipment count, and incident frequency from your own records.",
    unit: false,
    currency: false,
    fields: [
      ["shipments", "Shipments reviewed", "100", "count"],
      ["damaged", "Shipments with observed damage", "1", "count"]
    ],
    exampleNote: "Example values are illustrative, not industry benchmarks.",
    formula: "Observed damage rate = damaged shipments ÷ shipments reviewed × 100",
    example: "In a documented 30-day review, 14 of 1,250 delivered shipments had product or package damage under the team’s written definition. The observed rate is 1.12%, with 1,236 shipments not recorded as damaged and one observed incident per 89.3 reviewed shipments.",
    interpretation: "Compare like-for-like review periods and preserve the damage definition used for each count.",
    assumptions: "The result describes the entered sample only and is not a prediction, warranty, or certification.",
    related: ["packaging-failure-cost", "packaging-trial-comparison"],
    doc: "/reference/packaging-quality-metrics.html"
  },
  {
    slug: "packaging-failure-cost",
    title: "Packaging Failure Cost Calculator",
    reviewed: "August 2, 2026",
    short: "Estimate the recorded direct cost of packaging-related shipment failures.",
    description: "Estimate direct packaging failure cost from incidents, replacement, reshipment, handling, support labor, and other entered costs.",
    unit: false,
    currency: true,
    fields: [
      ["shipments", "Shipments reviewed", "", "count"],
      ["failures", "Packaging-related failures", "", "count"],
      ["replacement", "Replacement product per failure", "", "currency"],
      ["reship", "Outbound reshipment per failure", "", "currency"],
      ["returnShipping", "Return shipping per failure", "", "currency"],
      ["handlingMinutes", "Warehouse handling per failure", "", "minutes"],
      ["supportMinutes", "Customer support per failure", "", "minutes"],
      ["hourly", "Loaded labor rate", "", "currency-hour"],
      ["other", "Other direct cost per failure", "", "currency"]
    ],
    formula: "Total failure cost = failures × [replacement + reshipment + return shipping + labor + other direct cost]",
    example: "For 18 packaging-related failures among 2,000 shipments, enter $24 replacement product, $11 outbound reshipment, $6 return shipping, 12 combined labor minutes at $21 per hour, and $3 other direct cost per failure. Direct cost is $48.20 per failure and $867.60 for the review period.",
    interpretation: "Use the breakdown to identify which recorded cost component changes after a packaging correction.",
    assumptions: "Only entered direct costs are included; lost demand, reputation, claim recovery, and unmeasured overhead remain outside the result.",
    related: ["shipping-damage-rate", "packaging-cost"],
    doc: "/guides/packaging-trial-and-damage-review.html"
  },
  {
    slug: "packaging-trial-comparison",
    title: "Packaging Trial Comparison Tool",
    reviewed: "August 2, 2026",
    short: "Compare two pack trials on observed damage, cost, time, and weight.",
    description: "Compare two packaging trial variants on the same observed damage, material cost, packing time, and package-weight criteria.",
    unit: false,
    currency: true,
    fields: [
      ["inspectedA", "Trial A packages inspected", "", "count"],
      ["damagedA", "Trial A damaged packages", "", "count"],
      ["materialCostA", "Trial A material cost per pack", "", "currency"],
      ["minutesA", "Trial A packing time per pack", "", "minutes"],
      ["weightA", "Trial A finished package weight", "", "weight-any"],
      ["inspectedB", "Trial B packages inspected", "", "count"],
      ["damagedB", "Trial B damaged packages", "", "count"],
      ["materialCostB", "Trial B material cost per pack", "", "currency"],
      ["minutesB", "Trial B packing time per pack", "", "minutes"],
      ["weightB", "Trial B finished package weight", "", "weight-any"],
      ["hourly", "Loaded labor rate", "", "currency-hour"]
    ],
    formula: "Compare observed damage rate and pack cost, where pack cost = material cost + packing minutes ÷ 60 × labor rate",
    example: "Trial A records 3 damaged packages in 120 inspections, $1.40 materials, 4.2 minutes, and 2.8 weight units. Trial B records 1 in 120, $1.62 materials, 3.8 minutes, and 2.7 units. At $21 per labor hour, B has a 1.67 percentage-point lower observed damage rate and a lower combined pack cost despite higher materials.",
    interpretation: "Review every difference together; the tool does not assign an arbitrary score or declare a winning design.",
    assumptions: "The comparison is descriptive, not a significance test, laboratory result, ISTA determination, or guarantee of field performance.",
    related: ["shipping-damage-rate", "packaging-failure-cost"],
    doc: "/guides/packaging-trial-and-damage-review.html"
  },
  {
    slug: "package-weight-dimension-variance",
    title: "Package Weight & Dimension Variance Checker",
    reviewed: "August 2, 2026",
    short: "Compare recorded and observed package measurements against user-set tolerances.",
    description: "Compare recorded and observed package dimensions and weight using absolute, percentage, and user-entered tolerance differences.",
    unit: false,
    currency: false,
    fields: [
      ["recordedLength", "Recorded length", "", "generic-unit"],
      ["recordedWidth", "Recorded width", "", "generic-unit"],
      ["recordedHeight", "Recorded height", "", "generic-unit"],
      ["recordedWeight", "Recorded weight", "", "generic-unit"],
      ["observedLength", "Observed length", "", "generic-unit"],
      ["observedWidth", "Observed width", "", "generic-unit"],
      ["observedHeight", "Observed height", "", "generic-unit"],
      ["observedWeight", "Observed weight", "", "generic-unit"],
      ["dimensionTolerance", "Dimension tolerance", "", "percent"],
      ["weightTolerance", "Weight tolerance", "", "percent"]
    ],
    formula: "Variance % = (observed − recorded) ÷ recorded × 100; compare absolute percentages with entered tolerances",
    example: "A manifest records 12 × 10 × 8 and 4.0 weight units; a finished audit reads 12.3 × 10.1 × 8.4 and 4.2 in the same respective units. The largest dimensional variance is 5.0% and weight variance is 5.0%, which can be compared with the operation’s own documented tolerances.",
    interpretation: "Use a flagged result to remeasure, inspect pack variation, and correct the source record before investigating any external adjustment.",
    assumptions: "The checker does not apply carrier rules, rounding, contract tolerances, calibration status, or dispute eligibility.",
    related: ["dimensional-weight", "shipping-damage-rate"],
    doc: "/reference/packaging-quality-metrics.html"
  }
];

tools.push(...qualityTools);

const adhesiveTools = [
  {
    slug: "adhesive-bead-volume",
    title: "Adhesive Bead Volume Calculator",
    reviewed: "August 27, 2026",
    short: "Convert a round bead diameter and path length into adhesive volume and mass per pack.",
    description: "Estimate packaging adhesive bead volume and mass from bead diameter, path length, path count, density, and a user-entered process allowance.",
    unit: true,
    currency: false,
    fields: [["diameter","Round bead diameter","0.125","length"],["length","Bead length per pack","24","length"],["beads","Bead paths per pack","2","count"],["density","Adhesive density","0.98","density"],["waste","Setup and process allowance","8","percent"]],
    formula: "Planned volume = π × (bead diameter ÷ 2)² × path length × path count × (1 + allowance %)",
    example: "Two 24 in paths of 0.125 in round bead equal about 9.65 mL nominal volume. With an 8% allowance and density of 0.98 g/mL, plan about 10.42 mL or 10.22 g per pack.",
    interpretation: "Use the volume as a starting material plan, then replace theoretical bead dimensions with a weighed production sample when available.",
    assumptions: "The fresh bead is modeled as a round cylinder. Squeeze-out, compression, stringing, start-stop tails, purge, and actual density can change use.",
    related: ["adhesive-batch-requirement","adhesive-output-calibration"],
    doc: "/guides/packaging-hot-melt-setup.html"
  },
  {
    slug: "adhesive-batch-requirement",
    title: "Adhesive Batch Requirement Calculator",
    reviewed: "August 27, 2026",
    short: "Turn measured grams per pack into run quantity and whole adhesive containers.",
    description: "Calculate packaging adhesive required for a production run from measured use per pack, allowance, and container mass.",
    unit: false,
    currency: false,
    fields: [["packs","Packs in run","2400","count"],["gramsPerPack","Measured adhesive per pack","2.4","mass-g"],["waste","Setup and process allowance","8","percent"],["containerKg","Adhesive container mass","15","mass-kg"]],
    formula: "Run requirement = packs × measured grams per pack ÷ 1,000 × (1 + allowance %)",
    example: "A 2,400-pack run using 2.4 g per pack needs 5.76 kg nominally and 6.221 kg with an 8% allowance, so one 15 kg container covers the plan.",
    interpretation: "Stage whole containers from the result while keeping setup purge and recoverable remainder visible in the operating record.",
    assumptions: "Use per-pack consumption from a representative weighed sample. The tool does not predict adhesive shelf life, pot life, transfer loss, or supplier pack availability.",
    related: ["adhesive-bead-volume","adhesive-melt-rate-capacity"],
    doc: "/guides/packaging-hot-melt-setup.html"
  },
  {
    slug: "intermittent-bead-savings",
    title: "Intermittent Bead Savings Calculator",
    reviewed: "August 27, 2026",
    short: "Compare a continuous adhesive pattern with a repeated on/off pattern.",
    description: "Estimate packaging adhesive use and batch material difference for a proposed intermittent bead duty cycle.",
    unit: false,
    currency: false,
    fields: [["continuous","Continuous-pattern adhesive per pack","3.2","mass-g"],["onLength","Adhesive-on length","2","generic-unit"],["offLength","Adhesive-off length","1","generic-unit"],["packs","Packs in comparison run","10000","count"]],
    formula: "Intermittent use = continuous use × adhesive-on length ÷ (on length + off length)",
    example: "A 2-on/1-off pattern has a 66.67% duty cycle. Against 3.2 g continuous use, the estimate is 2.133 g per pack and 10.667 kg less material across 10,000 packs.",
    interpretation: "Use the result to size a controlled physical trial; do not release a shorter pattern until closure strength and distribution performance are verified.",
    assumptions: "The model assumes equal bead cross-section and repeatable switching. It does not prove bond strength, open time, substrate compatibility, or pattern placement.",
    related: ["adhesive-bead-volume","packaging-trial-comparison"],
    doc: "/guides/packaging-hot-melt-setup.html"
  },
  {
    slug: "adhesive-melt-rate-capacity",
    title: "Adhesive Melt Rate Capacity Checker",
    reviewed: "August 27, 2026",
    short: "Compare calculated hourly adhesive demand with a verified melt-rate input.",
    description: "Check packaging adhesive demand, utilization, and headroom against a supplier- or trial-verified melt rate.",
    unit: false,
    currency: false,
    fields: [["gramsPerPack","Adhesive per pack","2.4","mass-g"],["packsPerHour","Packing rate","600","count"],["allowance","Demand allowance","10","percent"],["meltRate","Verified melt rate","2.5","mass-rate"]],
    formula: "Demand = grams per pack × packs per hour ÷ 1,000 × (1 + allowance %)",
    example: "At 2.4 g per pack and 600 packs per hour, a 10% allowance produces 1.584 kg/h demand. A verified 2.5 kg/h melt rate leaves 0.916 kg/h of calculated headroom.",
    interpretation: "A positive margin supports planning only; confirm adhesive-specific melt performance and transient demand with the equipment supplier and a run trial.",
    assumptions: "The entered melt rate must apply to the actual adhesive and equipment condition. Warm-up, viscosity, hose/gun limits, cycling peaks, and maintenance state are excluded.",
    related: ["adhesive-batch-requirement","adhesive-tank-refill"],
    doc: "/reference/hot-melt-adhesive-planning-terms.html"
  },
  {
    slug: "adhesive-tank-refill",
    title: "Adhesive Tank Refill Planner",
    reviewed: "August 27, 2026",
    short: "Estimate time to a user-set reserve and refill events during a run.",
    description: "Plan packaging adhesive tank refill timing from capacity, starting fill, reserve, observed usage, and run duration.",
    unit: false,
    currency: false,
    fields: [["tankCapacity","Tank capacity","15","mass-kg"],["startFill","Starting fill","12","mass-kg"],["reserve","Minimum operating reserve","3","mass-kg"],["usage","Observed usage rate","1.5","mass-rate"],["runHours","Planned run time","8","hours"]],
    formula: "Time to reserve = (starting fill − reserve) ÷ observed hourly use",
    example: "Starting with 12 kg in a 15 kg tank, keeping 3 kg in reserve, and using 1.5 kg/h reaches reserve in six hours. One full refill event supports an eight-hour run.",
    interpretation: "Use the interval to place an operator check or refill window without treating the calculated time as an automatic equipment control.",
    assumptions: "All mass inputs must use kilograms. The calculation excludes level-sensor accuracy, bulk transfer delay, warm-up recovery, foaming, contamination, and safe refill procedure.",
    related: ["adhesive-melt-rate-capacity","adhesive-output-calibration"],
    doc: "/reference/hot-melt-adhesive-planning-terms.html"
  },
  {
    slug: "adhesive-output-calibration",
    title: "Adhesive Output Calibration Checker",
    reviewed: "August 27, 2026",
    short: "Convert a timed collection sample into flow per nozzle and compare it with a target.",
    description: "Calculate observed packaging adhesive flow per nozzle and compare it with a user-entered target and tolerance.",
    unit: false,
    currency: false,
    fields: [["mass","Collected adhesive mass","48","mass-g"],["seconds","Collection time","20","seconds"],["nozzles","Active nozzles","2","count"],["target","Target flow per nozzle","75","flow-rate"],["tolerance","Flow tolerance","5","percent"]],
    formula: "Observed flow per nozzle = collected grams ÷ seconds × 60 ÷ active nozzles",
    example: "Collecting 48 g in 20 seconds from two nozzles equals 72 g/min per nozzle, 4% below a 75 g/min target and within a user-entered 5% tolerance.",
    interpretation: "A flag requests inspection and repeat measurement; it does not diagnose a heater, pump, hose, gun, nozzle, adhesive, or control fault.",
    assumptions: "The sample must be collected under an approved safe procedure with the actual operating adhesive. The tool does not set temperature or pressure and does not replace equipment safeguards.",
    related: ["adhesive-bead-volume","adhesive-melt-rate-capacity"],
    doc: "/guides/packaging-hot-melt-setup.html"
  }
];
tools.push(...adhesiveTools);

const workflowTools = [
  {
    slug: "pack-instruction-readiness",
    title: "Pack Instruction Readiness Checker",
    type: "Checker",
    description: "Check whether a pack instruction contains the minimum product, material, sequence, closure, label, verification, exception, and ownership fields needed for a controlled trial.",
    output: "A gap list or a ready-for-trial record",
    useWhen: "Reviewing a new or revised pack instruction before a physical trial."
  },
  {
    slug: "pack-instruction-builder",
    title: "Pack Instruction Builder",
    type: "Generator",
    description: "Turn user-entered SKU, materials, ordered steps, closure, label, verification, and exception details into a printable pack instruction.",
    output: "A structured SKU-level pack instruction",
    useWhen: "Converting an approved pack method into an operator-facing draft."
  },
  {
    slug: "pack-variant-routing",
    title: "Pack Variant Routing Planner",
    type: "Planner / checker",
    description: "Order user-defined pack-variant rules by priority, identify duplicate-condition conflicts, and create a printable routing sheet with a default instruction.",
    output: "A prioritized routing matrix and conflict list",
    useWhen: "Gift, promotion, order-size, channel, or other pack variants need explicit routing."
  },
  {
    slug: "pack-job-traveler",
    title: "Pack Job Traveler Generator",
    type: "Generator",
    description: "Create a batch-specific pack traveler with instruction revision, material identifiers, user-set checkpoint intervals, and closeout fields.",
    output: "A printable batch traveler and checkpoints",
    useWhen: "Releasing a defined pack batch under a controlled instruction."
  }
];

function profile(solves, inputs, decision, mistakes, limits, workflow, details = {}) {
  return { solves, inputs, decision, mistakes, limits, workflow, ...details };
}

const toolContent = {
  "dimensional-weight": profile(
    "Use this calculator before comparing a packed carton with a shipping service’s size-based rating method. It converts external package volume into a comparison weight; it does not measure scale weight or choose the billable weight. That makes it different from Box Volume, which reports capacity, and Length + Girth, which checks a package perimeter.",
    "Measure the closed package at its maximum outside points, including bulging flaps or protrusions. Select the unit system that matches the divisor and enter the divisor from the current service, marketplace, or account rule. Do not combine centimeter dimensions with an inch-pound divisor.",
    "Compare the unrounded DIM result with the packed scale weight using the current rating instructions. A high DIM result points to excess external volume; test a smaller carton or reduced headspace, then remeasure the finished package. When the result sits near a billing threshold, preserve the unrounded value and verify the required rounding sequence.",
    ["Using catalog internal dimensions instead of the closed external package.", "Reusing a divisor from another service, unit system, or old rate sheet.", "Rounding each dimension before the method tells you to do so.", "Treating DIM weight as a live quote or guaranteed billable weight."],
    "The result excludes service-specific minimums, additional handling rules, irregular-package measurement, actual scale weight, and account terms. Only the current official service documentation can define the applicable divisor and rounding method.",
    ["Before: measure the finished carton and confirm the applicable divisor.", "After: compare with scale weight, then use Box Size or Box Utilization to investigate excess volume."]
  ),
  "length-girth": profile(
    "Use Length + Girth when a carrier, marketplace, storage rule, or internal handling standard expresses size as the longest side plus the distance around the other two sides. It answers a perimeter-limit question, not a volume or dimensional-weight question. The calculator sorts the three entered sides so the longest becomes length automatically.",
    "Measure the completed external package, not the empty carton’s nominal size. Record the widest point of flexible, bowed, cylindrical, or irregular packaging and keep all three sides in one unit. If a published rule defines length differently, follow that rule rather than the automatic longest-side convention.",
    "A result far below a stated limit leaves measurement tolerance; a result close to the limit needs a second measurement after final closure and labeling. If the value is too high, identify whether the longest side or the two-side girth drives the total before changing the pack. Reducing either short side affects girth twice.",
    ["Entering internal fit dimensions.", "Assuming the first field must already be the longest side.", "Ignoring bulges, handles, tubes, or protective corners.", "Comparing centimeters with a limit published in inches."],
    "This rectangular calculation does not interpret a specific carrier’s oversize rule, rounding, irregular-shape method, or excluded-package policy. Confirm the definition and threshold in the current official source.",
    ["Before: finish and externally measure the package.", "After: compare the total with the governing limit and use Box Size if a smaller packed profile is needed."]
  ),
  "box-size": profile(
    "Use Box Size to shortlist an internal carton size after the product’s protective system is known. It adds wrap thickness and working clearance on both sides of each product dimension. Unlike Box Volume, it produces three minimum internal dimensions; unlike Multi-item Box Fit, it models one rectangular protected item rather than a grid of units.",
    "Measure the product in its required shipping orientation. Enter actual compressed wrap thickness per side, not the uncompressed material roll specification. Use clearance for insertion tolerance, manufacturing variation, and handling room; do not hide protective thickness inside a vague clearance number.",
    "Round every minimum dimension upward to a stocked carton’s published internal dimensions, then build a physical pack. If only one axis is tight, investigate orientation or a different stock size instead of adding space to every axis. Excessive clearance increases motion, fill demand, external cube, and possibly DIM exposure.",
    ["Using external catalog dimensions to judge internal fit.", "Adding clearance once instead of on both opposite sides.", "Measuring bare product dimensions while forgetting its wrap.", "Selecting the mathematically closest box without a closure and movement test."],
    "The model assumes one rectangular product, uniform wrap, and symmetric clearance. It does not model fragile projections, dividers, compression, diagonal insertion, carton tolerances, or orientation restrictions.",
    ["Before: define the protection method and measure the wrapped product.", "After: test a real carton, then calculate Void Fill and final external shipping dimensions."]
  ),
  "box-volume": profile(
    "Use Box Volume to compare rectangular capacity, storage cube, or the starting space available for a void calculation. It multiplies three dimensions and also reports liters and cubic feet. Volume alone cannot prove fit because two shapes with equal cube may have incompatible side lengths.",
    "Choose internal dimensions for usable packing capacity and external dimensions for storage or transport footprint; label the record so the two are not confused. Measure formed cartons squarely and keep length, width, and height in the selected unit. Do not mix a centimeter side with inch sides.",
    "Use the cubic result to compare candidate cartons or to feed a material-yield discussion. A large capacity relative to the product may indicate avoidable headspace, but a low empty-volume percentage can still fail at corners or during insertion. Retain each side dimension alongside the cube.",
    ["Treating equal volumes as proof that an item fits.", "Mixing internal and external dimensions in one calculation.", "Using nominal carton codes as measured dimensions.", "Converting a rounded cubic value instead of the original dimensions."],
    "The carton is modeled as a perfect rectangular prism. Flaps, board thickness, taper, gussets, inserts, deformation, and usable-space obstructions are outside the calculation.",
    ["Before: decide whether the question is usable capacity or external footprint.", "After: use Box Utilization or Void Fill for occupancy, or Carton Cube for multiple external cartons."]
  ),
  "void-fill": profile(
    "Use Void Fill to estimate the unoccupied rectangular volume after a stated quantity of products is placed in a carton. The fill factor converts that geometric void into an adjustable operational demand. It differs from Packing Paper, which turns void into sheets using a tested sheet yield.",
    "Use internal box dimensions and protected product dimensions in the same unit. Enter the quantity actually sharing the carton and choose a fill factor from a documented packing trial: above 1.0 can cover compression or inaccessible pockets, while below 1.0 should only reflect a validated method.",
    "A high empty share suggests checking a smaller carton, a different orientation, or structural inserts before ordering more loose fill. A low share does not guarantee protection; heavy or fragile items may need blocking, bracing, or suspension. Convert the volume through the material’s measured yield.",
    ["Using external box dimensions.", "Multiplying product quantity but not checking whether the arrangement is physically possible.", "Treating loose-fill volume as structural cushioning performance.", "Keeping an old fill factor after changing paper, equipment, or operator method."],
    "Products are simplified to rectangular blocks and all leftover volume is treated as accessible. The model excludes nesting, irregular pockets, compression recovery, product movement, impact performance, and material density.",
    ["Before: confirm product fit and the protection function.", "After: calibrate the result with Packing Paper or a supplier-specific dispensing trial."]
  ),
  "bubble-wrap": profile(
    "Use Bubble Wrap to estimate sheet or roll area needed to cover a rectangular product for a chosen layer count and overlap. It starts from surface area, so it is different from Void Fill, which estimates empty carton space. The output helps plan cut area, not cushioning performance.",
    "Measure the product at its widest protected outline, choose whole or validated partial layers, and enter overlap for seams and secure closure. If bubble material is wrapped in a particular direction, record the roll width separately so area can be converted into a practical cut length.",
    "Divide the required area by usable roll width, round the cut upward, and test corner coverage. A large overlap percentage may reveal an inefficient cut pattern or narrow roll; a small percentage risks open seams. Compare measured consumption across several operators before setting inventory demand.",
    ["Counting only the two largest faces.", "Forgetting that layer count multiplies the full surface.", "Using nominal roll width when edges are unusable.", "Assuming area proves adequate bubble size or impact protection."],
    "The product is a rectangular prism and wrap thickness does not change later layers’ surface area. Corner bunching, protrusions, seam tape, compression, bubble grade, static sensitivity, and drop performance are excluded.",
    ["Before: select material grade and required coverage through a protection test.", "After: convert area to cut length and add measured process waste in the material budget."]
  ),
  "packing-paper": profile(
    "Use Packing Paper after box and product dimensions are known and a repeatable crumpling method has been trialed. It converts geometric void into whole sheets through a user-entered yield depth. Unlike Void Fill, its primary result is a purchase and work quantity.",
    "Use internal carton dimensions and the protected product outline. Measure the actual sheet size, then establish yield depth by packing several representative orders with the same paper weight, crumpling pattern, and operator instruction. Do not copy a yield from unrelated material.",
    "The calculator divides the remaining volume by one sheet’s estimated filled volume and rounds up because partial requirements still consume a sheet in most operations. Compare predicted and actual sheets over a batch; if operators consistently use more, investigate technique or revise yield rather than concealing the difference.",
    ["Using flat sheet thickness as crumpled yield depth.", "Ignoring void occupied by inserts or dividers.", "Applying one yield to different paper weights and machines.", "Reducing sheet count without rechecking movement and closure."],
    "Paper does not occupy space as a solid rectangular block. The estimate excludes compression recovery, inaccessible voids, blocking performance, tearing, setup waste, and product-specific protection requirements.",
    ["Before: calculate approximate void and approve the paper method.", "After: compare predicted sheets with batch consumption and feed the calibrated rate into inventory planning."]
  ),
  "tape-usage": profile(
    "Use Tape Usage to plan carton-sealing length for either a top-and-bottom center seam or an H-seal pattern. It counts seam geometry and end overhang across a carton batch. It does not select tape construction or determine whether a seal pattern is adequate.",
    "Measure the formed carton length and width along the actual seam paths. Set overhang from the approved closure instruction and count only cartons using this pattern. Choose H-seal only when the operating specification calls for edge seams; reinforcement strips must be calculated separately.",
    "Review tape per carton before multiplying the batch. Convert total length into rolls using usable roll length and add measured start-up, splice, and dispenser loss separately. An unexpectedly high total may come from an H-seal choice, excessive overhang, or mixing carton sizes.",
    ["Counting only the top seam and forgetting the bottom.", "Applying H-seal geometry while selecting center seam.", "Using carton height where seam width is required.", "Dividing by nominal roll length without allowing for unusable remnants."],
    "The model covers straight top and bottom seams only. Tape width, adhesion, carton surface, temperature, tension, reinforcement, rework, and seal-performance testing are outside the length calculation.",
    ["Before: approve tape type, pattern, and overhang.", "After: convert length to whole rolls and include roll loss in Packaging Material Budget."]
  ),
  "poly-mailer-size": profile(
    "Use Poly Mailer Size to estimate usable internal width and length around a flexible or already protected product. Thickness consumes both face dimensions, so flat product length and width alone are insufficient. This tool is not a box-sizing calculation and provides no crush protection assessment.",
    "Measure the packed item in the orientation used for insertion. Enter maximum thickness without compressing the product, usable insertion clearance, and the flap space that must remain above the item. Compare the result with the supplier’s usable dimensions below the adhesive line, not only the nominal cut size.",
    "Round up to a stocked mailer and test insertion, seal engagement, corner stress, and label surface. If the recommendation jumps to a much larger size, consider rotating the item or using a gusseted format. A tight result needs allowance for seams and manufacturing tolerance.",
    ["Using outside nominal mailer dimensions as usable space.", "Ignoring product thickness or rigid corners.", "Counting the adhesive flap as product cavity.", "Compressing a soft item without checking rebound and seal load."],
    "The model assumes a regular flexible enclosure and simple thickness allowance. It excludes gusset geometry, seam width, stiffness, sharp edges, compression limits, closure strength, tamper requirements, and carrier acceptance.",
    ["Before: decide whether the item is suitable for a flexible container.", "After: perform an insertion and seal trial, then compare finished external dimensions."]
  ),
  "packaging-cost": profile(
    "Use Packaging Cost per Order to establish a repeatable unit-cost baseline for one pack method or SKU. It combines material line items, a material waste allowance, and hands-on labor. It differs from Monthly Packaging Spend, which scales a validated per-order cost over a period.",
    "Use current landed or issued material costs on the same unit basis, count only quantities consumed by one order, and separate postage. Measure labor across a representative batch, excluding breaks but including normal handling. Use a loaded hourly rate only if that is the organization’s documented cost basis.",
    "Compare totals only when protection level and service outcome are equivalent. A higher material cost can still lower total cost if pack time or damage falls. Review the material and labor subtotals to identify the driver before changing the method, then rerun after the trial.",
    ["Mixing postage or product cost into the packaging baseline.", "Using the fastest observed pack time instead of a representative pace.", "Adding waste to labor as though it were material.", "Comparing methods that provide different protection or presentation."],
    "The result excludes unentered overhead, equipment, storage, purchasing labor, damage, returns, taxes, and price breaks. Currency is a display choice and performs no exchange-rate conversion.",
    ["Before: define the cost boundary and measure actual material use.", "After: scale the approved unit cost with Monthly Packaging Spend and monitor variance."]
  ),
  "carton-count": profile(
    "Use Carton Count when a unit demand must be translated into whole shipping or storage cartons at a fixed capacity. It answers how many cartons are needed and how full the final carton is. Case Pack works in the opposite direction by totaling units already represented by cases and loose reserve.",
    "Enter whole counts for the saleable or packed units required for the dispatch and the approved units per carton. Keep the unit definition consistent—each, pair, kit, or inner pack—and do not substitute a supplier’s outer-case quantity unless that is the actual packing plan. If cartons have different capacities, calculate each approved case pack separately rather than entering an average.",
    "Full cartons plus Partial cartons equals the total cartons to stage. Partial cartons is either 0 or 1 for a single fixed case pack. When it is 0, the final carton is full and is already included in Full cartons; do not add another carton. Unused capacity in final carton counts unfilled unit places, not cubic void space or missing stock. Keep the dispatch quantity unchanged unless a separate order change is approved. For a partial carton, record its actual count and verify cushioning, closure, weight, and the operation’s partial-carton policy.",
    ["Mixing individual units with inner packs.", "Rounding down when a remainder exists.", "Assuming every carton may exceed the approved capacity.", "Ignoring a deliberately partial carton already open in inventory."],
    "The calculation assumes identical units and a fixed count capacity. It does not check physical fit, carton weight, orientation, separators, partial-carton policy, or inventory already packed.",
    ["Before: confirm the approved case quantity and unit definition.", "After: stage the reported total cartons, check the full-carton weight, and identify a partial carton only when Partial cartons is 1."],
    { fieldAdvice: {
      units: "Count the whole units required for this dispatch, from 1 to 100,000,000. Use the same unit definition as the carton capacity; do not enter weight or a fractional kit.",
      perCarton: "Enter the approved whole-unit capacity of one carton, from 1 to 1,000,000. Do not average different case packs or increase this count without verifying the physical pack."
    }, methodSteps: [
      "<strong>Separate full cartons from the remainder:</strong> divide units required by the approved units per carton. The whole-number quotient is Full cartons; the remainder is the count left to pack.",
      "<strong>Add a partial carton only when needed:</strong> a nonzero remainder requires 1 partial carton. A zero remainder requires none, and the final carton contains the full case quantity rather than zero units.",
      "<strong>Reconcile the packing plan:</strong> full cartons × units per carton + remainder must equal units required. Total carton capacity minus units required is the unused capacity in the final carton. Confirm the total cartons and actual final count before staging."
    ], nextAction: "Stage 5 full cartons and 1 partial carton for the 125-unit example. Mark the partial carton with its actual 5-unit count, then check the approved pack and weight before release.",
    caution: "<strong>Count plan only:</strong> unused unit places are not a physical void-fill estimate. Verify the real pack and approved partial-carton handling before dispatch; this calculator does not authorize changing an order quantity."
    }
  ),
  "case-pack": profile(
    "Use Case Pack to translate a known number of sealed cases plus loose reserve into total available units. It supports pick planning, allocation, and reconciliation. It does not calculate how many cartons a new order requires; Carton Count handles that question.",
    "Enter only complete cases in the case field, the standard units inside each case, and physically verified loose units as reserve. If cases with different pack quantities are present, calculate each pack separately rather than averaging them.",
    "Use sealed-case units and reserve units as separate audit lines. The total can be compared with demand, while the reserve shows whether open stock is carrying the short quantity. Investigate a mismatch before releasing the plan instead of changing the case pack to force agreement.",
    ["Counting an open case as sealed and again as reserve.", "Mixing case packs from different suppliers or revisions.", "Treating damaged or quarantined units as available.", "Using weight-based estimates where an exact unit count is required."],
    "The result assumes the entered case count and reserve are accurate and saleable. It does not verify physical carton contents, expiration, lot restrictions, allocation rules, or unit fit.",
    ["Before: identify case-pack version and count usable loose stock.", "After: compare total units with demand and use Carton Count for the outbound plan."]
  ),
  "inner-pack-breakdown": profile(
    "Use this calculator when a product ships in a two-level pack: eaches go into inner packs, and inner packs go into a master carton. It turns any unit quantity into the pick or pack instruction people actually use, such as 60 masters, 2 inners, and 5 eaches, and shows the same quantity as a decimal number of master cartons for reports. Carton Count handles a single carton level; this tool keeps the inner pack visible so a partial master carton is not broken into loose units by mistake.",
    "Take both pack counts from the item record or the carton label, not from a sample count. Units per inner pack is the number of sellable eaches in one inner; inner packs per master carton is how many inners the master holds. If a product has no inner pack, use Carton Count instead. If a supplier quotes pieces per master and pieces per inner, divide the master count by the inner count to get inners per master, and check that it divides evenly.",
    "Read the result from the top level down: full master cartons first, then extra inner packs, then loose eaches. A receiver or picker can use the three lines directly. The decimal master figure is useful for comparing quantities or reporting fractional cases, but it is not a pickable quantity. Units to complete the next master carton tells you how far a remainder is from one more full master, which helps when deciding whether to round an order up.",
    ["Entering units per master in the inner-pack field, which multiplies the count twice.", "Breaking open inner packs to fill an order that could ship as whole inners.", "Using a decimal master count as a pick quantity.", "Mixing two pack configurations of the same SKU in one calculation."],
    "The calculation assumes every inner pack and master carton holds the stated count. It does not check physical fit, carton weight, mixed-SKU assortments, or whether your customer accepts partial master cartons.",
    ["Before: confirm the pack configuration, for example 4 × 6 = 24 units per master.", "After: stage the masters, inners, and eaches, then use Master Carton Weight for the full cartons."],
    { fieldAdvice: {
      units: "Enter the whole number of sellable eaches to pack, ship, or receive, from 1 to 100,000,000.",
      unitsPerInner: "Enter the eaches in one inner pack from the item record or carton marking. Do not enter the master carton count here.",
      innersPerMaster: "Enter how many inner packs fill one master carton. If you only know pieces per master, divide it by pieces per inner."
    }, methodSteps: [
      "<strong>Find the master quantity:</strong> units per inner × inner packs per master. With 6 per inner and 4 inners, one master holds 24 units.",
      "<strong>Fill master cartons:</strong> 1,457 ÷ 24 = 60 full masters (1,440 units), leaving 17 units.",
      "<strong>Split the remainder:</strong> 17 ÷ 6 = 2 full inner packs (12 units), leaving 5 loose eaches. Check: 1,440 + 12 + 5 = 1,457."
    ], nextAction: "Stage 60 master cartons, 2 inner packs, and 5 eaches for the example. If the order allows rounding, 7 more units would complete a 61st master carton.",
    caution: "<strong>Count plan only:</strong> confirm the pack configuration on the physical carton before receiving or shipping against it."
    }
  ),
  "case-order-quantity": profile(
    "Use this calculator when you must order, produce, or ship in whole cases but the quantity you need is not a case multiple. It shows the nearest full-case quantity below and above the request, applies a supplier minimum order, and, when two suppliers or two pack sizes are involved, finds the smallest quantity that fills whole cases of both. Carton Count tells you how many cartons a quantity fills with a partial last carton; this tool tells you what quantity to order so there is no partial case.",
    "Enter the quantity you actually need, the units per case from the supplier or item record, and the minimum order in units if the supplier sets one. If the minimum is stated in cases, multiply it by the case pack first. Use the second case pack only when you need one quantity that suits two different packs, such as two suppliers or a pack change.",
    "Choose between the round-down and round-up lines based on what a shortage or an overage costs you. Rounding down keeps stock lean but leaves the request short; rounding up covers the need with a small overage. The order line uses round up unless the minimum order is larger. The common-multiple lines show the smallest quantity that both case packs divide evenly, which is often much larger than the request.",
    ["Entering the minimum in cases when the field expects units.", "Rounding down a quantity that a customer order requires in full.", "Assuming the common multiple of two packs is always practical to order.", "Using an outdated case pack after a supplier change."],
    "The result covers count arithmetic only. It does not consider price breaks, storage space, shelf life, cash, or whether a supplier allows mixed or broken cases.",
    ["Before: confirm the current case pack and any minimum order with the supplier.", "After: place the order in cases, then use Carton Count or the Inner Pack calculator to plan receiving."],
    { fieldAdvice: {
      requested: "Enter the units you actually need, from 1 to 100,000,000, before any rounding.",
      perCase: "Enter the units in one full case from the supplier or item record.",
      minimum: "Enter the minimum order in units, or 0 if there is none. Convert a minimum stated in cases by multiplying it by the case pack.",
      secondPack: "Optional: enter a second case pack to find a quantity that fills whole cases of both packs, or 0 to skip."
    }, methodSteps: [
      "<strong>Round down:</strong> 8,900 ÷ 24 = 370.83, so 370 full cases = 8,880 units, 20 short of the request.",
      "<strong>Round up:</strong> 371 full cases = 8,904 units, 4 over the request. With no larger minimum, this is the order.",
      "<strong>Two case packs:</strong> for packs of 225 and 160, the smallest shared quantity is their least common multiple, 7,200 units (32 × 225 or 45 × 160)."
    ], nextAction: "Order 371 cases (8,904 units) for the example, or 370 cases if a 20-unit shortfall is acceptable.",
    caution: "<strong>Count plan only:</strong> confirm the case pack and minimum with the supplier before placing the order."
    }
  ),
  "box-utilization": profile(
    "Use Box Utilization to compare simplified product volume with internal carton volume. It is a quick signal for headspace and material-efficiency review, not a fit optimizer. Multi-item Box Fit checks an orthogonal grid; Void Fill estimates the remaining volume with an operational factor.",
    "Use internal box dimensions and the protected dimensions of one item in the same unit, then enter the quantity intended for that box. If items nest or overlap, use a measured effective block rather than bare catalog dimensions and document the method.",
    "A low percentage can indicate excess cube, but may be intentional for fragile suspension or irregular shapes. A high percentage may reduce fill while leaving no room for insertion, dividers, or tolerances. Review the unused cubic volume together with side-by-side fit and closure.",
    ["Using external carton volume.", "Assuming volume percentage proves an arrangement exists.", "Using bare product dimensions while ignoring wrap.", "Targeting 100% utilization without insertion or protection clearance."],
    "All items are rectangular blocks and total product volume is compared without arrangement logic. The percentage excludes inaccessible pockets, nesting, divider volume, compression, tolerances, and performance requirements.",
    ["Before: verify protected item dimensions and carton internal size.", "After: run Multi-item Box Fit or a physical layout, then estimate Void Fill."]
  ),
  "multi-item-box-fit": profile(
    "Use Multi-item Box Fit to screen whether identical rectangular items can fit in a box using one orthogonal orientation at a time. It checks six rotations and reports the best simple grid. It is intentionally not a mixed-orientation or three-dimensional bin-packing optimizer.",
    "Use internal box dimensions and the finished protected item dimensions. Enter the required quantity separately so the result can state whether the grid capacity meets demand. Exclude any orientation prohibited by the product by testing only an allowed arrangement manually.",
    "Read the best grid as columns along the three box axes. If capacity barely meets demand, allow for manufacturing tolerances, dividers, and loading clearance before approval. If it falls short, compare another box or explicit row-column-layer layout with Master Carton Dimensions.",
    ["Using external box dimensions.", "Assuming mixed rotations or nesting are included.", "Ignoring required upright orientation or fragile faces.", "Treating volumetric fit as proof of a loadable sequence."],
    "The calculation uses identical rectangular blocks in a single orientation. It excludes mixed orientations, nesting, interlocking, deformable products, cushioning, gaps, loading order, weight, stability, and compression.",
    ["Before: define protected item dimensions and allowed orientations.", "After: build the reported grid physically and check weight with Master Carton Weight."]
  ),
  "packaging-material-budget": profile(
    "Use Packaging Material Budget to reserve money for variable packaging demand before purchasing. It scales a chosen material cost per order and adds separate waste and contingency percentages. Monthly Packaging Spend includes fixed monthly cost, while this tool isolates the variable material envelope.",
    "Enter planned orders for the same scope and a material-only cost per order derived from an approved pack method. Set waste from measured scrap or overuse; use contingency for demand or price uncertainty, not as a second hidden waste allowance.",
    "Review base budget, waste, and contingency separately. If allowance dollars dominate, improve the underlying forecast rather than increasing both percentages. Compare the final amount with supplier pack sizes and minimum orders because the cash purchase may exceed calculated consumption.",
    ["Including labor in material cost and again elsewhere.", "Applying waste and contingency without defining their causes.", "Using forecast orders that cover a different period.", "Treating calculated consumption cost as the exact purchase invoice."],
    "The budget excludes supplier pack rounding, freight, taxes, price breaks, currency conversion, fixed equipment, and timing of cash payments unless embedded in the entered unit cost.",
    ["Before: validate cost per order and forecast scope.", "After: translate quantities into supplier packs and compare with Monthly Packaging Spend."]
  ),
  "monthly-packaging-spend": profile(
    "Use Monthly Packaging Spend to forecast the recurring packaging cash requirement from monthly order volume, variable cost per order, and fixed packaging cost. It is a period-level view, not a detailed unit-cost build. Packaging Cost per Order should establish the variable input first.",
    "Use a realistic monthly order forecast for the same SKU mix as the cost baseline. Include recurring fixed packaging costs only once per month and choose a planning horizon for the period total. Do not enter annual costs as monthly values without allocation.",
    "Compare variable and fixed spend to see which responds to volume. Scenario-test a low, expected, and high order month rather than relying on one point. If SKU mix changes, recalculate the weighted cost per order instead of assuming last month’s average remains valid.",
    ["Mixing postage with packaging spend.", "Using revenue orders rather than orders actually requiring the pack method.", "Counting a fixed cost in both per-order and monthly fields.", "Projecting several months without considering seasonality or price changes."],
    "The forecast assumes constant order mix, variable cost, and fixed cost through the chosen horizon. It excludes inventory timing, supplier minimums, tax, freight, payment terms, damage, and currency movements.",
    ["Before: establish a comparable per-order baseline and monthly forecast.", "After: compare actual spend monthly and investigate price, mix, waste, and volume variance."]
  ),
  "label-cost": profile(
    "Plan both the usable label quantity and consumable cost for a defined order run. The calculation covers multiple labels per order and an adjustable waste allowance; it does not treat documents or other inserts as labels.",
    "Count every label intentionally applied to one order, including separate identification or handling labels when applicable. Use the landed consumable cost per label on a consistent roll, sheet, or individual basis. Set waste from misprints, setup, damaged stock, and unusable roll ends.",
    "Read the planned label quantity together with total cost and cost per order. The tool rounds planned labels up before applying unit cost because a fractional label cannot be issued. Compare planned quantity with usable stock and supplier roll size; keep the resulting roll remainder in the inventory record rather than treating it as waste.",
    ["Dividing roll price by nominal labels while ignoring unusable labels.", "Forgetting secondary labels used only on some orders.", "Applying waste to order count instead of label quantity.", "Treating printer ribbon, ink, or maintenance as included when not entered."],
    "The result excludes roll pack rounding, printer consumables, equipment, labor, freight, taxes, and label obsolescence. It does not determine label size, placement, content, adhesion, or regulatory suitability.",
    ["Before: map labels by pack method and measure misprint loss.", "After: convert the requirement to rolls and set a supply reorder point."],
    {
      fieldAdvice: {
        orders: "Enter the number of orders that will use this label set; exclude orders following a different labeling method.",
        labelsPerOrder: "Count every label applied to one eligible order, including separate identification or handling labels when they are always used.",
        unitCost: "Divide the landed price of a roll, sheet, or pack by its usable label count, using the same currency selected above.",
        waste: "Use an observed allowance for setup labels, misprints, damaged stock, and unusable roll ends; do not include supplier pack rounding here."
      },
      methodSteps: [
        "<strong>Calculate good-label demand:</strong> multiply eligible orders by labels per order before adding any loss allowance.",
        "<strong>Add observed label waste:</strong> multiply good-label demand by one plus the entered waste percentage, then round the quantity up to a whole label.",
        "<strong>Calculate and review cost:</strong> multiply planned whole labels by cost per label, then compare total cost, cost per order, and labels to plan before converting the requirement into supplier rolls."
      ],
      nextAction: "Convert the planned label quantity into whole supplier rolls, account for usable stock already on hand, and use the replenishment trigger when the label is recurring.",
      caution: "<strong>Planning estimate only:</strong> verify the usable-label count, unit-cost basis, waste allowance, and available stock before issuing or purchasing labels."
    }
  ),
  "insert-quantity": profile(
    "Use Insert Quantity to order cards, leaflets, instructions, or promotional pieces for a defined order run. It multiplies inserts per order and adds spoilage. Unlike Label Cost, it reports count only and does not assign a monetary value.",
    "Enter only eligible orders—exclude channels or products that do not receive the insert. Count multiple language sheets or cards separately when they are not interchangeable. Base spoilage on trimming damage, outdated versions, setup loss, and handling, not an arbitrary buffer.",
    "Use the allowance quantity to explain the difference between order demand and the purchase request. If inserts are versioned, split the calculation by version to avoid creating unusable surplus. Reconcile issued inserts with completed eligible orders after the run.",
    ["Applying one insert to all orders when eligibility differs.", "Combining language or revision variants into one interchangeable total.", "Counting spoilage again in the base order forecast.", "Ignoring inventory already on hand or obsolete stock."],
    "The tool assumes a fixed insert count per eligible order. It excludes supplier pack sizes, version allocation, existing usable inventory, minimum orders, cost, and future obsolescence.",
    ["Before: define eligible orders, insert version, and issue quantity.", "After: subtract usable stock and set a reorder point for recurring inserts."]
  ),
  "packaging-waste-allowance": profile(
    "Use Packaging Waste Allowance to turn a known base material quantity into a planned issue or purchase quantity with a transparent loss rate. It is deliberately a quantity tool; Packaging Material Budget converts cost assumptions into money.",
    "Build the base quantity from expected good-pack consumption before waste. Choose the waste percentage from a comparable period and identify its causes—cuts, misprints, damaged cartons, setup, remnants, or rework. Keep demand contingency separate.",
    "The tool rounds up to a whole unit so the allowance is actionable. Track allowance units against actual scrap and remaining usable material. A rising rate should trigger root-cause work; it should not become a permanent entitlement to overuse.",
    ["Adding waste to a base quantity that already includes waste.", "Using one rate for cartons, tape, labels, and fill despite different loss causes.", "Confusing demand uncertainty with process waste.", "Failing to return usable remnants to inventory."],
    "The percentage is user-defined and assumes proportional loss across the full quantity. It excludes supplier pack rounding, minimum orders, shelf life, price, variability by operator, and unusual rework events.",
    ["Before: calculate good-pack demand and measure comparable losses.", "After: compare planned allowance with actual scrap and update the material budget."]
  ),
  "packaging-supply-reorder-point": profile(
    "Use Packaging Supply Reorder Point to decide when usable stock should trigger replenishment. It combines average daily use during supplier lead time with safety stock and compares the trigger with current stock. It does not calculate an economic order quantity.",
    "Measure daily use in the same unit as inventory, use an observed replenishment lead time from order release to usable receipt, and set safety stock for documented demand and lead-time variability. Current stock should exclude damaged, reserved, or obsolete material.",
    "When on-hand stock is at or below the point, review open purchase orders before releasing another. If it is above the point, the displayed margin is not excess inventory by itself. Recalculate after order mix, supplier performance, pack method, or seasonality changes.",
    ["Using calendar lead days when operations consume only working days without adjusting use.", "Counting quarantined or allocated stock as available.", "Setting safety stock as an unexplained percentage.", "Treating reorder point as the quantity to order."],
    "The simple model uses average demand and a fixed safety-stock amount. It excludes demand distributions, service-level optimization, minimum order quantities, order review cycles, open orders, storage limits, and supplier capacity.",
    ["Before: clean inventory records and measure use and lead time.", "After: determine order quantity from supplier packs, forecast demand, open orders, and storage."]
  ),
  "order-packing-time": profile(
    "Use Order Packing Time to schedule a defined batch of orders from one setup period and a representative per-order time. It estimates elapsed labor minutes for the batch. Labor Capacity per Shift reverses the question by estimating how many orders fit into available labor.",
    "Count orders using a comparable pack method, measure hands-on minutes across normal operators and order variation, and enter setup only once for the batch. Keep long exceptions separate or use a weighted average supported by observed mix.",
    "Use total minutes for release scheduling and average minutes per order for process comparison. If setup is a large share, larger batches may improve efficiency; if run time dominates, focus on motion, material staging, and pack design. Include verification steps in the observed method.",
    ["Using the single fastest cycle as the standard.", "Multiplying setup time by every order.", "Mixing simple and complex orders without recording the mix.", "Excluding normal checks and replenishment from the defined process."],
    "The estimate assumes a stable average pace and one setup event. It excludes breaks, absenteeism, equipment failure, queueing, training, unusual exceptions, and learning effects unless represented in the inputs.",
    ["Before: define the process boundary and time a representative sample.", "After: compare required minutes with shift capacity and investigate the main time element."]
  ),
  "labor-capacity-per-shift": profile(
    "Use Labor Capacity per Shift to translate workers, scheduled hours, productive utilization, and minutes per order into a planning throughput. It is a capacity ceiling under entered assumptions, not a guaranteed dispatch commitment. Order Packing Time estimates the duration of a known order count.",
    "Enter workers actually assigned to the process, paid shift length, and a productive-utilization rate derived from observed non-packing time. Use a representative pack time for the expected order mix. Do not use 100% utilization unless the defined shift truly excludes all nonproductive activity.",
    "Compare planned demand with whole-order capacity and keep the unused productive minutes as a small buffer indicator. If demand is close to capacity, review breaks, replenishment, changeovers, and complexity mix. Adding workers may not scale linearly when space or equipment is constrained.",
    ["Treating paid time as fully productive time.", "Using a time standard from a different SKU mix.", "Assuming twice the workers always doubles output.", "Ignoring shared equipment, staging, or quality-check constraints."],
    "The arithmetic assumes parallel productive minutes combine without interference and average pack time remains stable. It excludes congestion, fatigue, breaks, learning, absenteeism, equipment limits, queueing, and overtime effects.",
    ["Before: observe utilization and pack time for the expected mix.", "After: compare with demand and use Order Packing Time for specific release batches."]
  ),
  "prep-batch-time": profile(
    "Use Prep Batch Time for repeatable unit preparation that has a setup, a seconds-per-unit run, and a separate quality-check allowance. It suits labeling, folding, bagging, or component preparation before final packing. Order Packing Time instead models completed orders in minutes per order.",
    "Define one prepared unit clearly, time several normal run segments in seconds, and separate setup activities that happen once. Enter quality-check time for the whole batch, not per unit, unless the per-unit observation already includes it.",
    "Review setup and run time separately. A short batch with high setup share may benefit from campaign scheduling; a long batch is more sensitive to seconds per unit. Do not remove checks simply to improve the calculated time—change the approved method only after a controlled trial.",
    ["Mixing seconds per unit with minutes.", "Counting setup inside the cycle and again in setup minutes.", "Using finished-order count when several prepared units enter one order.", "Ignoring changeovers between versions or materials."],
    "The tool assumes one setup, constant cycle time, and a single batch-level check allowance. It excludes interruptions, rework, queueing, fatigue, equipment downtime, and variable component availability.",
    ["Before: define unit, batch boundary, setup, and check plan.", "After: feed prepared-unit availability into kitting or order packing schedules."]
  ),
  "kitting-cost": profile(
    "Use Kitting Cost to estimate the cost of assembling a kit from a repeated number of similarly costed components, dedicated packaging, material waste, and assembly labor. It differs from Bundle Packing Cost, which focuses on handling already-valued items into a bundle.",
    "Use an average component cost only when components are genuinely similar; otherwise sum them externally and enter an equivalent per-component average. Include packaging dedicated to the kit, representative assembly minutes, and a material waste rate based on component or packaging loss.",
    "Review material and labor subtotals before pricing or comparing an assembly method. A component-heavy kit is sensitive to scrap and count accuracy; a labor-heavy kit may benefit from staging or fixtures. Build and audit a batch before adopting the estimate.",
    ["Averaging unlike component costs without checking the total.", "Including product margin or selling fees as assembly cost.", "Applying waste to labor.", "Using order-packing minutes instead of kit-assembly minutes."],
    "The estimate assumes one average component cost and fixed components per kit. It excludes component-specific scrap, inventory carrying cost, equipment, supervision, quality failures, rework, and downstream shipping.",
    ["Before: define bill of materials, kit packaging, and assembly boundary.", "After: compare batch time and add final shipment packaging cost separately."]
  ),
  "bundle-packing-cost": profile(
    "Price the incremental work of grouping finished items into one sellable or shippable bundle. The result combines per-item handling, bundle-specific materials, and packing labor on a per-bundle basis. It does not include the underlying product cost.",
    "Count items in the bundle, establish handling cost per item from the chosen cost method, enter only materials unique to bundling, and time the bundling action separately from final order packing. Use one currency basis throughout.",
    "Use the three subtotals to see whether item handling, bundle materials, or packing labor drives the cost per bundle. Packing labor equals packing minutes divided by 60, multiplied by the hourly labor rate. For a batch budget, multiply the displayed per-bundle total and labor subtotal by the planned number of bundles outside this tool, then compare that total with the separate-item method.",
    ["Including the full product cost as handling cost by accident.", "Counting final shipment packaging in both bundle materials and order packaging.", "Using assembly time from a different bundle size.", "Ignoring extra labels, bands, or inserts unique to the bundle."],
    "The model assumes identical handling cost per item and a fixed bundle method. It excludes product cost, final shipping container, picking travel, inventory risk, equipment, errors, returns, and promotional pricing.",
    ["Before: define bundle contents and where the bundling process ends.", "After: add order-level packaging and compare monthly volume impact."],
    {
      fieldAdvice: {
        items: "Enter the number of finished items grouped into one bundle; use the same bundle configuration as the timed work.",
        handlingCost: "Enter the incremental handling cost for one item, excluding the product value and any handling already included in another cost line.",
        bundleMaterials: "Enter the material cost used once per bundle, such as a band, bag, label, or insert; exclude final shipment packaging counted elsewhere.",
        minutes: "Time the repeatable handling and packing work for one bundle, excluding one-time setup, breaks, exceptions, and final order packing unless those are intentionally included.",
        hourly: "Use either a documented direct or loaded hourly labor rate consistently; the calculator converts this rate to labor cost for the entered minutes."
      },
      methodSteps: [
        "<strong>Calculate item handling:</strong> multiply items per bundle by the handling cost for one item.",
        "<strong>Calculate packing labor:</strong> divide packing minutes by 60 and multiply by the hourly labor rate.",
        "<strong>Calculate cost per bundle:</strong> add item handling, bundle materials, and packing labor, then review those three subtotals before applying the per-bundle result to a planned batch quantity."
      ],
      nextAction: "Add final order-level packaging, multiply the per-bundle result by the planned bundle quantity for a batch or monthly budget, and compare it with the separate-item method.",
      caution: "<strong>Planning estimate only:</strong> verify the observed packing time, labor-rate basis, bundle materials, and process boundary before using the result in a budget or pricing decision."
    }
  ),
  "master-carton-dimensions": profile(
    "Use Master Carton Dimensions to design a minimum internal carton around an explicit columns-by-rows-by-layers arrangement. It includes user-entered gaps between units and outer clearance. Multi-item Box Fit screens an existing box; this tool builds dimensions from a chosen layout.",
    "Measure the finished inner or retail pack in its permitted orientation. Enter whole columns, rows, and layers, a gap for dividers or handling between units, and outer clearance between the layout and carton walls. Keep board thickness outside this internal-dimension calculation.",
    "Review the three calculated dimensions and the units-per-carton result together. Round each dimension up to a manufacturable internal size, then obtain or estimate external dimensions separately. Internal volume is the product of the calculated internal dimensions, not external shipping cube. Measure the finished carton externally before using Carton Cube or checking pallet fit. If one axis becomes impractical, test a different row-column-layer arrangement rather than simply compressing clearance.",
    ["Entering bare product dimensions instead of the finished inner pack.", "Applying outer clearance once instead of to both sides.", "Forgetting gaps between multiple rows or layers.", "Treating calculated internal size as the external shipping size."],
    "The layout uses identical rectangular units in one orientation. It excludes mixed orientations, dividers with nonuniform thickness, carton board allowance, bulging, compression strength, stacking, loading sequence, and physical stability.",
    ["Before: approve unit orientation, gaps, and per-carton count.", "After: build a full carton, measure external size, then check weight and cube."],
    { fieldAdvice: {
      itemLength: "Measure one finished inner or retail pack along the chosen length axis, including its protective packaging and protrusions. Columns repeat this dimension; use the same unit as every other dimension and allowance.",
      itemWidth: "Measure the same finished pack along its chosen width axis. Rows repeat this dimension; keep the permitted orientation rather than swapping axes only to obtain a smaller result.",
      itemHeight: "Measure the finished pack in its planned vertical orientation. Layers repeat this dimension; do not use the bare product height when the packed unit is taller.",
      columns: "Enter a whole number of packed units along the carton length, from 1 to 10,000. A partial column is not a valid rectangular layout.",
      rows: "Enter a whole number of rows along the carton width, from 1 to 10,000. Columns multiplied by rows gives the units in one layer.",
      layers: "Enter a whole number of layers along the carton height, from 1 to 10,000. Columns multiplied by rows and layers gives the units per carton.",
      clearance: "Enter the planned free space between the layout and each carton wall. This amount is added twice on every axis; exclude board thickness and the gaps between adjacent units.",
      gap: "Enter the planned space between adjacent finished packs, including any uniform divider thickness represented by this model. An axis containing n units has n minus 1 gaps; keep outer wall clearance separate."
    },
    methodSteps: [
      "<strong>Calculate internal length:</strong> length = packed length × columns + gap × (columns − 1) + 2 × outer clearance.",
      "<strong>Calculate internal width:</strong> width = packed width × rows + gap × (rows − 1) + 2 × outer clearance.",
      "<strong>Calculate internal height:</strong> height = packed height × layers + gap × (layers − 1) + 2 × outer clearance.",
      "<strong>Check the case pack:</strong> columns × rows × layers gives units per carton. An axis with one unit has no between-unit gap, but still has clearance at both walls. Keep intermediate values unrounded and confirm the chosen arrangement with a physical pack."
    ],
    nextAction: "Build a sample carton to the selected layout, then measure its external dimensions and packed weight before checking shipping cube or pallet fit.",
    caution: "<strong>Planning dimensions only:</strong> prototype the packed layout and verify insertion, closure, finished external size, and weight. This calculation does not establish carton strength, load stability, handling safety, or certification."
    }
  ),
  "master-carton-weight": profile(
    "Use Master Carton Weight to check product weight plus carton-and-packing tare against an internal planning maximum supplied by the user. It answers a weight question, not a dimensional capacity question. Master Carton Dimensions should establish the layout and unit count first.",
    "Choose one consistent counting level: finished eaches, retail packs, or inner packs. Weigh one complete unit at that level and count how many go into this carton. Then weigh only the outer carton and shared packing not included in those units. Convert measurements to pounds before entry; the lb fields do not automatically convert kilograms. Obtain the planning ceiling from the responsible operation’s current requirement.",
    "Product weight includes the entered unit packaging when the unit was weighed as a finished pack; the output label does not mean bare-product net weight. Tare weight is the separately entered outer carton and shared packing. Their sum estimates the completed carton’s gross scale weight, not dimensional or billable weight. Remaining allowance is the difference from your entered ceiling, not extra goods authorized for loading. A result exactly at the ceiling has zero allowance; normal variation still needs a physical check. An over-limit error is a prompt to review the actual case pack and packaging, not to raise the ceiling to obtain a result.",
    ["Multiplying a packed inner-case weight by the count of individual products.", "Counting retail packaging once in unit weight and again in outer-carton tare.", "Using kilograms in fields labelled lb or entering a packed-carton total as tare.", "Treating a carrier maximum, zero remaining allowance, or a calculated estimate as handling approval."],
    "This linear model assumes identical units at the chosen counting level. It does not sum mixed item weights, prescribe a universal maximum, provide measurement uncertainty, or evaluate strength, weight distribution, lifting ergonomics, pallet loads, scale calibration or service rules. Weigh the finished carton before using the estimate in an operating record.",
    ["Before: agree the counting level and document the unit-weight, outer-tare and maximum-weight sources.", "After: weigh the completed carton, reconcile any difference with the entered components, then use the verified weight for load planning."],
    {
      fieldAdvice: {
        units: "Count the finished units actually going into this carton, from 1 to 1,000,000. If the unit weight is for one retail or inner pack, count those packs rather than the individual products inside them.",
        unitWeight: "Weigh one complete finished unit at the chosen counting level in pounds, including packaging that travels with that unit. Do not use the entire master carton’s weight here.",
        tareWeight: "Weigh the empty outer carton plus dividers, liners, tape, labels and other shared packing in pounds. Count each packaging component once: exclude anything already in the finished-unit weight. Enter 0 only when no additional tare is being represented.",
        maxWeight: "Record a supplied ceiling, not a scale reading. Enter the maximum packed-carton weight in pounds from the applicable current requirement. The sample value of 30 lb is not a recommended or universal limit."
      },
      methodSteps: [
        "<strong>Calculate the finished-unit subtotal:</strong> multiply the number of units by the measured weight of one finished unit at that same counting level.",
        "<strong>Add outer-carton tare once:</strong> add the outer carton and shared packing that were excluded from the finished-unit measurement.",
        "<strong>Compare with the recorded ceiling:</strong> subtract estimated packed weight from the supplied maximum. Review any excess against the actual pack method; do not replace the requirement with the calculated total."
      ],
      nextAction: "Weigh a fully packed sample and reconcile the finished-unit subtotal and outer-carton tare. Recheck the estimate if unit count, unit packaging, shared materials or the documented ceiling changes.",
      caution: "<strong>Weight planning boundary:</strong> a calculated weight or positive remaining allowance does not approve handling, certify carton strength, establish billable weight, or replace weighing the finished carton."
    }
  ),
  "carton-cube": profile(
    "Use Carton Cube to calculate the external space occupied by one or more identical cartons. CBM means cubic meters (m³); cubic feet are shown as ft³. The result gives both units per carton as well as shipment totals, so a carton specification and a batch space plan can use the same measurements. Box Volume can use internal dimensions for capacity; this tool uses finished external dimensions for occupied space.",
    "Measure the closed carton’s maximum external length, width, and height in one unit and enter the number of identical cartons. Split the calculation when carton sizes differ. Include normal bulge or protrusions when they affect occupied space.",
    "Use the per-carton m³ or ft³ value for one carton specification and the total for the entered carton count. For mixed-size shipments, calculate each size group separately and add the group totals in the same cubic unit; do not multiply average side lengths. Per-carton conversions normally display up to six decimal places and totals up to three. When ordinary rounding would hide a positive volume, the display keeps up to three significant digits instead, using scientific notation for very small numbers if needed. For example, one 10 × 5 × 5 cm carton is 250 cm³, or 0.00025 m³ total. Totals use unrounded values, so multiplying rounded display values can differ slightly. These are geometric volumes, not a freight quote, billable weight, or a guarantee that the load fits a vehicle or pallet.",
    ["Using internal dimensions for external space planning.", "Combining different carton sizes under one average dimension.", "Ignoring bulge, straps, or protruding closures.", "Treating cubic volume as a weight or freight quote."],
    "The result excludes pallet gaps, aisle space, irregular stacking, orientation constraints, unusable vehicle volume, weight limits, and carrier pricing. It does not guarantee that the cartons tessellate in a given space.",
    ["Before: measure finished external cartons by size group.", "After: use Cases per Pallet for a specific footprint and compare total shipment cube."],
    {
      fieldAdvice: {
        length: "Measure the longest external side of a closed, packed carton, including any bulge or protrusion that changes its occupied envelope. Select inches or centimeters for all three dimensions.",
        width: "Measure the second external side of the same finished carton. Convert a millimeter or meter measurement to the selected unit before entering it.",
        height: "Measure the remaining external side in the same unit. Do not substitute internal box height or the height of an unpacked product.",
        cartons: "Count the whole, identical-size cartons in this group. Run different carton sizes separately; do not enter product units or an average carton dimension."
      },
      methodSteps: [
        "<strong>Calculate one carton:</strong> multiply its external length × width × height. Inches give in³; centimeters give cm³.",
        "<strong>Convert the volume:</strong> divide cm³ by 1,000,000 for m³ (CBM), or divide in³ by 1,728 for ft³. One ft³ equals exactly 0.028316846592 m³. These are volume conversions, not dimensional-weight divisors.",
        "<strong>Calculate the shipment:</strong> multiply the unrounded per-carton volume by the whole carton count. Review both per-carton conversions and the total before combining separate size groups."
      ],
      nextAction: "Record each carton size and count separately, sum the group volumes in one cubic unit, then verify pallet layout and any carrier measurement or billing requirements.",
      caution: "<strong>Geometric planning estimate:</strong> confirm finished external dimensions and counts on the physical shipment. Cube does not establish billable weight, freight cost, load stability, or usable vehicle capacity."
    }
  ),
  "cases-per-pallet": profile(
    "Use Cases per Pallet to estimate a whole-case count from one straight-grid orientation per layer and a user-entered number of layers. It compares unrotated and 90-degree rotated footprints. Pallet Layer Count instead starts from required cases and known cases per layer.",
    "Enter the usable pallet footprint, finished case footprint, and a layer count already screened for height and weight. Keep dimensions in one unit and use case length and width in the intended upright orientation. Reduce usable pallet size if edge clearance is required.",
    "Review cases per layer, selected orientation, and total cases. A rotated grid can increase count, but the calculator does not mix orientations within a layer. Before approval, draw the pattern, check edge support and partial top layers, and verify loaded height and gross weight.",
    ["Using nominal pallet or carton dimensions without measuring.", "Allowing unapproved overhang to make a case appear to fit.", "Entering layers before checking height and weight.", "Assuming the best area count creates a stable pattern."],
    "The tool uses a single rectangular grid and excludes mixed orientations, pinwheel patterns, interlocking, gaps, deck-board support, overhang, compression, containment, weight, center of gravity, and handling stability.",
    ["Before: define usable footprint and allowed case orientation.", "After: check Pallet Height, Pallet Utilization, gross weight, and a physical unit load."]
  ),
  "pallet-layer-count": profile(
    "Use Pallet Layer Count when a shipment case quantity and an approved cases-per-layer pattern are already known. It calculates whole layers and the cases on the final partial layer while enforcing a user-entered maximum layer count. It does not design the footprint pattern.",
    "Enter the exact case quantity for the load, cases per full layer from a verified pattern, and the maximum layers allowed by height, weight, compression, or operating policy. Do not increase cases per layer merely to force the load under the maximum.",
    "A partial top layer may require a different stabilization or split-load decision. If required layers exceed the maximum, divide the shipment across additional pallets or revise the approved pattern. Use layer capacity to see unused case positions, not as permission to add unrelated cases.",
    ["Using planned production units instead of packed cases.", "Counting a partial top layer as a full case count.", "Setting maximum layers without checking total height.", "Assuming every partial pattern has the same stability as a full layer."],
    "The calculation assumes constant cases per full layer and does not assess partial-layer geometry, stacking strength, gross weight, containment, center of gravity, overhang, equipment, or regulatory constraints.",
    ["Before: approve a cases-per-layer pattern and operating maximum.", "After: calculate Pallet Height and design the partial top layer physically."]
  ),
  "pallet-height": profile(
    "Use Pallet Height to add empty pallet height, repeated case layers, and top allowance, then compare the load with a user-entered maximum. It isolates vertical clearance. Cases per Pallet and Pallet Utilization answer count and footprint questions instead.",
    "Measure the pallet at the highest deck point, the finished case height under expected compression, and any top cap, corner board, or protective allowance. Set maximum height from the actual rack, doorway, vehicle, customer, or operating requirement; there is no universal default.",
    "Use remaining height as tolerance, not automatically as room for another layer. Compare one additional case height with the margin and also check weight and compression. A result close to the maximum should be verified on a fully built, wrapped load.",
    ["Using case internal height.", "Forgetting pallet base or top protection.", "Assuming nominal case height remains unchanged under stacking.", "Checking height while ignoring gross weight and equipment clearance."],
    "The model adds vertical dimensions only. It excludes compression deformation, uneven layers, leaning, wrap, overhang, rack deflection, vehicle dynamics, gross weight, stability, and regulatory or customer rules.",
    ["Before: confirm layer count and all vertical allowances.", "After: measure the restrained load and verify route, rack, equipment, and weight clearance."]
  ),
  "pallet-utilization": profile(
    "Use Pallet Utilization to compare the summed case footprint area in one layer with the pallet footprint, then cross-check the entered count against the better straight or rotated single-orientation grid. It is an area-efficiency indicator and pattern-review prompt, not a pattern solver. Cases per Pallet uses the same simple-grid reference across a full load.",
    "Use the usable pallet length and width, finished case footprint, and the verified cases per layer. Keep all dimensions in one unit. If the pattern requires gaps, corner clearance, or no-load zones, reduce the usable footprint or evaluate the drawing separately.",
    "A low percentage may indicate a poor footprint match, but can be necessary for edge clearance or stability. If the entered count exceeds the simple-grid reference, treat the result as a pattern-review signal: a mixed-orientation or engineered layout may work, but area alone cannot prove it. Matching or staying below the reference still requires a physical layer check.",
    ["Treating 100% area as proof of a valid layout.", "Reading an exceeded simple-grid reference as proof that no mixed pattern can work.", "Ignoring pallet edge clearance or deck support.", "Using case internal dimensions."],
    "The percentage compares nominal areas. The cross-check tests only all-straight and all-rotated orthogonal grids; it does not solve mixed orientations, interlocking patterns, spacing, overhang, deck gaps, stability, compression, weight distribution, restraint, or handling rules.",
    ["Before: verify case and usable pallet footprints.", "After: compare with the Cases per Pallet grid and validate a physical layer pattern."]
  ),
  "shipping-damage-rate": profile(
    "Use Shipping Damage Rate after a defined review period to convert a shipment count and a consistently classified damage count into an observed operational rate. It differs from Packaging Failure Cost, which values direct consequences, and from Packaging Trial Comparison, which compares two controlled variants on multiple criteria.",
    "Choose one population boundary—for example delivered parcels for one SKU family and one month—and apply the same rule to the numerator and denominator. Count each shipment once even if it contains several damaged units, unless the written metric explicitly uses units instead. Enter zero damage only when the complete reviewed sample has no recorded incident.",
    "Trend the rate only across periods with the same damage definition, delivery-status boundary, and data completeness. A lower rate is favorable evidence, but a small sample or reporting delay can move it sharply. Investigate by SKU, pack method, fulfillment location, or handling path before attributing a change to packaging alone.",
    ["Mixing damaged units with total shipments.", "Counting replacements while omitting the original damaged shipment population.", "Changing the damage definition between periods.", "Treating an observed rate as a guarantee of future shipment performance."],
    "The calculation is descriptive and does not adjust for claim lag, unreported damage, returns unrelated to packaging, carrier mix, product mix, exposure severity, or statistical uncertainty. It does not diagnose cause or establish an acceptable industry rate.",
    ["Before: define the population, observation window, and damage rule.", "After: review direct failure cost and compare any packaging change through a documented trial and ongoing field monitoring."]
  ),
  "packaging-failure-cost": profile(
    "Use Packaging Failure Cost to turn a documented count of packaging-related shipment failures into a direct-cost record for a review period. It extends beyond Packaging Cost per Order, which estimates the planned pack itself, by counting replacement, reshipment, return transport, handling, support labor, and other entered consequences.",
    "Use only incidents attributed under the team’s written packaging-failure rule. Enter per-failure averages from invoices, product cost records, labor observations, and support records on the same currency basis. Separate warehouse and support minutes if they use the same loaded labor rate; place any verified direct component not listed in the other-cost field.",
    "Compare total and per-shipment cost before and after a pack change using the same scope. A high per-failure cost may justify prioritizing a low-frequency fragile SKU, while a low per-incident cost can still matter at high volume. Keep recovered claims separate so gross operating exposure and reimbursement remain visible.",
    ["Using retail price when the cost boundary calls for replacement product cost.", "Counting the original outbound postage twice.", "Mixing total-period costs with per-failure inputs.", "Adding speculative lifetime value or reputation costs as if they were recorded direct costs."],
    "The result excludes any component not entered and does not estimate lost sales, legal liability, insurance coverage, refunds, carrier recovery, tax, or causal attribution. It is an internal planning record, not a damages claim or accounting determination.",
    ["Before: calculate a consistent observed failure count and define the direct-cost boundary.", "After: compare packaging trials and monitor the released method over an equivalent shipment period."]
  ),
  "packaging-trial-comparison": profile(
    "Use Packaging Trial Comparison when two pack variants have been observed under the same trial plan and need a side-by-side operating record. It compares damage counts and sample sizes separately from material cost, packing labor, and finished weight; it does not collapse unlike outcomes into an arbitrary score.",
    "Prepare representative, unused product and package samples for both variants. Use the same damage definition, inspection point, currency, labor-rate basis, time-observation method, and weight unit. Enter each variant’s actual inspected and damaged counts rather than projecting a preferred rate or copying an industry benchmark.",
    "Review percentage-point damage difference together with sample size, pack-cost difference, time, and weight. A lower observed damage rate from a small trial is evidence to investigate, not proof of superiority. Select a follow-up only after checking product condition, package condition, deviations, external dimensions, and the distribution hazards represented.",
    ["Comparing trials with different damage definitions or inspection stages.", "Using one unusually fast pack cycle as the labor input.", "Calling a zero-damage small sample risk-free.", "Declaring a certified pass or winner from this descriptive comparison."],
    "The tool performs no statistical significance test, hazard simulation, certification review, AQL decision, or causal analysis. It cannot show whether the chosen trial represents actual distribution, and it does not replace the current procedure of an accredited or qualified test program.",
    ["Before: write the trial objective, damage tolerance, sample identity, and common observation method.", "After: retain photos and deviations, run the appropriate physical verification, and monitor actual shipments after release."]
  ),
  "package-weight-dimension-variance": profile(
    "Use Package Weight & Dimension Variance Checker to compare a stored manifest or pack specification with a fresh observation of the same package. Unlike Dimensional Weight, it does not convert volume into weight; it shows absolute and percentage measurement drift against tolerances entered by the operation.",
    "Use the same dimension unit for all six dimension fields and the same weight unit for both weight fields. Measure the same package state and maximum external points with suitable, checked equipment. Set tolerances from a controlled internal specification or applicable current agreement—the tool supplies no carrier or industry default.",
    "A flagged result means the entered observation exceeds at least one user-set percentage tolerance. Remeasure before changing a record, then inspect carton substitution, bulging, cushioning quantity, moisture, scale or dimensioner setup, and data-entry source. Preserve signed differences to show whether the package grew, shrank, gained, or lost weight.",
    ["Mixing internal recorded dimensions with external observed dimensions.", "Using centimeters for one record and inches for the other.", "Treating measurement tolerance as an allowed shipping limit.", "Using the flag alone as proof that a carrier invoice or supplier record is wrong."],
    "The checker does not apply dimensional rounding, equipment uncertainty, calibration acceptance, carrier audit rules, contract tolerances, surcharge logic, or dispute eligibility. Percentage change can be sensitive when a recorded value is small, so every zero or invalid baseline is rejected.",
    ["Before: retrieve the controlled record and confirm units, package state, and measurement method.", "After: remeasure flagged axes, correct the source record if justified, and retain independent evidence for any external review."]
  )
};

Object.assign(toolContent, {
  "adhesive-bead-volume": profile(
    "Use Adhesive Bead Volume before a production trial to translate an intended round bead into nominal volume and mass. It is the geometry starting point; Adhesive Batch Requirement should use a weighed per-pack sample once one exists.",
    "Measure the proposed bead diameter and total path length in one unit, count repeated paths, and enter density from current product data. Treat the allowance as a visible planning input, not a hidden universal waste factor.",
    "A smaller bead or shorter path reduces calculated material, but the arithmetic says nothing about adequate contact, compression, open time, or bond performance. Confirm the applied pattern on representative cartons.",
    ["Entering a flattened bonded width as the fresh round bead diameter.", "Mixing inches and centimeters between diameter and length.", "Using an assumed density when a current product value is available.", "Treating theoretical volume as proof of closure performance."],
    "The bead is modeled as a perfect cylinder before contact. Start/stop tails, squeeze-out, stringing, purge, substrate absorption, bead collapse, and equipment variation remain outside the formula.",
    ["Before: obtain the approved pattern intent and current adhesive density.", "After: weigh representative packs, verify the physical closure, and use measured grams per pack for run planning."]
  ),
  "adhesive-batch-requirement": profile(
    "Use Adhesive Batch Requirement to stage material for a defined packaging run from measured grams per pack. It answers run quantity and whole-container staging, not bead geometry or equipment capacity.",
    "Use a representative weighed consumption sample from the released or trial pattern, a clearly bounded pack count, an explicit setup/process allowance, and the net adhesive mass in one available container.",
    "Whole-container count is a staging result, while the planned remainder shows why opening an additional container may create inventory or handling consequences. Keep recoverable remainder separate from consumed waste.",
    ["Using theoretical volume after measured production use is available.", "Mixing grams per pack with kilograms per pack.", "Applying the allowance twice.", "Treating container remainder as automatic scrap."],
    "The estimate excludes product shelf life, storage condition, material substitution, transfer loss not represented by the allowance, and availability of the selected container size.",
    ["Before: confirm the pattern and weigh a representative run sample.", "After: compare hourly demand with melt rate and stage material under the supplier’s handling requirements."]
  ),
  "intermittent-bead-savings": profile(
    "Use Intermittent Bead Savings to quantify the material implication of a repeated adhesive-on and adhesive-off pattern relative to a measured continuous baseline. It defines a trial hypothesis rather than recommending a pattern.",
    "Enter continuous-pattern grams per pack from measurement, then describe one repeated cycle with on and off lengths in the same arbitrary unit. Use the comparison batch size that would actually be evaluated.",
    "The duty cycle scales material only when bead cross-section and switching remain comparable. A large calculated reduction increases the importance of checking pattern placement, start/stop consistency, compression, and distribution performance.",
    ["Changing bead diameter while attributing all savings to intermittency.", "Using mismatched units for on and off lengths.", "Ignoring start/stop tails and gun response.", "Releasing the estimate without a controlled physical trial."],
    "The calculation does not model adhesive mechanics, substrate, bond area, temperature, pressure, open time, switching delay, or closure strength. It cannot identify a safe minimum pattern.",
    ["Before: record the measured continuous baseline and proposed repeat geometry.", "After: run a controlled comparison and retain measured consumption, package condition, and field monitoring."]
  ),
  "adhesive-melt-rate-capacity": profile(
    "Use Adhesive Melt Rate Capacity to compare calculated steady hourly demand with a melt rate verified for the actual adhesive and equipment. It is a capacity screen, not equipment selection or control logic.",
    "Enter measured grams per pack, the planned sustained pack rate, a visible peak or process allowance, and an adhesive-specific melt rate from current supplier information or a qualified run observation.",
    "Utilization above 100% is a clear review signal. Positive steady-state headroom still may not cover warm-up, cycling peaks, refill recovery, or restrictions elsewhere in the delivery system.",
    ["Using tank volume as melt rate.", "Using a water-like density or generic equipment headline without confirmation.", "Averaging away short demand peaks.", "Reading positive headroom as proof of process capability."],
    "The checker excludes warm-up, viscosity, temperature profile, pump, hose, manifold, gun, nozzle, controls, maintenance condition, ambient exposure, and safe operating procedure.",
    ["Before: use measured consumption and an adhesive-specific verified melt rate.", "After: plan refill intervals and confirm the complete system through a monitored production trial."]
  ),
  "adhesive-tank-refill": profile(
    "Use Adhesive Tank Refill to estimate time from a known starting fill to a user-set reserve and count full refill events for a planned run. It supports staffing and material staging only.",
    "Keep capacity, starting fill, reserve, and observed usage in kilograms. Set the reserve through the responsible equipment procedure, not from this calculator, and describe the run duration on the same time basis as usage.",
    "The first interval can differ from later intervals when starting fill is below full capacity. Schedule visual or instrument checks before the calculated reserve point and allow for real refill and recovery time.",
    ["Entering nominal tank volume as adhesive mass.", "Setting reserve equal to or above starting fill.", "Using average consumption when the run has large peaks.", "Treating the calculated event count as an automated refill command."],
    "The planner excludes sensor error, refill quantity variation, bulk transfer, warm-up recovery, foaming, contamination, operator access, burns, lockout, and the manufacturer’s safe fill method.",
    ["Before: confirm usable mass limits and observe consumption under the intended run.", "After: place checks in the operating instruction and verify timing without bypassing equipment safeguards."]
  ),
  "adhesive-output-calibration": profile(
    "Use Adhesive Output Calibration to convert one timed, weighed collection into observed grams per minute per active nozzle and compare it with a user-entered target. It is a measurement check, not a fault diagnosis.",
    "Collect under the equipment manufacturer’s approved procedure, record total grams, exact seconds, and active nozzle count, and use the target and tolerance from a controlled setup record. Repeat samples when the procedure calls for them.",
    "A within-tolerance result describes only the entered sample. An out-of-tolerance result calls for safe inspection and repeat measurement under the responsible process; it does not tell an operator which setting to change.",
    ["Collecting adhesive without the approved guarding and burn controls.", "Dividing by nozzles that were not active for the full sample.", "Comparing with a target from another adhesive or setup.", "Changing temperature or pressure solely from the calculator flag."],
    "The checker does not evaluate temperature, pressure, viscosity, pattern placement, nozzle balance over time, bond quality, calibration traceability, or equipment safety.",
    ["Before: confirm the safe collection method, target, tolerance, and active configuration.", "After: retain the sample record, repeat as required, and escalate any variance through the equipment procedure."]
  )
});

const toolOperations = {
  "dimensional-weight": { category: "Package size and fit", output: "DIM weight", useWhen: "A light package may rate by volume." },
  "length-girth": { category: "Package size and fit", output: "Length + girth", useWhen: "Checking a published package-size limit." },
  "box-size": { category: "Package size and fit", output: "Minimum internal size", useWhen: "Selecting a carton around a protected product." },
  "box-volume": { category: "Package size and fit", output: "Cubic capacity", useWhen: "Comparing carton capacity or usable space." },
  "void-fill": { category: "Materials and usage", output: "Empty volume", useWhen: "Estimating headspace and cushioning demand." },
  "bubble-wrap": { category: "Materials and usage", output: "Wrap area", useWhen: "Planning layers and overlap for a product." },
  "packing-paper": { category: "Materials and usage", output: "Paper sheets", useWhen: "Converting empty volume into a paper plan." },
  "tape-usage": { category: "Materials and usage", output: "Tape length", useWhen: "Planning tape for a carton batch." },
  "poly-mailer-size": { category: "Package size and fit", output: "Mailer size", useWhen: "Sizing a flexible mailer around thickness." },
  "packaging-cost": { category: "Cost and inventory", output: "Cost per order", useWhen: "Combining materials, waste, and labor." }
};
Object.assign(toolOperations, {
  "carton-count": { category: "Cost and inventory", output: "Cartons required", useWhen: "Converting unit demand into cartons." },
  "case-pack": { category: "Cost and inventory", output: "Total available units", useWhen: "Combining sealed cases and reserves." },
  "box-utilization": { category: "Package size and fit", output: "Volume utilization", useWhen: "Checking unused rectangular volume." },
  "multi-item-box-fit": { category: "Package size and fit", output: "Grid-fit capacity", useWhen: "Testing simple orthogonal arrangements." },
  "packaging-material-budget": { category: "Cost and inventory", output: "Material budget", useWhen: "Funding a planned order volume." },
  "monthly-packaging-spend": { category: "Cost and inventory", output: "Monthly spend", useWhen: "Forecasting packaging cash needs." },
  "label-cost": { category: "Cost and inventory", output: "Label quantity and cost", useWhen: "Planning label stock and waste." },
  "insert-quantity": { category: "Cost and inventory", output: "Insert quantity", useWhen: "Ordering cards or instructions." },
  "packaging-waste-allowance": { category: "Cost and inventory", output: "Quantity with waste", useWhen: "Adding an adjustable loss factor." },
  "packaging-supply-reorder-point": { category: "Cost and inventory", output: "Reorder point", useWhen: "Setting a supply replenishment trigger." },
  "order-packing-time": { category: "Labor and workflow", output: "Batch duration", useWhen: "Scheduling an order run." },
  "labor-capacity-per-shift": { category: "Labor and workflow", output: "Orders per shift", useWhen: "Planning staffing capacity." },
  "prep-batch-time": { category: "Labor and workflow", output: "Preparation time", useWhen: "Timing setup, run, and checks." },
  "kitting-cost": { category: "Labor and workflow", output: "Cost per kit", useWhen: "Pricing component assembly work." },
  "bundle-packing-cost": { category: "Labor and workflow", output: "Cost per bundle", useWhen: "Combining handling, materials, and labor." },
  "master-carton-dimensions": { category: "Master cartons", output: "Minimum internal size", useWhen: "Laying packed units in rows and layers." },
  "master-carton-weight": { category: "Master cartons", output: "Packed carton weight", useWhen: "Checking a user-set weight ceiling." },
  "carton-cube": { category: "Master cartons", output: "Shipment cube", useWhen: "Planning space across multiple cartons." },
  "inner-pack-breakdown": { category: "Master cartons", output: "Masters, inners, and eaches", useWhen: "Splitting a quantity across a two-level case pack." },
  "case-order-quantity": { category: "Master cartons", output: "Full-case order quantity", useWhen: "Rounding a purchase or production quantity to whole cases." },
  "cases-per-pallet": { category: "Pallet planning", output: "Cases per pallet", useWhen: "Estimating a straight-grid unit load." },
  "pallet-layer-count": { category: "Pallet planning", output: "Layers required", useWhen: "Converting case demand into layers." },
  "pallet-height": { category: "Pallet planning", output: "Loaded height", useWhen: "Checking a user-entered height ceiling." },
  "pallet-utilization": { category: "Pallet planning", output: "Footprint utilization", useWhen: "Comparing case area with pallet area." },
  "shipping-damage-rate": { category: "Quality and damage control", output: "Observed damage rate", useWhen: "Reviewing a defined shipment population." },
  "packaging-failure-cost": { category: "Quality and damage control", output: "Direct failure cost", useWhen: "Valuing recorded packaging-related incidents." },
  "packaging-trial-comparison": { category: "Quality and damage control", output: "Two-trial comparison", useWhen: "Comparing pack variants on common criteria." },
  "package-weight-dimension-variance": { category: "Quality and damage control", output: "Measurement variance", useWhen: "Auditing a manifest against a finished pack." }
  ,"adhesive-bead-volume": { category: "Adhesive application", output: "Bead volume", useWhen: "Translating a round bead pattern into material." }
  ,"adhesive-batch-requirement": { category: "Adhesive application", output: "Run requirement", useWhen: "Staging adhesive from measured use per pack." }
  ,"intermittent-bead-savings": { category: "Adhesive application", output: "Intermittent use", useWhen: "Sizing a controlled on/off pattern trial." }
  ,"adhesive-melt-rate-capacity": { category: "Adhesive application", output: "Hourly demand", useWhen: "Comparing demand with a verified melt rate." }
  ,"adhesive-tank-refill": { category: "Adhesive application", output: "Time to reserve", useWhen: "Planning checks and refill windows." }
  ,"adhesive-output-calibration": { category: "Adhesive application", output: "Observed nozzle flow", useWhen: "Checking a timed collection against a target." }
});

const documentRelations = {
  "how-to-measure-a-box": "Length + Girth Calculator",
  "dimensional-weight-explained": "DIM Weight Calculator",
  "how-much-packaging-clearance": "Box Size Calculator",
  "reduce-packaging-cost": "Packaging Cost Calculator",
  "package-measurement-terms": "All measurement tools",
  "common-packaging-materials": "Protection tools",
  "dimensional-weight-divisors": "DIM Weight Calculator",
  "internal-vs-external-box-dimensions": "Box Size Calculator"
};
Object.assign(documentRelations, {
  "box-vs-poly-mailer": "Poly Mailer Size Calculator",
  "how-to-choose-void-fill": "Void Fill Calculator",
  "packing-station-workflow": "Order Packing Time Calculator",
  "packaging-inventory-basics": "Supply Reorder Point Calculator",
  "tape-types-and-seal-patterns": "Tape Usage Calculator",
  "packaging-cost-reduction-checklist": "Monthly Packaging Spend Calculator",
  "master-carton-planning": "Master Carton Dimensions Calculator",
  "pallet-planning-basics": "Cases per Pallet Calculator",
  "packaging-unit-conversion": "Measurement and cube tools",
  "packaging-cost-components": "Cost and budget tools",
  "box-style-and-closure-glossary": "Tape Usage Calculator",
  "void-fill-yield-factors": "Void Fill Calculator",
  "master-carton-terms": "Master carton tools",
  "pallet-and-unit-load-terms": "Pallet planning tools",
  "packaging-trial-and-damage-review": "Packaging Trial Comparison Tool",
  "packaging-quality-metrics": "Quality and damage-control tools",
  "writing-pack-instructions": "Pack Instruction Builder",
  "pack-instruction-record-fields": "Pack instruction workflow tools",
  "packaging-hot-melt-setup": "Packaging adhesive application tools",
  "hot-melt-adhesive-planning-terms": "Packaging adhesive application tools"
});

const guides = [
  {
    slug: "how-to-measure-a-box",
    title: "How to Measure a Box Correctly",
    description: "Measure package length, width, and height consistently and understand internal versus external dimensions.",
    intro: "Reliable packing calculations begin with dimensions taken from the right surfaces, in the right order, without ignoring bulges.",
    sections: [
      ["Start with the measurement purpose", "Use external dimensions for shipping size and dimensional weight. Use internal dimensions for product fit, clearance, and void-fill planning. A carton supplier may list either set, so read the specification label."],
      ["Identify length, width, and height", "For shipping measurements, length is normally the longest side. Width is the next longest side and height is the remaining side. Measure at the maximum finished points after the carton is closed."],
      ["Measure the packed package", "Tape, overfilled flaps, corner protectors, and flexible mailers can change the final dimensions. Place the package on a flat surface, keep the measuring tool square, and record any outward bow."],
      ["Use a repeatable worksheet", "Record the unit, whether dimensions are internal or external, the package state, and who measured it. Repeat the measurement when packaging materials or the pack method changes."]
    ],
    checklist: ["Use one unit throughout the calculation.", "Measure maximum finished dimensions.", "Do not substitute nominal carton size for a packed measurement.", "Confirm carrier-specific rounding and measurement rules."],
    related: "/tools/length-girth.html"
  },
  {
    slug: "dimensional-weight-explained",
    title: "Dimensional Weight Explained for Small Sellers",
    description: "Understand why dimensional weight matters, how divisors work, and what small sellers should verify.",
    intro: "Dimensional weight converts package space into a comparison weight. It helps shipping networks account for large, light cartons.",
    sections: [
      ["Why volume can affect billing", "A lightweight item in an oversized box consumes vehicle and sorting capacity. A carrier can compare actual scale weight with a volume-based dimensional weight and use the billable result defined by its service."],
      ["What the divisor does", "The divisor converts cubic volume into weight. A smaller divisor produces a larger dimensional weight. Divisors can vary by unit system, carrier, service, route, account, and time."],
      ["Where sellers make mistakes", "Common errors include using internal dimensions, selecting an old divisor, mixing centimeters with an inch-pound divisor, and rounding each dimension incorrectly. Always follow the current published method for the shipment."],
      ["How to reduce DIM exposure", "Choose the smallest practical package, remove unnecessary headspace, standardize carton choices, and re-measure the final packed package after changing cushioning or box style."]
    ],
    checklist: ["Use external packed dimensions.", "Match dimensions and divisor units.", "Keep the unrounded result for audit.", "Verify the current carrier rule before quoting."],
    related: "/tools/dimensional-weight.html"
  },
  {
    slug: "how-much-packaging-clearance",
    title: "How Much Clearance Should Packaging Have?",
    description: "Plan product clearance for insertion, protective material, movement control, and a practical pack test.",
    intro: "Clearance is working space around a product. Too little can crush protective material; too much can increase motion, fill use, and shipping volume.",
    sections: [
      ["Separate wrap from working clearance", "Protective wrap has physical thickness. Working clearance is additional room for insertion, tolerances, and operator handling. Add both on each relevant side instead of treating them as one vague allowance."],
      ["Match clearance to product risk", "Fragile, heavy, sharp, irregular, or surface-sensitive items often need a designed protection system rather than a universal gap. Product orientation and stacking load also matter."],
      ["Control movement", "A successful pack should limit damaging movement without applying harmful pressure. Void fill is not a substitute for structural support when the product needs bracing or suspension."],
      ["Run a physical pack test", "Use the calculator as a box shortlist, then pack the real item with production materials. Check insertion effort, closure, movement, corners, and the final external dimensions."]
    ],
    checklist: ["Measure the wrapped product.", "Allow for dimensional tolerances.", "Check final closure and bulging.", "Document the approved pack method."],
    related: "/tools/box-size.html"
  },
  {
    slug: "reduce-packaging-cost",
    title: "How to Reduce Packaging Cost per Order",
    description: "Break packaging cost into materials, waste, and labor before changing a pack method.",
    intro: "The cheapest component is not always the lowest-cost pack. This guide works on one pack method at a time: break its cost per order into material use, avoidable waste, and hands-on packing time before you change anything. For a review of the whole operation, use the <a href=\"/guides/packaging-cost-reduction-checklist.html\">Packaging Cost Reduction Checklist</a>.",
    sections: [
      ["Build a per-order baseline", "List the container, cushioning, tape, labels, inserts, and other consumables. Add labor minutes using a consistent loaded hourly rate. Keep postage separate so packaging changes remain visible."],
      ["Measure actual use", "Weigh or count materials across a representative batch instead of relying on catalog assumptions. Record rework, damaged supplies, and roll or sheet remnants in a waste allowance."],
      ["Reduce variation", "A short approved carton list, clear pack instructions, preset tape lengths, and staged materials can reduce decision time and overuse. Standardization should not weaken product protection."],
      ["Review the whole outcome", "Compare damage, returns, customer presentation, storage footprint, packing speed, and shipping dimensions. A small material saving can be lost if labor or damage increases."]
    ],
    checklist: ["Compare the same SKU and protection level.", "Include labor time.", "Track waste and rework.", "Re-measure shipping dimensions after changes."],
    related: "/tools/packaging-cost.html"
  }
];

guides.push(
  {
    slug: "box-vs-poly-mailer", title: "Box vs Poly Mailer: How to Choose", description: "Choose a box or flexible mailer from protection, shape, closure, and handling needs.", intro: "Container choice starts with product risk and finished-package behavior, not material price alone.",
    sections: [["Screen the product", "Use a box when the item needs crush resistance, edge protection, stacking support, or structured cushioning. Consider a mailer when the item is flexible or already boxed, non-fragile, and tolerant of pressure."],["Compare finished size", "Measure the protected product and estimate both options. A mailer can reduce empty volume, but seams, flap depth, stiffness, and product thickness reduce usable space."],["Check the operating process", "Compare insertion effort, sealing time, label surface, storage footprint, and the number of stocked sizes. Run a representative batch rather than judging one ideal pack."],["Approve the choice", "Inspect closure, movement, presentation, and damage after realistic handling. Record the selected size, orientation, protection, and exceptions in the pack instruction."]],
    checklist: ["Classify crush and edge risk.", "Use published usable dimensions.", "Compare final external size.", "Test the production closure."], related: "/tools/poly-mailer-size.html"
  },
  {
    slug: "how-to-choose-void-fill", title: "How to Choose Void Fill", description: "Select and calibrate void fill by movement control, yield, pack speed, and recovery.", intro: "Void fill should control movement without pretending to provide structural support it cannot deliver.",
    sections: [["Define the job", "Separate blocking, bracing, wrapping, surface protection, and presentation. Loose fill may occupy space while a heavy or fragile product still needs engineered support."],["Compare materials", "Paper, air pillows, foam systems, and other fills differ in recovery, compression, dust, storage, equipment, and operator technique. Use supplier data as a starting point."],["Calibrate yield", "Pack a measured sample, record the dispensing or sheet quantity, and divide output by filled void. Use a conservative adjustable factor in planning."],["Verify the pack", "Check movement, corners, closure, compression after storage, and final dimensions. Repeat after material, equipment, carton, or operator changes."]],
    checklist: ["Calculate the approximate void.", "Identify protection function.", "Measure real yield.", "Document the approved quantity range."], related: "/tools/void-fill.html"
  },
  {
    slug: "packing-station-workflow", title: "Packing Station Workflow for Small Sellers", description: "Build a repeatable dispatch workflow from staging through verification and release.", intro: "A stable packing workflow reduces searching, decisions, rework, and variation without sacrificing protection.",
    sections: [["Map the sequence", "Use a clear flow: stage order and product, select container, protect, close, label, verify, and release. Keep exceptions out of the standard lane."],["Stage materials", "Place high-use supplies within safe reach, replenish to visible minimums, and keep approved alternatives identified. Avoid overstock that hides shortages."],["Measure time correctly", "Separate setup, run time, checks, and interruptions. Sample several normal batches and retain the range instead of one fastest observation."],["Control quality", "Define checks for SKU, quantity, protection, closure, label readability, weight, and exception handling. Record recurring defects and update instructions."]],
    checklist: ["Document the standard sequence.", "Separate setup from run time.", "Set replenishment triggers.", "Audit completed packs."], related: "/tools/order-packing-time.html"
  },
  {
    slug: "packaging-inventory-basics", title: "Packaging Inventory Basics", description: "Plan packaging supply demand, safety stock, reorder points, and cycle checks.", intro: "Packaging inventory protects dispatch continuity but consumes cash and storage when assumptions are not reviewed.",
    sections: [["Create the item list", "Assign a unique record to each carton, mailer, label, insert, roll, and consumable. Record supplier pack size, usable quantity, lead time, storage requirement, and approved substitute."],["Measure demand", "Use shipped-order history by pack method, then adjust for promotions, seasonality, waste, and minimum order quantities. Do not assume every order uses one unit."],["Set the trigger", "A simple reorder point combines lead-time demand with safety stock. Compare it with on-hand usable stock, open purchase orders, and known changes."],["Count and review", "Cycle-count critical supplies, investigate differences, and update yields and lead times. Keep damaged or obsolete stock out of available quantity."]],
    checklist: ["Track usable units.", "Review daily usage and lead time.", "Set safety stock deliberately.", "Count critical items routinely."], related: "/tools/packaging-supply-reorder-point.html"
  },
  {
    slug: "tape-types-and-seal-patterns", title: "Tape Types and Common Seal Patterns", description: "Compare carton tape considerations and document center-seam and H-seal usage.", intro: "Tape performance depends on carton surface, load, environment, application, and seal geometry.",
    sections: [["Match tape to conditions", "Review backing, adhesive, width, thickness, application temperature, storage, and carton recycled content with supplier specifications. A familiar tape is not automatically suitable for every carton."],["Understand patterns", "A center seam closes the major flap joint. An H-seal adds the two edge seams on top and bottom, increasing tape length and closure coverage."],["Set application controls", "Define overhang, wipe-down pressure, cut length, dispenser condition, and where labels may cross. Inspect lifting edges and poor adhesion."],["Validate and record", "Test the packed carton under expected storage and handling. Record tape product, width, pattern, overhang, and permitted alternatives."]],
    checklist: ["Confirm carton and environment.", "Choose the seal pattern.", "Measure overhang and total length.", "Inspect adhesion after conditioning."], related: "/tools/tape-usage.html"
  },
  {
    slug: "packaging-cost-reduction-checklist", title: "Packaging Cost Reduction Checklist", description: "Audit material, labor, waste, inventory, and shipment-size changes without weakening the pack.", intro: "Use this checklist for a periodic review across all SKUs, variants, and stocked materials, so you can rank where savings are largest before testing a change. To cost a single pack method in detail, start with <a href=\"/guides/reduce-packaging-cost.html\">How to Reduce Packaging Cost per Order</a>.",
    sections: [["Establish the baseline", "Record material quantity, price, waste, pack time, finished dimensions, damage, and rework for the same SKU and order mix."],["Find the constraint", "Look for excess size, too many variants, overuse, slow retrieval, repeated decisions, avoidable setup, and obsolete stock. Rank by annual impact."],["Run a controlled trial", "Change one pack method, define the sample and acceptance checks, and compare total cost. Include training, equipment, storage, and transition waste."],["Release and monitor", "Update instructions, inventory parameters, and calculators only after approval. Watch damage, returns, throughput, and supplier variation."]],
    checklist: ["Use a comparable baseline.", "Include labor and waste.", "Retest finished dimensions.", "Monitor protection outcomes."], related: "/tools/monthly-packaging-spend.html"
  },
  {
    slug: "master-carton-planning", title: "Master Carton Planning Guide", reviewed: "August 13, 2026", modified: "2026-08-13", description: "Plan unit layout, internal dimensions, packed weight, closure, and verification for master cartons.", intro: "A master carton plan connects the packed unit, repeatable layout, carton strength, weight, and downstream handling.",
    sections: [["Define the packed unit", "Measure the finished retail or inner pack, including protrusions and protective materials. Record orientation restrictions and whether units can carry load."],["Choose rows and layers", "Set columns, rows, layers, gaps, and outer clearance explicitly. Compare alternative orientations without claiming a complete packing optimization."],["Check weight and cube", "Calculate product weight plus carton and packing tare. Compare the result with a user-approved handling limit and record external cube for storage and pallet planning."],["Build and test", "Pack a full carton, check insertion, compression, movement, closure, label area, lifting, and final external dimensions. Validate stacking and transport separately."]],
    checklist: ["Measure the packed unit.", "Record row-column-layer layout.", "Check packed weight.", "Test a full production carton."], related: "/tools/master-carton-dimensions.html"
  },
  {
    slug: "pallet-planning-basics", title: "Pallet Planning Basics for Small Shipments", description: "Estimate layers, height, footprint use, and load limits before physical pallet verification.", intro: "Pallet calculations create a planning layout; they do not prove that a unit load is stable or compliant.",
    sections: [["Collect limits", "Enter the actual pallet footprint and height, case dimensions and weight, user-approved maximum height and weight, equipment clearances, and orientation constraints."],["Plan each layer", "Compare straight and rotated grids, avoid unsupported overhang unless specifically approved, and identify partial top layers. Area utilization alone does not show stability."],["Build the vertical plan", "Add pallet base, case layers, top protection, and wrap or cap allowance. Check total case count and estimated weight against user-entered limits."],["Verify the unit load", "Build a representative load and assess compression, column alignment, interlock, center of gravity, containment, fork access, and handling route with qualified personnel."]],
    checklist: ["Use actual pallet and case dimensions.", "Set maximums as inputs.", "Review partial layers.", "Physically validate stability."], related: "/tools/cases-per-pallet.html"
  },
  {
    slug: "packaging-trial-and-damage-review", title: "Packaging Trial and Shipping Damage Review", reviewed: "August 2, 2026", description: "Plan comparable packaging trials, define damage observations, record deviations, and monitor field results without claiming certification.", intro: "A useful packaging trial begins with a written question and ends with comparable evidence, not a preferred design looking for approval.",
    sections: [["Define the decision before packing", "State the product and package variants, distribution question, observation point, damage definition, package-degradation allowance, direct-cost boundary, and who owns the decision. Keep a screening exercise separate from any formal protocol or certification work."],["Build comparable trial records", "Use representative, unused products and production packaging. Apply the same conditioning, packing instructions, inspection timing, cost basis, labor observation, and measurement units to both variants. Record every deviation rather than correcting it silently."],["Read results without overclaiming", "Compare sample counts and observed damage rates alongside material cost, pack time, weight, external dimensions, and direct failure cost. A difference in a small sample can guide the next test but cannot prove future performance or statistical significance."],["Release with field monitoring", "If qualified stakeholders approve a pack method, update the controlled instruction and measurement record. Monitor actual shipments using the same damage definition, investigate exceptions, and retest when product, material, closure, process, or distribution conditions change."]],
    checklist: ["Write the question and damage definition first.", "Use comparable samples and observation methods.", "Keep cost, time, weight, damage, and deviations visible.", "Document approval scope and monitor actual shipments."], related: "/tools/packaging-trial-comparison.html"
  }
);

const guideDepth = {
  "how-to-measure-a-box": {
    prepare: ["State whether the result will support product fit, storage, DIM weight, or a published size limit.", "Form and close the package with production materials before taking external measurements.", "Use a rigid rule or tape kept square to each face and record the maximum point.", "Record unit, internal or external status, package state, date, and measurer."],
    scenario: "A seller receives a carton listed as 12 × 10 × 8 in. The product fits because those are supplier internal dimensions, but the closed carton measures 12.4 × 10.3 × 8.2 in after filling and taping. Fit calculations should retain the internal set; DIM and length-plus-girth checks should use the finished external set. The measurement record prevents the team from silently substituting one set for the other.",
    decisions: [["Product fit", "Measure usable internal faces and account for dividers, liners, and closure intrusion."],["Shipping size", "Measure the finished external package at maximum points after normal closure."],["Flexible package", "Measure natural packed thickness and the widest bulge without artificial compression."],["Near a threshold", "Repeat the measurement and follow the current rule for dimensional rounding."]],
    mistakes: ["Reading a printed carton code as a measured dimension.", "Measuring an empty flat or unclosed package.", "Tilting the tape across a face and recording a diagonal.", "Dropping decimals before the applicable method permits rounding."],
    closeout: ["Both internal and external sets are labeled.", "The unit is written beside every dimension.", "Maximum bulge and protrusions are included.", "A second measurement confirms threshold-sensitive values."],
    relatedGuide: "/guides/how-much-packaging-clearance.html", reference: "/reference/internal-vs-external-box-dimensions.html"
  },
  "dimensional-weight-explained": {
    prepare: ["Obtain finished external dimensions, not the carton’s internal specification.", "Weigh the completed package separately so dimensional and actual weight can be compared.", "Identify the unit-specific divisor and rounding sequence from the current official method.", "Retain unrounded dimensions and the intermediate cubic volume for audit."],
    scenario: "A light household item ships in a 16 × 12 × 10 in carton. At an example divisor of 139, its 1,920 in³ produces about 13.81 lb of dimensional weight. If the packed scale weight is 6.2 lb, volume may drive the applicable rating method. The operational response is not to edit the divisor; it is to test a smaller protective pack, remeasure it, and compare again under the same current rule.",
    decisions: [["DIM exceeds scale weight", "Investigate avoidable external volume while preserving protection."],["Scale weight exceeds DIM", "Focus on product and material weight; a smaller box may still help handling."],["Values are close", "Check measurement and rounding instructions before quoting or comparing."],["Divisor is uncertain", "Stop the rating comparison and retrieve the current official value."]],
    mistakes: ["Mixing centimeters with an inch-pound divisor.", "Assuming one carrier or service value applies everywhere.", "Using internal carton dimensions because they appear in a catalog.", "Calling dimensional weight a shipping price instead of a comparison weight."],
    closeout: ["External packed dimensions are verified.", "Divisor source and review date are recorded.", "Scale weight is captured on a suitable scale.", "Any redesigned package is physically retested."],
    relatedGuide: "/guides/how-to-measure-a-box.html", reference: "/reference/dimensional-weight-divisors.html"
  },
  "how-much-packaging-clearance": {
    prepare: ["Classify the product’s fragility, mass, surface sensitivity, sharp points, and required orientation.", "Measure the product after its intended wrap or inner packaging is applied.", "Separate protective-material thickness from insertion and tolerance clearance.", "Identify carton dimensional tolerances and any divider or insert thickness."],
    scenario: "A ceramic item measures 8 × 5 × 4 in bare and receives 0.5 in of tested wrap on every side. The operation also needs 0.25 in per side for insertion and normal variation. The Box Size calculation therefore adds 1.5 in to every bare dimension, producing an internal shortlist of 9.5 × 6.5 × 5.5 in. A stock 10 × 7 × 6 in carton is then trial-packed and checked for movement and closure.",
    decisions: [["Insertion is difficult", "Check compressed wrap thickness, carton tolerance, and whether clearance is symmetric."],["Product moves after closure", "Reduce excess space or introduce approved blocking rather than simply adding loose fill."],["Flaps bow outward", "Reassess packed height and protection thickness before measuring shipping size."],["Corners remain exposed", "Change the protection system; extra empty clearance alone is not protection."]],
    mistakes: ["Using one universal clearance for every product risk.", "Counting wrap thickness only once across a dimension.", "Choosing a carton by external dimensions.", "Approving fit without shaking, closure, and handling checks."],
    closeout: ["Protected product dimensions are recorded.", "Clearance and wrap allowances remain separate.", "The production carton closes normally.", "Final external dimensions are remeasured."],
    relatedGuide: "/guides/how-to-choose-void-fill.html", reference: "/reference/internal-vs-external-box-dimensions.html"
  },
  "reduce-packaging-cost": {
    prepare: ["Choose a SKU and pack method with stable volume rather than mixing unrelated orders.", "Count material quantities and landed unit costs on a per-order basis.", "Time representative work and define the labor-rate boundary.", "Record damage, rework, finished dimensions, and customer requirements before changing anything."],
    scenario: "A seller’s current pack uses a $1.10 carton, $0.40 fill, $0.12 tape and label supplies, plus five minutes at $18 per hour. A smaller carton adds $0.10 to the container price but cuts fill by $0.22 and reduces packing time by one minute. The comparison should include the new finished dimensions and protection test; the cheaper-looking fill reduction is rejected if damage or closure performance worsens.",
    decisions: [["Material dominates", "Review size range, actual consumption, purchasing packs, and avoidable waste."],["Labor dominates", "Study staging, decisions, reach, changeovers, and rework before removing checks."],["DIM exposure changes", "Remeasure the finished pack and separate packaging cost from shipping cost."],["Damage rises", "Stop the release and restore or redesign protection before counting savings."]],
    mistakes: ["Comparing different protection levels.", "Excluding labor because it is already paid.", "Using catalog consumption instead of actual issue quantities.", "Declaring savings before observing a representative post-change batch."],
    closeout: ["Baseline and trial share the same scope.", "Material, labor, waste, and outcomes are retained.", "Pack instruction and inventory settings are updated.", "Post-release damage and rework are monitored."],
    relatedGuide: "/guides/packaging-cost-reduction-checklist.html", reference: "/reference/packaging-cost-components.html"
  },
  "box-vs-poly-mailer": {
    prepare: ["Classify crush, puncture, moisture, privacy, tamper, and presentation needs.", "Measure the product in its protected shipping condition.", "Identify whether the item can bend or tolerate pressure in sorting and delivery.", "List available box and mailer usable dimensions, closure areas, and storage packs."],
    scenario: "A folded textile can tolerate compression and has no sharp hardware. The protected item measures 11 × 8 × 2 in, so a mailer trial may reduce cube and assembly time. A boxed cosmetic set of similar face dimensions has crush-sensitive corners and presentation surfaces; its volume alone does not justify a mailer. The team records why each SKU is assigned a container rather than treating weight as the only decision.",
    decisions: [["Crush-sensitive or rigid", "Start with a structured box and design movement control."],["Flexible and non-fragile", "Trial a mailer using published usable space and seal depth."],["Sharp or protruding", "Add suitable protection or reject the mailer option."],["Return-ready requirement", "Check opening, reseal, and presentation needs before selecting format."]],
    mistakes: ["Choosing the lowest unit price without pack-time and damage data.", "Comparing nominal mailer size with box internal size.", "Assuming soft goods cannot be punctured.", "Ignoring label surface and adhesive contamination."],
    closeout: ["Container choice is tied to product risk.", "Insertion and closure trials pass.", "Finished dimensions are recorded.", "Exceptions and approved alternates are documented."],
    relatedGuide: "/guides/how-much-packaging-clearance.html", reference: "/reference/common-packaging-materials.html"
  },
  "how-to-choose-void-fill": {
    prepare: ["Define whether the material must block movement, wrap surfaces, brace weight, or only occupy headspace.", "Calculate approximate void using internal box and protected-product dimensions.", "Collect supplier instructions and create a small calibration batch.", "Record material quantity, dispensing setting, pack time, movement, and closure result."],
    scenario: "A 14 × 10 × 8 in carton around a protected 10 × 6 × 4 in item has substantial geometric void. Paper may be suitable when folded and crumpled to block movement; air pillows may fill upper space quickly but may not brace a dense item. The choice is made from the protection job, measured yield, storage, and handling outcome—not from liters of void alone.",
    decisions: [["Heavy product shifts", "Use designed blocking or bracing; loose fill volume is not enough."],["Large upper void", "Evaluate lightweight fill while confirming compression recovery and closure."],["Surface is sensitive", "Separate wrapping protection from space filling."],["Yield varies widely", "Standardize method and recalibrate before setting inventory demand."]],
    mistakes: ["Calling every cushioning material interchangeable void fill.", "Using supplier yield as guaranteed production yield.", "Filling space while leaving the product free to move.", "Changing material without updating quantity and work instructions."],
    closeout: ["Protection function is named.", "Actual yield is documented.", "Movement and closure checks pass.", "Inventory rate matches the approved method."],
    relatedGuide: "/guides/packaging-inventory-basics.html", reference: "/reference/void-fill-yield-factors.html"
  },
  "packing-station-workflow": {
    prepare: ["Map the present sequence from order release through dispatch handoff.", "Separate standard orders, exceptions, and replenishment work.", "Count walking, searching, touches, decisions, checks, and rework.", "Define the SKU mix and observation period before timing."],
    scenario: "A two-person operation packs 120 mixed orders each afternoon. Observation shows cartons stored behind the label printer, tape changes during the run, and exception orders interrupting standard work. The revised flow stages the approved carton set, replenishes tape before release, sends exceptions to a separate queue, and keeps SKU and closure checks in the standard sequence. Capacity is recalculated from the observed post-change pace.",
    decisions: [["Searching dominates", "Change storage location, labeling, and replenishment ownership."],["Decisions dominate", "Create approved pack rules and a clear exception route."],["Queues form at one device", "Treat equipment as the constraint before adding labor."],["Defects rise with speed", "Restore control points and investigate method clarity or workload."]],
    mistakes: ["Drawing an ideal flow without observing actual work.", "Removing quality checks as nonproductive time.", "Timing only easy orders.", "Adding inventory around the station until movement is restricted."],
    closeout: ["Standard and exception routes are visible.", "Materials have owners and reorder signals.", "Time and quality are measured together.", "The instruction is reviewed after layout or SKU changes."],
    relatedGuide: "/guides/packaging-cost-reduction-checklist.html", reference: "/reference/packaging-cost-components.html"
  },
  "packaging-inventory-basics": {
    prepare: ["Create one stock record for each usable size, material, and revision.", "Map which pack methods consume each item and in what quantity.", "Measure daily use, supplier lead time, pack quantity, minimum order, and usable on-hand stock.", "Separate damaged, obsolete, reserved, and quarantined material."],
    scenario: "A seller uses 80 mailers per working day. Replenishment has recently taken 8 to 12 days, and 300 mailers are held as safety stock. Using a 10-day planning lead produces a 1,100-unit reorder point, but the purchase quantity still depends on open orders, supplier case packs, storage space, and the next month’s forecast. A cycle count finds 120 damaged mailers that must not remain available.",
    decisions: [["Stock reaches reorder point", "Review open orders and release replenishment under the purchasing rule."],["Usage rises after promotion", "Update forecast and safety assumptions instead of waiting for a stockout."],["Lead time becomes variable", "Record actual receipt history and review the safety-stock basis."],["Obsolete stock grows", "Strengthen revision control and avoid treating it as available coverage."]],
    mistakes: ["Using purchase history as consumption without adjusting inventory change.", "Counting supplier packs and individual units interchangeably.", "Ignoring open purchase orders.", "Setting safety stock once and never reviewing it."],
    closeout: ["Usable on-hand quantity is credible.", "Unit, lead time, and demand period match.", "Reorder point and order quantity are distinguished.", "Critical items have a cycle-count schedule."],
    relatedGuide: "/guides/packing-station-workflow.html", reference: "/reference/packaging-cost-components.html"
  },
  "tape-types-and-seal-patterns": {
    prepare: ["Identify carton surface, board condition, packed weight, storage temperature, and handling environment.", "Obtain the tape supplier’s application and conditioning instructions.", "Select the closure pattern and define overhang on the finished carton.", "Inspect dispenser condition, wipe-down pressure, and cut consistency."],
    scenario: "A team changes from a center seam to an H-seal for a carton that needs edge-seam coverage. On a 14 × 10 in carton with 2 in overhang, the additional four cross seams materially increase tape per carton. The Tape Usage Calculator quantifies length, while a conditioned closure trial determines whether the selected tape actually bonds to the recycled corrugated surface.",
    decisions: [["Edges lift after storage", "Review surface, temperature, pressure, tape choice, and application—not only length."],["Tape use rises", "Check pattern selection, overhang, rework, and dispenser cuts."],["Carton opens under load", "Escalate the closure specification and structural pack review."],["Labels cross seams", "Reposition labels so required closure and identification remain effective."]],
    mistakes: ["Selecting tape by color or price alone.", "Confusing tape width with length requirement.", "Counting top closure but not bottom.", "Approving adhesion immediately without relevant conditioning."],
    closeout: ["Tape product and width are recorded.", "Pattern and overhang are visible in the instruction.", "Top and bottom closures pass inspection.", "Batch usage is compared with calculated demand."],
    relatedGuide: "/guides/packing-station-workflow.html", reference: "/reference/box-style-and-closure-glossary.html"
  },
  "packaging-cost-reduction-checklist": {
    prepare: ["Select a stable product and define the current pack method.", "Collect material issue quantities, prices, labor observations, waste, rework, damage, and finished dimensions.", "Choose one change and a comparison sample.", "Set acceptance criteria for protection, appearance, throughput, and cost."],
    scenario: "A shop suspects tape and paper are overused. The audit finds that carton size variation, not operator carelessness, creates most extra paper, while inconsistent dispenser cuts create tape loss. The trial standardizes two cartons and a cut length, then compares 100 orders before and after. Savings are released only after damage, closure, dimensions, and labor remain acceptable.",
    decisions: [["Many carton sizes", "Measure usage and decision time before reducing the approved range."],["High waste allowance", "Separate trim, damage, setup, and overuse so the cause is actionable."],["Lower material cost raises labor", "Compare total cost per order, not one component."],["Shipping dimensions grow", "Keep packaging and transport consequences visible as separate measures."]],
    mistakes: ["Starting with supplier price instead of total operating cost.", "Changing several variables in one uncontrolled trial.", "Ignoring transition waste and retraining.", "Annualizing a saving from an unrepresentative sample."],
    closeout: ["Baseline and trial data are retained.", "Protection and service outcomes pass.", "Instructions and inventory are updated.", "Savings are checked again after normal operations resume."],
    relatedGuide: "/guides/reduce-packaging-cost.html", reference: "/reference/packaging-cost-components.html"
  },
  "master-carton-planning": {
    prepare: ["Measure the finished inner pack and record allowed orientation.", "Choose proposed columns, rows, layers, gaps, dividers, and outer clearance.", "Measure unit weight and all carton-and-packing tare.", "Identify handling, customer, storage, pallet, height, and weight constraints."],
    scenario: "Twelve retail packs measuring 8 × 5 × 3 in are arranged three columns by two rows by two layers. With 0.25 in internal gaps and 0.5 in clearance at outer walls, the minimum internal estimate is 25.5 × 11.25 × 7.25 in. The plan is not released from arithmetic alone: a prototype carton is packed, external dimensions and 24 lb gross weight are measured, and the pallet pattern is reviewed.",
    decisions: [["One dimension is impractical", "Compare another row-column-layer arrangement without violating orientation."],["Weight exceeds the planning maximum", "Reduce case pack or redesign materials; do not force the carton."],["Units move", "Design separators or blocking and recalculate their space and tare."],["Carton bulges", "Revise internal fit and board/closure design before using external cube."]],
    mistakes: ["Using bare product rather than finished inner-pack dimensions.", "Calling calculated internal size an external shipping dimension.", "Checking count but not gross weight.", "Selecting board and stacking strength from dimensions alone."],
    closeout: ["Layout and unit orientation are documented.", "Prototype fit and closure pass.", "External dimensions and gross weight are measured.", "Pallet and handling reviews are complete."],
    sectionNotes: [
      "Keep the measurement record with the SKU or pack revision, measurement unit, allowed orientation, sample identity, and date so a later carton plan can be reproduced.",
      "Record the selected columns × rows × layers arrangement with gap, divider, and wall-clearance assumptions. If another arrangement is rejected, note the fit or handling constraint that ruled it out.",
      "Use the approved case pack in the Master Carton Weight Calculator, then measure finished external dimensions for Carton Cube. Internal design size and external shipping cube are separate records.",
      "Release the pack instruction only after the full prototype, closure method, external measurements, gross weight, and handling observations agree with the recorded design."
    ],
    closeoutIntro: "Release the master-carton instruction only when the recorded layout matches a full physical prototype and the measured external size, gross weight, closure, and handling checks are complete.",
    evidence: [
      "Keep the packed-unit revision, measurement unit, allowed orientation, layout, gaps, clearance, prototype identity, external dimensions, gross weight, date, and reviewer together. This creates one traceable path from design inputs to the released carton instruction.",
      "Reopen the plan when the product or inner pack changes, when the carton or divider specification changes, or when production samples show movement, bulging, closure difficulty, damage, or weight outside the approved range.",
      "During review, compare normal production cartons and known exceptions with the recorded prototype. Revise the controlled instruction when an input or acceptance decision changes; do not silently overwrite the original design basis."
    ],
    note: "Use calculated internal dimensions to build a prototype, not as finished external shipping dimensions. Confirm the actual materials, handling path, and current customer or carrier requirements before release.",
    relatedGuide: "/guides/pallet-planning-basics.html", reference: "/reference/master-carton-terms.html"
  },
  "pallet-planning-basics": {
    prepare: ["Measure the usable pallet footprint and empty pallet height.", "Measure finished case footprint, height, gross weight, and orientation restrictions.", "Collect user-approved maximum height, weight, edge, rack, doorway, vehicle, and equipment constraints.", "Define containment and partial-layer rules before selecting a count."],
    scenario: "A 48 × 40 in pallet is screened with 16 × 12 × 10 in cases. A single-orientation grid fits nine cases per layer; six layers plus a 6 in pallet and 2 in top allowance reach 68 in. The calculation still does not approve the load. The operation checks gross weight, deck support, column alignment, partial-layer handling, wrap, fork access, and the actual movement route.",
    decisions: [["Area utilization is high but count fails", "Draw the geometry; area alone cannot prove placement."],["Top layer is partial", "Design its pattern and containment rather than scattering cases."],["Height margin is small", "Build and measure a restrained load at production tolerances."],["Load leans or cases crush", "Stop and review structure, pattern, weight distribution, and containment."]],
    mistakes: ["Assuming a common pallet size without measuring the actual platform.", "Allowing unapproved overhang.", "Checking height but not weight.", "Calling a calculated footprint a stable unit load."],
    closeout: ["Pattern drawing matches the counted layer.", "Height and gross weight are verified.", "Containment and handling route pass.", "A qualified physical load review is recorded."],
    relatedGuide: "/guides/master-carton-planning.html", reference: "/reference/pallet-and-unit-load-terms.html"
  },
  "packaging-trial-and-damage-review": {
    prepare: ["Write the operational question, candidate pack variants, and decision owner.", "Define product damage, package degradation, observation timing, and the shipment or test population before work begins.", "Choose representative unused samples and record product, container, protection, closure, label, and process revisions.", "Set common measurement, cost, time, and deviation records without inventing an acceptable damage rate."],
    scenario: "A seller compares two protective packs for the same ceramic SKU. Each variant uses 120 unused products from the same production condition and the same inspection definition. Trial A records three damaged products, $1.40 materials, 4.2 packing minutes, and 2.8 weight units; Trial B records one, $1.62, 3.8 minutes, and 2.7 units. The comparison supports further review, but the seller does not call B certified or guaranteed from this sample.",
    decisions: [["Samples or methods differ", "Stop the comparison or document why the populations remain comparable."],["Damage improves but cost rises", "Calculate direct failure exposure and decide what additional evidence is needed."],["No damage is observed", "Record the sample size and continue monitoring; zero observations do not prove zero risk."],["Product, package, or process changes", "Open a new controlled trial and retain the superseded record."]],
    mistakes: ["Writing acceptance criteria after seeing the result.", "Reusing previously tested or unrepresentative samples without disclosure.", "Combining cosmetic package wear and functional product damage without definitions.", "Treating a field trial or internal screen as an ISTA certification result."],
    closeout: ["Inputs, samples, conditions, deviations, and observations are traceable.", "Both variants use the same cost and time boundary.", "Decision language states the limited evidence and approval scope.", "A field-monitoring owner and review trigger are assigned."],
    relatedGuide: "/guides/packaging-cost-reduction-checklist.html", reference: "/reference/packaging-quality-metrics.html"
  }
};

guides.push({
  slug: "writing-pack-instructions",
  title: "How to Write and Release Pack Instructions",
  reviewed: "August 13, 2026",
  modified: "2026-08-13",
  description: "Create SKU-level pack instructions, route variants, issue batch travelers, and preserve physical verification evidence.",
  intro: "A pack instruction should turn a verified physical method into a clear operator record without hiding exceptions or inventing approval.",
  sections: [
    ["Define the instruction boundary", "Name the SKU or product family, instruction ID, revision, effective date, owner, and the order conditions covered. Keep the reusable pack method separate from a customer-facing packing slip and from the batch-specific traveler."],
    ["Record materials and sequence", "Identify the container and every material with its operating quantity or range. Write ordered actions from product preparation through protection, inserts, closure, label placement, verification, and exception handling."],
    ["Route pack variants explicitly", "Use observable order attributes such as an order tag, item count, gift selection, or channel to select a controlled instruction. Set rule priority, provide one default route, and resolve duplicate conditions before release."],
    ["Trial, issue, and close the job", "Build the physical pack, record deviations and measurements, and obtain the responsible operational review. Issue a traveler that names the instruction revision, material identifiers, checkpoints, completed quantity, and open exceptions."]
  ],
  checklist: ["Instruction ID and revision are visible.", "Materials include quantities or operating ranges.", "Steps cover closure, label, verification, and exceptions.", "Every batch traveler points back to the controlled instruction."],
  related: "/tools/pack-instruction-builder.html"
});

guideDepth["writing-pack-instructions"] = {
  prepare: ["Select one SKU, product family, or pack variant with a physically demonstrated method.", "Gather the container and material identifiers, quantities, ordered steps, closure, label, verification, and exception owner.", "Separate master instruction data from order-specific and batch-specific fields.", "Choose a reviewer and evidence location before the instruction is issued."],
  scenario: "A small seller ships one candle SKU in a standard carton, but gift orders add tissue and a card. The standard method becomes instruction PK-014 Rev B, while the gift condition routes to PK-014-G Rev A. A 180-unit run receives traveler JOB-082 with checkpoints every 45 units. The records clarify which method applies, what materials were issued, and where exceptions are written without claiming the packaging is certified or damage-proof.",
  decisions: [["Core method is not physically demonstrated", "Keep the instruction in draft and run a representative pack trial."],["Two rules use the same condition", "Resolve ownership and priority before operators use the routing sheet."],["A material changes during the run", "Record the exception and stop or continue only under the operation’s authorized process."],["The batch closes with open exceptions", "Retain the traveler and route the exception to the named owner before silent reuse."]],
  mistakes: ["Using a packing slip as the pack method.", "Listing materials without quantities or identifiers.", "Writing normal steps but no exception action.", "Issuing a traveler without the instruction revision."],
  closeout: ["The physical pack matches the written sequence.", "Variant rules have one default and no unresolved duplicates.", "The traveler references current controlled data.", "Review owner, evidence, and revision trigger are recorded."],
  relatedGuide: "/guides/packing-station-workflow.html",
  reference: "/reference/pack-instruction-record-fields.html"
};

guides.push({
  slug: "packaging-hot-melt-setup",
  title: "How to Plan Packaging Hot-Melt Adhesive Use",
  reviewed: "August 27, 2026",
  modified: "2026-08-27",
  description: "Move from a proposed adhesive bead to measured consumption, hourly capacity, refill timing, and a controlled output check.",
  intro: "Adhesive arithmetic can prepare a trial and production record, but only the physical pack and the responsible equipment procedure can establish a usable closure method.",
  sections: [
    ["Start with the approved application intent", "Identify the actual packaging substrate, adhesive product, equipment configuration, closure path, bead count, and trial owner. Obtain density, melt-rate information, safe operating limits, and handling instructions from current supplier and equipment records rather than from generic presets."],
    ["Translate the bead, then measure it", "Use the bead calculator for a theoretical round-cylinder starting point. Apply the proposed pattern to representative packs under the approved procedure, weigh adhesive consumption across several normal cycles, and preserve both the prediction and measured grams per pack."],
    ["Connect use with the run and equipment", "Turn measured grams per pack into batch material and hourly demand. Compare demand with an adhesive-specific verified melt rate, keeping peak allowance visible. Use tank capacity, starting fill, reserve, and observed usage to schedule checks and refill windows."],
    ["Verify output and the finished closure", "Use a timed collection only under the manufacturer-approved safe method. Compare observed flow with the controlled target and tolerance, then inspect the pattern and run the required physical packaging trial. A calculator result never authorizes temperature, pressure, safety-control, or adhesive changes."]
  ],
  checklist: ["Adhesive, substrate, equipment, and pattern identity are recorded.", "Measured grams per pack replace theory for production planning.", "Hourly demand is below a verified melt rate with explicit margin.", "Refill and output checks follow the approved safe procedure."],
  related: "/adhesive.html"
});

guideDepth["packaging-hot-melt-setup"] = {
  prepare: ["Gather the current adhesive data sheet, safety data, equipment manual, and controlled pack requirement.", "Record bead intent, path count, pack rate, tank mass limits, reserve, and output target without importing generic defaults.", "Choose representative cartons and a safe method for weighing consumption and, if authorized, timed output.", "Define the physical closure observations and responsible reviewer before changing the pattern."],
  scenario: "A small corrugated packing line proposes two 24 in beads and initially estimates 10.42 mL per pack including allowance. A representative trial measures 2.4 g per pack, which becomes the production input. At 600 packs per hour plus 10% allowance, calculated demand is 1.584 kg/h against a verified 2.5 kg/h melt rate. The team schedules a tank check before its user-set reserve and records a safe timed-output sample, then reviews actual closure performance before release.",
  decisions: [["Theory and weighed use differ", "Use the measured production sample for material and capacity planning, and investigate the documented reason."],["Demand exceeds entered melt rate", "Do not infer a setting change; review rate, pattern, equipment, and adhesive with the responsible supplier or technician."],["Refill falls inside the run", "Stage material and an approved check window without bypassing guarding or safe refill procedure."],["Output exceeds tolerance", "Stop or continue only under the responsible operating procedure, repeat the measurement safely, and retain the variance record."]],
  mistakes: ["Copying a generic temperature, pressure, or bead recommendation into production.", "Using theoretical bead volume after representative weighed use exists.", "Treating steady-state melt rate as full system capacity.", "Calling a calculator result proof of bond strength or distribution performance."],
  closeout: ["The released record identifies adhesive, substrate, equipment, and pattern revision.", "Material and capacity figures use representative measured consumption.", "Reserve, refill, and output checks use controlled sources and safe methods.", "Physical closure verification and post-release monitoring have named owners."],
  relatedGuide: "/guides/packaging-trial-and-damage-review.html",
  reference: "/reference/hot-melt-adhesive-planning-terms.html"
};

const references = [
  {
    slug: "package-measurement-terms",
    title: "Package Measurement Terms",
    description: "A practical glossary of package dimensions, girth, volume, clearance, and billable weight.",
    intro: "Use these terms consistently on packing worksheets, carton specifications, and calculator inputs.",
    rows: [
      ["Length", "Usually the longest finished external side for carrier size calculations."],
      ["Width", "The next-longest side after length when sides are ordered by size."],
      ["Height", "The remaining side; also called depth in some carton catalogs."],
      ["Girth", "The distance around the two sides perpendicular to the package length."],
      ["Internal dimensions", "Usable space inside the carton, relevant to fit and void planning."],
      ["External dimensions", "Outside finished measurements, relevant to transport space and DIM weight."],
      ["Clearance", "Planned space for insertion, tolerances, and protective materials."],
      ["Billable weight", "The weight a carrier uses under its current rating rules; it may consider actual and dimensional weight."]
    ]
  },
  {
    slug: "common-packaging-materials",
    title: "Common Packaging Materials and Uses",
    description: "Compare common boxes, mailers, cushioning, paper, bubble wrap, and closure materials.",
    intro: "Material selection should balance product protection, pack speed, storage, presentation, and the finished package size.",
    rows: [
      ["Corrugated box", "Rigid outer container for stacking, edge protection, and varied cushioning systems."],
      ["Poly mailer", "Light flexible container for non-fragile goods that tolerate limited crush protection."],
      ["Paper mailer", "Fiber-based envelope for flat or moderately flexible goods; construction varies."],
      ["Packing paper", "Crumpled or folded material for wrapping, blocking, and filling moderate voids."],
      ["Bubble wrap", "Layered air-cell material for surface and impact cushioning; use depends on bubble size and layers."],
      ["Air pillows", "Lightweight void fill for blocking movement; not a substitute for structural bracing."],
      ["Carton tape", "Pressure-sensitive or water-activated closure selected for carton surface, load, and environment."],
      ["Labels and documents", "Identification and handling information placed without covering seams or required marks."]
    ]
  },
  {
    slug: "dimensional-weight-divisors",
    title: "Dimensional Weight Divisors",
    description: "Understand dimensional weight divisors, units, and why current carrier confirmation is essential.",
    intro: "A divisor is a conversion factor, not a universal constant. Always obtain the current value from the carrier, service, marketplace, or account agreement.",
    rows: [
      ["Inch-pound form", "Cubic inches divided by an applicable in³/lb divisor produces pounds."],
      ["Metric form", "Cubic centimeters divided by an applicable cm³/kg divisor produces kilograms."],
      ["Example 139", "A commonly encountered in³/lb example; it is not guaranteed for any shipment."],
      ["Example 166", "Another historically common in³/lb example; verify before use."],
      ["Example 5000", "A commonly encountered cm³/kg example; rules and rounding still vary."],
      ["Rounding", "Carriers may round dimensions, dimensional weight, or billable weight differently."],
      ["Actual weight", "Scale weight may be compared with dimensional weight under the service rules."],
      ["Verification", "Use the current official tariff, service guide, platform rule, or account terms."]
    ]
  },
  {
    slug: "internal-vs-external-box-dimensions",
    title: "Box Dimensions: Internal vs External",
    description: "Know when to use internal carton dimensions and when finished external dimensions are required.",
    intro: "The same box has two valid measurement sets. Choosing the wrong set can create a fit failure or an inaccurate shipping calculation.",
    rows: [
      ["Internal length", "Usable inside length between the carton walls."],
      ["Internal width", "Usable inside width after accounting for board and construction."],
      ["Internal height", "Usable depth from the inside bottom to the intended closure plane."],
      ["External length", "Finished outside length after forming, filling, and closing."],
      ["External width", "Finished outside width, including any bulge or protruding closure."],
      ["External height", "Finished outside height at the maximum point."],
      ["Use internal for", "Product fit, wrap allowance, dividers, inserts, and void volume."],
      ["Use external for", "DIM weight, length plus girth, storage footprint, and carrier size checks."]
    ]
  }
];

references.push(
  {
    slug: "packaging-unit-conversion", title: "Packaging Unit Conversion Reference", description: "Convert common packaging length, area, volume, and weight units consistently.", intro: "Convert every related input before calculating and retain enough precision until the final displayed result.",
    rows: [["Length", "1 inch = 2.54 centimeters exactly; 1 foot = 12 inches."],["Area", "1 square inch = 6.4516 square centimeters; 1 square foot = 144 square inches."],["Volume", "1 cubic inch = 16.387064 milliliters; 1 cubic foot = 1,728 cubic inches."],["Mass", "1 pound = 0.45359237 kilograms; 1 kilogram is approximately 2.20462262 pounds."],["Liters", "1 liter = 1,000 cubic centimeters and approximately 61.023744 cubic inches."],["Rounding", "Convert first, calculate with unrounded values, and round only the displayed planning result."],["Use when", "Use for carton dimensions, cube, material area, weight, and unit-system comparison."],["Caution", "Dimensional-weight divisors are unit-specific; converting dimensions does not convert a divisor automatically."]]
  },
  {
    slug: "packaging-cost-components", title: "Packaging Cost Components", description: "Build a complete packaging cost record from materials, labor, waste, and operating overhead.", intro: "Use a consistent cost boundary so SKU, pack method, and monthly comparisons remain meaningful.",
    rows: [["Container", "Box, mailer, envelope, tray, or other primary shipping container."],["Protection", "Wrap, paper, air pillows, pads, dividers, corner protection, and liners."],["Closure", "Tape, adhesive, straps, staples, seals, and dispenser losses."],["Identification", "Shipping labels, product labels, inserts, documents, and printer consumables."],["Labor", "Hands-on setup, assembly, packing, checking, and rework at a chosen loaded hourly rate."],["Waste", "Damaged, misprinted, trimmed, expired, or otherwise unusable material expressed as quantity or allowance."],["Overhead boundary", "Storage, equipment, depreciation, rent, and supervision may be separate or allocated; document the choice."],["Excluded shipping cost", "Postage and carrier charges should remain separate unless the analysis explicitly includes them."]]
  },
  {
    slug: "box-style-and-closure-glossary", title: "Box Style and Closure Glossary", reviewed: "December 22, 2026", modified: "2026-12-22", description: "Understand common corrugated box structures, flaps, seams, and closure terms.", intro: "Names vary by supplier, so confirm drawings, board specification, and usable dimensions before ordering.",
    rows: [["Regular slotted container", "A common slotted carton whose outer flaps meet near the center when closed."],["Full overlap carton", "Outer flaps overlap substantially, providing a different closure and stacking surface."],["Die-cut mailer", "A folded self-locking style made from a cut blank; details vary by design."],["Manufacturer joint", "The joined seam that forms the carton body, commonly glued, stitched, or taped."],["Major flaps", "The larger top or bottom flaps, normally associated with the carton length."],["Minor flaps", "The smaller flaps that close before the major flaps."],["Score line", "The pressed crease where corrugated board is designed to fold, such as the line between a flap and a carton panel. Folding off the score weakens the edge and can misalign the closure."],["Center-seam seal", "Tape applied along the meeting line of the major flaps, typically top and bottom."],["H-seal", "Center seams plus the two edge seams on top and bottom, forming an H-shaped pattern."]]
  },
  {
    slug: "void-fill-yield-factors", title: "Void Fill Yield Factors", description: "Calibrate paper, pillows, and other void-fill planning factors with production samples.", intro: "Yield is an operating measurement, not a universal material constant.",
    rows: [["Void volume", "Internal container volume minus simplified packed-product volume; geometry can make usable void different."],["Fill factor", "A user-set multiplier applied to estimated void to reflect compression, gaps, and method."],["Paper sheet yield", "A measured filled volume per sheet under a documented crumpling and placement method."],["Dispensed volume", "Supplier-rated or operator-measured output from a machine setting; verify after material changes."],["Recovery", "How well a fill maintains volume after compression and handling."],["Waste allowance", "Additional quantity for setup, trimming, damage, misfeeds, and normal process loss."],["Calibration batch", "A representative set of packs used to compare predicted quantity with actual use."],["Review trigger", "Recalibrate after material, carton, equipment, product, or operator-method changes."]]
  },
  {
    slug: "master-carton-terms", title: "Master Carton Terms", reviewed: "December 22, 2026", modified: "2026-12-22", description: "Define case pack, master carton layout, tare, cube, and packed-carton measurements.", intro: "Use the same master-carton terms across purchasing, packing, storage, and pallet planning.",
    rows: [["Packed unit", "The finished inner item or retail pack placed into the master carton."],["Case pack", "The standard number of saleable units assigned to a sealed case or carton."],["Inner pack", "A smaller grouped pack of eaches that sits inside the master carton, such as a box of 6 inside a carton of 24. Use the <a href=\"/tools/inner-pack-breakdown.html\">Inner Pack and Master Carton Calculator</a> to split a quantity across both levels."],["Pack configuration", "The count structure written as inners × eaches, for example 4 × 6 = 24 units per master carton."],["Full-case quantity", "An order or shipment quantity that is an exact multiple of the case pack. The <a href=\"/tools/case-order-quantity.html\">Full Case Order Quantity Calculator</a> rounds a request to one."],["Columns, rows, layers", "The explicit orthogonal arrangement used for the dimension estimate."],["Internal dimensions", "Usable carton space for the planned layout, gaps, dividers, and clearance."],["External dimensions", "Finished outside dimensions used for cube, storage, and unit-load planning."],["Tare weight", "Carton, dividers, liners, closure, and other packing weight without product."],["Gross packed weight", "Product weight plus tare weight for the completed carton."],["Carton cube", "External length × width × height, stated in a consistent cubic unit."]]
  },
  {
    slug: "pallet-and-unit-load-terms", title: "Pallet and Unit Load Terms", description: "Define pallet footprint, layers, utilization, overhang, containment, and load limits.", intro: "A calculated pallet pattern is only the first step in physical unit-load design.",
    rows: [["Pallet footprint", "Usable plan-view length and width entered for the pallet or platform."],["Case footprint", "Case length × width in the selected load orientation."],["Cases per layer", "Whole case positions placed on one layer by the chosen pattern."],["Layer count", "Number of vertical case tiers, including a partial top layer when present."],["Footprint utilization", "Total case footprint area divided by pallet footprint area; it does not measure stability."],["Overhang", "Any case extension beyond the supporting pallet edge; avoid unless specifically engineered and approved."],["Containment", "Wrap, straps, caps, corner boards, or other systems used to hold the unit load together."],["Maximum planned height or weight", "A user-entered operating constraint that must be confirmed for equipment, facility, transport, and applicable rules."]]
  },
  {
    slug: "packaging-quality-metrics", title: "Packaging Quality and Damage Metrics", reviewed: "August 2, 2026", description: "Define observed damage rate, failure cost, trial comparison, measurement variance, and evidence boundaries for packaging reviews.", intro: "Quality metrics are useful only when the population, event definition, observation point, units, and decision boundary are recorded with the value.",
    rows: [["Observed damage rate", "Damaged shipments divided by all shipments in the same defined review population, multiplied by 100."],["Damage event", "A shipment classified under a written product-damage or package-degradation definition at a stated observation point."],["Percentage-point difference", "The arithmetic difference between two percentages; it is not the percent change between them."],["Direct failure cost", "Recorded replacement, transport, handling, support labor, and other scoped cost caused by classified failures."],["Pack cost", "Materials plus labor and other explicitly included cost for one pack method; keep its boundary consistent across trials."],["Measurement variance", "Observed minus recorded measurement, shown as an absolute difference and as a percentage of the recorded baseline."],["Tolerance", "A user-approved comparison boundary from a controlled specification or agreement; it is not supplied by the calculator."],["Field monitoring", "Post-release observation of actual shipments using the same definitions so trial evidence can be checked against operations."]]
  }
);

const referenceDepth = {
  "package-measurement-terms": {
    overview: "Package measurements serve different decisions. Internal dimensions describe usable fit space; external dimensions describe the finished envelope presented to storage, handling, and shipping systems. Length, width, and height may be ordered by a published method rather than by the carton supplier’s naming convention, so the record must state both the surface measured and the rule used.",
    example: "A carton listed internally as 12 × 10 × 8 in may close at 12.4 × 10.3 × 8.2 in after board, product, and tape are present. Use the first set for a basic fit study and the second set for external cube, DIM weight, and length-plus-girth work. Preserve decimals until the applicable method instructs otherwise.",
    differences: [["Internal vs external", "Internal values support fit; external values support occupied-space and shipping checks."],["Girth vs volume", "Girth is a perimeter around two sides; volume multiplies three sides."],["Actual vs dimensional weight", "Actual weight comes from a scale; DIM weight converts volume through a divisor."],["Clearance vs void", "Clearance is planned room around an item; void is the remaining unoccupied space."]],
    use: ["Name the decision before measuring.", "Choose the correct package state and surfaces.", "Record unit and unrounded values.", "Link the measurement set to the calculation or pack instruction."],
    cautions: ["Supplier terminology can differ.", "Flexible packages require maximum finished points.", "Nominal size is not a substitute for measurement.", "Published carrier definitions must be checked in their current source."]
  },
  "common-packaging-materials": {
    overview: "Packaging materials perform different functions: containment, structural protection, surface protection, blocking, void occupation, closure, and identification. A material should be selected for the function demonstrated in the pack design rather than because it is familiar or inexpensive. Substitutions can change dimensions, labor, recovery, storage, and damage performance.",
    example: "A corrugated box can provide a stacking shell while paper blocks a wrapped product from moving. Replacing the paper with lightweight pillows may occupy similar volume but provide different resistance to a dense item. The substitution therefore requires a movement and handling trial, not only a comparison of liters or unit price.",
    differences: [["Box vs mailer", "A box supplies structure; a flexible mailer mainly contains and covers suitable goods."],["Wrap vs void fill", "Wrap protects a surface or object; void fill occupies space and may block movement."],["Blocking vs cushioning", "Blocking restrains position; cushioning manages shock through a tested system."],["Closure vs identification", "Tape or adhesive closes the pack; labels communicate and route information."]],
    use: ["Define product hazards and required functions.", "Shortlist materials with supplier specifications.", "Build representative packs with production equipment.", "Record quantities, method, conditions, and inspection results."],
    cautions: ["Material names do not guarantee performance.", "Recycled content and surfaces can affect adhesion.", "Yield changes with operator and equipment.", "Protection claims require appropriate testing."]
  },
  "dimensional-weight-divisors": {
    overview: "A dimensional-weight divisor converts cubic package volume into a comparison weight. It is unit-specific and can vary by carrier, service, route, marketplace, account, and date. Values such as 139, 166, or 5000 are useful only as identified examples; none should be presented as a permanent universal rule.",
    example: "A 12 × 10 × 8 in package contains 960 in³. With an example divisor of 139, the unrounded result is about 6.906 lb; with 166, it is about 5.783 lb. The change comes from the selected method, not from the physical package. The current official method must also determine dimensional rounding and comparison with scale weight.",
    differences: [["Inch-pound divisor", "Cubic inches are divided by an in³-per-pound value to produce pounds."],["Metric divisor", "Cubic centimeters are divided by a cm³-per-kilogram value to produce kilograms."],["Divisor vs conversion", "A divisor is a rating factor, not a general inch-to-centimeter conversion."],["DIM vs billable weight", "DIM is one calculated value; the applicable rule decides how it interacts with actual weight."]],
    use: ["Measure the finished external package.", "Retrieve the current method from an official service or account source.", "Match dimensions and divisor units.", "Retain volume, unrounded DIM result, rounding, and review date."],
    cautions: ["Do not infer a divisor from another carrier.", "Do not mix unit systems.", "Do not assume old blog examples remain current.", "This reference does not quote a shipment or determine a tariff."]
  },
  "internal-vs-external-box-dimensions": {
    overview: "Internal and external carton dimensions are both valid, but they answer different questions. Internal dimensions describe the usable cavity between carton walls and closure features. External dimensions describe the finished outside envelope after forming, filling, and closing. Board construction, tolerances, contents, and bulging create the difference.",
    example: "A product and cushioning system needs at least 11.5 × 7.5 × 5.5 in internally. A supplier’s 12 × 8 × 6 in internal carton may fit, but its finished external size will be larger and must be measured before DIM or storage planning. Substituting external dimensions into the fit check overstates usable space.",
    differences: [["Fit work", "Use internal dimensions for product, dividers, wrap, and insertion clearance."],["Shipping work", "Use finished external dimensions for DIM, girth, and occupied space."],["Nominal carton size", "The catalog convention must be identified; it may not be the measurement set needed."],["Manufacturing tolerance", "Published values and physical cartons can vary, so threshold-sensitive work needs samples."]],
    use: ["State whether the decision is fit or occupied space.", "Obtain the supplier’s dimension convention.", "Measure a formed production sample.", "Retain both sets when the carton enters multiple calculations."],
    cautions: ["Do not subtract a guessed board thickness.", "Do not measure an unclosed carton for shipping size.", "Account for liners and inserts inside.", "Recheck after material or closure changes."]
  },
  "packaging-unit-conversion": {
    overview: "Unit conversion keeps dimensions, areas, volumes, and weights comparable across supplier records and calculators. Linear conversion factors must be squared for area and cubed for volume. Conversion should happen before the main calculation, with unrounded values retained until the displayed result.",
    example: "A 12 × 10 × 8 in carton converts to 30.48 × 25.4 × 20.32 cm. Multiplying the converted dimensions produces about 15,732 cm³, matching 960 in³ × 16.387064. Multiplying 960 only by 2.54 would be incorrect because volume requires the cubic conversion factor.",
    differences: [["Length", "Multiply inches by 2.54 to obtain centimeters."],["Area", "Multiply square inches by 6.4516 because the length factor is squared."],["Volume", "Multiply cubic inches by 16.387064 because the factor is cubed."],["Weight", "Multiply pounds by 0.45359237 to obtain kilograms."]],
    use: ["Identify the source and target unit.", "Convert every related input at full precision.", "Run the calculation in one unit system.", "Round only the final operational display."],
    cautions: ["A converted dimension does not convert a DIM divisor.", "Mixed units can produce plausible but wrong values.", "Currency symbols are not exchange-rate conversion.", "Supplier nominal units may already be rounded."]
  },
  "packaging-cost-components": {
    overview: "A packaging cost record needs a declared boundary. Direct materials, process waste, and hands-on labor are usually visible per order; equipment, storage, supervision, freight, and damage may be allocated separately. Comparisons are only meaningful when the same components and outcome are included on both sides.",
    example: "Materials of $1.42 per order become $1.49 after a 5% material allowance. Four minutes at $18 per hour adds $1.20, producing about $2.69 before any unentered overhead. If equipment depreciation is included for one method but omitted for another, the comparison is not controlled.",
    differences: [["Unit cost", "Cost consumed by one order or pack under a defined method."],["Budget", "Planned money for a forecast volume and allowance."],["Spend", "Actual or forecast cost accumulated over a period."],["Postage", "Transport charge that should remain separate unless the stated boundary includes it."]],
    use: ["Define scope and currency basis.", "Measure actual material quantities.", "Time representative labor and document rate basis.", "Review variance by price, usage, labor, waste, and order mix."],
    cautions: ["Do not hide product cost in packaging.", "Do not apply material waste to labor.", "Price breaks and freight change landed cost.", "Damage and returns can reverse apparent savings."]
  },
  "box-style-and-closure-glossary": {
    overview: "Box style describes how a corrugated blank forms flaps, panels, and joints; closure describes how the formed pack is secured. Similar supplier names can represent different drawings or dimensions. The drawing, board specification, usable cavity, and approved closure must travel together in the pack specification.",
    example: "A regular slotted carton with meeting major flaps can use a center-seam tape length based on carton length and overhang. An H-seal adds the two edge seams on top and bottom. A die-cut mailer may close through tabs and adhesive areas whose geometry cannot be represented by the same seam formula.",
    differences: [["Major vs minor flaps", "Major flaps span the larger opening dimension; minor flaps close first in many styles."],["Manufacturer joint", "This forms the carton body and is not the same as the packer-applied top closure."],["Center seam", "Tape follows the meeting line of major flaps."],["H-seal", "Tape covers the center and two edge seams on both top and bottom."]],
    use: ["Confirm style from a drawing or sample.", "Record internal and external dimension convention.", "Specify closure material, width, pattern, and overhang.", "Condition and inspect a production pack."],
    cautions: ["Names vary among suppliers.", "Tape length does not prove adhesion.", "Board grade and compression require separate review.", "Modified styles need their own measured closure path."]
  },
  "void-fill-yield-factors": {
    overview: "A yield factor links geometric empty space to an operational material quantity. It depends on material, paper weight or pillow size, equipment setting, crumpling method, compression, product geometry, and operator technique. A supplier figure can begin a trial but should not be treated as guaranteed production consumption.",
    example: "An 880 in³ geometric void may not consume exactly 880 in³ of dispensed material. Paper packed firmly into narrow pockets can require a factor above 1.0, while structural inserts may remove part of the accessible void. A calibration batch records predicted void, actual sheets or dispense length, movement result, and revised factor.",
    differences: [["Geometric void", "Simplified box volume minus simplified product volume."],["Fill factor", "User-set multiplier that adjusts geometric void for the operating method."],["Sheet yield", "Measured filled volume attributed to one paper sheet."],["Waste allowance", "Extra quantity for setup, damage, remnants, and normal loss; it is separate from filled-volume yield."]],
    use: ["Define the material’s protection function.", "Pack a representative calibration batch.", "Measure actual issue quantity and outcome.", "Update calculator input and inventory rate after changes."],
    cautions: ["Yield is not cushioning performance.", "Irregular inaccessible pockets distort geometry.", "Compression and recovery matter over time.", "Material or equipment changes require recalibration."]
  },
  "master-carton-terms": {
    overview: "Master-carton planning connects a finished inner pack with case quantity, row-column-layer arrangement, internal carton size, tare, gross weight, and external cube. These terms should remain distinct because changing one can affect fit, handling, pallet count, and storage even when the saleable unit is unchanged.",
    example: "Twelve 8 × 5 × 3 in inner packs arranged 3 × 2 × 2 require layout space plus specified gaps and outer clearance. The resulting internal dimensions are not the external carton dimensions. Gross weight adds twelve packed-unit weights to carton, divider, label, and closure tare.",
    differences: [["Case pack", "Standard saleable units assigned to one sealed carton."],["Layout", "Columns, rows, and layers describing the intended physical arrangement."],["Tare", "All carton and packing weight without product."],["Cube", "Finished external length × width × height used for occupied-space planning."]],
    use: ["Measure the finished inner pack.", "Choose and record an allowed layout.", "Calculate internal size and prototype the carton.", "Measure external dimensions and gross weight before pallet planning."],
    cautions: ["Dimensions do not select board strength.", "Weight margin must cover variation.", "Mixed orientations need explicit design.", "A prototype is required before release."],
    maintenance: [
      "For each carton specification, record the packed-unit revision, case pack, allowed layout, measurement unit, effective date, and source drawing or physical sample. Preserve the original measured values before operational rounding.",
      "Link internal dimensions to the layout and prototype that established them. Record external dimensions and gross packed weight from the finished carton, and keep tare as a separate measured value.",
      "Supersede the record when the product, inner pack, carton, divider, closure, or case pack changes. Recheck dependent weight, cube, storage, and pallet calculations before releasing the revision."
    ],
    note: "Treat these definitions as a shared record structure. Verify changing dimensions, weights, material specifications, and external requirements in the current controlled source before operational use."
  },
  "pallet-and-unit-load-terms": {
    overview: "A pallet pattern describes case placement on a supporting platform; a unit load is the complete restrained assembly moved through storage and transport. Footprint utilization, case count, layer count, height, weight, containment, and stability are related but not interchangeable measures.",
    example: "Ten 16 × 12 in case footprints equal the 1,920 in² area of a 48 × 40 in pallet, producing 100% area utilization. That arithmetic does not prove ten rectangles can be arranged without overlap in the permitted orientation. A pattern drawing and physical load must confirm placement, support, and containment.",
    differences: [["Cases per layer", "Whole case positions in one approved pattern."],["Layer count", "Vertical tiers, including a partial top layer when present."],["Footprint utilization", "Case area divided by pallet area; it is not a stability score."],["Containment", "Wrap, straps, caps, or other systems intended to keep the assembled load together."]],
    use: ["Measure usable pallet and finished case dimensions.", "Draw and count the layer pattern.", "Check height, gross weight, and partial layers.", "Build and evaluate the restrained load through its handling route."],
    cautions: ["Avoid unapproved overhang.", "Area does not prove geometry.", "Compression and center of gravity are outside simple calculators.", "Facility, equipment, customer, and regulatory limits must be confirmed."]
  },
  "packaging-quality-metrics": {
    overview: "Packaging quality metrics connect a defined shipment or trial population with observed damage, direct failure cost, pack inputs, and measurement variance. They support repeatable review only when the event definition, observation point, unit basis, date range, and record owner remain attached to every value.",
    example: "A review contains 1,250 delivered shipments and 14 classified packaging-related damage incidents, producing a 1.12% observed rate. A later packaging trial may compare two smaller samples, but its percentages should not be blended into the field population. If each field incident has $48.20 of recorded direct cost, total direct exposure for that period is $674.80 before any separately recorded recovery.",
    differences: [["Rate vs count", "Count is the number of classified events; rate divides that count by its matching population."],["Percentage points vs percent change", "A move from 2% to 1% is one percentage point lower and 50% lower relative to the original rate."],["Trial result vs field result", "A controlled trial describes its samples and represented conditions; field monitoring describes actual operational shipments."],["Tolerance flag vs acceptance", "A calculator can compare with a user-entered boundary, but approval requires the governing specification and responsible reviewer."]],
    use: ["Write the population and event definitions before collecting counts.", "Retain raw counts, measurements, costs, units, and observation dates.", "Use one common basis when comparing periods or pack variants.", "Escalate flagged results to physical inspection, source-record review, and the responsible decision process."],
    cautions: ["Small samples can move rates sharply.", "Unreported or delayed incidents reduce completeness.", "Correlation does not identify packaging as the cause.", "No metric on this page provides certification, AQL acceptance, carrier liability, or a damage guarantee."]
  }
};

references.push({
  slug: "pack-instruction-record-fields",
  title: "Pack Instruction and Job Record Fields",
  reviewed: "August 13, 2026",
  modified: "2026-08-13",
  description: "Define the identifiers, materials, steps, routing rules, checkpoints, exceptions, and ownership fields used in pack instructions and job travelers.",
  intro: "Keep the reusable pack method, order-routing rule, and batch execution record distinct while linking each one through controlled identifiers.",
  rows: [
    ["Instruction ID", "A stable identifier for one reusable pack method; do not reuse it for an unrelated method."],
    ["Revision and effective date", "The specific instruction state intended for use and the date its operating scope begins."],
    ["Material line", "Container, protection, closure, label, or insert identified with quantity, range, or issue reference."],
    ["Ordered step", "One observable operator action in the demonstrated pack sequence."],
    ["Verification point", "A named observation or measurement and the record used to capture it; not a certification result."],
    ["Routing condition", "An order attribute that selects a pack variant, evaluated in a stated priority order."],
    ["Default route", "The controlled instruction used when no listed variant condition is present."],
    ["Job traveler", "A batch-specific record linking quantity, station, operator, material identifiers, checkpoints, and closeout to one instruction revision."],
    ["Exception reference", "A traceable note that identifies a deviation and its owner without silently rewriting the standard method."],
    ["Record owner", "The role responsible for review, revision, release scope, and disposition under the operation’s own process."]
  ]
});

referenceDepth["pack-instruction-record-fields"] = {
  overview: "Pack instruction records answer three different questions. The master instruction states how a defined product or variant is normally packed. The routing sheet states which instruction applies when observable order attributes differ. The job traveler records what happened during one batch. Keeping those records linked but separate prevents order details from silently changing the reusable method.",
  example: "Instruction PK-014 Rev B identifies the standard carton, protection, closure, label location, six ordered steps, verification point, and exception owner for SKU CND-01. A routing sheet sends gift-tagged orders to PK-014-G Rev A. Traveler JOB-082 releases 180 units under PK-014 Rev B and creates checkpoints at units 45, 90, 135, and 180. An unexpected material substitution is written as an exception rather than being treated as the new standard.",
  differences: [["Instruction vs packing slip", "The instruction controls the pack method; a packing slip lists shipment contents for an order."],["Instruction vs traveler", "The instruction is reusable; the traveler is specific to a job or batch."],["Routing rule vs operator choice", "A routing rule uses a written observable condition; an unrecorded operator choice has no controlled basis."],["Verification vs approval", "A verification field records an observation; release authority remains with the responsible process and owner."]],
  use: ["Assign the reusable instruction ID and revision.", "Record materials, ordered steps, closure, label, verification, and exception handling.", "Define variant conditions, priority, and a default route.", "Issue a traveler for each controlled batch and retain exceptions at closeout."],
  cautions: ["Do not embed customer personal data in a reusable instruction.", "Do not use the generated record as certification or legal approval.", "Do not overwrite a revision to hide a deviation.", "Confirm product, material, carrier, marketplace, facility, and regulatory requirements in their current sources."]
};

references.push({
  slug: "hot-melt-adhesive-planning-terms",
  title: "Hot-Melt Adhesive Planning Terms",
  reviewed: "August 27, 2026",
  modified: "2026-08-27",
  description: "Define bead geometry, measured consumption, duty cycle, melt rate, usable tank mass, and output-check terms for packaging adhesive planning.",
  intro: "Keep material use, equipment capacity, refill timing, and physical closure performance as separate records so one calculated value is not mistaken for approval of another.",
  rows: [
    ["Fresh round bead", "The approximately cylindrical adhesive path before contact; bonded width after compression is not the same dimension."],
    ["Nominal bead volume", "The mathematical cylinder volume from entered diameter, length, and path count before observed process losses."],
    ["Measured grams per pack", "Average adhesive mass consumed across a representative, documented packaging sample under the intended pattern."],
    ["Process allowance", "A visible user-entered addition for scoped setup and operating variation; it is not a universal percentage."],
    ["Duty cycle", "Adhesive-on length divided by the full on-plus-off repeat length for an intermittent pattern."],
    ["Hourly demand", "Measured or planned grams per pack multiplied by sustained packs per hour and any explicit allowance."],
    ["Melt rate", "Adhesive-specific mass the entered system can melt per hour under stated conditions; it is not tank capacity."],
    ["Melt-rate margin", "Entered melt rate minus calculated steady hourly demand; positive margin is not proof of total system capability."],
    ["Operating reserve", "User-controlled mass intended to remain before refill action under the responsible equipment procedure."],
    ["Timed output sample", "Collected mass over measured time for the active nozzle configuration, taken only under an approved safe procedure."]
  ]
});

referenceDepth["hot-melt-adhesive-planning-terms"] = {
  overview: "Packaging adhesive planning connects four distinct records: the intended bead geometry, representative measured consumption, steady material and equipment capacity, and safe process verification. Each value has a different source and decision boundary. None of them alone establishes substrate compatibility or closure performance.",
  example: "A theoretical bead estimate can suggest 10.42 mL per pack while a production sample records 2.4 g per pack because applied geometry, squeeze-out, switching, and measurement basis differ. Use measured mass for batch and hourly demand. Compare that demand with an adhesive-specific melt rate, then keep the refill plan and timed-output sample as separate operating checks.",
  differences: [["Bead volume vs bonded area", "Volume estimates fresh material quantity; bonded area and strength depend on the physical interface."],["Melt rate vs tank capacity", "Melt rate is mass per time; capacity is stored mass."],["Demand margin vs process capability", "Positive arithmetic headroom does not verify warm-up, peak cycling, delivery components, or bond performance."],["Output check vs diagnosis", "A timed sample can flag variance but cannot identify its equipment or material cause."]],
  use: ["Identify current adhesive, substrate, equipment, and pattern records.", "Predict bead quantity only as a trial starting point, then measure representative consumption.", "Check batch material, hourly demand, melt-rate margin, and refill timing separately.", "Verify output and physical closure under the approved safe and quality procedures."],
  cautions: ["Hot adhesive and pressurized equipment can cause serious injury; follow the manufacturer’s current safety instructions.", "Do not use these terms to select temperature, pressure, adhesive chemistry, or a minimum bond pattern.", "Density and melt rate are product- and condition-specific.", "Physical package trials and responsible approval remain required."]
};

const basicPages = [
  {
    file: "about.html",
    title: "About Pack Prep Tools",
    description: "Learn how Pack Prep Tools helps online sellers plan package dimensions, materials, and packing cost.",
    eyebrow: "About the service",
    reviewed: "December 22, 2026",
    body: `<p>Pack Prep Tools is a free set of calculators and reference pages for people who pack finished products for shipment: online sellers, small brands, marketplace shops, and small fulfillment teams. Every tool runs in the browser, needs no account, and shows the formula it uses.</p>
      <h2>What you will find here</h2><ul><li><a href="/tools.html">Calculators</a> for box and mailer size, dimensional weight, length plus girth, void fill, cushioning, tape, labels, packaging cost, packing time, master cartons, and pallets.</li><li>Record tools for pack instructions, packaging trials, damage review, hot-melt adhesive use, and flexible film test data.</li><li><a href="/guides.html">Guides</a> that walk through a packing task step by step, and <a href="/reference.html">reference pages</a> that define the terms the calculators use.</li></ul>
      <h2>How the calculators are built and checked</h2><p>Each calculator page states its formula, a worked example, the assumptions behind it, and the cases it does not cover. The calculation code is tested with a separate set of independently computed cases, including boundary values such as a master carton that exactly reaches its weight limit or a pallet load that exactly meets a height limit. When a result depends on a rule that changes, such as a carrier's dimensional-weight divisor, the calculator asks you to enter the current value instead of assuming one.</p>
      <h2>How to use the estimates</h2><p>Start with accurate measurements of the real product and package, use the calculator for a planning estimate, then confirm it with your actual materials and the current carrier or supplier rules. Packaging is physical work, so a test pack is always the final check.</p>
      <h2>What the site does not do</h2><p>Pack Prep Tools does not quote live shipping rates, buy labels, store orders, certify packaging, or give legal or regulatory advice. It is run independently and is not affiliated with any carrier, marketplace, or packaging supplier.</p>
      <h2>Corrections and contact</h2><p>Each page shows the date it was last reviewed. If you find an error, an unclear assumption, or a broken page, please <a href="/contact.html">contact us</a>; confirmed problems are fixed and the review date is updated.</p>
      <h2>Privacy and funding</h2><p>Calculator inputs stay in your browser and are not sent to analytics. The site may display advertising to cover running costs; ads never change a calculator result. See the <a href="/privacy.html">privacy policy</a> for details.</p>`
  },
  {
    file: "contact.html",
    title: "Contact Pack Prep Tools",
    description: "Contact Pack Prep Tools with corrections, calculator feedback, or accessibility issues.",
    eyebrow: "Contact",
    reviewed: "December 22, 2026",
    body: `<p>Found a calculation issue, unclear assumption, broken link, or accessibility problem? Send a short description to <a href="mailto:canghun13@naver.com">canghun13@naver.com</a>. Suggestions for a calculator or guide that would help your packing work are also welcome.</p>
      <h2>Helpful details to include</h2><ul><li>The page address and calculator name.</li><li>The unit system and example values you used.</li><li>The result you expected and why.</li><li>Your browser and device if the issue is visual.</li></ul>
      <h2>What happens next</h2><p>Reports are checked against the calculator's formula and test cases. If a result or explanation is wrong, the page is corrected and its review date is updated.</p>
      <h2>Before sending sensitive information</h2><p>Do not email customer names, addresses, order records, account credentials, payment details, or carrier contracts. Pack Prep Tools does not need them to investigate a calculator or content issue.</p>
      <h2>Scope</h2><p>We cannot provide live shipping quotes, legal advice, compliance certification, or carrier account support.</p>`
  },
  {
    file: "privacy.html",
    title: "Privacy Policy",
    description: "Read the Pack Prep Tools privacy policy for analytics, advertising cookies, calculator inputs, and contact email.",
    eyebrow: "Privacy",
    reviewed: "December 22, 2026",
    body: `<p><strong>Effective date:</strong> December 22, 2026</p>
      <h2>Calculator inputs</h2><p>Calculations run in your browser. Pack Prep Tools does not intentionally transmit the dimensions, costs, quantities, or other values you enter into calculators to Google Analytics, advertising services, or a site database.</p>
      <h2>Analytics</h2><p>This site uses Google Analytics 4 to understand general page usage and improve the site. Google may process device, browser, approximate location, referral, and interaction information according to its own policies and your consent or browser settings.</p>
      <h2>Advertising</h2><p>This site may display ads provided by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the internet.</p><p>You can opt out of personalized advertising in <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>. To learn more, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>. Where the law requires it, for example in the European Economic Area, the United Kingdom, and Switzerland, you will be asked for consent before personalized ads are shown.</p>
      <h2>Contact email</h2><p>If you email us, your message and address are used to respond and maintain necessary correspondence. Do not send customer or payment information.</p>
      <h2>Cookies and controls</h2><p>Analytics and advertising may use cookies or similar storage. You can use browser settings, blocking tools, the ad settings above, or any consent message shown on the site to limit them.</p>
      <h2>Children</h2><p>This site is intended for people doing packaging and shipping work and is not directed to children under 13.</p>
      <h2>Changes and questions</h2><p>This policy may change when site practices change; the effective date above will be updated. Questions can be sent to <a href="mailto:canghun13@naver.com">canghun13@naver.com</a>.</p>`
  }
];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pageUrl(file) {
  if (file === "index.html") return `${SITE}/`;
  return `${SITE}/${file.replaceAll("\\", "/")}`;
}

function ga() {
  return `<!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XR7JWJ36CD"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XR7JWJ36CD');
  </script>`;
}

function head({ file, title, description, type = "website", noindex = false, schema }) {
  const canonical = pageUrl(file);
  const usesReviewedMeta = /^(tools|guides|reference)\//.test(file) || ["about.html", "contact.html", "privacy.html"].includes(file);
  const usesWorkflowLayoutFix = ["pack-instructions.html", "guides/writing-pack-instructions.html", "reference/pack-instruction-record-fields.html"].includes(file);
  const styleVersion = usesWorkflowLayoutFix ? "20260813-workflow-layout" : file.startsWith("tools/") ? "20260810-calculator-inputs" : usesReviewedMeta ? "20260810-review-ux" : "20260802-quality";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | Pack Prep Tools</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex,follow">' : ""}
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Pack Prep Tools">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <link rel="icon" type="image/png" href="/favicon.png?v=20260802-quality">
  <link rel="stylesheet" href="/assets/styles.css?v=${styleVersion}">
  ${ga()}
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>`;
}

function header(current) {
  const items = [["Home", "/"], ["Tools", "/tools.html"], ["Guides", "/guides.html"], ["Reference", "/reference.html"], ["About", "/about.html"]];
  return `<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="header-status"><div class="header-shell"><span>Shipping operations utilities</span><span class="system-state">Calculators online</span></div></div>
  <div class="header-shell header-main">
    <a class="brand" href="/" aria-label="Pack Prep Tools home"><span class="brand-mark" aria-hidden="true"></span><span class="brand-copy">Pack Prep Tools<small>Dispatch planning</small></span></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-button>Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Primary" data-site-nav>
      ${items.map(([label, href]) => `<a href="${href}"${current === label ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
  </div>
</header>`;
}

const USER_MANAGED_HOME_BADGES_FALLBACK = `<div class="page-shell" style="text-align:center;padding:30px 0;">
  <a href="https://kittylaunch.com/p/packprep-tools" target="_blank" rel="noopener" style="display:inline-block;margin:0 2px;">
    <img src="https://kittylaunch.com/api/public/badges/launch_badge.svg?theme=light&name=PackPrep%20Tools" alt="PackPrep Tools on KittyLaunch" data-kittylaunch-badge="1" style="height:36px;" />
  </a>
  <a href="https://sellwithboost.com" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:0 2px;">
    <img src="https://sellwithboost.com/badge/listing.svg" alt="Listed on Sell With boost" style="height: 36px; width: auto;" />
  </a>
  <a href="https://twelve.tools" target="_blank" style="display:inline-block;margin:0 2px;">
    <img src="https://twelve.tools/badge0-white.svg" alt="Featured on Twelve Tools" height="36px">
  </a>
  <a href="https://findly.tools/packpreptools?utm_source=packpreptools" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:0 2px;">
    <img src="https://findly.tools/badges/findly-tools-badge-light.svg" alt="Featured on Findly.tools" height="36px" />
  </a>
  <a href="https://boostdomainrating.com/item/packpreptools.com?utm_source=badge" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:0 2px;">
    <img src="https://boostdomainrating.com/api/badge/packpreptools.com" alt="Pack Prep Tools - Domain Rating" style="height: 36px; width: auto;"/>
  </a>
</div>`;

function extractUserManagedHomeBadges(homepageHtml) {
  const footerEnd = homepageHtml.indexOf("</footer>");
  const siteScriptStart = homepageHtml.indexOf('<script src="/assets/site.js', footerEnd);
  if (footerEnd < 0 || siteScriptStart < 0) {
    throw new Error("Cannot safely locate the user-managed homepage area.");
  }

  return homepageHtml.slice(footerEnd + "</footer>".length, siteScriptStart).trim();
}

function userManagedHomeBadges() {
  const homepageFile = path.join(ROOT, "index.html");
  if (!fs.existsSync(homepageFile)) return USER_MANAGED_HOME_BADGES_FALLBACK;

  const homepageHtml = fs.readFileSync(homepageFile, "utf8");
  const current = extractUserManagedHomeBadges(homepageHtml);
  return current || USER_MANAGED_HOME_BADGES_FALLBACK;
}

const USER_MANAGED_HOME_BADGES = userManagedHomeBadges();

function footer(afterFooter = "") {
  return `<footer class="site-footer">
  <div class="footer-shell footer-main">
    <div><a class="brand" href="/"><span class="brand-mark" aria-hidden="true"></span><span class="brand-copy">Pack Prep Tools<small>Dispatch planning</small></span></a><p class="footer-copy">Packaging calculations and operating references for repeatable shipment preparation.</p></div>
    <nav class="footer-links" aria-label="Footer">
      <a href="/tools.html">Tools</a><a href="/guides.html">Guides</a><a href="/reference.html">Reference</a><a href="/about.html">About</a><a href="/contact.html">Contact</a><a href="/privacy.html">Privacy</a>
    </nav>
  </div>
  <div class="footer-shell footer-bottom"><span>© 2026 Pack Prep Tools</span><span>Estimate → verify → dispatch</span><span>No calculator inputs are stored</span></div>
</footer>
${afterFooter}
<script src="/assets/site.js?v=20260802-quality" defer></script>
</body>
</html>`;
}

function websiteSchema(file, title, description) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: pageUrl(file),
    isPartOf: { "@type": "WebSite", name: "Pack Prep Tools", url: `${SITE}/` }
  };
}

function breadcrumbs(parts) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a>${parts.map((p) => ` <span aria-hidden="true">/</span> ${p.href ? `<a href="${p.href}">${p.label}</a>` : `<span>${p.label}</span>`}`).join("")}</nav>`;
}

function operationsTable(items) {
  const categoryOrder = ["Package size and fit", "Materials and usage", "Cost and inventory", "Labor and workflow", "Master cartons", "Pallet planning", "Quality and damage control"];
  const orderedItems = [...items].sort((a, b) => categoryOrder.indexOf(toolOperations[a.slug].category) - categoryOrder.indexOf(toolOperations[b.slug].category));
  return `<table class="operations-table">
    <thead><tr><th>Category</th><th>Tool</th><th>Primary output</th><th>Use when</th></tr></thead>
    <tbody>${orderedItems.map((tool) => {
      const operation = toolOperations[tool.slug];
      return `<tr><td data-label="Category"><span class="category">${operation.category}</span></td><td data-label="Tool"><a href="/tools/${tool.slug}.html">${tool.title}</a></td><td data-label="Primary output">${operation.output}</td><td data-label="Use when">${operation.useWhen}</td></tr>`;
    }).join("")}</tbody>
  </table>`;
}

function workflowOperationsTable(items = workflowTools) {
  return `<table class="operations-table workflow-operations-table">
    <thead><tr><th>Workflow type</th><th>Tool</th><th>Primary output</th><th>Use when</th></tr></thead>
    <tbody>${items.map((tool) => `<tr><td data-label="Workflow type"><span class="category">${tool.type}</span></td><td data-label="Tool"><a href="/tools/${tool.slug}.html">${tool.title}</a></td><td data-label="Primary output">${tool.output}</td><td data-label="Use when">${tool.useWhen}</td></tr>`).join("")}</tbody>
  </table>`;
}

function documentRegister(items, prefix) {
  const folder = prefix === "G" ? "guides" : "reference";
  return `<ol class="document-register">${items.map((item, index) => `<li><a href="/${folder}/${item.slug}.html"><code>${prefix}${String(index + 1).padStart(2, "0")}</code><span><strong>${item.title}</strong><small>${item.description}</small></span></a></li>`).join("")}</ol>`;
}

function documentTable(items, kind) {
  const folder = kind.toLowerCase();
  const prefix = kind === "Guides" ? "G" : "R";
  return `<table class="operations-table">
    <thead><tr><th>Document</th><th>Title</th><th>Summary</th><th>Related tool</th></tr></thead>
    <tbody>${items.map((item, index) => `<tr><td data-label="Document"><span class="category">${prefix}${String(index + 1).padStart(2, "0")}</span></td><td data-label="Title"><a href="/${folder}/${item.slug}.html">${item.title}</a></td><td data-label="Summary">${item.description}</td><td data-label="Related tool">${documentRelations[item.slug]}</td></tr>`).join("")}</tbody>
  </table>`;
}

function write(file, contents) {
  const target = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents, "utf8");
}

function homepage() {
  const file = "index.html";
  const title = "Packaging Calculators for Small Sellers";
  const description = "Plan box size, dimensional weight, cushioning, tape, mailers, and packaging cost with focused packing tools.";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pack Prep Tools",
    url: `${SITE}/`,
    description
  };
  return `${head({ file, title, description, schema })}${header("Home")}
<main id="main">
  <section class="dispatch-hero"><div class="page-shell dispatch-hero-inner">
    <p class="dispatch-meta"><span>${tools.length} live calculators</span><span>${workflowTools.length} workflow tools</span><span>${guides.length + references.length} controlled documents</span></p>
    <h1>Packaging decisions, ready for dispatch.</h1>
    <p class="hero-copy">Size the shipment, plan protection, estimate closure materials, and understand cost before an order leaves your operation.</p>
    <div class="button-row"><a class="button button-primary" href="/tools.html">Open packaging tools</a><a class="button button-secondary" href="/guides/how-to-measure-a-box.html">Review measurement procedure</a></div>
  </div></section>
  <nav class="quick-start" aria-label="Quick start tools"><div class="page-shell quick-start-shell">
    <div class="quick-label">Quick start<br>common decisions</div>
    ${["dimensional-weight", "box-size", "void-fill", "packaging-cost"].map((slug) => {
      const tool = tools.find((item) => item.slug === slug);
      return `<a class="quick-link" href="/tools/${slug}.html"><small>${toolOperations[slug].category}</small><strong>${tool.title}</strong></a>`;
    }).join("")}
  </div></nav>
  <section class="content-section"><div class="page-shell">
    <div class="section-title"><span class="section-code">Dispatch flow / 04 stages</span><h2>Move from dimensions to a repeatable pack.</h2><p>Use the stage that matches the operational decision, then verify the estimate against the finished shipment.</p></div>
    <div class="process-track"><div class="process-step"><b>01</b><h3>Measure</h3><p>Capture final external size for shipping and internal size for fit.</p></div><div class="process-step"><b>02</b><h3>Protect</h3><p>Allow for wrap, clearance, void fill, and handling conditions.</p></div><div class="process-step"><b>03</b><h3>Close</h3><p>Size the mailer or estimate tape for the selected seal pattern.</p></div><div class="process-step"><b>04</b><h3>Cost</h3><p>Combine material use, waste allowance, and packing labor.</p></div></div>
  </div></section>
  <section class="content-section content-section-muted"><div class="page-shell">
    <div class="section-title"><span class="section-code">Featured operations / 12 routes</span><h2>Packaging operations register</h2><p>Start with a common decision, or open the complete register for all ${tools.length} calculators.</p></div>
    ${operationsTable(["box-size","void-fill","tape-usage","packaging-cost","packaging-supply-reorder-point","order-packing-time","kitting-cost","master-carton-dimensions","master-carton-weight","cases-per-pallet","pallet-height","pallet-utilization"].map((slug) => tools.find((tool) => tool.slug === slug)))}
    <div class="button-row"><a class="button button-primary" href="/tools.html">View all ${tools.length} calculators</a><a class="button button-quiet" href="/adhesive.html">Plan adhesive application</a><a class="button button-quiet" href="/pack-instructions.html">Open pack instruction workflow</a><a class="button button-quiet" href="/guides/master-carton-planning.html">Plan master cartons</a><a class="button button-quiet" href="/guides/pallet-planning-basics.html">Plan pallet loads</a></div>
  </div></section>
  <section class="content-section"><div class="page-shell">
    <div class="section-title"><span class="section-code">Controlled documents</span><h2>Procedures and reference data</h2><p>Measurement procedures explain what to do. Reference sheets define the terms and assumptions used in calculations.</p></div>
    <div class="document-index"><section class="document-group"><h3>Guides / procedures</h3>${documentRegister(guides, "G")}</section><section class="document-group"><h3>Reference / definitions</h3>${documentRegister(references, "R")}</section></div>
  </div></section>
  <section class="operations-notice"><div class="page-shell operations-notice-grid"><div><h2>Estimate, verify, dispatch.</h2><p>Results support packaging decisions; they do not replace a physical pack test or current carrier rules.</p></div><ol class="verify-list"><li><b>01 / Estimate</b>Use accurate dimensions and documented assumptions.</li><li><b>02 / Verify</b>Pack the real item and measure the finished package.</li><li><b>03 / Release</b>Confirm protection, closure, and current service limits.</li></ol></div></section>
</main>${footer(USER_MANAGED_HOME_BADGES)}`;
}

function qualityHub() {
  const file = "quality.html";
  const title = "Packaging Quality & Damage Control Tools";
  const description = "Review observed shipping damage, direct failure cost, packaging trials, and package measurement variance with user-entered operating data.";
  return `${head({ file, title, description, schema: websiteSchema(file, title, description) })}${header("Tools")}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: "Tools", href: "/tools.html" }, { label: "Quality & damage control" }])}<p class="dispatch-meta"><span>Operations cluster</span><span>${qualityTools.length} record-based tools</span></p><h1>${title}</h1><p class="lede">Use observed counts, costs, trial records, and fresh measurements to investigate packaging performance without turning the result into a certification or guarantee.</p></div></header>
<section class="content-section"><div class="page-shell"><div class="section-title"><span class="section-code">Quality review / 04 records</span><h2>Move from an observed issue to a controlled comparison.</h2><p>Define the review population first, preserve raw evidence, compare a change on common criteria, and monitor actual shipments after release.</p></div>${operationsTable(qualityTools)}</div></section>
<section class="content-section content-section-muted"><div class="page-shell"><div class="document-index"><section class="document-group"><h3>Procedure</h3><ol class="document-register"><li><a href="/guides/packaging-trial-and-damage-review.html"><code>G13</code><span><strong>Packaging Trial and Shipping Damage Review</strong><small>Prepare comparable trials, record deviations, and monitor field performance.</small></span></a></li></ol></section><section class="document-group"><h3>Reference</h3><ol class="document-register"><li><a href="/reference/packaging-quality-metrics.html"><code>R11</code><span><strong>Packaging Quality and Damage Metrics</strong><small>Define rates, costs, percentage-point differences, variance, and evidence boundaries.</small></span></a></li></ol></section></div></div></section>
<section class="operations-notice"><div class="page-shell operations-notice-grid"><div><h2>Record, compare, then verify.</h2><p>These tools organize user-entered observations. They do not provide AQL acceptance, ISTA certification, carrier liability, or protection guarantees.</p></div><ol class="verify-list"><li><b>01 / Define</b>Write the population, damage rule, units, and tolerance source.</li><li><b>02 / Compare</b>Keep counts, costs, measurements, and deviations on the same basis.</li><li><b>03 / Verify</b>Inspect the physical pack and use the responsible approval process.</li></ol></div></section></main>${footer()}`;
}

function adhesiveHub() {
  const file = "adhesive.html";
  const title = "Packaging Adhesive Application Tools";
  const description = "Plan hot-melt bead volume, measured batch use, intermittent-pattern savings, melt-rate demand, tank refill timing, and output checks.";
  return `${head({ file, title, description, schema: websiteSchema(file, title, description) })}${header("Tools")}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: "Tools", href: "/tools.html" }, { label: "Adhesive application" }])}<p class="dispatch-meta"><span>Operations cluster</span><span>${adhesiveTools.length} browser-based calculators</span><span>No equipment control</span></p><h1>${title}</h1><p class="lede">Move from an intended round bead to measured material use, hourly capacity, refill timing, and a safe output-check record without inventing adhesive or equipment settings.</p></div></header>
<section class="content-section"><div class="page-shell"><div class="section-title"><span class="section-code">Adhesive planning / 06 decisions</span><h2>Predict, measure, plan, then verify.</h2><p>Use bead geometry only to start a trial. Replace it with weighed consumption for batch and capacity work, then keep refill and timed-output checks under the responsible equipment procedure.</p></div>${operationsTable(adhesiveTools)}</div></section>
<section class="content-section content-section-muted"><div class="page-shell"><div class="process-track"><div class="process-step"><b>01</b><h3>Predict</h3><p>Translate the intended round bead into nominal volume and mass.</p></div><div class="process-step"><b>02</b><h3>Measure</h3><p>Weigh representative use per pack and compare pattern options.</p></div><div class="process-step"><b>03</b><h3>Plan</h3><p>Stage run material, check melt-rate margin, and schedule refills.</p></div><div class="process-step"><b>04</b><h3>Verify</h3><p>Check output safely and validate the physical closure before release.</p></div></div><div class="document-index"><section class="document-group"><h3>Procedure</h3><ol class="document-register"><li><a href="/guides/packaging-hot-melt-setup.html"><code>G15</code><span><strong>How to Plan Packaging Hot-Melt Adhesive Use</strong><small>Connect bead intent, measured use, capacity, refill timing, and verification.</small></span></a></li></ol></section><section class="document-group"><h3>Reference</h3><ol class="document-register"><li><a href="/reference/hot-melt-adhesive-planning-terms.html"><code>R13</code><span><strong>Hot-Melt Adhesive Planning Terms</strong><small>Keep bead, demand, melt rate, reserve, and output meanings separate.</small></span></a></li></ol></section></div></div></section>
<section class="operations-notice"><div class="page-shell operations-notice-grid"><div><h2>Calculate the plan, verify the pack.</h2><p>These tools do not select adhesive, temperature, pressure, nozzle, safety controls, or a minimum bond pattern.</p></div><ol class="verify-list"><li><b>01 / Source</b>Use current adhesive data, equipment instructions, and controlled targets.</li><li><b>02 / Observe</b>Measure consumption and output through approved procedures.</li><li><b>03 / Release</b>Verify the physical closure and monitor actual production.</li></ol></div></section></main>${footer()}`;
}

function packInstructionsHub() {
  const file = "pack-instructions.html";
  const title = "Pack Instruction & Job Release Tools";
  const description = "Check pack-instruction readiness, build an operator draft, route pack variants, and issue a batch traveler from user-entered operating records.";
  return `${head({ file, title, description, schema: websiteSchema(file, title, description) })}${header("Tools")}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: "Tools", href: "/tools.html" }, { label: "Pack instruction & job release" }])}<p class="dispatch-meta"><span>Workflow cluster</span><span>${workflowTools.length} browser-based tools</span><span>No account or storage</span></p><h1>${title}</h1><p class="lede">Convert a physically demonstrated pack method into a controlled draft, explicit variant routes, and a batch execution record. Every output remains a planning document for review by the responsible operation.</p></div></header>
<section class="content-section"><div class="page-shell"><div class="section-title"><span class="section-code">Instruction control / 04 actions</span><h2>Move from a demonstrated method to a traceable job.</h2><p>Check the reusable instruction first, build the operator-facing draft, resolve variant rules, and then issue a traveler that points to the intended revision.</p></div>${workflowOperationsTable()}</div></section>
<section class="content-section content-section-muted"><div class="page-shell"><div class="process-track"><div class="process-step"><b>01</b><h3>Check</h3><p>Find missing ownership, material, step, verification, and exception fields.</p></div><div class="process-step"><b>02</b><h3>Build</h3><p>Organize a verified method into a printable SKU-level draft.</p></div><div class="process-step"><b>03</b><h3>Route</h3><p>Map observable order conditions to controlled instruction IDs.</p></div><div class="process-step"><b>04</b><h3>Release</h3><p>Create a batch traveler with material and checkpoint records.</p></div></div><div class="document-index workflow-document-index"><section class="document-group"><h3>Procedure</h3><ol class="document-register"><li><a href="/guides/writing-pack-instructions.html"><code>G14</code><span><strong>How to Write and Release Pack Instructions</strong><small>Separate the reusable method, routing logic, and batch record.</small></span></a></li></ol></section><section class="document-group"><h3>Reference</h3><ol class="document-register"><li><a href="/reference/pack-instruction-record-fields.html"><code>R12</code><span><strong>Pack Instruction and Job Record Fields</strong><small>Define IDs, revisions, material lines, checkpoints, and exceptions.</small></span></a></li></ol></section></div></div></section>
<section class="operations-notice"><div class="page-shell operations-notice-grid"><div><h2>Draft, trial, review, then release.</h2><p>Generated records do not certify a package, approve a substitution, prevent damage, or replace current product, carrier, marketplace, facility, or regulatory requirements.</p></div><ol class="verify-list"><li><b>01 / Demonstrate</b>Build the real product with the intended materials.</li><li><b>02 / Review</b>Resolve gaps, conflicts, and trial deviations with the owner.</li><li><b>03 / Control</b>Issue the correct revision and retain batch exceptions.</li></ol></div></section></main>${footer()}`;
}

function unitOptions(tool) {
  if (tool.currency) {
    return `<div class="field"><label for="currency">Currency symbol</label><select id="currency" name="currency"><option value="$">$ — Dollar</option><option value="€">€ — Euro</option><option value="£">£ — Pound</option><option value="₩">₩ — Won</option></select></div>`;
  }
  if (!tool.unit) return "";
  return `<div class="field"><label for="unit">Measurement unit</label><select id="unit" name="unit"><option value="in">Inches (in)</option><option value="cm">Centimeters (cm)</option></select></div>`;
}

function suffix(type) {
  const labels = {
    length: '<span data-unit-suffix>in / cm</span>',
    divisor: "divisor",
    count: "count",
    ratio: "×",
    percent: "%",
    currency: "currency",
    minutes: "min",
    "currency-hour": "per hr",
    hours: "hr",
    seconds: "sec",
    weight: "lb",
    "weight-any": "weight unit",
    "generic-unit": "same unit",
    density: "g/mL",
    "mass-g": "g",
    "mass-kg": "kg",
    "mass-rate": "kg/h",
    "flow-rate": "g/min/nozzle"
  };
  return labels[type] || "";
}

function fieldAdvice(tool, field) {
  const [id, label, , type] = field;
  const guidance = {
    length: `Enter ${label.toLowerCase()} in the selected unit. Use a measured value where you can, and keep every length field in the same unit.`,
    count: `Count ${label.toLowerCase()} in the exact operating unit shown on the dispatch or inventory record; do not mix eaches, packs, cases, or layers.`,
    ratio: `Set ${label.toLowerCase()} from a documented trial or approved method and retain the value with the calculation record.`,
    percent: `Base ${label.toLowerCase()} on measured comparable work, state what the percentage covers, and review it when the process changes.`,
    currency: `Enter ${label.toLowerCase()} on the same currency and per-order or per-unit basis used by the other cost inputs.`,
    minutes: `Time ${label.toLowerCase()} across representative normal work and separate setup, exceptions, and breaks unless the definition includes them.`,
    hours: `Use scheduled ${label.toLowerCase()} for the same shift boundary as the worker and utilization inputs.`,
    seconds: `Observe several cycles for ${label.toLowerCase()}, then use a representative pace rather than the single fastest cycle.`,
    weight: `Weigh ${label.toLowerCase()} on a suitable scale and use the same weight unit for every weight field.`,
    "weight-any": `Weigh ${label.toLowerCase()} on a suitable scale and use one weight unit for both trial variants.`,
    "generic-unit": `Measure ${label.toLowerCase()} with the same unit and package state as its recorded or observed counterpart.`,
    density: `Use the current adhesive product density in grams per milliliter for ${label.toLowerCase()}; do not substitute water density.`,
    "mass-g": `Measure ${label.toLowerCase()} in grams on a suitable scale and preserve the sample boundary.`,
    "mass-kg": `Enter ${label.toLowerCase()} in kilograms from the equipment limit, level record, or container label.`,
    "mass-rate": `Enter ${label.toLowerCase()} in kilograms per hour from a current product/equipment source or representative observation.`,
    "flow-rate": `Use the controlled ${label.toLowerCase()} in grams per minute per active nozzle for this exact setup.`,
    "currency-hour": `Use the documented loaded or direct ${label.toLowerCase()} consistently; the calculator does not decide which accounting basis applies.`,
    divisor: `Obtain ${label.toLowerCase()} from the current official service, marketplace, or account method and match its unit system.`
  };
  const advice = guidance[type] || `Enter ${label.toLowerCase()} from the current pack specification or measured operating record.`;
  return advice;
}

const stripAfterPrefixTools = new Set(["master-carton-dimensions", "master-carton-weight", "carton-count", "case-pack", "carton-cube", "pallet-utilization"]);

function calculatorPage(tool) {
  const countFields = wholeCountFields[tool.slug] || {};
  if (Object.keys(countFields).length && !["carton-cube", "carton-count", "master-carton-weight", "master-carton-dimensions", "pallet-height", "cases-per-pallet", "pallet-utilization", "inner-pack-breakdown", "case-order-quantity"].includes(tool.slug)) tool.reviewed = "October 9, 2026";
  const file = `tools/${tool.slug}.html`;
  const title = tool.title;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: title, applicationCategory: "BusinessApplication", operatingSystem: "Any", url: pageUrl(file), description: tool.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE}/tools.html` },
        { "@type": "ListItem", position: 3, name: title, item: pageUrl(file) }
      ] }
    ]
  };
  const fields = tool.fields.map(([id, label, value, type]) => {
    const count = countFields[id];
    const constraints = count ? `inputmode="numeric" min="${count.allowZero ? 0 : 1}" max="${count.max}" step="1"`
      : 'inputmode="decimal" min="0" step="any"';
    return `<div class="field"><label for="${id}">${label}</label><div class="input-shell"><input id="${id}" name="${id}" type="number" ${constraints} value="${value}" required aria-describedby="${id}-unit"><span class="suffix" id="${id}-unit">${suffix(type)}</span></div></div>`;
  }).join("");
  const select = tool.select ? `<div class="field field-wide"><label for="${tool.select[0]}">${tool.select[1]}</label><select id="${tool.select[0]}" name="${tool.select[0]}">${tool.select[2].map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select></div>` : "";
  const countNote = Object.keys(countFields).length
    ? `Use whole counts for ${tool.fields.filter(([id]) => countFields[id]).map(([id, label]) => `${label.toLowerCase()} (${countFields[id].allowZero ? "0" : "1"}–${countFields[id].max.toLocaleString("en-US")})`).join(", ")}. Enter an explicit 0 where allowed; a blank is not a recorded count.` : "";
  const exampleNote = tool.exampleNote || countNote ? `<p class="manifest-note">${tool.exampleNote || countNote}</p>` : "";
  const related = tool.related.map((slug) => {
    const match = tools.find((item) => item.slug === slug);
    return `<li><a href="/tools/${slug}.html">${match.title}</a></li>`;
  }).join("");
  const content = toolContent[tool.slug];
  if (!content) throw new Error(`Missing content profile for ${tool.slug}`);
  const inputRows = tool.fields.map((field) => `<tr><th>${field[1]}</th><td>${content.fieldAdvice?.[field[0]] || fieldAdvice(tool, field)}</td></tr>`).join("");
  const calculationSteps = content.methodSteps || [];
  const calculationFlow = calculationSteps.length
    ? `<ol class="procedure-list">${calculationSteps.map((step) => `<li>${step}</li>`).join("")}</ol>`
    : "<p>The calculator keeps full precision and rounds only the displayed result.</p>";
  const workflowLinks = content.workflow.map((item) => `<li>${item}</li>`).join("");
  const nextAction = content.nextAction || (stripAfterPrefixTools.has(tool.slug) ? content.workflow[1].replace(/^After:\s*/, "") : "");
  const calculatorAssetVersion = tool.slug === "master-carton-weight" ? "20261029-weight-ceiling-2"
    : tool.slug === "pallet-height" ? "20261110-height-ceiling"
    : tool.slug === "carton-count" ? "20261023-carton-count"
    : tool.slug === "carton-cube" ? "20261130-cube-small-volume"
    : ["inner-pack-breakdown", "case-order-quantity"].includes(tool.slug) ? "20261222-pack-quantity"
    : ["cases-per-pallet", "pallet-utilization"].includes(tool.slug) ? "20261208-pallet-decimal-grid"
    : Object.keys(countFields).length ? "20261009-discrete-counts"
    : adhesiveTools.some(({ slug }) => slug === tool.slug)
    ? "20260827-adhesive"
    : tool.slug === "pallet-utilization" ? "20260824-pallet-pattern"
    : tool.slug === "master-carton-dimensions" ? "20261001-whole-layout"
    : tool.slug === "carton-count" ? "20261009-whole-cartons" : "20260802-quality";
  return `${head({ file, title, description: tool.description, schema })}${header("Tools")}
<main id="main">
  <header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: "Tools", href: "/tools.html" }, { label: title }])}<p class="dispatch-meta"><span>${toolOperations[tool.slug].category}</span><span>Calculation utility</span></p><h1>${title}</h1><p class="lede">${tool.description}</p></div></header>
  <section class="calculator-console"><div class="page-shell">
    <div class="manifest-panel"><div class="manifest-header"><span>Shipment input manifest</span><span>Required fields / visible units</span></div>
      <form class="calculator-form" data-calculator="${tool.slug}" novalidate><div class="manifest-grid">${unitOptions(tool)}${fields}${select}</div>${exampleNote}<div class="form-actions"><button class="button button-primary" type="submit">Calculate</button><button class="button button-quiet" type="reset">Reset</button></div><p class="form-error" data-error role="alert" aria-live="polite"></p></form>
    </div>
    <section class="output-strip" data-result data-state="idle" tabindex="-1" aria-live="polite"><div class="output-header"><span>Dispatch summary</span><span>Planning estimate</span></div><div class="output-body"><div><p class="output-kicker">Primary output</p><p class="output-primary" data-result-primary>Enter your package details to begin.</p></div><dl class="output-values" data-result-values></dl></div></section>
  </div></section>
  <section class="article-zone"><div class="page-shell article-shell"><article class="article-body">
    <nav class="document-toc" aria-label="On this page"><strong>On this page</strong><ul><li><a href="#solves">What it solves</a></li><li><a href="#inputs">Choose the inputs</a></li><li><a href="#method">Calculation method</a></li><li><a href="#example">Worked example</a></li><li><a href="#interpretation">Interpretation</a></li><li><a href="#mistakes">Common mistakes</a></li><li><a href="#limits">Assumptions and limitations</a></li><li><a href="#workflow">Related workflow</a></li></ul></nav>
    <h2 id="solves">What this calculator solves</h2><p>${content.solves}</p>
    <h2 id="inputs">How to choose the inputs</h2><p>${content.inputs}</p><table class="content-table calculator-input-table"><thead><tr><th>Input</th><th>How to prepare it</th></tr></thead><tbody>${inputRows}</tbody></table>
    <h2 id="method">How the calculation works</h2><div class="formula">${tool.formula}</div>${calculationFlow}
    <h2 id="example">Worked example</h2><div class="example-block"><p>${tool.example}</p>${nextAction ? `<p><strong>Next action:</strong> ${nextAction}</p>` : ""}</div>
    <h2 id="interpretation">How to interpret the result</h2><p>${content.decision}</p>
    <h2 id="mistakes">Common mistakes</h2><ul class="check-list">${content.mistakes.map((mistake) => `<li>${mistake}</li>`).join("")}</ul>
    <h2 id="limits">Assumptions and limitations</h2><p>${content.limits}</p>
    <div class="caution">${content.caution || "<strong>Planning estimate only:</strong> confirm the result with a real test pack before you buy, price, or ship."}</div>
    <h2 id="workflow">Related workflow</h2><ol class="procedure-list">${workflowLinks}</ol><ul class="related-register">${related}<li><a href="${tool.doc}">Related guide or reference</a></li>${qualityTools.some(({ slug }) => slug === tool.slug) ? '<li><a href="/quality.html">Quality &amp; damage control cluster</a></li>' : ""}<li><a href="/tools.html">All calculators</a></li></ul>
    <p class="meta-line">Last reviewed: ${tool.reviewed || REVIEWED}</p>
  </article></div></section>
</main><script src="/assets/calculators.js?v=${calculatorAssetVersion}" defer></script>${footer()}`;
}

const workflowContent = {
  "pack-instruction-readiness": {
    solves: "Use this checker before a new or revised pack instruction enters a physical trial. It looks for the operating fields that make a method identifiable and executable: product scope, instruction identity, revision, date, materials, ordered steps, closure, label placement, verification, exception handling, and ownership. It does not judge whether those choices protect the product or satisfy an outside standard. Its job is narrower: expose blank sections and a sequence that is too short to describe preparation, packing, and closeout.",
    inputs: "Use the same identifiers that will appear on the controlled draft. Name materials with quantity or operating range rather than writing only a material family. Count distinct observable steps, including preparation and final verification where those actions are part of the method. Write an exception action that tells an operator where to hold or record work and who owns the response. The checker reads what you enter in the browser and does not save the record.",
    method: "The tool checks eleven named text fields plus the ordered-step count. A blank required field becomes one gap. A supplied step count must be a whole number from zero through fifty; fewer than three steps creates a sequence gap. Duplicate gap labels are removed, and the summary reports sections checked, recorded steps, and open gaps. No score, pass rate, AQL rule, or certification threshold is applied.",
    example: "Instruction PK-014 Rev B has a container, materials, six steps, closure, label location, verification point, and owner, but its exception action is blank. The checker reports one release gap and names that field. The owner can define what happens when the carton, closure, or label does not match the written method, then rerun the check before the physical trial.",
    interpretation: "A gap result means the draft is not complete enough for the limited record-readiness boundary used here. Close every listed field at its source. A zero-gap result means only that the minimum fields are present; it is a prompt to build and inspect the real pack, record trial deviations, and obtain the operation’s required review before release.",
    mistakes: ["Treating zero gaps as evidence of package performance.", "Counting vague headings instead of observable ordered actions.", "Naming a material without quantity, range, or issue identity.", "Writing an exception note with no responsible role or next action."],
    limits: "This checker cannot inspect drawings, photographs, product hazards, label data, material specifications, operator comprehension, carrier rules, or the physical pack. It does not know whether a field is accurate merely because it contains text. Keep personal customer data out of reusable instructions and use current governing sources for product, facility, marketplace, carrier, and regulatory requirements."
  },
  "pack-instruction-builder": {
    solves: "Use the builder to turn a physically demonstrated pack method into a consistent operator-facing draft. It keeps reusable method data together: SKU or family, instruction ID, revision, container, materials, ordered actions, closure, label placement, verification, exceptions, and notes. The generated sheet is not a packing slip and does not contain an order’s customer details. It is a printable draft that a responsible owner can compare with the real product and materials before issuing it through the operation’s own control process.",
    inputs: "Begin with one method boundary. If gift, channel, item-count, or promotion conditions change the method, create or reference a separate controlled variant rather than hiding alternatives inside ambiguous prose. Enter at least three and no more than eight ordered steps. Use short action-first language and name the object being handled. Identify materials with usable quantities or ranges, describe the exact closure pattern and label surface, and state what is observed or measured at verification.",
    method: "The browser validates the required identifiers and operating fields, removes empty optional steps, and preserves the entered step order. It then escapes user text before assembling a printable record. The builder reports the number of steps, named container, and draft status. It does not look up a SKU, assign a revision automatically, import order data, store the output, approve materials, or decide whether the physical method is suitable.",
    example: "A seller enters SKU CND-01, instruction PK-014, revision B, a 200 × 150 × 120 mm carton, the named pad and paper quantities, six ordered actions, an H-seal, a top-face label location, a shake-and-visual verification, and a hold-and-escalate exception. The output places those items on one sheet for a production-like trial and owner review.",
    interpretation: "Read the output alongside the actual pack from start to finish. Each material should be available under the written identity, each action should be observable in order, and the closure, label, and verification instructions should match the finished package. Record trial deviations outside the standard method. If the method changes, issue the next revision rather than editing the old record without traceability.",
    mistakes: ["Copying shipment contents into the reusable pack method.", "Combining several product variants under one unclear instruction.", "Using unmeasured words such as enough or securely with no operating detail.", "Releasing the generated draft without a representative physical trial."],
    limits: "The builder provides formatting and required-field validation only. It cannot confirm packaging performance, product compatibility, safe handling, barcode readability, carrier acceptance, or legal compliance. Printing a sheet does not make it controlled or approved. Apply the appropriate review, revision, retention, and training process for the operation, and reverify when the product, material, route, or requirement changes."
  },
  "pack-variant-routing": {
    solves: "Use the routing planner when an observable order attribute selects a different controlled pack instruction. Typical conditions may include a gift flag, channel code, promotion tag, item-count band, or an approved product variant. The tool orders rules by user-entered priority, identifies the narrow case where identical written conditions point to different instructions, and provides a default route. It replaces an informal operator choice with a reviewable draft matrix; it does not connect to an order system.",
    inputs: "Enter the product or order family, one controlled default instruction, and at least one condition-to-instruction rule. Write conditions using the exact data an operator or system can observe. Give lower priority numbers to rules that must be evaluated first. If two conditions can both be true, describe the intended combined condition or confirm through the responsible process which rule wins. The optional action field can name a handling note or record requirement after the route is selected.",
    method: "The planner ignores fully blank rows, requires both a condition and route for every active row, and accepts whole-number priorities from one through ninety-nine. Active rows are sorted from the lowest priority number upward. Conditions are compared without letter-case differences; when the same condition names different instructions, a conflict is listed. The tool does not infer overlap between differently worded conditions and cannot inspect live order attributes.",
    example: "A standard candle order defaults to PK-014 Rev B. Priority 10 sends orders tagged GIFT to PK-014-G Rev A, while priority 20 sends a three-unit bundle to PK-014-3 Rev C. The generated matrix shows the evaluation order and fallback. If another GIFT row points to PK-014-X, the output identifies the duplicate-condition conflict for resolution.",
    interpretation: "Resolve every reported conflict before the sheet reaches an operator. Then test normal orders, each individual condition, combinations of conditions, and an order with no listed condition. Confirm the source data uses the exact terminology in the sheet and that every referenced instruction is current. Retain who approved the routing logic and when it becomes effective.",
    mistakes: ["Using conditions that cannot be seen in the order record.", "Assuming different wording prevents two rules from overlapping.", "Leaving no controlled default instruction.", "Pointing a rule to a superseded or unverified method."],
    limits: "This lightweight checker finds only exact duplicate-condition conflicts. It cannot parse Boolean logic, query inventory, read orders, check instruction status, or authorize an exception. User-entered priority is planning data, not an automated routing guarantee. Review privacy, product, channel, marketplace, facility, and regulatory constraints before applying any route."
  },
  "pack-job-traveler": {
    solves: "Use the traveler generator after a reusable instruction and any variant routing have been reviewed for the intended work. It creates a batch-specific execution record linking job number, SKU, instruction revision, planned quantity, station, operator, material identifiers, user-set checkpoints, and closeout fields. The traveler helps keep one production run traceable without copying customer personal data or rewriting the master method for every batch.",
    inputs: "Enter a unique job or batch number and the exact instruction ID and revision intended for the run. Planned quantity and checkpoint interval must be positive whole numbers, and the interval cannot exceed the job quantity. Choose an interval from the operation’s own risk and review process; the tool supplies no industry average. Add material or lot identities only when those fields belong in the operating record, and avoid sensitive customer information.",
    method: "The generator validates the required identifiers and numeric bounds. It creates checkpoints at each complete interval and always adds the final planned quantity when it is not already an interval point. To keep a printable page and the browser responsive, more than two hundred checkpoint rows are rejected. Optional station, operator, date, and material identities receive blank write-in lines when omitted. No job is scheduled, stored, or approved.",
    example: "Job JOB-082 releases 180 units of CND-01 under PK-014 Rev B with checks every 45 units. The traveler creates rows at 45, 90, 135, and 180, plus material-issue and closeout areas. If the closure lot changes after unit 90, the operator can record an exception reference rather than silently treating the substitution as part of the standard method.",
    interpretation: "Before work begins, verify the traveler points to the current controlled instruction and that issued materials match the intended record. During the run, use each checkpoint according to the operation’s defined observation method. At closeout, reconcile completed, reworked, or scrapped quantity and route open exceptions to the named owner. Preserve the traveler under the operation’s retention practice.",
    mistakes: ["Issuing a traveler before the instruction revision is confirmed.", "Selecting a checkpoint interval because it looks typical rather than from a documented process.", "Recording material changes without an exception reference.", "Calling a completed traveler proof that the package prevents damage."],
    limits: "The generated sheet does not reserve inventory, control a line, verify signatures, provide an electronic audit trail, or certify product and package quality. Browser print behavior varies, and the page holds no saved copy after navigation. Confirm current instructions, safe handling, record retention, privacy, and applicable customer or regulatory requirements through responsible systems and owners."
  }
};

function workflowTextField(id, label, value = "", options = {}) {
  const wide = options.wide ? " field-wide" : "";
  return `<div class="field${wide}"><label for="${id}">${label}</label><div class="input-shell"><input id="${id}" name="${options.name || id}" type="${options.type || "text"}" value="${value}"${options.required === false ? "" : " required"}${options.inputmode ? ` inputmode="${options.inputmode}"` : ""}${options.min ? ` min="${options.min}"` : ""}${options.max ? ` max="${options.max}"` : ""}${options.step ? ` step="${options.step}"` : ""}></div></div>`;
}

function workflowTextarea(id, label, value = "") {
  return `<div class="field field-wide"><label for="${id}">${label}</label><textarea id="${id}" name="${id}" rows="3">${value}</textarea></div>`;
}

function workflowForm(slug) {
  if (slug === "pack-instruction-readiness") return `${workflowTextField("sku", "SKU or product family")}${workflowTextField("instructionId", "Instruction ID")}${workflowTextField("revision", "Revision")}${workflowTextField("effectiveDate", "Effective date", "", { type: "date" })}${workflowTextField("container", "Container identification")}${workflowTextarea("materials", "Materials with quantities or ranges")}${workflowTextField("stepCount", "Number of ordered pack steps", "", { type: "number", inputmode: "numeric", min: "0", max: "50", step: "1" })}${workflowTextField("closure", "Closure method")}${workflowTextField("labelPlacement", "Label placement")}${workflowTextarea("verification", "Verification point")}${workflowTextarea("exceptionAction", "Exception action and owner")}${workflowTextField("owner", "Record owner")}`;
  if (slug === "pack-instruction-builder") return `${workflowTextField("sku", "SKU or product family", "CND-01")}${workflowTextField("instructionId", "Instruction ID", "PK-014")}${workflowTextField("revision", "Revision", "B")}${workflowTextField("effectiveDate", "Effective date", "", { type: "date", required: false })}${workflowTextField("owner", "Record owner", "Packing operations", { required: false })}${workflowTextField("container", "Container", "200 × 150 × 120 mm carton")}${workflowTextarea("materials", "Materials and quantities", "1 carton; 1 base pad; 2 paper bundles; 1 label")}${[1,2,3,4,5,6].map((number) => workflowTextField(`step${number}`, `Pack step ${number}`, ["Inspect product and carton.", "Place base pad in carton.", "Wrap product and center it.", "Add paper to limit movement.", "Close carton using the specified seal.", "Apply label and complete verification."][number - 1], { name: "step", wide: true, required: number <= 3 })).join("")}${workflowTextField("closure", "Closure method", "H-seal with specified tape")}${workflowTextField("labelPlacement", "Label placement", "Largest top face; clear of seams")}${workflowTextarea("verification", "Verification point", "Confirm product identity, limited movement, complete seal, and readable unobstructed label.")}${workflowTextarea("exceptionAction", "Exception action", "Hold the pack, record the deviation, and notify the instruction owner.")}${workflowTextarea("notes", "Operating notes", "")}`;
  if (slug === "pack-variant-routing") return `${workflowTextField("family", "Product or order family", "Candle orders", { required: false })}${workflowTextField("baseRoute", "Default pack instruction", "PK-014 Rev B")}<div class="field field-wide"><div class="routing-editor"><div class="routing-editor-head"><span>Priority</span><span>Observable condition</span><span>Pack instruction</span><span>Operator action</span></div>${[1,2,3,4].map((number) => `<div class="routing-editor-row">${workflowTextField(`priority${number}`, `Rule ${number} priority`, number <= 2 ? String(number * 10) : "", { type: "number", inputmode: "numeric", min: "1", max: "99", step: "1", required: false })}${workflowTextField(`condition${number}`, `Rule ${number} condition`, number === 1 ? "Order tag is GIFT" : number === 2 ? "Item count is 3" : "", { required: false })}${workflowTextField(`route${number}`, `Rule ${number} instruction`, number === 1 ? "PK-014-G Rev A" : number === 2 ? "PK-014-3 Rev C" : "", { required: false })}${workflowTextField(`action${number}`, `Rule ${number} action`, "", { required: false })}</div>`).join("")}</div></div>`;
  return `${workflowTextField("jobNumber", "Job or batch number", "JOB-082")}${workflowTextField("instructionId", "Instruction ID", "PK-014")}${workflowTextField("revision", "Revision", "B")}${workflowTextField("sku", "SKU or product family", "CND-01")}${workflowTextField("quantity", "Planned quantity", "180", { type: "number", inputmode: "numeric", min: "1", max: "1000000", step: "1" })}${workflowTextField("interval", "Checkpoint interval", "45", { type: "number", inputmode: "numeric", min: "1", max: "1000000", step: "1" })}${workflowTextField("station", "Station", "", { required: false })}${workflowTextField("operator", "Operator", "", { required: false })}${workflowTextField("date", "Planned date", "", { type: "date", required: false })}${workflowTextField("containerLot", "Container / lot", "", { required: false })}${workflowTextField("protectionLot", "Protection / lot", "", { required: false })}${workflowTextField("closureLot", "Closure / lot", "", { required: false })}${workflowTextField("labelLot", "Labels or inserts / lot", "", { required: false })}`;
}

function workflowToolPage(tool) {
  const file = `tools/${tool.slug}.html`;
  const content = workflowContent[tool.slug];
  const title = tool.title;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: title, applicationCategory: "BusinessApplication", operatingSystem: "Any", url: pageUrl(file), description: tool.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE}/tools.html` }, { "@type": "ListItem", position: 3, name: title, item: pageUrl(file) }] }
  ] };
  return `${head({ file, title, description: tool.description, schema })}${header("Tools")}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: "Tools", href: "/tools.html" }, { label: "Pack instructions", href: "/pack-instructions.html" }, { label: title }])}<p class="dispatch-meta"><span>Pack instruction workflow</span><span>${tool.type}</span><span>Browser-only record</span></p><h1>${title}</h1><p class="lede">${tool.description}</p></div></header>
<section class="calculator-console workflow-console"><div class="page-shell"><div class="manifest-panel"><div class="manifest-header"><span>Workflow input record</span><span>User-entered operating data</span></div><form class="calculator-form workflow-form" data-workflow-tool="${tool.slug}" novalidate><div class="manifest-grid">${workflowForm(tool.slug)}</div><div class="form-actions"><button class="button button-primary" type="submit">${tool.slug === "pack-instruction-readiness" ? "Check readiness" : "Generate record"}</button><button class="button button-quiet" type="reset">Reset</button><button class="button button-quiet" type="button" data-print-workflow>Print generated record</button></div><p class="form-error" data-error role="alert" aria-live="polite"></p></form></div><section class="output-strip workflow-result" data-result data-state="idle" tabindex="-1" aria-live="polite"><div class="output-header"><span>Workflow summary</span><span>Planning record — not approval</span></div><div class="output-body"><div><p class="output-kicker">Primary output</p><p class="output-primary" data-result-primary>Enter the workflow details to begin.</p></div><dl class="output-values" data-result-values></dl></div><div class="workflow-output" data-workflow-output></div></section></div></section>
<section class="article-zone"><div class="page-shell article-shell"><article class="article-body"><nav class="document-toc" aria-label="On this page"><strong>On this page</strong><ul><li><a href="#solves">What it solves</a></li><li><a href="#inputs">Choose the inputs</a></li><li><a href="#method">How it works</a></li><li><a href="#example">Worked example</a></li><li><a href="#interpretation">Interpretation</a></li><li><a href="#mistakes">Common mistakes</a></li><li><a href="#limits">Assumptions and limitations</a></li><li><a href="#workflow">Related workflow</a></li></ul></nav><h2 id="solves">What this workflow tool solves</h2><p>${content.solves}</p><h2 id="inputs">How to choose the inputs</h2><p>${content.inputs}</p><h2 id="method">How the workflow logic works</h2><p>${content.method}</p><h2 id="example">Worked example</h2><div class="example-block"><p>${content.example}</p></div><h2 id="interpretation">How to interpret the output</h2><p>${content.interpretation}</p><h2 id="mistakes">Common mistakes</h2><ul class="check-list">${content.mistakes.map((item) => `<li>${item}</li>`).join("")}</ul><h2 id="limits">Assumptions and limitations</h2><p>${content.limits}</p><div class="caution"><strong>${title} planning boundary:</strong> this output does not certify, approve, guarantee, or diagnose packaging performance; verify the physical pack and apply the responsible operation’s current requirements before releasing this ${tool.type.toLowerCase()} record.</div><h2 id="workflow">Related workflow</h2><ol class="procedure-list"><li>For ${title}, begin at the <a href="/pack-instructions.html">Pack Instruction &amp; Job Release hub</a> and keep its reusable-method data separate from batch execution.</li><li>Use <a href="/guides/writing-pack-instructions.html">How to Write and Release Pack Instructions</a> to prepare, trial, route, and close the record.</li><li>Check field meanings in <a href="/reference/pack-instruction-record-fields.html">Pack Instruction and Job Record Fields</a> before release.</li></ol><ul class="related-register"><li><a href="/pack-instructions.html">Pack instruction workflow</a></li><li><a href="/guides/writing-pack-instructions.html">Related guide</a></li><li><a href="/reference/pack-instruction-record-fields.html">Related reference</a></li><li><a href="/tools.html">All tools</a></li></ul><p class="meta-line">Last reviewed: August 13, 2026</p></article></div></section></main><script src="/assets/workflow-tools.js?v=20260813-pack-instructions" defer></script>${footer()}`;
}

function indexPage(kind, items) {
  const isTools = kind === "Tools";
  const file = `${kind.toLowerCase()}.html`;
  const title = isTools ? "Packaging Calculators & Workflow Tools" : kind === "Guides" ? "Packaging Guides" : "Packaging Reference";
  const description = isTools ? `Browse ${tools.length} calculators and ${workflowTools.length} workflow tools for package fit, materials, cost, labor, load planning, adhesive application, quality records, pack instructions, and four film-test worksheets.` : kind === "Guides" ? `Read ${guides.length} practical guides for repeatable packaging and dispatch work.` : `Use ${references.length} detailed reference records for packaging terms, units, materials, costs, cartons, and pallet loads.`;
  return `${head({ file, title, description, schema: websiteSchema(file, title, description) })}${header(kind)}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: kind }])}<p class="dispatch-meta"><span>${isTools ? "Operations register" : "Controlled documents"}</span><span>${isTools ? items.length + workflowTools.length + filmTests.length : items.length} active records</span></p><h1>${title}</h1><p class="lede">${description}</p></div></header>
<section class="content-section"><div class="page-shell">${isTools ? `<div class="section-title"><span class="section-code">Calculators / ${tools.length}</span><h2>Calculation register</h2><p>Enter measured or documented values to calculate one defined packaging output.</p></div>${operationsTable(items)}<div class="section-title tools-subsection"><span class="section-code">Workflow tools / ${workflowTools.length}</span><h2>Record and release workflows</h2><p>Check, organize, and generate operating records without accounts or stored input.</p></div>${workflowOperationsTable()}<div class="button-row"><a class="button button-primary" href="/adhesive.html">Open adhesive application cluster</a><a class="button button-quiet" href="/quality.html">Open quality &amp; damage control cluster</a><a class="button button-quiet" href="/pack-instructions.html">Open pack instruction cluster</a></div><div class="section-title tools-subsection"><span class="section-code">Film tests / ${filmTests.length}</span><h2>Film and seal test worksheets</h2><p>Review measured results in the <a href="/film-testing.html">film and seal test workflow</a>.</p></div>${filmTestUi().register()}` : documentTable(items, kind)}</div></section></main>${footer()}`;
}

const guideReferences = {
  "box-vs-poly-mailer": "/reference/common-packaging-materials.html",
  "how-to-choose-void-fill": "/reference/void-fill-yield-factors.html",
  "packing-station-workflow": "/reference/packaging-cost-components.html",
  "packaging-inventory-basics": "/reference/packaging-cost-components.html",
  "tape-types-and-seal-patterns": "/reference/box-style-and-closure-glossary.html",
  "packaging-cost-reduction-checklist": "/reference/packaging-cost-components.html",
  "master-carton-planning": "/reference/master-carton-terms.html",
  "pallet-planning-basics": "/reference/pallet-and-unit-load-terms.html",
  "packaging-trial-and-damage-review": "/reference/packaging-quality-metrics.html",
  "writing-pack-instructions": "/reference/pack-instruction-record-fields.html"
};
const referenceGuides = {
  "packaging-unit-conversion": "/guides/how-to-measure-a-box.html",
  "packaging-cost-components": "/guides/packaging-cost-reduction-checklist.html",
  "box-style-and-closure-glossary": "/guides/tape-types-and-seal-patterns.html",
  "void-fill-yield-factors": "/guides/how-to-choose-void-fill.html",
  "master-carton-terms": "/guides/master-carton-planning.html",
  "pallet-and-unit-load-terms": "/guides/pallet-planning-basics.html",
  "packaging-quality-metrics": "/guides/packaging-trial-and-damage-review.html",
  "pack-instruction-record-fields": "/guides/writing-pack-instructions.html"
};

const referenceTools = {
  "master-carton-terms": "/tools/master-carton-dimensions.html",
  "packaging-quality-metrics": "/tools/shipping-damage-rate.html",
  "pack-instruction-record-fields": "/tools/pack-instruction-builder.html"
};

function guideSectionNote(item, detail, heading, index) {
  return detail.sectionNotes?.[index] || `In ${item.title}, document the ${heading.toLowerCase()} choice, its measured basis, and any exception that changes the standard procedure.`;
}

function guideEvidence(item, detail) {
  if (detail.evidence) return detail.evidence.map((paragraph) => `<p>${paragraph}</p>`).join("");
  return `<p>The ${item.title} record should connect the initial requirement—${detail.prepare[0].replace(/\.$/, "").toLowerCase()}—to the released evidence that ${detail.closeout[0].replace(/\.$/, "").toLowerCase()}. Keep the ${item.title} inputs, sample identification, material or equipment revision, date, operator or reviewer role, and exception decision together so a later result can be compared on the same basis.</p><p>Reopen ${item.title} when ${detail.mistakes[0].replace(/\.$/, "").toLowerCase()} is observed, when the product or packaging specification changes, or when damage, rework, time, or consumption moves outside the accepted range. The ${item.title} owner should compare the new condition with the working scenario, repeat the relevant physical check, and issue a revised instruction rather than silently changing an input.</p><p>For periodic review, sample normal work as well as known exceptions. Confirm that the response to “${detail.decisions[0][0]}” still follows the recorded action: ${detail.decisions[0][1]} Retain the ${item.title} evidence long enough to explain inventory settings, cost changes, and any customer or carrier inquiry tied to the pack method.</p>`;
}

function referenceMaintenance(item, detail) {
  if (detail.maintenance) return detail.maintenance.map((paragraph) => `<p>${paragraph}</p>`).join("");
  return `<p>A working ${item.title} record should identify the source document or measurement, unit and scope, effective date, reviewer role, and the calculator or pack instruction that consumes the value. Start by ${detail.use[0].replace(/\.$/, "").toLowerCase()}, then preserve the unrounded or source value before any operational rounding or simplification.</p><p>Do not treat the glossary entry “${item.rows[0][0]}” as self-approving data. Link the ${item.title} entry to the applicable drawing, supplier specification, official method, measured sample, or controlled procedure. When ${detail.cautions[0].replace(/\.$/, "").toLowerCase()} becomes relevant, mark the old record superseded, update linked calculations, and recheck downstream fit, cost, inventory, or handling decisions.</p><p>The ${item.title} applied example shows the minimum audit trail: original inputs, intermediate relationship, displayed result, and the action it supports. A periodic ${item.title} review should also verify that the distinction between “${detail.differences[0][0]}” and its paired operating meaning remains clear to people entering data.</p>`;
}

function applyArticleOverrides(body, item, kind, guideDetail, referenceDetail) {
  let updated = body;
  if (kind === "Guides" && guideDetail.sectionNotes) {
    item.sections.forEach(([heading], index) => {
      const generic = `<p>In ${item.title}, document the ${heading.toLowerCase()} choice, its measured basis, and any exception that changes the standard procedure.</p>`;
      updated = updated.replace(generic, `<p>${guideSectionNote(item, guideDetail, heading, index)}</p>`);
    });
    updated = updated.replace(
      `<p>Close ${item.title} only after its physical result, controlled instruction, and recorded measurements agree with the decision criteria above.</p>`,
      `<p>${guideDetail.closeoutIntro}</p>`
    );
    updated = updated.replace(
      /<h2 id="evidence">[\s\S]*?<h2 id="checklist">/,
      `<h2 id="evidence">Evidence, ownership, and review triggers</h2>${guideEvidence(item, guideDetail)}<h2 id="checklist">`
    );
    updated = updated.replace(
      `<div class="caution"><strong>${item.title} planning note:</strong> validate the ${item.title} method with the actual product, materials, handling path, and current shipping requirements.</div>`,
      `<div class="caution"><strong>Prototype verification:</strong> ${guideDetail.note}</div>`
    );
  }
  if (kind === "Guides" && !guideDetail.sectionNotes) {
    // Default guides: drop generated filler that only repeats the title and headings.
    item.sections.forEach(([heading]) => {
      updated = updated.replace(`<p>In ${item.title}, document the ${heading.toLowerCase()} choice, its measured basis, and any exception that changes the standard procedure.</p>`, "");
    });
    updated = updated.replace(
      `<p>Close ${item.title} only after its physical result, controlled instruction, and recorded measurements agree with the decision criteria above.</p>`,
      ""
    );
    if (!guideDetail.evidence) {
      updated = updated.replace('<li><a href="#evidence">Evidence and review</a></li>', "");
      updated = updated.replace(/<h2 id="evidence">[\s\S]*?(?=<h2 id="checklist">)/, "");
    }
    updated = updated.replace(
      `<div class="caution"><strong>${item.title} planning note:</strong> validate the ${item.title} method with the actual product, materials, handling path, and current shipping requirements.</div>`,
      '<div class="caution"><strong>Test first:</strong> try this method on your real product before you adopt it.</div>'
    );
  }
  if (kind === "Reference" && !referenceDetail.maintenance) {
    // Default references: the generic maintenance block was title-substituted filler with broken grammar.
    updated = updated.replace('<li><a href="#maintenance">Record and maintenance</a></li>', "");
    updated = updated.replace(/<h2 id="maintenance">[\s\S]*?(?=<h2 id="verification">)/, "");
    updated = updated.replace(
      `<div class="caution"><strong>${item.title} reference note:</strong> recheck every changing ${item.title} value in the current supplier, carrier, marketplace, facility, or regulatory source before operational use.</div>`,
      '<div class="caution"><strong>Check the source:</strong> confirm changing values with the current supplier, carrier, or official document.</div>'
    );
  }
  if (kind === "Reference" && referenceDetail.maintenance) {
    updated = updated.replace(
      /<h2 id="maintenance">[\s\S]*?<h2 id="verification">/,
      `<h2 id="maintenance">Record structure and maintenance</h2>${referenceMaintenance(item, referenceDetail)}<h2 id="verification">`
    );
    updated = updated.replace(
      `<div class="caution"><strong>${item.title} reference note:</strong> recheck every changing ${item.title} value in the current supplier, carrier, marketplace, facility, or regulatory source before operational use.</div>`,
      `<div class="caution"><strong>Record note:</strong> ${referenceDetail.note}</div>`
    );
  }
  return updated;
}

function articlePage(item, kind) {
  const folder = kind.toLowerCase();
  const file = `${folder}/${item.slug}.html`;
  const title = item.title;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: title, description: item.description, datePublished: "2026-07-26", dateModified: item.modified || (item.reviewed ? "2026-08-02" : "2026-07-26"), mainEntityOfPage: pageUrl(file), author: { "@type": "Organization", name: "Pack Prep Tools" }, publisher: { "@type": "Organization", name: "Pack Prep Tools" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: kind, item: `${SITE}/${folder}.html` },
        { "@type": "ListItem", position: 3, name: title, item: pageUrl(file) }
      ] }
    ]
  };
  const guideDetail = kind === "Guides" ? guideDepth[item.slug] : null;
  if (kind === "Guides" && !guideDetail) throw new Error(`Missing guide depth for ${item.slug}`);
  const referenceDetail = kind === "Reference" ? referenceDepth[item.slug] : null;
  if (kind === "Reference" && !referenceDetail) throw new Error(`Missing reference depth for ${item.slug}`);
  const body = kind === "Guides"
    ? `<p class="lede">${item.intro}</p><nav class="document-toc" aria-label="On this page"><strong>On this page</strong><ul><li><a href="#prepare">Prepare the record</a></li>${item.sections.map(([heading], index) => `<li><a href="#section-${index + 1}">${heading}</a></li>`).join("")}<li><a href="#scenario">Working scenario</a></li><li><a href="#decisions">Decision guide</a></li><li><a href="#mistakes">Common mistakes</a></li><li><a href="#closeout">Close-out</a></li><li><a href="#evidence">Evidence and review</a></li><li><a href="#checklist">Checklist</a></li></ul></nav><h2 id="prepare">Prepare the operating record</h2><ol class="procedure-list">${guideDetail.prepare.map((step) => `<li>${step}</li>`).join("")}</ol>${item.sections.map(([heading, text], index) => `<h2 id="section-${index + 1}">${heading}</h2><p>${text}</p><p>In ${item.title}, document the ${heading.toLowerCase()} choice, its measured basis, and any exception that changes the standard procedure.</p>`).join("")}<h2 id="scenario">Working scenario</h2><div class="example-block"><p>${guideDetail.scenario}</p></div><h2 id="decisions">Decision guide</h2><table class="content-table${["packaging-trial-and-damage-review", "packaging-hot-melt-setup"].includes(item.slug) ? " decision-guide-table" : item.slug === "writing-pack-instructions" ? " workflow-record-table" : ""}"><thead><tr><th>Observation</th><th>Operational response</th></tr></thead><tbody>${guideDetail.decisions.map(([signal, action]) => `<tr><th>${signal}</th><td>${action}</td></tr>`).join("")}</tbody></table><h2 id="mistakes">Common mistakes</h2><ul class="check-list">${guideDetail.mistakes.map((mistake) => `<li>${mistake}</li>`).join("")}</ul><h2 id="closeout">Complete and verify the work</h2><p>Close ${item.title} only after its physical result, controlled instruction, and recorded measurements agree with the decision criteria above.</p><ul class="check-list">${guideDetail.closeout.map((check) => `<li>${check}</li>`).join("")}</ul><h2 id="evidence">Evidence, ownership, and review triggers</h2><p>The ${item.title} record should connect the initial requirement—${guideDetail.prepare[0].replace(/\.$/, "").toLowerCase()}—to the released evidence that ${guideDetail.closeout[0].replace(/\.$/, "").toLowerCase()}. Keep the ${item.title} inputs, sample identification, material or equipment revision, date, operator or reviewer role, and exception decision together so a later result can be compared on the same basis.</p><p>Reopen ${item.title} when ${guideDetail.mistakes[0].replace(/\.$/, "").toLowerCase()} is observed, when the product or packaging specification changes, or when damage, rework, time, or consumption moves outside the accepted range. The ${item.title} owner should compare the new condition with the working scenario, repeat the relevant physical check, and issue a revised instruction rather than silently changing an input.</p><p>For periodic review, sample normal work as well as known exceptions. Confirm that the response to “${guideDetail.decisions[0][0]}” still follows the recorded action: ${guideDetail.decisions[0][1]} Retain the ${item.title} evidence long enough to explain inventory settings, cost changes, and any customer or carrier inquiry tied to the pack method.</p><h2 id="checklist">Dispatch checklist</h2><ul>${item.checklist.map((x) => `<li>${x}</li>`).join("")}</ul><div class="caution"><strong>${item.title} planning note:</strong> validate the ${item.title} method with the actual product, materials, handling path, and current shipping requirements.</div>`
    : `<p class="lede">${item.intro}</p><nav class="document-toc" aria-label="On this page"><strong>On this page</strong><ul><li><a href="#overview">Operational meaning</a></li><li><a href="#definitions">Definitions</a></li><li><a href="#example">Applied example</a></li><li><a href="#differences">Key distinctions</a></li><li><a href="#use">How to use this reference</a></li><li><a href="#maintenance">Record and maintenance</a></li><li><a href="#verification">Verification cautions</a></li></ul></nav><h2 id="overview">Operational meaning</h2><p>${referenceDetail.overview}</p><h2 id="definitions">Definitions and operating notes</h2><dl class="reference-ledger">${item.rows.map(([term, text]) => `<div><dt>${term}</dt><dd>${text}</dd></div>`).join("")}</dl><h2 id="example">Applied example</h2><div class="example-block"><p>${referenceDetail.example}</p></div><h2 id="differences">Key distinctions</h2><table class="content-table${["pack-instruction-record-fields", "hot-melt-adhesive-planning-terms"].includes(item.slug) ? " workflow-record-table" : ""}"><thead><tr><th>Term or question</th><th>Operational distinction</th></tr></thead><tbody>${referenceDetail.differences.map(([term, text]) => `<tr><th>${term}</th><td>${text}</td></tr>`).join("")}</tbody></table><h2 id="use">How to use this reference</h2><ol class="procedure-list">${referenceDetail.use.map((step) => `<li>${step}</li>`).join("")}</ol><h2 id="maintenance">Record structure and maintenance</h2><p>A working ${item.title} record should identify the source document or measurement, unit and scope, effective date, reviewer role, and the calculator or pack instruction that consumes the value. Start by ${referenceDetail.use[0].replace(/\.$/, "").toLowerCase()}, then preserve the unrounded or source value before any operational rounding or simplification.</p><p>Do not treat the glossary entry “${item.rows[0][0]}” as self-approving data. Link the ${item.title} entry to the applicable drawing, supplier specification, official method, measured sample, or controlled procedure. When ${referenceDetail.cautions[0].replace(/\.$/, "").toLowerCase()} becomes relevant, mark the old record superseded, update linked calculations, and recheck downstream fit, cost, inventory, or handling decisions.</p><p>The ${item.title} applied example shows the minimum audit trail: original inputs, intermediate relationship, displayed result, and the action it supports. A periodic ${item.title} review should also verify that the distinction between “${referenceDetail.differences[0][0]}” and its paired operating meaning remains clear to people entering data.</p><h2 id="verification">Verification cautions</h2><ul class="check-list">${referenceDetail.cautions.map((note) => `<li>${note}</li>`).join("")}</ul><div class="caution"><strong>${item.title} reference note:</strong> recheck every changing ${item.title} value in the current supplier, carrier, marketplace, facility, or regulatory source before operational use.</div>`;
  const finalBody = applyArticleOverrides(body, item, kind, guideDetail, referenceDetail);
  const related = kind === "Guides" ? item.related : referenceTools[item.slug] || (item.slug.includes("dimensional") ? "/tools/dimensional-weight.html" : item.slug.includes("internal") ? "/tools/box-size.html" : "/tools.html");
  const crossDocument = kind === "Guides" ? (guideReferences[item.slug] || "/reference.html") : (referenceGuides[item.slug] || "/guides.html");
  return `${head({ file, title, description: item.description, type: "article", schema })}${header(kind)}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: kind, href: `/${folder}.html` }, { label: title }])}<p class="dispatch-meta"><span>${kind === "Guides" ? "Procedure" : "Reference record"}</span><span>Reviewed ${item.reviewed ? "August 2026" : "July 2026"}</span></p><h1>${title}</h1></div></header>
<section class="article-zone"><div class="page-shell article-shell"><article class="article-body">${finalBody}<ul class="related-register"><li><a href="${related}">Related calculator</a></li><li><a href="${crossDocument}">Related ${kind === "Guides" ? "reference" : "guide"}</a></li><li><a href="/${folder}.html">All ${folder}</a></li></ul><p class="meta-line">Last reviewed: ${item.reviewed || REVIEWED}</p></article></div></section></main>${footer()}`;
}

function basicPage(page) {
  const schema = websiteSchema(page.file, page.title, page.description);
  return `${head({ file: page.file, title: page.title, description: page.description, schema })}${header(page.title.startsWith("About") ? "About" : "")}
<main id="main"><header class="page-banner"><div class="page-shell">${breadcrumbs([{ label: page.title }])}<p class="dispatch-meta"><span>${page.eyebrow}</span><span>Pack Prep Tools</span></p><h1>${page.title}</h1><p class="lede">${page.description}</p></div></header>
<section class="article-zone"><div class="page-shell article-shell"><article class="article-body">${page.body}<p class="meta-line">Last reviewed: ${page.reviewed || REVIEWED}</p></article></div></section></main>${footer()}`;
}

function notFound() {
  const file = "404.html";
  const title = "Package Not Found";
  const description = "The requested Pack Prep Tools page could not be found.";
  return `${head({ file, title, description, noindex: true, schema: websiteSchema(file, title, description) })}${header("")}
<main id="main"><header class="page-banner"><div class="page-shell"><p class="dispatch-meta"><span>404 / route unavailable</span><span>No shipment record</span></p><h1>Package not found.</h1><p class="lede">This page may have moved, or the address may be incomplete. Return to the dispatch index and choose a current tool.</p><div class="button-row"><a class="button button-primary" href="/">Go to homepage</a><a class="button button-quiet" href="/tools.html">Browse calculators</a></div></div></header></main>${footer()}`;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function favicon() {
  const size = 32;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const offset = y * (size * 4 + 1) + 1 + x * 4;
      const line = x >= 5 && x <= 27 && ((y >= 6 && y <= 8) || (y >= 15 && y <= 17) || (y >= 24 && y <= 26));
      const node = (x >= 4 && x <= 10 && y >= 4 && y <= 10) || (x >= 22 && x <= 28 && y >= 13 && y <= 19) || (x >= 4 && x <= 10 && y >= 22 && y <= 28);
      const color = node ? [255, 255, 255, 255] : line ? [8, 120, 232, 255] : [7, 26, 46, 255];
      raw.set(color, offset);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function indexableFiles() {
  return [
    "index.html", "tools.html", "guides.html", "reference.html", "quality.html", "adhesive.html", "pack-instructions.html", "about.html", "contact.html", "privacy.html",
    ...tools.map((tool) => `tools/${tool.slug}.html`),
    ...workflowTools.map((tool) => `tools/${tool.slug}.html`),
    "film-testing.html",
    ...filmTests.map((tool) => "tools/" + tool.slug + ".html"),
    ...guides.map((guide) => `guides/${guide.slug}.html`),
    ...references.map((reference) => `reference/${reference.slug}.html`)
  ];
}

// lastmod = the date a page's HTML last actually changed: its last Git commit, or today when the
// freshly generated file differs from HEAD (or is new). Without Git, lastmod is omitted rather than guessed.
function pageLastModified(file) {
  const { execFileSync } = require("child_process");
  const run = (args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  try {
    const tracked = run(["ls-files", "--", file]);
    const changed = tracked ? run(["status", "--porcelain", "--", file]) : "new";
    if (changed) {
      const now = new Date(Date.now() + 9 * 3600 * 1000);
      return now.toISOString().slice(0, 10);
    }
    return run(["log", "-1", "--format=%cs", "--", file]) || null;
  } catch (error) {
    return null;
  }
}

function discoveryFiles() {
  const files = indexableFiles();
  const urls = files.map((file) => pageUrl(file));
  const lastModified = new Map(files.map((file) => [pageUrl(file), pageLastModified(file)]));
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc>${lastModified.get(url) ? `<lastmod>${lastModified.get(url)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write("llms.txt", `# Pack Prep Tools\n\nPackaging calculations and operating references for repeatable shipment preparation.\n\n## Calculators (${tools.length})\n${tools.map((tool) => `- [${tool.title}](${SITE}/tools/${tool.slug}.html): ${tool.description}`).join("\n")}\n\n## Workflow tools (${workflowTools.length})\n${workflowTools.map((tool) => `- [${tool.title}](${SITE}/tools/${tool.slug}.html): ${tool.description}`).join("\n")}\n\n## Film and seal tests\n- [Film and seal test tools](${SITE}/film-testing.html)\n${filmTests.map((tool) => `- [${tool.title}](${SITE}/tools/${tool.slug}.html): ${tool.description}`).join("\n")}\n\n## Guides (${guides.length})\n${guides.map((guide) => `- [${guide.title}](${SITE}/guides/${guide.slug}.html): ${guide.description}`).join("\n")}\n\n## Reference (${references.length})\n${references.map((reference) => `- [${reference.title}](${SITE}/reference/${reference.slug}.html): ${reference.description}`).join("\n")}\n\nAll calculator and workflow outputs are planning records. Verify physical packs and current supplier, marketplace, carrier, facility, and regulatory requirements.\n`);
}

function filmTestUi() {
  return filmTestPages({ head, header, footer, breadcrumbs, esc, pageUrl, websiteSchema });
}

function generate() {
  const generatedHomepage = homepage();
  if (extractUserManagedHomeBadges(generatedHomepage) !== USER_MANAGED_HOME_BADGES) {
    throw new Error("User-managed homepage content changed during generation; index.html was not overwritten.");
  }
  write("index.html", generatedHomepage);
  write("tools/dimensional-weight.html", calculatorPage(tools[0]));
  fs.writeFileSync(path.join(ROOT, "favicon.png"), favicon());
  if (PILOT) return;

  write("tools.html", indexPage("Tools", tools));
  write("guides.html", indexPage("Guides", guides));
  write("reference.html", indexPage("Reference", references));
  write("quality.html", qualityHub());
  write("adhesive.html", adhesiveHub());
  write("pack-instructions.html", packInstructionsHub());
  const film = filmTestUi();
  write("film-testing.html", film.hub());
  filmTests.forEach((tool) => write("tools/" + tool.slug + ".html", film.page(tool)));
  tools.slice(1).forEach((tool) => write(`tools/${tool.slug}.html`, calculatorPage(tool)));
  workflowTools.forEach((tool) => write(`tools/${tool.slug}.html`, workflowToolPage(tool)));
  guides.forEach((guide) => write(`guides/${guide.slug}.html`, articlePage(guide, "Guides")));
  references.forEach((reference) => write(`reference/${reference.slug}.html`, articlePage(reference, "Reference")));
  basicPages.forEach((page) => write(page.file, basicPage(page)));
  write("404.html", notFound());
  discoveryFiles();
}

generate();

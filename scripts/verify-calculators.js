"use strict";

const assert = require("assert");
const api = require("../assets/calculators.js");
const calculators = api.calculators;
const IN_TO_CM = 2.54;
let checks = 0;

function numbers(output) {
  return output.primary.match(/-?\d+(?:\.\d+)?/g).map(Number);
}

function close(actual, expected, tolerance, label) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: expected ${expected}, got ${actual}`);
  checks += 1;
}

function throws(id, input) {
  assert.throws(() => calculators[id](input), Error, `${id}: invalid input should throw`);
  checks += 1;
}

function primary(id, input, expected, tolerance, label) {
  close(numbers(calculators[id](input))[0], expected, tolerance || 0.01, `${id} ${label}`);
}

primary("dimensional-weight", { length: 12, width: 10, height: 8, divisor: 139, unit: "in" }, 6.91, 0.001, "normal 1");
primary("dimensional-weight", { length: 30, width: 20, height: 10, divisor: 166, unit: "in" }, 36.14, 0.001, "normal 2");
primary("dimensional-weight", { length: 0.1, width: 0.1, height: 0.1, divisor: 139, unit: "in" }, 0, 0.001, "boundary");
throws("dimensional-weight", { length: 0, width: 10, height: 8, divisor: 139, unit: "in" });
const dimIn = numbers(calculators["dimensional-weight"]({ length: 10, width: 5, height: 2, divisor: 139, unit: "in" }))[0];
const dimMetric = numbers(calculators["dimensional-weight"]({ length: 25.4, width: 12.7, height: 5.08, divisor: 5000, unit: "cm" }))[0];
close(dimMetric / 0.45359237, dimIn, 0.02, "dimensional-weight bidirectional unit conversion");

primary("length-girth", { length: 30, width: 18, height: 12, unit: "in" }, 90, 0.001, "normal 1");
primary("length-girth", { length: 10, width: 8, height: 6, unit: "in" }, 38, 0.001, "normal 2");
primary("length-girth", { length: 0.01, width: 0.01, height: 0.01, unit: "in" }, 0.05, 0.001, "boundary");
throws("length-girth", { length: 0, width: 1, height: 1, unit: "in" });
const girthIn = numbers(calculators["length-girth"]({ length: 30, width: 18, height: 12, unit: "in" }))[0];
const girthCm = numbers(calculators["length-girth"]({ length: 76.2, width: 45.72, height: 30.48, unit: "cm" }))[0];
close(girthCm / IN_TO_CM, girthIn, 0.02, "length-girth bidirectional unit conversion");

primary("box-size", { length: 10, width: 6, height: 4, clearance: 0.5, wrap: 0.25, unit: "in" }, 11.5, 0.001, "normal 1");
primary("box-size", { length: 20, width: 10, height: 5, clearance: 1, wrap: 0, unit: "in" }, 22, 0.001, "normal 2");
primary("box-size", { length: 0.01, width: 0.01, height: 0.01, clearance: 0, wrap: 0, unit: "in" }, 0.01, 0.001, "boundary");
throws("box-size", { length: 0, width: 1, height: 1, clearance: 0, wrap: 0, unit: "in" });
const boxIn = numbers(calculators["box-size"]({ length: 10, width: 6, height: 4, clearance: 0.5, wrap: 0.25, unit: "in" }))[0];
const boxCm = numbers(calculators["box-size"]({ length: 25.4, width: 15.24, height: 10.16, clearance: 1.27, wrap: 0.635, unit: "cm" }))[0];
close(boxCm / IN_TO_CM, boxIn, 0.02, "box-size bidirectional unit conversion");

primary("box-volume", { length: 12, width: 10, height: 8, unit: "in" }, 960, 0.001, "normal 1");
primary("box-volume", { length: 10, width: 10, height: 10, unit: "cm" }, 1000, 0.001, "normal 2");
primary("box-volume", { length: 0.1, width: 0.1, height: 0.1, unit: "in" }, 0, 0.001, "boundary");
throws("box-volume", { length: -1, width: 1, height: 1, unit: "in" });
const volIn = numbers(calculators["box-volume"]({ length: 12, width: 10, height: 8, unit: "in" }))[0];
const volCm = numbers(calculators["box-volume"]({ length: 30.48, width: 25.4, height: 20.32, unit: "cm" }))[0];
close(volCm / IN_TO_CM ** 3, volIn, 0.03, "box-volume bidirectional unit conversion");

const voidBase = { boxLength: 14, boxWidth: 10, boxHeight: 8, productLength: 10, productWidth: 6, productHeight: 4, quantity: 1, factor: 1, unit: "in" };
primary("void-fill", voidBase, 880, 0.001, "normal 1");
primary("void-fill", { boxLength: 10, boxWidth: 10, boxHeight: 10, productLength: 5, productWidth: 5, productHeight: 5, quantity: 2, factor: 1, unit: "in" }, 750, 0.001, "normal 2");
primary("void-fill", { boxLength: 1, boxWidth: 1, boxHeight: 1, productLength: 0.9, productWidth: 0.9, productHeight: 0.9, quantity: 1, factor: 1, unit: "in" }, 0.27, 0.001, "boundary");
throws("void-fill", { boxLength: 1, boxWidth: 1, boxHeight: 1, productLength: 1, productWidth: 1, productHeight: 1, quantity: 1, factor: 1, unit: "in" });
const voidIn = numbers(calculators["void-fill"](voidBase))[0];
const voidCm = numbers(calculators["void-fill"]({ boxLength: 35.56, boxWidth: 25.4, boxHeight: 20.32, productLength: 25.4, productWidth: 15.24, productHeight: 10.16, quantity: 1, factor: 1, unit: "cm" }))[0];
close(voidCm / IN_TO_CM ** 3, voidIn, 0.03, "void-fill bidirectional unit conversion");

primary("bubble-wrap", { length: 10, width: 6, height: 4, layers: 2, overlap: 15, unit: "in" }, 570.4, 0.001, "normal 1");
primary("bubble-wrap", { length: 2, width: 2, height: 2, layers: 1, overlap: 0, unit: "in" }, 24, 0.001, "normal 2");
primary("bubble-wrap", { length: 0.01, width: 0.01, height: 0.01, layers: 1, overlap: 0, unit: "in" }, 0, 0.001, "boundary");
throws("bubble-wrap", { length: 0, width: 1, height: 1, layers: 1, overlap: 0, unit: "in" });
const wrapIn = numbers(calculators["bubble-wrap"]({ length: 10, width: 6, height: 4, layers: 2, overlap: 15, unit: "in" }))[0];
const wrapCm = numbers(calculators["bubble-wrap"]({ length: 25.4, width: 15.24, height: 10.16, layers: 2, overlap: 15, unit: "cm" }))[0];
close(wrapCm / IN_TO_CM ** 2, wrapIn, 0.03, "bubble-wrap bidirectional unit conversion");

const paperBase = { boxLength: 14, boxWidth: 10, boxHeight: 8, productLength: 10, productWidth: 6, productHeight: 4, sheetLength: 24, sheetWidth: 18, yieldDepth: 2, unit: "in" };
primary("packing-paper", paperBase, 2, 0.001, "normal 1");
primary("packing-paper", { boxLength: 10, boxWidth: 10, boxHeight: 10, productLength: 5, productWidth: 5, productHeight: 5, sheetLength: 10, sheetWidth: 10, yieldDepth: 2, unit: "in" }, 5, 0.001, "normal 2");
primary("packing-paper", { boxLength: 1, boxWidth: 1, boxHeight: 1, productLength: 0.5, productWidth: 0.5, productHeight: 0.5, sheetLength: 1, sheetWidth: 1, yieldDepth: 1, unit: "in" }, 1, 0.001, "boundary");
throws("packing-paper", { boxLength: 1, boxWidth: 1, boxHeight: 1, productLength: 1, productWidth: 1, productHeight: 1, sheetLength: 1, sheetWidth: 1, yieldDepth: 1, unit: "in" });
const paperIn = numbers(calculators["packing-paper"](paperBase))[0];
const paperCm = numbers(calculators["packing-paper"]({ boxLength: 35.56, boxWidth: 25.4, boxHeight: 20.32, productLength: 25.4, productWidth: 15.24, productHeight: 10.16, sheetLength: 60.96, sheetWidth: 45.72, yieldDepth: 5.08, unit: "cm" }))[0];
close(paperCm, paperIn, 0.001, "packing-paper bidirectional unit conversion");

primary("tape-usage", { length: 14, width: 10, overhang: 2, cartons: 100, pattern: "center", unit: "in" }, 3600, 0.001, "normal 1");
primary("tape-usage", { length: 10, width: 5, overhang: 0, cartons: 1, pattern: "center", unit: "in" }, 20, 0.001, "normal 2");
primary("tape-usage", { length: 0.01, width: 0.01, overhang: 0, cartons: 1, pattern: "center", unit: "in" }, 0.02, 0.001, "boundary");
throws("tape-usage", { length: 0, width: 1, overhang: 0, cartons: 1, pattern: "center", unit: "in" });
const tapeIn = numbers(calculators["tape-usage"]({ length: 14, width: 10, overhang: 2, cartons: 10, pattern: "h", unit: "in" }))[0];
const tapeCm = numbers(calculators["tape-usage"]({ length: 35.56, width: 25.4, overhang: 5.08, cartons: 10, pattern: "h", unit: "cm" }))[0];
close(tapeCm / IN_TO_CM, tapeIn, 0.03, "tape-usage bidirectional unit conversion");

primary("poly-mailer-size", { length: 10, width: 8, height: 2, clearance: 0.5, flap: 2, unit: "in" }, 11, 0.001, "normal 1");
primary("poly-mailer-size", { length: 5, width: 4, height: 0, clearance: 0, flap: 1, unit: "in" }, 4, 0.001, "normal 2");
primary("poly-mailer-size", { length: 0.01, width: 0.01, height: 0, clearance: 0, flap: 0, unit: "in" }, 0.01, 0.001, "boundary");
throws("poly-mailer-size", { length: 0, width: 1, height: 0, clearance: 0, flap: 0, unit: "in" });
const mailerIn = numbers(calculators["poly-mailer-size"]({ length: 10, width: 8, height: 2, clearance: 0.5, flap: 2, unit: "in" }))[0];
const mailerCm = numbers(calculators["poly-mailer-size"]({ length: 25.4, width: 20.32, height: 5.08, clearance: 1.27, flap: 5.08, unit: "cm" }))[0];
close(mailerCm / IN_TO_CM, mailerIn, 0.03, "poly-mailer-size bidirectional unit conversion");

const costBase = { container: 0.85, fill: 0.32, tape: 0.08, label: 0.12, other: 0.05, minutes: 4, hourly: 18, waste: 5, currency: "$" };
primary("packaging-cost", costBase, 2.69, 0.001, "normal 1");
primary("packaging-cost", { container: 1, fill: 0, tape: 0, label: 0, other: 0, minutes: 0, hourly: 0, waste: 0, currency: "$" }, 1, 0.001, "normal 2");
primary("packaging-cost", { container: 0, fill: 0, tape: 0, label: 0, other: 0, minutes: 0, hourly: 0, waste: 0, currency: "$" }, 0, 0.001, "boundary");
throws("packaging-cost", { container: -1, fill: 0, tape: 0, label: 0, other: 0, minutes: 0, hourly: 0, waste: 0, currency: "$" });
const costUsd = numbers(calculators["packaging-cost"]({ ...costBase, currency: "$" }))[0];
const costEur = numbers(calculators["packaging-cost"]({ ...costBase, currency: "€" }))[0];
close(costEur, costUsd, 0.001, "packaging-cost currency display conversion");

const phaseCases = {
  "carton-count": [[{units:125,perCarton:24},6],[{units:48,perCarton:24},2],[{units:1,perCarton:1},1],{units:0,perCarton:1}],
  "case-pack": [[{cases:12,unitsPerCase:24,reserve:6},294],[{cases:1,unitsPerCase:1,reserve:0},1],[{cases:2,unitsPerCase:3,reserve:1},7],{cases:0,unitsPerCase:1,reserve:0}],
  "box-utilization": [[{boxLength:16,boxWidth:12,boxHeight:10,itemLength:7,itemWidth:5,itemHeight:3,quantity:4,unit:"in"},21.9],[{boxLength:2,boxWidth:2,boxHeight:2,itemLength:1,itemWidth:1,itemHeight:1,quantity:1,unit:"in"},12.5],[{boxLength:1,boxWidth:1,boxHeight:1,itemLength:1,itemWidth:1,itemHeight:1,quantity:1,unit:"in"},100],{boxLength:1,boxWidth:1,boxHeight:1,itemLength:2,itemWidth:1,itemHeight:1,quantity:1,unit:"in"}],
  "multi-item-box-fit": [[{boxLength:16,boxWidth:12,boxHeight:10,itemLength:7,itemWidth:5,itemHeight:3,quantity:8,unit:"in"},16],[{boxLength:10,boxWidth:10,boxHeight:10,itemLength:5,itemWidth:5,itemHeight:5,quantity:8,unit:"in"},8],[{boxLength:1,boxWidth:1,boxHeight:1,itemLength:1,itemWidth:1,itemHeight:1,quantity:1,unit:"in"},1],{boxLength:1,boxWidth:1,boxHeight:1,itemLength:2,itemWidth:2,itemHeight:2,quantity:1,unit:"in"}],
  "packaging-material-budget": [[{orders:1000,materialCost:1.35,waste:5,contingency:3,currency:"$"},1458],[{orders:100,materialCost:2,waste:0,contingency:0,currency:"$"},200],[{orders:1,materialCost:0,waste:0,contingency:0,currency:"$"},0],{orders:0,materialCost:1,waste:0,contingency:0,currency:"$"}],
  "monthly-packaging-spend": [[{orders:1500,costPerOrder:1.45,fixedCost:250,months:3,currency:"$"},2425],[{orders:100,costPerOrder:2,fixedCost:0,months:1,currency:"$"},200],[{orders:1,costPerOrder:0,fixedCost:0,months:1,currency:"$"},0],{orders:0,costPerOrder:1,fixedCost:0,months:1,currency:"$"}],
  "label-cost": [[{orders:1000,labelsPerOrder:2,unitCost:.04,waste:3,currency:"$"},82.4],[{orders:10,labelsPerOrder:1,unitCost:.5,waste:0,currency:"$"},5],[{orders:1,labelsPerOrder:1,unitCost:0,waste:0,currency:"$"},0],{orders:0,labelsPerOrder:1,unitCost:1,waste:0,currency:"$"}],
  "insert-quantity": [[{orders:1200,insertsPerOrder:1,spoilage:4},1248],[{orders:10,insertsPerOrder:2,spoilage:0},20],[{orders:1,insertsPerOrder:1,spoilage:100},2],{orders:0,insertsPerOrder:1,spoilage:0}],
  "packaging-waste-allowance": [[{baseQuantity:1000,waste:7},1070],[{baseQuantity:10,waste:0},10],[{baseQuantity:1,waste:1},2],{baseQuantity:0,waste:0}],
  "packaging-supply-reorder-point": [[{dailyUse:80,leadDays:10,safetyStock:300,onHand:950},1100],[{dailyUse:10,leadDays:2,safetyStock:0,onHand:30},20],[{dailyUse:0,leadDays:0,safetyStock:0,onHand:0},0],{dailyUse:-1,leadDays:1,safetyStock:0,onHand:0}],
  "order-packing-time": [[{orders:120,minutesPerOrder:3.5,setupMinutes:20},440],[{orders:10,minutesPerOrder:2,setupMinutes:0},20],[{orders:1,minutesPerOrder:.1,setupMinutes:0},.1],{orders:0,minutesPerOrder:1,setupMinutes:0}],
  "labor-capacity-per-shift": [[{workers:3,shiftHours:8,utilization:80,minutesPerOrder:4},288],[{workers:1,shiftHours:1,utilization:100,minutesPerOrder:10},6],[{workers:1,shiftHours:.1,utilization:1,minutesPerOrder:1},0],{workers:0,shiftHours:1,utilization:100,minutesPerOrder:1}],
  "prep-batch-time": [[{units:250,secondsPerUnit:35,setupMinutes:15,checkMinutes:20},180.8],[{units:60,secondsPerUnit:1,setupMinutes:0,checkMinutes:0},1],[{units:1,secondsPerUnit:1,setupMinutes:0,checkMinutes:0},0],{units:0,secondsPerUnit:1,setupMinutes:0,checkMinutes:0}],
  "kitting-cost": [[{componentCost:1.2,components:3,packaging:.65,minutes:4,hourly:18,waste:2,currency:"$"},5.54],[{componentCost:1,components:1,packaging:0,minutes:0,hourly:0,waste:0,currency:"$"},1],[{componentCost:0,components:1,packaging:0,minutes:0,hourly:0,waste:0,currency:"$"},0],{componentCost:1,components:0,packaging:0,minutes:0,hourly:0,waste:0,currency:"$"}],
  "bundle-packing-cost": [[{items:4,handlingCost:.18,bundleMaterials:.55,minutes:3,hourly:18,currency:"$"},2.17],[{items:1,handlingCost:1,bundleMaterials:0,minutes:0,hourly:0,currency:"$"},1],[{items:1,handlingCost:0,bundleMaterials:0,minutes:0,hourly:0,currency:"$"},0],{items:0,handlingCost:1,bundleMaterials:0,minutes:0,hourly:0,currency:"$"}],
  "master-carton-dimensions": [[{itemLength:8,itemWidth:5,itemHeight:3,columns:3,rows:2,layers:2,clearance:.5,gap:.25,unit:"in"},25.5],[{itemLength:1,itemWidth:1,itemHeight:1,columns:1,rows:1,layers:1,clearance:0,gap:0,unit:"in"},1],[{itemLength:.01,itemWidth:.01,itemHeight:.01,columns:1,rows:1,layers:1,clearance:0,gap:0,unit:"in"},.01],{itemLength:0,itemWidth:1,itemHeight:1,columns:1,rows:1,layers:1,clearance:0,gap:0,unit:"in"}],
  "master-carton-weight": [[{units:12,unitWeight:1.8,tareWeight:2.4,maxWeight:30,weightUnit:"lb"},24],[{units:1,unitWeight:1,tareWeight:0,maxWeight:1,weightUnit:"lb"},1],[{units:1,unitWeight:.01,tareWeight:0,maxWeight:1,weightUnit:"lb"},.01],{units:2,unitWeight:2,tareWeight:0,maxWeight:3,weightUnit:"lb"}],
  "carton-cube": [[{length:24,width:16,height:12,cartons:20,unit:"in"},1.51],[{length:100,width:100,height:100,cartons:1,unit:"cm"},1],[{length:1,width:1,height:1,cartons:1,unit:"in"},0.0000164],{length:0,width:1,height:1,cartons:1,unit:"in"}],
  "cases-per-pallet": [[{palletLength:48,palletWidth:40,caseLength:16,caseWidth:12,layers:5,unit:"in"},45],[{palletLength:10,palletWidth:10,caseLength:5,caseWidth:5,layers:1,unit:"in"},4],[{palletLength:1,palletWidth:1,caseLength:1,caseWidth:1,layers:1,unit:"in"},1],{palletLength:1,palletWidth:1,caseLength:2,caseWidth:2,layers:1,unit:"in"}],
  "pallet-layer-count": [[{cases:86,casesPerLayer:10,maxLayers:10},9],[{cases:20,casesPerLayer:10,maxLayers:2},2],[{cases:1,casesPerLayer:10,maxLayers:1},1],{cases:100,casesPerLayer:10,maxLayers:5}],
  "pallet-height": [[{palletHeight:6,caseHeight:10,layers:6,topAllowance:2,maxHeight:72,unit:"in"},68],[{palletHeight:0,caseHeight:1,layers:1,topAllowance:0,maxHeight:1,unit:"in"},1],[{palletHeight:0,caseHeight:.01,layers:1,topAllowance:0,maxHeight:1,unit:"in"},.01],{palletHeight:1,caseHeight:10,layers:10,topAllowance:0,maxHeight:50,unit:"in"}],
  "pallet-utilization": [[{palletLength:48,palletWidth:40,caseLength:16,caseWidth:12,casesPerLayer:10,unit:"in"},100],[{palletLength:10,palletWidth:10,caseLength:5,caseWidth:5,casesPerLayer:2,unit:"in"},50],[{palletLength:10,palletWidth:10,caseLength:1,caseWidth:1,casesPerLayer:1,unit:"in"},1],{palletLength:10,palletWidth:10,caseLength:6,caseWidth:6,casesPerLayer:3,unit:"in"}],
  "adhesive-bead-volume": [
    [{diameter:.125,length:24,beads:2,density:.98,waste:8,unit:"in"},10.42],
    [{diameter:.2,length:10,beads:1,density:1,waste:0,unit:"cm"},.31],
    [{diameter:.01,length:.01,beads:1,density:1,waste:0,unit:"cm"},0],
    {diameter:0,length:1,beads:1,density:1,waste:0,unit:"cm"}
  ],
  "adhesive-batch-requirement": [
    [{packs:2400,gramsPerPack:2.4,waste:8,containerKg:15},6.221],
    [{packs:100,gramsPerPack:10,waste:0,containerKg:1},1],
    [{packs:1,gramsPerPack:.01,waste:0,containerKg:1},0],
    {packs:0,gramsPerPack:1,waste:0,containerKg:1}
  ],
  "intermittent-bead-savings": [
    [{continuous:3.2,onLength:2,offLength:1,packs:10000},2.133],
    [{continuous:1,onLength:1,offLength:0,packs:1},1],
    [{continuous:.01,onLength:.01,offLength:100,packs:1},0],
    {continuous:1,onLength:0,offLength:1,packs:1}
  ],
  "adhesive-melt-rate-capacity": [
    [{gramsPerPack:2.4,packsPerHour:600,allowance:10,meltRate:2.5},1.584],
    [{gramsPerPack:1,packsPerHour:1000,allowance:0,meltRate:1},1],
    [{gramsPerPack:.01,packsPerHour:1,allowance:0,meltRate:1},0],
    {gramsPerPack:0,packsPerHour:1,allowance:0,meltRate:1}
  ],
  "adhesive-tank-refill": [
    [{tankCapacity:15,startFill:12,reserve:3,usage:1.5,runHours:8},6],
    [{tankCapacity:10,startFill:10,reserve:0,usage:2,runHours:5},5],
    [{tankCapacity:1,startFill:.02,reserve:.01,usage:1,runHours:.01},.01],
    {tankCapacity:10,startFill:5,reserve:5,usage:1,runHours:1}
  ],
  "inner-pack-breakdown": [
    [{units:1457,unitsPerInner:6,innersPerMaster:4},60],
    [{units:24,unitsPerInner:6,innersPerMaster:4},1],
    [{units:5,unitsPerInner:6,innersPerMaster:4},0],
    {units:10,unitsPerInner:0,innersPerMaster:4}
  ],
  "case-order-quantity": [
    [{requested:8900,perCase:24,minimum:0,secondPack:0},371],
    [{requested:48,perCase:24,minimum:0,secondPack:0},2],
    [{requested:1,perCase:1000,minimum:0,secondPack:0},1],
    {requested:0,perCase:24,minimum:0,secondPack:0}
  ],
  "adhesive-output-calibration": [
    [{mass:48,seconds:20,nozzles:2,target:75,tolerance:5},72],
    [{mass:60,seconds:60,nozzles:1,target:60,tolerance:0},60],
    [{mass:.01,seconds:100,nozzles:100,target:1,tolerance:100},0],
    {mass:0,seconds:1,nozzles:1,target:1,tolerance:1}
  ]
};

for (const [id, cases] of Object.entries(phaseCases)) {
  cases.slice(0, 3).forEach(([input, expected], index) => primary(id, input, expected, 0.011, `phase normal/boundary ${index + 1}`));
  throws(id, cases[3]);
  const first = calculators[id](cases[0][0]).primary;
  assert.strictEqual(calculators[id](cases[0][0]).primary, first, `${id}: deterministic after reset/re-entry`);
  checks += 1;
}

assert.strictEqual(calculators["adhesive-melt-rate-capacity"]({ gramsPerPack: 5, packsPerHour: 1000, allowance: 0, meltRate: 4 }).values["Planning signal"], "Calculated demand exceeds entered melt rate");
checks += 1;
assert.strictEqual(calculators["adhesive-output-calibration"]({ mass: 40, seconds: 20, nozzles: 2, target: 75, tolerance: 5 }).values["Tolerance comparison"], "Review output against entered tolerance");
checks += 1;

const palletPatternReview = calculators["pallet-utilization"]({ palletLength:48, palletWidth:40, caseLength:16, caseWidth:12, casesPerLayer:10, unit:"in" });
assert.strictEqual(palletPatternReview.values["Simple-grid reference"], "9 cases/layer");
assert.match(palletPatternReview.values["Pattern check"], /exceeds the 9-case simple-grid reference/);
checks += 2;
const palletPatternMatch = calculators["pallet-utilization"]({ palletLength:48, palletWidth:40, caseLength:16, caseWidth:12, casesPerLayer:9, unit:"in" });
assert.strictEqual(palletPatternMatch.values["Pattern check"], "Matches the single-orientation simple-grid reference.");
checks += 1;
const palletPatternBelow = calculators["pallet-utilization"]({ palletLength:48, palletWidth:40, caseLength:16, caseWidth:12, casesPerLayer:8, unit:"in" });
assert.strictEqual(palletPatternBelow.values["Pattern check"], "Below the 9-case simple-grid reference.");
checks += 1;
throws("pallet-utilization", { palletLength:10, palletWidth:10, caseLength:12, caseWidth:4, casesPerLayer:1, unit:"in" });

const exactDecimalGrid = { palletLength:79.8, palletWidth:80, caseLength:26.6, caseWidth:40, unit:"cm" };
const matchesGrid = "Matches the single-orientation simple-grid reference.";
for (const [footprint, orientation] of [
  [exactDecimalGrid, "Straight grid"],
  [{ ...exactDecimalGrid, palletLength:80, palletWidth:79.8 }, "Rotated grid"],
  [{ palletLength:47.4, palletWidth:39.2, caseLength:15.8, caseWidth:19.6, unit:"in" }, "Straight grid"],
  [{ palletLength:0.0000006, palletWidth:0.0000008, caseLength:0.0000002, caseWidth:0.0000004, unit:"cm" }, "Straight grid"]
]) {
  assert.deepStrictEqual(calculators["cases-per-pallet"]({ ...footprint, layers:2 }), {
    primary:"12 cases", values:{ "Cases per layer":"6", Layers:"2", Orientation:orientation }
  });
  const utilization = calculators["pallet-utilization"]({ ...footprint, casesPerLayer:6 });
  assert.strictEqual(utilization.primary, "100% footprint utilization");
  assert.strictEqual(utilization.values["Unused footprint"], `0 ${footprint.unit}²`);
  assert.strictEqual(utilization.values["Pattern check"], matchesGrid);
  checks += 4;
}
const trueOverhang = { ...exactDecimalGrid, caseLength:26.600000000001 };
assert.strictEqual(calculators["cases-per-pallet"]({ ...trueOverhang, layers:1 }).primary, "4 cases");
assert.throws(() => calculators["pallet-utilization"]({ ...trueOverhang, casesPerLayer:6 }), /exceed the pallet footprint/);
assert.throws(() => calculators["cases-per-pallet"]({ palletLength:10, palletWidth:10, caseLength:10.000000000001, caseWidth:10, layers:1 }), /does not fit/);
checks += 3;

for (const name of ["cases-per-pallet", "pallet-utilization"]) {
  assert.throws(() => calculators[name]({
    palletLength:100, palletWidth:100, caseLength:1e-10, caseWidth:1e-10, layers:1, casesPerLayer:1
  }), /case count is too large/);
  checks += 1;
}

// Independent grid oracle: count successive integer-millimetre positions
// before converting dimensions to decimal centimetres for the tools.
function countGridPositions(pallet, size) {
  let count = 0;
  for (let end = size; end <= pallet; end += size) count += 1;
  return count;
}
let footprintBoundaryChecks = 0;
for (let length = 251; length <= 290; length += 1) {
  const width = 387;
  for (let across = 2; across <= 5; across += 1) {
    for (let deep = 2; deep <= 4; deep += 1) {
      for (const offset of [-1, 0, 1]) {
        const pL = length * across + offset;
        const pW = width * deep;
        const straight = countGridPositions(pL, length) * countGridPositions(pW, width);
        const rotated = countGridPositions(pL, width) * countGridPositions(pW, length);
        const expected = Math.max(straight, rotated);
        const input = { palletLength:pL/10, palletWidth:pW/10, caseLength:length/10, caseWidth:width/10, unit:"cm" };
        for (const footprint of [input, { ...input, palletLength:input.palletWidth, palletWidth:input.palletLength }]) {
          const result = calculators["cases-per-pallet"]({ ...footprint, layers:2 });
          assert.strictEqual(result.primary, `${expected * 2} cases`);
          if (offset < 0) {
            assert.throws(() => calculators["pallet-utilization"]({ ...footprint, casesPerLayer:across * deep }), /exceed the pallet footprint/);
          } else {
            assert.strictEqual(calculators["pallet-utilization"]({ ...footprint, casesPerLayer:expected }).values["Pattern check"], matchesGrid);
          }
          footprintBoundaryChecks += 2;
        }
      }
    }
  }
}
checks += footprintBoundaryChecks;
console.log(`PALLET FOOTPRINT GRID PASS — ${footprintBoundaryChecks} integer-oracle boundary checks`);

primary("shipping-damage-rate", { shipments: 1250, damaged: 14 }, 1.12, 0.001, "observed rate");
primary("shipping-damage-rate", { shipments: 100, damaged: 0 }, 0, 0.001, "zero-damage boundary");
throws("shipping-damage-rate", { shipments: 10, damaged: 11 });
throws("shipping-damage-rate", { shipments: 0, damaged: 0 });
assert.strictEqual(calculators["shipping-damage-rate"]({ shipments: 1250, damaged: 14 }).primary, "1.12% observed damage rate");
checks += 1;

const failureExample = { shipments: 2000, failures: 18, replacement: 24, reship: 11, returnShipping: 6, handlingMinutes: 7, supportMinutes: 5, hourly: 21, other: 3, currency: "$" };
primary("packaging-failure-cost", failureExample, 867.6, 0.001, "direct period cost");
primary("packaging-failure-cost", { ...failureExample, failures: 0 }, 0, 0.001, "zero-failure boundary");
throws("packaging-failure-cost", { ...failureExample, failures: 2001 });
throws("packaging-failure-cost", { ...failureExample, replacement: -1 });
assert.strictEqual(calculators["packaging-failure-cost"](failureExample).primary, "$867.60");
checks += 1;

const trialExample = { inspectedA: 120, damagedA: 3, materialCostA: 1.4, minutesA: 4.2, weightA: 2.8, inspectedB: 120, damagedB: 1, materialCostB: 1.62, minutesB: 3.8, weightB: 2.7, hourly: 21, currency: "$" };
primary("packaging-trial-comparison", trialExample, 1.67, 0.001, "damage-rate point difference");
assert.strictEqual(calculators["packaging-trial-comparison"]({ ...trialExample, damagedA: 0, damagedB: 0 }).primary, "Same observed damage rate");
checks += 1;
throws("packaging-trial-comparison", { ...trialExample, damagedA: 121 });
throws("packaging-trial-comparison", { ...trialExample, inspectedB: "" });
assert.strictEqual(calculators["packaging-trial-comparison"](trialExample).primary, calculators["packaging-trial-comparison"](trialExample).primary);
checks += 1;

const varianceExample = { recordedLength: 12, recordedWidth: 10, recordedHeight: 8, recordedWeight: 4, observedLength: 12.3, observedWidth: 10.1, observedHeight: 8.4, observedWeight: 4.2, dimensionTolerance: 5, weightTolerance: 5 };
assert.strictEqual(calculators["package-weight-dimension-variance"](varianceExample).primary, "Within entered tolerances");
checks += 1;
assert.strictEqual(calculators["package-weight-dimension-variance"]({ ...varianceExample, observedLength: 12, observedWidth: 10, observedHeight: 8, observedWeight: 4, dimensionTolerance: 0, weightTolerance: 0 }).primary, "Within entered tolerances");
checks += 1;
assert.strictEqual(calculators["package-weight-dimension-variance"]({ ...varianceExample, dimensionTolerance: 4, weightTolerance: 4 }).primary, "Review measurement variance");
checks += 1;
throws("package-weight-dimension-variance", { ...varianceExample, recordedLength: 0 });
throws("package-weight-dimension-variance", { ...varianceExample, observedWeight: -1 });
assert.deepStrictEqual(calculators["package-weight-dimension-variance"](varianceExample), calculators["package-weight-dimension-variance"](varianceExample));
checks += 1;

const masterLayout = { itemLength: 8, itemWidth: 5, itemHeight: 3, columns: 3, rows: 2, layers: 2, clearance: 0.5, gap: 0.25, unit: "in" };
for (const [field, label] of [["columns", "Columns"], ["rows", "Rows"], ["layers", "Layers"]]) {
  assert.throws(() => calculators["master-carton-dimensions"]({ ...masterLayout, [field]: 2.5 }), new RegExp(`${label} must be a whole number`));
  checks += 1;
  for (const invalid of [0, -1, "", NaN, Infinity, 10001]) throws("master-carton-dimensions", { ...masterLayout, [field]: invalid });
}
const oneUnit = calculators["master-carton-dimensions"]({ ...masterLayout, itemLength: 1.25, itemWidth: 2.5, itemHeight: 0.75, columns: 1, rows: 1, layers: 1, clearance: 0.125, gap: 0.25 });
assert.strictEqual(oneUnit.primary, "1.5 × 2.75 × 1 in");
assert.strictEqual(oneUnit.values["Units per carton"], "1");
checks += 2;
const maxLayout = calculators["master-carton-dimensions"]({ ...masterLayout, itemLength: 1, itemWidth: 1, itemHeight: 1, columns: 10000, rows: 10000, layers: 10000, clearance: 0, gap: 0 });
assert.strictEqual(maxLayout.primary, "10000 × 10000 × 10000 in");
assert.strictEqual(maxLayout.values["Units per carton"], "1000000000000");
checks += 2;
assert.strictEqual(calculators["master-carton-dimensions"](masterLayout).primary, "25.5 × 11.25 × 7.25 in");
const metricLayout = { ...masterLayout, unit: "cm", itemLength: 20.32, itemWidth: 12.7, itemHeight: 7.62, clearance: 1.27, gap: 0.635 };
assert.strictEqual(calculators["master-carton-dimensions"](metricLayout).primary, "64.77 × 28.58 × 18.42 cm");
assert.deepStrictEqual(calculators["master-carton-dimensions"](masterLayout), calculators["master-carton-dimensions"](masterLayout));
checks += 3;

// Independently worked axis examples for the Dimensions input/method guidance.
for (const [input, primary, units, volume, layout] of [
  [masterLayout, "25.5 × 11.25 × 7.25 in", "12", "2079.84 in³", "3 columns × 2 rows × 2 layers"],
  [{ ...masterLayout, clearance: 0, gap: 0 }, "24 × 10 × 6 in", "12", "1440 in³", "3 columns × 2 rows × 2 layers"],
  [{ ...masterLayout, columns: 1, rows: 1, layers: 1, gap: 1000 }, "9 × 6 × 4 in", "1", "216 in³", "1 columns × 1 rows × 1 layers"],
  [{ itemLength: 20, itemWidth: 10, itemHeight: 5, columns: 2, rows: 3, layers: 1, clearance: 0.25, gap: 0.5, unit: "cm" }, "41 × 31.5 × 5.5 cm", "6", "7103.25 cm³", "2 columns × 3 rows × 1 layers"]
]) {
  assert.deepStrictEqual(calculators["master-carton-dimensions"](input), {
    primary, values: { "Units per carton": units, "Internal volume": volume, "Layout": layout }
  });
  checks += 1;
}

const cartonDemand = { units: 125, perCarton: 24 };
for (const [field, label, max] of [["units", "Units required", 100000000], ["perCarton", "Units per carton", 1000000]]) {
  assert.throws(() => calculators["carton-count"]({ ...cartonDemand, [field]: 24.5 }), new RegExp(`${label} must be a whole number`));
  checks += 1;
  for (const invalid of [0, -1, "", undefined, NaN, Infinity, max + 1, 0.5]) throws("carton-count", { ...cartonDemand, [field]: invalid });
}
for (const [input, expected] of [
  [cartonDemand, { primary: "6 cartons", values: { "Full cartons": "5", "Partial cartons": "1", "Units in final carton": "5", "Unused capacity in final carton": "19 units", "Total carton capacity": "144 units" } }],
  [{ units: 48, perCarton: 24 }, { primary: "2 cartons", values: { "Full cartons": "2", "Partial cartons": "0", "Units in final carton": "24", "Unused capacity in final carton": "0 units", "Total carton capacity": "48 units" } }],
  [{ units: 1, perCarton: 24 }, { primary: "1 cartons", values: { "Full cartons": "0", "Partial cartons": "1", "Units in final carton": "1", "Unused capacity in final carton": "23 units", "Total carton capacity": "24 units" } }],
  [{ units: 1, perCarton: 1 }, { primary: "1 cartons", values: { "Full cartons": "1", "Partial cartons": "0", "Units in final carton": "1", "Unused capacity in final carton": "0 units", "Total carton capacity": "1 units" } }],
  [{ units: 100000000, perCarton: 1000000 }, { primary: "100 cartons", values: { "Full cartons": "100", "Partial cartons": "0", "Units in final carton": "1000000", "Unused capacity in final carton": "0 units", "Total carton capacity": "100000000 units" } }],
  [{ units: 100000000, perCarton: 1 }, { primary: "100000000 cartons", values: { "Full cartons": "100000000", "Partial cartons": "0", "Units in final carton": "1", "Unused capacity in final carton": "0 units", "Total carton capacity": "100000000 units" } }]
]) {
  assert.deepStrictEqual(calculators["carton-count"](input), expected);
  checks += 1;
}
assert.deepStrictEqual(calculators["carton-count"]({ units: "125", perCarton: "24" }), calculators["carton-count"](cartonDemand));
checks += 1;

// Independent packing plans around a full-carton boundary and the input maxima.
for (const [units, perCarton, full, partial, finalUnits, unused] of [
  [23, 24, 0, 1, 23, 1],
  [24, 24, 1, 0, 24, 0],
  [25, 24, 1, 1, 1, 23],
  [47, 24, 1, 1, 23, 1],
  [49, 24, 2, 1, 1, 23],
  [1, 1000000, 0, 1, 1, 999999],
  [100000000, 999999, 100, 1, 100, 999899]
]) {
  const result = calculators["carton-count"]({ units, perCarton });
  assert.strictEqual(result.primary, `${full + partial} cartons`);
  assert.deepStrictEqual(result.values, {
    "Full cartons": `${full}`, "Partial cartons": `${partial}`,
    "Units in final carton": `${finalUnits}`, "Unused capacity in final carton": `${unused} units`,
    "Total carton capacity": `${units + unused} units`
  });
  const actualFull = Number(result.values["Full cartons"]);
  const reconstructedUnits = Number(result.values["Partial cartons"])
    ? actualFull * perCarton + Number(result.values["Units in final carton"])
    : actualFull * perCarton;
  assert.strictEqual(reconstructedUnits, units);
  checks += 3;
}
assert.deepStrictEqual(calculators["carton-count"](cartonDemand), calculators["carton-count"](cartonDemand));
checks += 1;

const countInputs = Object.fromEntries(Object.entries(phaseCases).map(([slug, cases]) => [slug, cases[0][0]]));
Object.assign(countInputs, {
  "void-fill": {boxLength:14,boxWidth:10,boxHeight:8,productLength:8,productWidth:6,productHeight:5,quantity:1,factor:1,unit:"in"},
  "tape-usage": {length:12,width:10,overhang:3,cartons:100,pattern:"center",unit:"in"},
  "shipping-damage-rate": {shipments:1250,damaged:14},
  "packaging-failure-cost": failureExample,
  "packaging-trial-comparison": trialExample
});
function countBoundary(slug, base, id, value) {
  const input = { ...base, [id]: value };
  if (slug === "void-fill") for (const key of ["productLength","productWidth","productHeight"]) input[key] = 0.001;
  if (slug === "box-utilization") for (const key of ["itemLength","itemWidth","itemHeight"]) input[key] = 0.001;
  if (slug === "master-carton-weight") { input.unitWeight = 0.000001; input.maxWeight = 1000000; }
  if (slug === "pallet-utilization") { input.caseLength = 0.001; input.caseWidth = 0.001; }
  if (slug === "pallet-height") { input.caseHeight = 0.001; input.maxHeight = 100000; }
  if (slug === "pallet-layer-count") {
    input.cases = id === "cases" ? value : 1;
    input.casesPerLayer = id === "casesPerLayer" ? value : 1000000;
    input.maxLayers = id === "maxLayers" ? value : 100000;
  }
  if (slug === "shipping-damage-rate") { if (id === "shipments") input.damaged = 0; else input.shipments = 1000000000; }
  if (slug === "packaging-failure-cost") { if (id === "shipments") input.failures = 0; else input.shipments = 1000000000; }
  if (slug === "packaging-trial-comparison") {
    if (id.startsWith("inspected")) input[id.endsWith("A") ? "damagedA" : "damagedB"] = 0;
    else input[id.endsWith("A") ? "inspectedA" : "inspectedB"] = 100000000;
  }
  return input;
}
for (const [slug, fields] of Object.entries(api.wholeCountFields)) {
  const base = countInputs[slug];
  assert.ok(base, `Missing whole-count fixture: ${slug}`);
  for (const [id, settings] of Object.entries(fields)) {
    for (const invalid of [1.5, -1, "", " ", undefined, null, NaN, Infinity, settings.max + 1]) throws(slug, { ...base, [id]: invalid });
    if (!settings.allowZero) throws(slug, { ...base, [id]: 0 });
    for (const bound of [settings.allowZero ? 0 : 1, settings.max]) {
      const input = countBoundary(slug, base, id, bound);
      const output = calculators[slug](input);
      assert.ok(!/NaN|Infinity/.test(JSON.stringify(output)), `${slug}/${id}: finite boundary result`);
      assert.deepStrictEqual(calculators[slug]({ ...input, [id]: String(bound) }), output);
      checks += 2;
    }
  }
}
assert.deepStrictEqual(calculators["case-pack"]({cases:1000000,unitsPerCase:1000000,reserve:100000000}), {primary:"1000100000000 units",values:{"Sealed case units":"1000000000000","Reserve units":"100000000","Case pack":"1000000 units/case"}});
assert.deepStrictEqual(calculators["pallet-layer-count"]({cases:100000000,casesPerLayer:1000000,maxLayers:100000}), {primary:"100 layers",values:{"Full layers":"100","Cases on top layer":"1000000","Layer capacity":"100000000 cases"}});
assert.strictEqual(calculators["label-cost"]({orders:100000000,labelsPerOrder:1000,unitCost:0.0001,waste:0}).primary, "$10000000.00");
assert.strictEqual(calculators["case-pack"]({cases:12,unitsPerCase:24,reserve:0}).primary, "288 units");
checks += 4;
// Do not turn forecasts, measured consumption, rates or validated partial wrap into discrete counts.
assert.strictEqual(calculators["packaging-material-budget"]({orders:10.5,materialCost:2,waste:0,contingency:0}).primary, "$21.00");
assert.strictEqual(calculators["monthly-packaging-spend"]({orders:10.5,costPerOrder:2,fixedCost:0,months:1.5}).values["Planning-period spend"], "$31.50");
assert.strictEqual(calculators["bubble-wrap"]({length:8,width:6,height:4,layers:1.5,overlap:10,unit:"in"}).primary, "343.2 in²");
assert.strictEqual(calculators["packaging-supply-reorder-point"]({dailyUse:1.5,leadDays:2.5,safetyStock:0.5,onHand:5.5}).primary, "5 units reorder point");
assert.strictEqual(calculators["packaging-waste-allowance"]({baseQuantity:10.5,waste:0}).primary, "11 units");
checks += 5;

// Decimal arithmetic at the entered weight ceiling must not report false excess.
const weightCeilingCases = [
  [{ units: 3, unitWeight: 0.1, tareWeight: 0, maxWeight: 0.3 }, "0.3 lb", "0.3 lb", "0 lb"],
  [{ units: 3, unitWeight: 0.1, tareWeight: 0.17, maxWeight: 0.47 }, "0.47 lb", "0.3 lb", "0.17 lb"],
  [{ units: 1, unitWeight: 0.1, tareWeight: 0.2, maxWeight: 0.3 }, "0.3 lb", "0.1 lb", "0.2 lb"],
  [{ units: 3, unitWeight: 0.07, tareWeight: 0.09, maxWeight: 0.3 }, "0.3 lb", "0.21 lb", "0.09 lb"],
  [{ units: 7, unitWeight: 0.1, tareWeight: 0, maxWeight: 0.7 }, "0.7 lb", "0.7 lb", "0 lb"],
  [{ units: 3, unitWeight: 0.001, tareWeight: 0.027, maxWeight: 0.03 }, "0.03 lb", "0 lb", "0.03 lb"],
  [{ units: 3, unitWeight: 100000.1, tareWeight: 0.2, maxWeight: 300000.5 }, "300000.5 lb", "300000.3 lb", "0.2 lb"]
];
for (const [input, expectedPrimary, expectedProduct, expectedTare] of weightCeilingCases) {
  const result = calculators["master-carton-weight"](input);
  assert.deepStrictEqual(result, { primary: expectedPrimary, values: {
    "Product weight": expectedProduct, "Tare weight": expectedTare, "Remaining allowance": "0 lb"
  } });
  checks += 1;
}
// Real excess is still an error, even when both displayed weights round alike.
for (const input of [
  { units: 3, unitWeight: 0.100001, tareWeight: 0, maxWeight: 0.3 },
  { units: 1, unitWeight: 0.300000000001, tareWeight: 0, maxWeight: 0.3 },
  { units: 3, unitWeight: 0.1, tareWeight: 0.170000000001, maxWeight: 0.47 },
  { units: 3, unitWeight: 100000.1, tareWeight: 0.200001, maxWeight: 300000.5 }
]) {
  assert.throws(() => calculators["master-carton-weight"](input), /exceeds the entered maximum/);
  checks += 1;
}
const weightNormalInput = { units: 12, unitWeight: 1.8, tareWeight: 2.4, maxWeight: 30 };
// Different finished-unit counting levels keep shared outer tare separate.
for (const [input, expected] of [
  [{ units: 6, unitWeight: 2.5, tareWeight: 1.25, maxWeight: 20 },
    { primary: "16.25 lb", values: { "Product weight": "15 lb", "Tare weight": "1.25 lb", "Remaining allowance": "3.75 lb" } }],
  [{ units: 3, unitWeight: 4, tareWeight: 0.5, maxWeight: 12.5 },
    { primary: "12.5 lb", values: { "Product weight": "12 lb", "Tare weight": "0.5 lb", "Remaining allowance": "0 lb" } }],
  [{ units: 2, unitWeight: 1.5, tareWeight: 0, maxWeight: 3 },
    { primary: "3 lb", values: { "Product weight": "3 lb", "Tare weight": "0 lb", "Remaining allowance": "0 lb" } }]
]) {
  assert.deepStrictEqual(calculators["master-carton-weight"](input), expected);
  checks += 1;
}
assert.deepStrictEqual(calculators["master-carton-weight"](weightNormalInput), {
  primary: "24 lb", values: { "Product weight": "21.6 lb", "Tare weight": "2.4 lb", "Remaining allowance": "6 lb" }
});
assert.deepStrictEqual(calculators["master-carton-weight"](weightCeilingCases[0][0]), calculators["master-carton-weight"](weightCeilingCases[0][0]));
checks += 2;

// Independent integer-scaled oracle: decimal equality at three magnitudes.
// Keep the product and tare together: their accumulated rounding can exceed
// one magnitude-scaled EPSILON even when the entered decimal total is exact.
let weightGridChecks = 0;
for (const [divisor, base] of [[100, 0], [1000000, 0], [100, 1000000]]) {
  for (let units = 1; units <= 20; units += 1) {
    for (let weightSteps = 1; weightSteps <= 50; weightSteps += 1) {
      for (let tareSteps = 0; tareSteps <= 30; tareSteps += 1) {
        const result = calculators["master-carton-weight"]({
          units, unitWeight: (base + weightSteps) / divisor,
          tareWeight: tareSteps / divisor,
          maxWeight: (units * (base + weightSteps) + tareSteps) / divisor
        });
        assert.strictEqual(result.values["Remaining allowance"], "0 lb");
        weightGridChecks += 1;
      }
    }
  }
}
checks += weightGridChecks;
console.log(`WEIGHT CEILING GRID PASS — ${weightGridChecks} independent integer-scaled decimal-equality cases`);

const cubeExampleInput = { length: 24, width: 16, height: 12, cartons: 20, unit: "in" };
const cubeExample = calculators["carton-cube"](cubeExampleInput);
assert.strictEqual(cubeExample.primary, "1.51 m³ total");
assert.strictEqual(cubeExample.values["Cube per carton"], "4608 in³");
assert.strictEqual(cubeExample.values["Cubic meters per carton"], "0.075512 m³");
assert.strictEqual(cubeExample.values["Cubic feet per carton"], "2.666667 ft³");
assert.strictEqual(cubeExample.values["Total cubic feet"], "53.333 ft³");
checks += 5;
const cubeSingle = calculators["carton-cube"]({ ...cubeExampleInput, cartons: 1 });
assert.strictEqual(cubeSingle.values["Cubic meters per carton"], cubeExample.values["Cubic meters per carton"]);
assert.strictEqual(cubeSingle.values["Cubic feet per carton"], cubeExample.values["Cubic feet per carton"]);
checks += 2;
const cubeOneFoot = calculators["carton-cube"]({ length: 12, width: 12, height: 12, cartons: 1, unit: "in" });
assert.strictEqual(cubeOneFoot.values["Cubic meters per carton"], "0.028317 m³");
assert.strictEqual(cubeOneFoot.values["Cubic feet per carton"], "1 ft³");
const cubeOneMeter = calculators["carton-cube"]({ length: 100, width: 100, height: 100, cartons: 1, unit: "cm" });
assert.strictEqual(cubeOneMeter.values["Cubic meters per carton"], "1 m³");
assert.strictEqual(cubeOneMeter.values["Cubic feet per carton"], "35.314667 ft³");
assert.strictEqual(cubeOneMeter.values["Total cubic feet"], "35.315 ft³");
checks += 5;
const cubeMetric = calculators["carton-cube"]({ length: 60.96, width: 40.64, height: 30.48, cartons: 20, unit: "cm" });
assert.strictEqual(cubeMetric.primary, cubeExample.primary);
for (const key of ["Cubic meters per carton", "Cubic feet per carton", "Total cubic feet"]) {
  assert.strictEqual(cubeMetric.values[key], cubeExample.values[key]);
  checks += 1;
}
checks += 1;
const cubeSmall = calculators["carton-cube"]({ length: 1, width: 1, height: 1, cartons: 2, unit: "cm" });
assert.strictEqual(cubeSmall.values["Cubic meters per carton"], "0.000001 m³");
assert.strictEqual(cubeSmall.values["Cubic feet per carton"], "0.000035 ft³");
assert.deepStrictEqual(calculators["carton-cube"](cubeExampleInput), cubeExample);
checks += 3;
assert.deepStrictEqual(calculators["carton-cube"]({ length: 10, width: 5, height: 5, cartons: 1, unit: "cm" }), {
  primary: "0.00025 m³ total",
  values: { "Cube per carton": "250 cm³", "Cubic meters per carton": "0.00025 m³", "Cubic feet per carton": "0.008829 ft³", "Carton count": "1", "Total cubic feet": "0.009 ft³" }
});
assert.strictEqual(cubeSmall.values["Total cubic feet"], "0.0000706 ft³");
assert.strictEqual(cubeSmall.primary, "0.000002 m³ total");
const cubeTiny = calculators["carton-cube"]({ length: 0.5, width: 0.5, height: 0.5, cartons: 1, unit: "cm" });
assert.strictEqual(cubeTiny.values["Cubic meters per carton"], "1.25e-7 m³");
assert.strictEqual(calculators["carton-cube"]({ length: 10, width: 5, height: 5, cartons: 2, unit: "cm" }).primary, "0.001 m³ total");
checks += 5;

// Pallet-height decimal equality: independently specified decimal totals.
const heightEngine = calculators["pallet-height"];
const heightCeilingCases = [
  [{ palletHeight: 5, caseHeight: 10.1, layers: 7, topAllowance: 1.4, maxHeight: 77.1, unit: "in" }, "77.1 in"],
  [{ palletHeight: 0, caseHeight: 0.1, layers: 3, topAllowance: 0, maxHeight: 0.3, unit: "cm" }, "0.3 cm"],
  [{ palletHeight: 0.17, caseHeight: 0.1, layers: 3, topAllowance: 0, maxHeight: 0.47, unit: "cm" }, "0.47 cm"],
  [{ palletHeight: 0.1, caseHeight: 0.1, layers: 1, topAllowance: 0.1, maxHeight: 0.3, unit: "in" }, "0.3 in"],
  [{ palletHeight: 0, caseHeight: 0.000001, layers: 3, topAllowance: 0.000001, maxHeight: 0.000004, unit: "cm" }, "0 cm"],
  [{ palletHeight: 0, caseHeight: 10, layers: 10000, topAllowance: 0, maxHeight: 100000, unit: "cm" }, "100000 cm"]
];
for (const [input, expected] of heightCeilingCases) {
  const result = heightEngine(input);
  assert.strictEqual(result.primary, expected);
  assert.strictEqual(result.values["Remaining height"], "0 " + input.unit);
  assert.deepStrictEqual(heightEngine(Object.fromEntries(Object.entries(input).map(([k, v]) => [k, String(v)]))), result);
  checks += 3;
}
const heightDefaults = { palletHeight: 6, caseHeight: 10, layers: 6, topAllowance: 2, maxHeight: 72, unit: "in" };
assert.deepStrictEqual(heightEngine(heightDefaults), { primary: "68 in", values: {
  "Load height": "60 in", "Base and top allowance": "8 in", "Remaining height": "4 in"
} });
checks += 1;
for (const input of [
  { ...heightCeilingCases[0][0], topAllowance: 1.400000000001 },
  { ...heightCeilingCases[1][0], topAllowance: 0.000000000001 },
  { ...heightCeilingCases[2][0], palletHeight: 0.170000000001 },
  { ...heightDefaults, layers: 8 }
]) {
  assert.throws(() => heightEngine(input), /exceeds the entered maximum/);
  checks += 1;
}
// Integer arithmetic constructs exact-decimal equality, clearance and true excess.
// Each triple exercises the comparison without copying its floating-point rule.
let heightGridChecks = 0;
for (const [divisor, offset, layersList] of [
  [100, 0, [1, 2, 3, 7, 10, 10000]],
  [1000000, 0, [1, 2, 3, 7, 10, 10000]],
  [100, 900000, [1, 2, 3, 7, 10]]
]) {
  for (const layers of layersList) {
    for (let h = 1; h <= 20; h++) {
      for (let b = 0; b < 8; b++) {
        for (let t = 0; t < 8; t++) {
          const totalSteps = b + (offset + h) * layers + t;
          const input = { palletHeight: b / divisor, caseHeight: (offset + h) / divisor, layers, topAllowance: t / divisor, maxHeight: totalSteps / divisor };
          assert.strictEqual(heightEngine(input).values["Remaining height"], "0 in");
          assert.doesNotThrow(() => heightEngine({ ...input, maxHeight: (totalSteps + 0.5) / divisor }));
          assert.throws(() => heightEngine({ ...input, maxHeight: (totalSteps - 0.5) / divisor }), /exceeds the entered maximum/);
          heightGridChecks += 3;
        }
      }
    }
  }
}
checks += heightGridChecks;
console.log("PALLET HEIGHT CEILING GRID PASS — " + heightGridChecks + " integer-oracle equality, clearance and genuine-excess checks");


// Two-level pack breakdown and full-case ordering: exhaustive integer oracle.
{
  const parse = (text) => Number(String(text).split(" ")[0].replaceAll(",", ""));
  for (let perInner = 1; perInner <= 7; perInner += 1) {
    for (let inners = 1; inners <= 6; inners += 1) {
      for (let units = 1; units <= 120; units += 1) {
        const r = calculators["inner-pack-breakdown"]({ units, unitsPerInner: perInner, innersPerMaster: inners });
        const masters = parse(r.values["Full master cartons"]);
        const extra = parse(r.values["Extra full inner packs"]);
        const loose = parse(r.values["Loose eaches"]);
        assert.strictEqual(masters * perInner * inners + extra * perInner + loose, units, "pack breakdown must reconcile");
        assert.ok(extra < inners && loose < perInner, "remainders must be smaller than the next pack level");
        checks += 2;
      }
    }
  }
  for (let perCase = 1; perCase <= 30; perCase += 1) {
    for (let requested = 1; requested <= 200; requested += 1) {
      for (const minimum of [0, 50, 199]) {
        const r = calculators["case-order-quantity"]({ requested, perCase, minimum, secondPack: 0 });
        let orderCases = 0;
        while (orderCases * perCase < requested || orderCases * perCase < minimum) orderCases += 1;
        assert.strictEqual(r.primary, `Order ${orderCases.toLocaleString("en-US")} ${orderCases === 1 ? "case" : "cases"} = ${(orderCases * perCase).toLocaleString("en-US")} units`);
        checks += 1;
      }
    }
  }
  for (let a = 1; a <= 40; a += 1) {
    for (let b = 1; b <= 40; b += 1) {
      let common = 1;
      while (common % a || common % b) common += 1;
      const r = calculators["case-order-quantity"]({ requested: 1, perCase: a, minimum: 0, secondPack: b });
      assert.ok(r.values["Smallest quantity in full cases of both packs"].startsWith(`${common.toLocaleString("en-US")} units`), `common multiple ${a}/${b}`);
      checks += 1;
    }
  }
  assert.strictEqual(calculators["case-order-quantity"]({ requested: 1000, perCase: 225, minimum: 0, secondPack: 160 }).values["First common quantity at or above the request"], "7,200 units");
  assert.deepStrictEqual(calculators["inner-pack-breakdown"]({ units: "1457", unitsPerInner: "6", innersPerMaster: "4" }), calculators["inner-pack-breakdown"]({ units: 1457, unitsPerInner: 6, innersPerMaster: 4 }));
  for (const bad of [0.5, -1, "", undefined, NaN, Infinity]) {
    throws("inner-pack-breakdown", { units: bad, unitsPerInner: 6, innersPerMaster: 4 });
    throws("case-order-quantity", { requested: 10, perCase: bad, minimum: 0, secondPack: 0 });
  }
  throws("case-order-quantity", { requested: 10, perCase: 6, minimum: 2.5, secondPack: 0 });
  checks += 2;
  console.log("PACK QUANTITY ORACLE PASS — inner-pack breakdown, full-case rounding, minimum order, and two-pack common multiples");
}

assert.strictEqual(Object.keys(calculators).length, 44, "Expected 44 calculator implementations");
assert.ok(checks >= 213, `Expected at least 213 independent checks; found ${checks}`);
console.log(`CALCULATION VERIFICATION PASS — ${Object.keys(calculators).length} calculators, ${checks} independent checks`);

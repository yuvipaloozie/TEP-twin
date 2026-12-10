import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const register = JSON.parse(readFileSync(new URL("../plant/register.json", import.meta.url), "utf8"));
const pipeOptions = [
  { nps: 4, odMm: 114.30, wallMm: 6.02 },
  { nps: 5, odMm: 141.30, wallMm: 6.55 },
  { nps: 6, odMm: 168.28, wallMm: 7.11 },
];
const candidateNps = 6;
const velocityScreenMps = 2.0;
const roughnessM = 0.000045;
const coilReferenceFlowM3h = 105;
const coilReferenceLossKpa = 50;
const flows = [93, 102, 105, 120];
const utilityCases = [
  { name: "low differential", supplyKpaA: 360, returnKpaA: 260 },
  { name: "nominal", supplyKpaA: 440, returnKpaA: 310 },
  { name: "high differential", supplyKpaA: 500, returnKpaA: 325 },
];
const cold = { rho: 992, mu: 0.000653 };
const hot = { rho: 962, mu: 0.000297 };
const hotVaporPressureKpaA = 84.6;
const segments = [
  { ref: "CW-001", lengthM: 35, k: 5, water: cold },
  { ref: "CW-002", lengthM: 15, k: 4, water: hot },
  { ref: "CW-003", lengthM: 20, k: 4, water: hot },
];
const valve = register.valves.find(item => item.tag === "TCV-102");
const lines = segments.map(({ ref }) => register.lines.find(line => line.ref === ref));
assert.ok(lines.every(Boolean), "Expected cooling line references");
assert.equal(lines[1].to.id, valve.id);
assert.equal(lines[2].from.id, valve.id);

function pipeLoss(diameterM, massFlow, { lengthM, k, water }) {
  const area = Math.PI * diameterM ** 2 / 4;
  const velocityMps = massFlow / (water.rho * area);
  const reynolds = water.rho * velocityMps * diameterM / water.mu;
  assert.ok(reynolds > 4000, "Haaland turbulent friction correlation");
  const friction = (-1.8 * Math.log10((roughnessM / (3.7 * diameterM)) ** 1.11 + 6.9 / reynolds)) ** -2;
  const lossKpa = (friction * lengthM / diameterM + k) * water.rho * velocityMps ** 2 / 2000;
  return { velocityMps, lossKpa };
}

const round = (value, digits = 2) => Number(value.toFixed(digits));
const option = pipeOptions.find(x => x.nps === candidateNps);
const diameter = ({ odMm, wallMm }) => (odMm - 2 * wallMm) / 1000;
const losses = (flow, pipe) => segments.map(segment =>
  pipeLoss(diameter(pipe), flow * cold.rho / 3600, segment));
const sum = (values) => values.reduce((a,b) => a + b, 0);
const candidates = pipeOptions.map(pipe => {
  const estimate = losses(120, pipe);
  return {
    nps: pipe.nps, idMm: round(1000 * diameter(pipe)),
    peakVelocityMps: round(Math.max(...estimate.map(p => p.velocityMps))),
    pipeAndFittingsKpaAt120: round(sum(estimate.map(p => p.lossKpa))),
  };
});

const cases = flows.flatMap(flow => {
  const [supply, beforeValve, afterValve] = losses(flow, option);
  const pipeFittingKpa = sum([supply.lossKpa, beforeValve.lossKpa, afterValve.lossKpa]);
  const coilKpa = coilReferenceLossKpa * (flow / coilReferenceFlowM3h) ** 2;
  const hotFlowM3h = flow * cold.rho / hot.rho;
  const hotFlowGpm = hotFlowM3h * 4.40286754;
  return utilityCases.map(utility => {
    // The worksheet assumes equal endpoint and valve elevations.
    const p1 = utility.supplyKpaA - supply.lossKpa - coilKpa - beforeValve.lossKpa;
    const p2 = utility.returnKpaA + afterValve.lossKpa;
    const valveKpa = p1 - p2;
    const cv = valveKpa > 0 ? hotFlowGpm * Math.sqrt((hot.rho / 999.0) / (valveKpa / 6.894757293)) : null;
    return {
      flowM3h: flow, utility: utility.name, hotVelocityMps: round(afterValve.velocityMps),
      legsKpa: [supply, beforeValve, afterValve].map(leg => round(leg.lossKpa)),
      pipeFittingKpa: round(pipeFittingKpa), coilKpa: round(coilKpa),
      valveKpa: round(valveKpa), p1KpaA: round(p1), p2KpaA: round(p2),
      outletVaporPressureMarginKpa: round(p2 - hotVaporPressureKpaA),
      nonChokedCv: cv === null ? null : round(cv, 0),
    };
  });
});
assert.ok(candidates.find(c => c.nps === 6).peakVelocityMps < velocityScreenMps);
console.log(JSON.stringify({ candidates, cases }, null, 2));

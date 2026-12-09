import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  columnIds, columnLabels, columnUnits, initSync, Scenario, selfCheckDigest, Sim, version,
} from "./runtime/tepsim_wasm.mjs";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const readRuntime = (name) => readFileSync(new URL("./runtime/" + name, import.meta.url));
const runtimeHashes = {
  "tepsim_wasm.mjs": "4f56d632004f3f207954b883c8751f19d5a3c305a8a1e29aba08418f3d6bc58c",
  "tepsim_wasm_bg.wasm": "5bb83e1a3e38f65d806e62a19dad4420ac24b875e4d81b83e1c3eb750ee3a776",
};
for (const [name, hash] of Object.entries(runtimeHashes)) {
  assert.equal(sha256(readRuntime(name)), hash, name + " runtime hash");
}
initSync({ module: readRuntime("tepsim_wasm_bg.wasm") });
assert.equal(selfCheckDigest(), "c8a26889992f1719", "upstream runtime self-check");

const seed = 1234567891;
const durationHours = 24;
const onsetHours = 8;
const stepSeconds = 1;
const sampleSeconds = 180;
const disturbance = {
  idv: 4,
  onset_hours: onsetHours,
  kind: "step",
  variable: "Reactor cooling-water inlet temperature",
  magnitude_deg_c: 5,
};
const baseText = [
  "tepsim.scenario.v1", "seed=" + seed, "hours=" + durationHours,
  "step=" + (stepSeconds / 3600), "every=" + (sampleSeconds / stepSeconds),
  "faults=", "controlled=1", "idv12=0", "trip=1", "continuous=0", "integrator=euler",
].join(";");

const columns = Array.from(columnIds());
const labels = Array.from(columnLabels());
const units = Array.from(columnUnits());
assert.equal(columns.length, 54);

function simulate(id, event) {
  const events = event ? event.onset_hours + ":start:" + event.idv : "";
  const scenario = Scenario.fromText(baseText + ";events=" + events);
  const sim = new Sim(scenario);
  try {
    assert.equal(sim.rowWidth, columns.length);
    const rows = [];
    const activeTimes = [];
    for (let index = 0; index < sim.totalSamples; index += 1) {
      const row = Array.from(sim.stepChunk(1));
      assert.equal(row.length, columns.length);
      assert.ok(row.every(Number.isFinite), id + " has nonfinite values");
      assert.ok(Math.abs(row[0] - ((index + 1) * sampleSeconds - stepSeconds) / 3600) < 1e-10);
      const active = Array.from(sim.activeFaults);
      if (active.length) {
        assert.deepEqual(active, [event?.idv]);
        assert.ok(row[0] >= onsetHours - 1e-10);
        activeTimes.push(row[0]);
      } else {
        assert.ok(!event || row[0] <= onsetHours + 1e-10);
      }
      rows.push(row);
    }
    assert.equal(sim.outcome, "completed");
    assert.equal(rows.length, durationHours * 3600 / sampleSeconds);
    const csv = columns.join(",") + "\n" + rows.map(row => row.join(",")).join("\n") + "\n";
    return {
      rows, csv,
      manifest: {
        id, file: id + ".csv", csv_sha256: sha256(csv),
        scenario: scenario.text, scenario_digest: scenario.digest(),
        seed, outcome: sim.outcome, sample_count: rows.length,
        ground_truth: event ? [{
          ...event,
          first_active_sample_hours: activeTimes[0],
        }] : [],
      },
    };
  } finally {
    sim.free();
    scenario.free();
  }
}

const normal = simulate("normal", null);
const cooling = simulate("reactor-cooling-disturbance", disturbance);
const firstActive = cooling.manifest.ground_truth[0].first_active_sample_hours;
assert.ok(firstActive >= onsetHours - 1e-10 && firstActive <= onsetHours + sampleSeconds / 3600 + 1e-10);

const onsetIndex = onsetHours * 3600 / sampleSeconds;
assert.deepEqual(normal.rows.slice(0, onsetIndex), cooling.rows.slice(0, onsetIndex));
const meanAfterOnset = (rows, column) =>
  rows.slice(onsetIndex).reduce((sum, row) => sum + row[column], 0) /
  (rows.length - onsetIndex);

const reactorTemperature = columns.indexOf("XMEAS_9_reactor_temperature");
const coolingValve = columns.findIndex(id => id.startsWith("XMV_10_"));
assert.ok(reactorTemperature > 0 && coolingValve > 0, "expected TEP channel IDs");
const meanDifference = (column) =>
  meanAfterOnset(cooling.rows, column) - meanAfterOnset(normal.rows, column);
const temperatureDifference = meanDifference(reactorTemperature);
const valveDifference = meanDifference(coolingValve);
assert.ok(Math.abs(temperatureDifference) < 0.1, "reactor temperature remains near baseline");
assert.ok(valveDifference > 0.1, "cooling-valve command rises after disturbance");

const output = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL("./data/", import.meta.url));
mkdirSync(output, { recursive: true });
for (const run of [normal, cooling]) {
  writeFileSync(resolve(output, run.manifest.file), run.csv);
}
const manifest = {
  release: "0.1.0",
  simulator: {
    name: "TEP-Rust",
    runtime: "Official TEP Studio WebAssembly build",
    version: version(),
    upstream_deployment: "https://api.github.com/repos/jkitchin/tep-rust/deployments/6160793368",
    source_revision: "62388b06d0be28b12495d7f9718460542066eae9",
    self_check_digest: selfCheckDigest(),
    runtime_sha256: runtimeHashes,
  },
  duration_hours: durationHours, integration_step_seconds: stepSeconds,
  sample_interval_seconds: sampleSeconds,
  signals: columns.map((id, index) => ({ id, label: labels[index], unit: units[index] })),
  runs: [normal.manifest, cooling.manifest],
};
writeFileSync(resolve(output, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Generated " + normal.rows.length + " samples per run with " + (columns.length - 1) + " signals.");
console.log("IDV(4): onset " + onsetHours + " h; first active sample " + firstActive + " h.");
console.log("Post-onset means (disturbed minus normal): XMEAS(9) " +
  temperatureDifference.toFixed(4) + " deg C; XMV(10) " + valveDifference.toFixed(4) + " percentage points.");

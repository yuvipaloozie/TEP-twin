import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = name => readFileSync(new URL("../data/" + name, import.meta.url), "utf8");
const manifest = JSON.parse(read("manifest.json"));
const revision = "62388b06d0be28b12495d7f9718460542066eae9";
assert.equal(manifest.simulator.source_revision, revision, "Recheck model constants for a new revision");

const variables = {
  time: "time_hours",
  level: "XMEAS_8_reactor_level",
  reactor: "XMEAS_9_reactor_temperature",
  outlet: "XMEAS_21_reactor_cw_outlet",
  valve: "XMV_10_reactor_cw_flow",
  agitator: "XMV_12_agitator_speed",
};

function samplesFor(run) {
  const csv = read(run.file);
  assert.equal(createHash("sha256").update(csv).digest("hex"), run.csv_sha256, run.file);
  const [header, ...lines] = csv.trimEnd().split(/\r?\n/);
  const columns = header.split(",");
  const indexes = Object.fromEntries(
    Object.entries(variables).map(([name, column]) => {
      const index = columns.indexOf(column);
      assert.ok(index >= 0, "Missing " + column);
      return [name, index];
    }),
  );
  assert.equal(lines.length, run.sample_count, run.id);
  return lines.map(line => {
    const values = line.split(",");
    const sample = Object.fromEntries(
      Object.entries(indexes).map(([name, index]) => [name, Number(values[index])]),
    );
    assert.ok(Object.values(sample).every(Number.isFinite), run.file);
    return sample;
  });
}

function evaluate(sample, inlet) {
  // Steady-window proxies for the lagged valve states, computed per sample.
  const flow = sample.valve * 1000 / 100;
  const agitator = (sample.agitator + 150) / 100;
  const wetted = sample.level > 50 ? 1 : sample.level < 10
    ? 0 : Math.fround(0.025) * sample.level - 0.25;
  const ua = wetted * (-0.5 * agitator ** 2 + 2.75 * agitator - 2.5) * 0.85549;

  return {
    ...sample, inlet, flow, ua,
    rise: sample.outlet - inlet,
    approach: sample.reactor - sample.outlet,
    waterDuty: flow * Math.fround(500.53) * (sample.outlet - inlet) *
      Math.fround(1.8) / 1e6,
    coilDuty: ua * (sample.reactor - sample.outlet),
  };
}

const normal = manifest.runs.find(run => run.id === "normal");
const disturbed = manifest.runs.find(run => run.id === "reactor-cooling-disturbance");
assert.deepEqual(normal.ground_truth, []);
assert.equal(disturbed.ground_truth.length, 1);
const event = disturbed.ground_truth[0];
assert.equal(event.idv, 4);
assert.equal(event.magnitude_deg_c, 5);
const normalSamples = samplesFor(normal);
const disturbedSamples = samplesFor(disturbed);
assert.deepEqual(normalSamples.filter(s => s.time < event.onset_hours),
  disturbedSamples.filter(s => s.time < event.onset_hours));

const windows = [
  ["normal", normalSamples, 35],
  ["IDV(4)", disturbedSamples, 35 + event.magnitude_deg_c],
];
for (const [label, samples, inlet] of windows) {
  const steady = samples.filter(sample => sample.time >= event.onset_hours + 2)
    .map(sample => evaluate(sample, inlet));
  assert.ok(steady.length > 0);
  const values = key => steady.map(row => row[key]);
  const mean = key => values(key).reduce((sum, value) => sum + value, 0) / steady.length;
  const range = key => [Math.min(...values(key)), Math.max(...values(key))];
  const waterDuty = mean("waterDuty");
  const coilDuty = mean("coilDuty");
  const mismatchPercent = 100 * Math.abs(waterDuty - coilDuty) / coilDuty;
  assert.ok(range("rise")[0] > 0 && range("approach")[0] > 0, label);
  assert.ok(range("level")[0] > 50, label + ": wetted coil");
  assert.ok(mismatchPercent < 1, label + ": steady-window duty consistency");

  console.log(JSON.stringify({
    case: label, samples: steady.length, start_hours: event.onset_hours + 2,
    inlet_deg_c: inlet, mean_outlet_deg_c: mean("outlet"),
    mean_reactor_deg_c: mean("reactor"), mean_valve_command_percent: mean("valve"),
    valve_command_window_range_percent: range("valve"),
    valve_command_full_run_range_percent: [
      Math.min(...samples.map(row => row.valve)), Math.max(...samples.map(row => row.valve)),
    ],
    minimum_reactor_level_percent: range("level")[0], mean_water_rise_deg_c: mean("rise"),
    flow_proxy_model_units: mean("flow"), flow_proxy_window_range: range("flow"),
    coil_duty_mmbtu_per_hour: coilDuty, water_duty_mmbtu_per_hour: waterDuty,
    duty_mismatch_percent: mismatchPercent,
  }, null, 2));
}

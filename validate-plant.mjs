import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const plant = readJson("./plant/plant.json");
const manifest = readJson("./data/manifest.json");

assert.equal(plant.schema_version, "0.1.0", "unsupported plant record version");
assert.equal(plant.simulator_revision, manifest.simulator.source_revision, "simulator revision");

const records = new Map();
const tags = new Set();
const types = {
  equipment: "equipment", boundaries: "boundary", streams: "stream",
  instruments: "instrument", loops: "loop", signals: "signal", disturbances: "disturbance",
};

for (const [collection, type] of Object.entries(types)) {
  for (const record of plant[collection]) {
    assert.equal(typeof record.id, "string");
    assert.ok(record.id.startsWith(plant.plant_id + "." + type + "."), record.id + ": ID namespace");
    assert.ok(!records.has(record.id), record.id + ": duplicate ID");
    assert.ok(record.source_refs.length, record.id + ": missing provenance");
    for (const source of record.source_refs) {
      assert.ok(Object.hasOwn(plant.sources, source), record.id + ": unknown source " + source);
    }
    if (record.tag) {
      assert.ok(!tags.has(record.tag), "duplicate tag " + record.tag);
      tags.add(record.tag);
    }
    records.set(record.id, { record, type });
  }
}

function ref(owner, field, ...allowedTypes) {
  const linked = records.get(owner[field]);
  assert.ok(linked, owner.id + ": unresolved " + field + " " + owner[field]);
  assert.ok(allowedTypes.includes(linked.type), owner.id + ": wrong record type for " + field);
  return linked.record;
}

for (const stream of plant.streams) {
  const from = ref(stream, "from", "equipment", "boundary", "instrument");
  const to = ref(stream, "to", "equipment", "boundary", "instrument");
  for (const endpoint of [from, to]) {
    if (endpoint.id.includes(".instrument.")) {
      assert.equal(endpoint.kind, "control_valve", stream.id + ": stream endpoint instrument");
    }
  }
  assert.notEqual(stream.from, stream.to, stream.id + ": identical stream endpoints");
}

for (const instrument of plant.instruments) {
  if (instrument.mounted_on) ref(instrument, "mounted_on", "equipment", "stream");
}

const columns = new Set();
const manifestSignals = new Map(manifest.signals.map(signal => [signal.id, signal]));
for (const signal of plant.signals) {
  ref(signal, "about", "equipment", "stream", "instrument");
  if (signal.producer) ref(signal, "producer", "instrument");
  if (signal.consumer) ref(signal, "consumer", "instrument");
  assert.ok(Object.hasOwn(signal, "csv_column"), signal.id + ": missing CSV binding declaration");
  if (signal.csv_column === null) continue;
  assert.ok(["measurement", "command"].includes(signal.kind), signal.id + ": invalid exported signal kind");
  assert.ok(!columns.has(signal.csv_column), signal.id + ": duplicate CSV binding");
  const upstream = manifestSignals.get(signal.csv_column);
  assert.ok(upstream, signal.id + ": missing manifest column " + signal.csv_column);
  assert.equal(upstream.unit, signal.unit, signal.id + ": unit");
  assert.ok(upstream.label.startsWith(signal.model_ref + " "), signal.id + ": upstream variable reference");
  columns.add(signal.csv_column);
}

for (const loop of plant.loops) {
  ref(loop, "controlled_equipment", "equipment");
  assert.equal(ref(loop, "controller", "instrument").kind, "temperature_controller", loop.id);
  const input = ref(loop, "input_signal", "signal");
  const output = ref(loop, "output_signal", "signal");
  assert.equal(input.kind, "measurement", loop.id + ": process variable");
  assert.equal(input.consumer, loop.controller, loop.id + ": input wiring");
  assert.equal(output.producer, loop.controller, loop.id + ": output wiring");

  if (loop.setpoint_signal) {
    const setpoint = ref(loop, "setpoint_signal", "signal");
    assert.equal(setpoint.kind, "setpoint", loop.id);
    assert.equal(setpoint.consumer, loop.controller, loop.id + ": setpoint wiring");
    assert.ok(plant.loops.some(parent => parent.output_signal === setpoint.id), loop.id + ": no upstream loop");
  }
  if (output.kind === "setpoint") {
    assert.ok(plant.loops.some(child => child.setpoint_signal === output.id), loop.id + ": no downstream loop");
  } else {
    const valve = ref(loop, "final_element", "instrument");
    assert.equal(valve.kind, "control_valve", loop.id);
    assert.equal(output.kind, "command", loop.id);
    assert.equal(output.consumer, valve.id, loop.id + ": valve command wiring");
  }
}

const idvs = new Set();
for (const disturbance of plant.disturbances) {
  assert.equal(ref(disturbance, "target_signal", "signal").kind, "model_value", disturbance.id);
  assert.ok(!idvs.has(disturbance.idv), disturbance.id + ": duplicate disturbance number");
  idvs.add(disturbance.idv);
}

for (const run of manifest.runs) {
  const csv = readFileSync(new URL("./data/" + run.file, import.meta.url), "utf8");
  const header = new Set(csv.split(/\r?\n/, 1)[0].split(","));
  for (const column of columns) assert.ok(header.has(column), run.file + ": missing " + column);
  for (const event of run.ground_truth) assert.ok(idvs.has(event.idv), run.id + ": unresolved IDV " + event.idv);
}

console.log("Validated " + records.size + " plant records, " + columns.size +
  " exported signal bindings and " + manifest.runs.length + " runs.");

import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const json = path => JSON.parse(read(path));
const reg = json("./plant/register.json");
const cooling = json("./plant/plant.json");
const manifest = json("./data/manifest.json");

assert.equal(reg.schema_version, "0.1.0");
assert.equal(reg.plant_id, cooling.plant_id);
assert.equal(reg.simulator_revision, manifest.simulator.source_revision);

const collections = [
  "equipment", "boundaries", "junctions", "valves", "instruments", "model_points", "lines", "connections",
];
const records = new Map();
const tags = new Set();
for (const type of collections) {
  for (const record of reg[type]) {
    assert.ok(record.id.startsWith("tep."), record.id);
    assert.ok(!records.has(record.id), "Duplicate ID: " + record.id);
    records.set(record.id, { record, type });
    if (record.tag) {
      assert.ok(!tags.has(record.tag), "Duplicate tag: " + record.tag);
      tags.add(record.tag);
    }
    for (const action of record.engineering ?? []) {
      assert.ok(Object.hasOwn(reg.engineering_actions, action), "Unknown engineering action: " + action);
    }
  }
}
function ref(id, ...types) {
  const result = records.get(id);
  assert.ok(result && types.includes(result.type), "Unresolved or invalid reference: " + id);
  return result.record;
}

function dxfTexts(sheet) {
  const fields = read("./drawings/TEP-PID-" + sheet + ".dxf").trimEnd().split(/\r?\n/);
  const texts = [];
  let inEntities = false;
  let type;
  let values;
  for (let i = 0; i < fields.length; i += 2) {
    const code = fields[i].trim();
    const value = fields[i + 1]?.trim();
    if (code === "2" && value === "ENTITIES") inEntities = true;
    if (!inEntities) continue;
    if (code === "0") {
      if (type === "TEXT") texts.push(values);
      if (value === "ENDSEC") break;
      type = value;
      values = {};
    } else if (type === "TEXT") {
      values[code] = value;
    }
  }
  assert.ok(texts.length, "Missing DXF text: " + sheet);
  return texts.map(t => ({ text: t["1"], x: Number(t["11"] ?? t["10"]), y: Number(t["21"] ?? t["20"]) }));
}
const sheetIds = ["001", "002", "003", "004", "005"];
const sheetText = new Map(sheetIds.map(sheet => [sheet, dxfTexts(sheet)]));
function drawn(sheet, label) {
  const entries = sheetText.get(sheet);
  assert.ok(entries, "Unknown sheet: " + sheet);
  if (entries.some(e => e.text === label || e.text.startsWith(label + " / "))) return true;
  const [functionCode, number] = label.split("-");
  return entries.some(a => a.text === functionCode && entries.some(b =>
    b.text === number && Math.abs(a.x - b.x) < 1.5 && a.y - b.y > 2.5 && a.y - b.y < 5));
}
function continuation(ref, [from, to]) {
  assert.ok(drawn(from, ref), ref + " missing on " + from);
  assert.ok(drawn(to, ref), ref + " missing on " + to);
  for (const [sheet, direction] of [[from, "TO " + to], [to, "FROM " + from]]) {
    const entries = sheetText.get(sheet);
    assert.ok(entries.some(a => a.text === ref && entries.some(b =>
      b.text.startsWith(direction) && Math.abs(a.x - b.x) < 14 && a.y - b.y > 2 && a.y - b.y < 10)),
    ref + " missing paired direction label on " + sheet);
  }
}

for (const record of [...reg.equipment, ...reg.valves, ...reg.instruments]) {
  assert.ok(record.engineering.length, record.tag + ": missing engineering flags");
  for (const sheet of record.sheets) assert.ok(drawn(sheet, record.tag), record.tag + " missing on " + sheet);
}
const drawnTagPatterns = /^(R|E|V|C|T|FCV|LCV|TCV|FT|FIC|TT|TIC|PT|LT|LIC|FY)-\d{3}$/;
for (const sheet of sheetIds) {
  const entries = sheetText.get(sheet);
  const names = new Set(entries.map(e => e.text).filter(label => drawnTagPatterns.test(label)));
  for (const a of entries.filter(e => /^(FT|FIC|TT|TIC|PT|LT|LIC|FY)$/.test(e.text))) {
    for (const b of entries.filter(e => /^\d{3}$/.test(e.text))) {
      if (Math.abs(a.x - b.x) < 1.5 && a.y - b.y > 2.5 && a.y - b.y < 5) {
        names.add(a.text + "-" + b.text);
      }
    }
  }
  assert.deepEqual([...names].sort(), [...reg.equipment, ...reg.valves, ...reg.instruments]
    .filter(record => record.sheets.includes(sheet)).map(record => record.tag).sort(), "Tag coverage on " + sheet);
}

const signals = new Map(manifest.signals.map(signal => [signal.id, signal]));
for (const [modelRef, binding] of Object.entries(reg.channels)) {
  const upstream = signals.get(binding.csv_column);
  assert.ok(upstream?.label.startsWith(modelRef + " "), modelRef);
  assert.equal(binding.unit, upstream.unit, modelRef);
}
function checkModelChannel(modelRef) {
  if (/^(XMEAS|XMV)\(\d+\)$/.test(modelRef)) {
    assert.ok(Object.hasOwn(reg.channels, modelRef), "Missing channel: " + modelRef);
  }
}
for (const item of [...reg.instruments, ...reg.valves, ...reg.model_points]) checkModelChannel(item.model_ref);

const pipeNodes = ["equipment", "boundaries", "junctions", "valves"];
const lineRefs = new Set();
for (const line of reg.lines) {
  assert.ok(!lineRefs.has(line.ref), "Duplicate line reference: " + line.ref);
  lineRefs.add(line.ref);
  ref(line.from.id, ...pipeNodes);
  ref(line.to.id, ...pipeNodes);
  for (const valveId of line.valves) ref(valveId, "valves");
  assert.ok(line.engineering.includes("line-sizing") && line.engineering.includes("piping-spec"), line.id);
  assert.ok(["drawn", "register_only"].includes(line.reference_status), line.id);
  if (line.sheets.length === 2) continuation(line.ref, line.sheets);
  if (line.reference_status === "drawn") {
    for (const sheet of line.sheets) assert.ok(drawn(sheet, line.ref), line.ref + " missing on " + sheet);
  } else if (line.on_sheet_label) {
    assert.ok(drawn(line.sheets[0], line.on_sheet_label), "Missing utility label for " + line.ref);
  }
}
for (const valve of reg.valves) {
  const line = ref(valve.line_id, "lines");
  assert.ok(
    line.valves.includes(valve.id) || line.from.id === valve.id || line.to.id === valve.id, valve.id);
  ref(valve.controller_id, "instruments");
  assert.ok(reg.connections.some(c => c.from_id === valve.controller_id &&
    c.to_id === valve.id && c.kind === "command" && c.model_ref === valve.model_ref), valve.id);
}
assert.deepEqual(reg.valves.map(valve => valve.model_ref).sort(),
  Array.from({ length: 11 }, (_, i) => "XMV(" + (i + 1) + ")").sort());
for (const instrument of reg.instruments) {
  if (instrument.kind === "transmitter") ref(instrument.observes_id, "equipment", "lines");
}
for (const signal of reg.connections) {
  ref(signal.from_id, "instruments", "model_points");
  ref(signal.to_id, "instruments", "valves");
  checkModelChannel(signal.model_ref);
  if (signal.drawing_ref) continuation(signal.drawing_ref, signal.sheets);
}

for (const base of [...cooling.equipment, ...cooling.instruments]) {
  assert.equal(ref(base.id, "equipment", "instruments", "valves").tag, base.tag);
}
for (const base of cooling.streams) {
  const line = ref(base.id, "lines");
  assert.equal(line.from.id, base.from, line.id);
  assert.equal(line.to.id, base.to, line.id);
}

function printableEndpoint(endpoint) {
  const record = records.get(endpoint.id).record;
  return (record.tag ?? record.name) + (endpoint.connection ? " / " + endpoint.connection : "");
}
const header = [
  "line_id", "drawing_ref", "reference_status", "on_sheet_label", "sheet_from", "sheet_to",
  "original_tep_stream", "service", "from_id", "from", "to_id", "to", "valves",
  "nominal_size", "piping_class", "design_pressure", "design_temperature", "engineering_actions",
];
const csvField = value => {
  const s = String(value ?? "");
  return /[",\r\n]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
};
const rows = reg.lines.map(line => [
  line.id, line.ref, line.reference_status, line.on_sheet_label, line.sheets[0],
  line.sheets[1] ?? line.sheets[0], line.paper_stream, line.service, line.from.id,
  printableEndpoint(line.from), line.to.id, printableEndpoint(line.to),
  [...new Set([
    ...line.valves,
    ...[line.from.id, line.to.id].filter(id => records.get(id).type === "valves"),
  ])].map(id => ref(id, "valves").tag).join(" | "),
  line.nominal_size ?? "OPEN", line.piping_class ?? "OPEN", line.design_pressure ?? "OPEN",
  line.design_temperature ?? "OPEN", line.engineering.join(" | "),
]);
const csv = [header, ...rows].map(row => row.map(csvField).join(",")).join("\n") + "\n";
if (process.argv.includes("--export-line-list")) {
  writeFileSync(new URL("./plant/line-list.csv", import.meta.url), csv);
}
assert.equal(read("./plant/line-list.csv").replaceAll("\r\n", "\n"), csv, "Line list differs from the register");
console.log("Verified " + reg.equipment.length + " equipment, " + reg.valves.length + " valves, " +
  reg.instruments.length + " instruments/control functions, " + reg.lines.length + " lines and " +
  reg.connections.length + " control connections across " + sheetIds.length + " P&ID sheets.");

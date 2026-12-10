import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { build } = require("esbuild");
const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const manifest = JSON.parse(read("../data/manifest.json"));
const runs = {};
const selected = new Set([5,7,8,9,11,12,13,14,15,16,18,19,20,21,22,-5,-9,-10,-11]);
const ids = ["time_hours"];
const channels = {};
for (const signal of manifest.signals) {
  const match = signal.label.match(/^(XMEAS|XMV)\((\d+)\)/);
  if (!match) continue;
  const key = Number(match[2]) * (match[1] === "XMV" ? -1 : 1);
  if (!selected.has(key)) continue;
  channels[key] = { index:ids.length, unit:signal.unit.replace("Deg C","°C").replace("m3/hr","m³/h") };
  ids.push(signal.id);
}
if (Object.keys(channels).length !== selected.size) throw new Error("Missing replay channel.");
for (const run of manifest.runs) {
  const [header, ...records] = read("../data/" + run.file).trim().split(/\r?\n/);
  const columns = header.split(",");
  const indexes = ids.map(id => columns.indexOf(id));
  if (indexes.some(index => index < 0)) throw new Error("Run column missing: " + run.file);
  runs[run.id] = records.map(record => {
    const row = record.split(",");
    return indexes.map(index => Number(Number(row[index]).toFixed(5)));
  });
  if (runs[run.id].length !== run.sample_count || runs[run.id].some(row => row.some(value => !Number.isFinite(value)))) {
    throw new Error("Malformed run samples: " + run.file);
  }
}
const onset = manifest.runs.find(run => run.id === "reactor-cooling-disturbance").ground_truth[0].onset_hours;
await build({
  absWorkingDir:fileURLToPath(new URL(".",import.meta.url)),
  entryPoints:["model.js"],
  outfile:fileURLToPath(new URL("viewer.js",import.meta.url)),
  bundle:true,minify:true,format:"iife",platform:"browser",target:"es2022",
  nodePaths:process.env.NODE_PATH ? [process.env.NODE_PATH] : [],
  plugins:[{name:"replay-data",setup(plugin) {
    plugin.onResolve({filter:/^tep:telemetry$/}, () => ({path:"data",namespace:"replay"}));
    plugin.onLoad({filter:/.*/,namespace:"replay"}, () => ({contents:JSON.stringify({runs,channels,onset}),loader:"json"}));
  }}],
});

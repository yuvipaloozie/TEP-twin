# Plant-wide register and line list

The [plant register](register.json) covers the published TEP Twin PFD and P&IDs 001–005. It records six equipment items, 11 control valves, 31 instruments and control functions, 27 line segments, 35 control relationships, and seven model points identified on the sheets or in their notes. The [line list](line-list.csv) is a spreadsheet-ready export. Find the individual drawing files and continuation table in the [drawing index](../drawings/README.md).

## How to read the register

- **Identity.** Use the stable `id` as the join key. Equipment, valves and instruments carry their displayed tags and drawing numbers. Cooling records reuse the IDs in [plant.json](plant.json), which retains the detailed reactor cooling loop, state values, and disturbance metadata.
- **Process links.** A line names its source, destination, and any intervening valve. The optional `connection` text identifies the function of a connection. Nozzle numbers and mechanical details remain open. A valve may be a line endpoint when the drawing and existing register distinguish upstream and downstream segments.
- **Line references.** `drawn` references appear on the current sheets. `register_only` references identify visible connections that lack a numbered label on the current drawing, including segments of compressor suction, recirculation, the reboiler circuit, and utility runs. The register assigns these references for traceability. Formal piping line numbers and any further breaks remain engineering decisions. Original TEP stream numbers are a separate field.
- **Control links.** Instrument observations and valve commands join to the released CSV by `model_ref` and the `channels` table. The `connections` list includes measurement, command, cascade, and analyzer-trim relationships. Off-sheet signals have their matching drawing reference and source/destination sheets. Model points identify logical or simulator values where the current sheets leave physical instrument assignments open.
- **Open work.** A null design field, or `OPEN` in the exported line list, means the value still needs engineering. Every recorded equipment item, valve, instrument and line has action keys linked to `engineering_actions`. The reactor cooling heat-duty check remains in its [design basis](../design/reactor-cooling-basis.md).

## Engineering work by area

| Area | What still needs a basis |
| --- | --- |
| Feeds and reactor | Feed envelopes, reactor and coil design conditions, nozzle schedule, isolation and safeguards |
| Condenser and separator | Utility limits, exchanger and separator sizing, two-phase pressure drop and separator liquid transfer |
| Recycle and purge | Compressor performance and protection, purge disposal and backpressure, and sizing of the recirculation valve |
| Stripper and product | Column and reboiler duty cases, motive head for liquid transfer and circulation, steam/condensate conditions, and product backpressure |
| All lines and field hardware | Sizes, classes, design pressure and temperature, materials and end connections, valve capacity and fail action, instrument ranges and mounting, and reviewed vents, drains, isolation and protection |

Run `node validate-register.mjs` from the repository root to check every drawn equipment, valve and instrument tag, continuation labels and directions, local record references, simulator channels, and line-list synchronization. After changing the register, run `node validate-register.mjs --export-line-list` to regenerate the CSV. Run `node validate-plant.mjs` for the original reactor cooling case checks.

The [reactor cooling sizing study](../design/reactor-cooling-sizing.md) records the working candidate for CW-001 through CW-003 and TCV-102. Register design fields stay open pending confirmation of utility pressures, coil pressure drop and valve data.

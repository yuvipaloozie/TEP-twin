# TEP Twin

TEP Twin starts with the Tennessee Eastman Process (TEP) and aims to turn it into a coherent, reusable reference plant for research and experimentation. The long-term goal is an open dataset standard for linking process models, equipment, instruments, P&IDs, control narratives, alarms, operating records, and benchmark labels. TEP is the first reference implementation. The data model should eventually support other plants.

## v0.1 work in progress

The first milestone is a matched pair of closed-loop runs under the same operating configuration and random seed. Both cover 24 hours, with a one-second Euler integration step and one recorded sample every three minutes. Each CSV contains 480 samples across 41 measured and 12 manipulated variables, plus the simulator time column.

| Run | Contents |
| --- | --- |
| [Normal operation](data/normal.csv) | No injected disturbances |
| [Reactor cooling disturbance](data/reactor-cooling-disturbance.csv) | A 5 °C step in reactor cooling-water inlet temperature, TEP disturbance IDV(4), scheduled at hour 8 |

The [manifest](data/manifest.json) records channel names and units, exact scenario definitions, seed, run outcomes, event onset, first active sample, and checksums. The CSVs use TEP-Rust's native sample timestamps. They keep the disturbance ground truth in the manifest, outside the signal columns.

The paired runs match before the disturbance. After it, the mean cooling-water valve command XMV(10) rises by about 3.77 percentage points relative to the normal run while the mean reactor temperature XMEAS(9) changes by less than 0.01 °C. This is an example for tracing control behavior. A scored fault detection dataset will need independent runs and defined train/test splits.

## Reproduce the runs

With Node.js 22 or later, run from the repository root:

```sh
node generate.mjs
```

This regenerates both CSVs and the manifest under `data/`. Supply an alternate output directory as the first argument to generate a comparison copy. The generator verifies the included runtime files and upstream reference digest, checks both runs for completeness and expected label behavior, and confirms the pre-event and post-event controls response.

The runtime is the official [TEP-Rust WebAssembly deployment](https://github.com/jkitchin/tep-rust/actions/runs/33278563214), executed locally in Node without MATLAB or a separate build step. Its source revision and file hashes are in the manifest. See the [runtime notices](runtime/NOTICE.md) and the original [Downs and Vogel paper](https://doi.org/10.1016/0098-1354%2893%2980018-I).

## Conceptual drawing set

The [drawing index](drawings/README.md) lists all six P&ID sheets and their continuations. The [plant-wide register and line list](plant/REGISTER.md) link the drawn tags, line segments and simulator signals and record the open engineering work.

The [reactor cooling plant records](plant/README.md) map the published signals to equipment, tagged instruments, streams, and the two controllers in the cascade. Run `node validate-plant.mjs` to check those links against the dataset.

The [reactor cooling design basis](design/reactor-cooling-basis.md) checks the two runs against the model's cooling-water and coil-duty relationships and records which hydraulic and mechanical inputs we still need. Reproduce the check with `node design/reactor-cooling-check.mjs`.

**TEP-PFD-001** is the single-sheet process flow diagram for the full Tennessee Eastman Process. The [editable DXF](drawings/TEP-PFD-001.dxf) and [A4 plot](drawings/TEP-PFD-001.pdf) show the main equipment, original stream numbers, recycle and purge, and cooling-water and steam utility interfaces. Use TEP-PID-001 for the reactor cooling controls.

**TEP-PID-001, revision 01** is the conceptual reactor cooling P&ID. Its [editable DXF](drawings/TEP-PID-001.dxf) uses ISOCP lettering and CAD groups linked to plant record IDs. Review the [A4 plot](drawings/TEP-PID-001.pdf) alongside the design basis. Pipe size, pipe class, and control-valve specification remain open.

**TEP-PID-000** is the shared drawing-set legend. Use its [A4 plot](drawings/TEP-PID-000.pdf) and [editable DXF](drawings/TEP-PID-000.dxf) for the equipment and instrumentation symbols, line styles, tag formats, and engineering units across TEP Twin sheets.

## Cooling hydraulics and 3D replay

The [preliminary cooling sizing](design/reactor-cooling-sizing.md) gives pipe-size candidates, the pressure budget, and required valve Cv under three assumed utility pressure pairs. The supply and return tie-in pressures are the main open inputs.

Open the [3D viewer from a local checkout](site-viewer/README.md) to orbit the conceptual site, inspect equipment faceplates, and replay both simulation runs. Use top view to inspect the routing and the cooling-loop view to focus on TCV-102.

[![TEP Twin 3D site with the cooling valve faceplate and replay trend](site-viewer/site-preview.png)](site-viewer/README.md)

## License

Original project contributions are provided under the [MIT License](LICENSE). The bundled TEP-Rust runtime retains its upstream [MIT](runtime/LICENSE), [NCSA](runtime/LICENSE-NCSA), and [attribution notices](runtime/NOTICE.md).

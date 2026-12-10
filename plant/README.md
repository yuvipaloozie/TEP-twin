# Reactor cooling plant records

See the [plant-wide register and line list](REGISTER.md) for coverage across P&IDs 001–005.

[plant.json](plant.json) is the machine-readable tag register for the reactor cooling case. It models the cooling circuit and both temperature controllers used by the pinned simulator.

| Simulator channel | Plant tag or endpoints | Meaning |
| --- | --- | --- |
| `XMEAS(9)` | TT-101 → TIC-101 | Reactor temperature, used by outer controller CONTRL18 |
| Internal setpoint | TIC-101 → TIC-102 | Outer controller output and inner controller setpoint. This value is outside the CSV export. |
| `XMEAS(21)` | TT-102 → TIC-102 | Reactor cooling-water outlet temperature, used by inner controller CONTRL10 |
| `XMV(10)` | TIC-102 → TCV-102 | Valve travel command in percent. The upstream column name retains the historical “flow” wording. |
| `IDV(4)` | Cooling-water inlet upstream of the reactor | The injected temperature step. Its onset is in the run manifest, and its target temperature is outside the CSV export. |

Figure 1 places the valve on the **return** side of the cooling bundle. The bundle outlet temperature measurement is upstream of the valve. The modeled valve position and water flow have separate IDs from the valve command. Neither appears as a channel in this dataset. [Original process diagram](https://doi.org/10.1016/0098-1354%2893%2980018-I) · [Pinned controller implementation](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-control/src/lib.rs#L336-L463)

## Record conventions

- `schema_version` versions the record format. IDs use `<plant>.<record-type>.<name>` and references use the full ID. Keep IDs stable when labels and drawing tags evolve. Use a different plant prefix for another plant.
- `tag` is a synthetic engineering identifier assigned by TEP Twin. The original utility designators, `CWS` and `CWR`, are kept in `designator`. The record's `source_refs` cite the basis for the topology, signal meaning, or control relationship. The `tep-twin-tagging` entry records the origin of local IDs and tags.
- Streams point from an upstream equipment, utility boundary, or valve to a downstream one. Instrument `mounted_on` links a physical observation point to equipment or a stream. Loop records name their controller, input, output, and receiving setpoint or final valve. Signal `producer` and `consumer` are logical endpoints.
- `model_ref` identifies the simulator quantity. `csv_column` matches the [run manifest](../data/manifest.json) and is null for a value outside the release export. Exported units match the manifest exactly. A null `unit` leaves the unit unspecified. A disturbance identifies the quantity it changes. The run manifest records when that change was injected.

From the repository root, run `node validate-plant.mjs` to check IDs, internal links, cascade wiring, and bindings against both run files. To map another loop, add its equipment or boundaries, streams, tagged instruments, signals, and controller references. Reuse the existing IDs for shared plant objects.

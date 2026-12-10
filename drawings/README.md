# TEP Twin drawing index

The conceptual set uses the original TEP flow topology, the pinned simulator control configuration, and the shared drafting legend. Equipment and instrument tags added for sheets 002–005 are provisional drawing identifiers. The [plant-wide register and line list](../plant/REGISTER.md) link the equipment, valves, instruments, lines and signals across the set.

| Sheet | Scope | A4 plot | Editable DXF |
| --- | --- | --- | --- |
| TEP-PID-000 | Shared symbols and conventions | [PDF](TEP-PID-000.pdf) | [DXF](TEP-PID-000.dxf) |
| TEP-PID-001 | Reactor cooling | [PDF](TEP-PID-001.pdf) | [DXF](TEP-PID-001.dxf) |
| TEP-PID-002 | Feed loops, reactor, level and pressure | [PDF](TEP-PID-002.pdf) | [DXF](TEP-PID-002.dxf) |
| TEP-PID-003 | Condenser cooling and separator | [PDF](TEP-PID-003.pdf) | [DXF](TEP-PID-003.dxf) |
| TEP-PID-004 | Recycle compressor, recirculation and purge | [PDF](TEP-PID-004.pdf) | [DXF](TEP-PID-004.dxf) |
| TEP-PID-005 | Stripper, reboiler and product | [PDF](TEP-PID-005.pdf) | [DXF](TEP-PID-005.dxf) |

The [full PFD](TEP-PFD-001.pdf) retains the source stream numbers. Pipe sizes and classes, valve specifications and fail actions, utility limits, and safeguard details remain open. [Original TEP diagram](https://users.abo.fi/khaggblo/RS/Downs.pdf#page=2) · [Pinned controller source](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-control/src/lib.rs)

## Sheet continuations

| Drawing ID | From | To | Service or signal |
| --- | --- | --- | --- |
| TEP-05 | 005 | 002 | Stripper overhead, original stream 5 |
| TEP-07 | 002 | 003 | Reactor effluent, original stream 7 |
| TEP-08 | 004 | 002 | Compressed recycle, original stream 8 |
| TEP-10 | 003 | 005 | Separator liquid, original stream 10 |
| TEP-VAP-01 | 003 | 004 | Separator vapor upstream of compressor and purge split |
| SIG-RLV-01 | 002 | 005 | Reactor level controller output to mixed-feed remote setpoint |
| SIG-SPR-01 | 003 | 004 | Separator pressure to the purge pressure override |
| SIG-SUF-01 | 005 | 003 | Modeled stripper underflow to the condenser cooling controller |

R-101 is common to the reactor process sheet and the dedicated cooling sheet. Sheet 002 points to 001 for the cooling bundle and the verified temperature cascade. The plant registry keeps their shared equipment ID. [Reactor records](../plant/README.md)

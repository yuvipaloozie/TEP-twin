# Reactor cooling design basis

**Status:** Conceptual benchmark design basis, revision 0.1. Scope is the reactor cooling circuit and its temperature-control cascade. This document supports a first P&ID and identifies the extra basis needed to assign hydraulic and mechanical specifications.

## Model and operating cases

The original TEP process diagram shows cooling-water supply to the reactor bundle and the control valve on its return. The pinned TEP-Rust model supplies the control logic and thermal balances. The two released 24-hour runs share one seed and controller configuration. IDV(4) raises the modeled coolant inlet temperature by 5 °C at hour 8 in the disturbance case. The comparison below uses the same 10–24 h window in both runs, 280 samples per case. [Original diagram, Figure 1](https://users.abo.fi/khaggblo/RS/Downs.pdf) · [Plant records](../plant/README.md) · [Run manifest](../data/manifest.json) · [Pinned model source](https://github.com/jkitchin/tep-rust/tree/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-core/src)

| Quantity | Normal | IDV(4) | Basis |
| --- | ---: | ---: | --- |
| Coolant inlet temperature | 35.0 °C | 40.0 °C | Model channel 5 nominal and IDV(4) step |
| Coolant outlet temperature | 94.60 °C | 94.60 °C | Mean of XMEAS(21) |
| Reactor temperature | 120.40 °C | 120.40 °C | Mean of XMEAS(9) |
| Coolant temperature rise | 59.60 °C | 54.60 °C | Outlet minus modeled inlet |
| Valve command | 41.10% | 44.87% | Mean of XMV(10) |
| Coolant-flow proxy | 411 | 449 | Approximate model flow units, about 93 and 102 m³/h if interpreted as US gpm |
| Water-side heat removal | 22.070 MMBtu/h | 22.070 MMBtu/h | Approximately 6.47 MW in each case |
| Coil-side heat removal | 22.074 MMBtu/h | 22.074 MMBtu/h | TEP coil correlation evaluated on sampled conditions |
| Water/coil mean mismatch | 0.019% | 0.015% | Absolute difference divided by coil-side estimate |
| Peak valve command across all 24 h | 43.12% | 47.45% | Peak sampled command for each benchmark case |

## What the calculation establishes

- **Heat removal is consistent within the model.** The warmer supply reduces the water temperature rise by about 5 °C. The flow proxy rises by about 9%, preserving the heat duty. Both water temperature rises are positive, and the outlet stays about 25.8 °C below the reactor. The comparison establishes thermal consistency for these sampled cases.
- **The flow is a derived steady-window estimate.** The pinned model uses `FWR = VPOS(10) × 1000 / 100` and a five-second first-order valve lag. The CSV logs valve command, and the calculation substitutes it for modeled travel after the response has settled. Water-side heat removal uses `FWR × 500.53 × (T_out − T_in) × 1.8 / 10⁶`. The 500.53 factor is consistent with the customary US-gpm water-side heat-capacity convention, so the physical volume conversions are labeled inferred. Preserve model flow units alongside any conversion.
- **The second estimate follows the reactor coil correlation.** It uses measured reactor level and temperature, the coolant outlet reading, and the agitator command as a proxy for the modeled agitator state. The coil stays in TEP’s fully wetted regime. The steady-window comparison neglects net accumulation in the coolant thermal state. The agreement is a consistency check between two parts of the same model using noisy sampled signals and command proxies. Transient heat balance and validation of a physical installation remain open.
- **Hydraulic capacity is open.** TEP gives an effective linear valve travel-to-flow law. The 1,000 model-unit range is the full-travel coefficient in TEP. Confirm vendor-rated capacity, available pump head, and hydraulic margin separately.

Reproduce from the repository root with `node design/reactor-cooling-check.mjs`. The script verifies the CSV hashes, checks that the selected channels agree before the disturbance, and uses a 1% screening tolerance for the two steady-window duty estimates. The threshold applies only to this screening calculation. [Inlet disturbance and channels](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-core/src/plant.rs#L410-L435) · [Valve-to-flow law](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-core/src/flows.rs#L275-L298) · [Coolant balance and valve dynamics](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-core/src/balances.rs) · [Coil correlation](https://github.com/jkitchin/tep-rust/blob/62388b06d0be28b12495d7f9718460542066eae9/crates/tepsim-core/src/heat.rs)

## First P&ID drawing basis

| Status | What belongs on the drawing or in its basis |
| --- | --- |
| **Sourced** | Reactor cooling bundle, cooling-water supply and return, return-side control valve, two temperature observations, and the outer-to-inner cascade. Draw the inner setpoint link as a control signal. |
| **Derived** | Cite the representative operating cases and heat-duty estimate in the drawing notes or datasheet. Keep the approximate flow and its basis together. |
| **Assumed for the conceptual sheet** | Show supply and return as external utility boundaries. Use the synthetic equipment and instrument tags already in the register. A simple single-phase utility circuit is the design intent, subject to verification when absolute pressures and losses are available. |
| **Open before assigning sizes or specifications** | Supply and return absolute pressures at minimum, normal, and maximum demand; utility return temperature limit and circuit capacity; elevations, equivalent lengths and fittings; coil geometry, pressure drop, material and design differential pressure; minimum/design/maximum duty and flow; pipe bore and class; valve flow coefficient, characteristic, available pressure drop, fail action, and the need for ancillary valves, instruments, or protective functions. |

The **approximately 95 °C return** is the most consequential utility assumption to investigate. Confirm that the utility accepts that return temperature and that the hot-side absolute pressure profile preserves liquid conditions. Check local pressure at the valve as part of valve selection, including cavitation or flashing. Establish credible startup, low-pressure supply, warm-supply, and upset cases before treating either run as a sizing envelope. [NIST water properties](https://www.nist.gov/srd/nistir-5078) · [Control valve sizing handbook](https://www.emerson.com/is/content/emerson/en/final-control/isolation-valves/documents/control-valve-handbook-en-3661206.pdf)

## CAD and the longer-term simulation path

- **First drawing:** Use CADCraft via MCP for the editable conceptual DXF, linked to the IDs in the plant records. Check the DXF in AutoCAD Plant 3D if we want a second review. If the deliverable needs native Plant 3D line groups, tagged project objects and Data Manager behavior, author or recreate those objects in Plant 3D and validate the native project. The plant records remain the source of identity across tools. [CADCraft](https://github.com/storytold/cadcraft) · [AutoCAD Plant 3D P&ID](https://www.autodesk.com/solutions/pid-software)
- **Engineering sizing:** Begin with an explicit steady-state utility model once boundary pressures, reference geometry and the design cases are available. A calculation using the pressure budget across pipe, fittings, coil and valve is enough for the first sizing pass. DWSIM is an optional open, shareable flowsheet for checking that work. Aspen Plus Dynamics is an optional independent comparison when an industrial controls workflow warrants it. [DWSIM](https://dwsim.org/) · [Aspen Plus Dynamics](https://home.aspentech.com/en/products/engineering/aspen-plus-dynamics)
- **Digital twin:** Keep TEP-Rust as the canonical benchmark behavior. First expose the internal coolant inlet temperature, valve position, coolant flow and heat duty as separate model-state telemetry. Then add a physically parameterized utility model and compare it against the benchmark at nominal and disturbed conditions. Co-simulate utility pressure and temperature only after the standalone hydraulic and thermal models have been verified. This provides a path to a digital twin of a defined synthetic reference plant.

The follow-on [preliminary cooling hydraulics worksheet](reactor-cooling-sizing.md) screens pipe sizes and valve Cv at assumed utility pressures.

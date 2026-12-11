# Evidence-grounded fault diagnosis in the Tennessee Eastman Process

## Research question

Does linking process trends to verified P&ID tags and control-loop relationships improve the rate of correct, evidence-supported diagnoses on held-out simulated incidents? Measure whether the links help investigators distinguish an initiating event from a controller response, and whether they help investigators identify when the available evidence is insufficient.

The contribution is a public, replayable benchmark with stable tag mappings, independently reviewed evidence labels, and reproducible scoring. Reinartz et al. establish a strong precedent for scenario coverage. FaultExplainer and Schall establish direct precedents for LLM diagnosis and P&ID-grounded reasoning. Schall reports three TEP-derived cases, available on request. The experiment proposed here isolates the value of the links using the same models and case data under controlled comparisons. [Reinartz et al.](https://doi.org/10.1016/j.compchemeng.2021.107281) · [FaultExplainer](https://doi.org/10.1016/j.compchemeng.2025.109152) · [Schall](https://doi.org/10.1007/s43684-026-00136-1)

## Opening case

Use the existing matched 24-hour runs. At hour 8, IDV(4) raises the modeled reactor cooling-water inlet from 35 to 40 °C. In the matched 10–24 h windows, reactor temperature averages about 120.4 °C in both runs while the mean valve command rises from 41.10% to 44.87%. The simulator records the injected cause. A user of the standard CSV sees reactor temperature XMEAS(9), cooling outlet temperature XMEAS(21), and cooling-valve command XMV(10). The inlet temperature and actual valve travel are outside that view. The two runs share a seed, so this is a worked example.

Figure 1 should put a cropped cooling P&ID beside the matched trends and show the disturbance marker in a reviewer-only panel. The task is to localize the deviation, cite the trends and loop evidence, distinguish command from actual travel, and say what observation would resolve any remaining ambiguity. A second observation tier exposes a separately identified model-derived inlet measurement or travel feedback, so the same case can test whether the diagnosis changes when evidence improves. Simulated telemetry and assumed instrumentation must be labeled as such. [Cooling design basis](../design/reactor-cooling-basis.md) · [Plant register](../plant/README.md) · [Run manifest](../data/manifest.json)

## First evaluation set

| Case family | What it tests |
| --- | --- |
| Healthy runs and documented benign setpoint changes | False positives and recognition of a planned change. Verify the setpoint intervention is available in the chosen harness before locking the case matrix. |
| Reactor coolant inlet temperature step, IDV(4) | Recognition of a disturbance that the cooling controller largely compensates for. |
| Reactor cooling valve sticking, IDV(14) | Same subsystem, different cause. Compare command with actual travel where available. Confirm the pinned implementation produces usable cases before promising a specific signal pattern. |
| Condenser coolant inlet temperature step, IDV(5) | A similar disturbance on another loop. Test localization with the correct tags and equipment. |
| A-feed loss, IDV(6) | A different mechanism originating in the feed system. Test whether the investigator traces downstream effects back to their source. Preserve any early trip and score only evidence available before the defined observation cutoff. |

Apply missing measurements and shortened windows as paired variants of the same runs. Label a case inconclusive when two plausible causes remain under the declared view, using engineering review and matched simulations to verify that judgment. Begin planning around 20–30 independent seeds per family, then use pilot variability and a prespecified precision target to set the final sample. Keep the nominal operating mode for the first claim. A held-out mode or another implementation can support a separate transfer claim if the case count and mappings warrant it. [Reference disturbance definitions](https://users.abo.fi/khaggblo/RS/Downs.pdf)

## Experimental design

1. Freeze each run, controller version, document revision, observed channels, window cutoff, and accepted evidence. Independently review a stratified subset of labels, record disagreements and adjudicate them before scoring. Check that every cited tag and document edge resolves and that the run can be regenerated.
2. Compare a time-series baseline, a deterministic rule-and-topology baseline, and one read-only model under time-series-only, unlinked-document, and correctly linked conditions. Keep inputs, budgets, and model versions comparable. For the closest comparison, hold the textual document content constant and vary access to its validated links. Add a shuffled-link control with plausible tag mappings to test sensitivity to incorrect links.
3. Use correct diagnosis with sufficient cited evidence as the primary outcome on identifiable cases. Report cause and localization accuracy, evidence precision, healthy false alarms, and justified abstention and unsupported certainty on inconclusive cases. Score evidence as tag IDs, time intervals, and graph or drawing references. Allow multiple engineering-valid evidence paths.
4. Split by seed and complete run, keeping paired and masked variants together. Randomize onset within feasible bounds. Strip fault IDs, injected values, seeded replay controls, and answer-key text from model-facing inputs. Calculate uncertainty across independent runs with paired confidence intervals and give per-family results. Anchor the interpretation in case-level errors as well as aggregate results.

## Manuscript and release

1. Introduce the diagnostic question and compare prior datasets, agents, and engineering representations.
2. Walk through the reactor cooling case and explain the two levels of observable evidence.
3. Describe the case generator, linked data format, acceptance checks, and answer-key review.
4. Report the preregistered comparisons, then explain which cases changed and which remained ambiguous.
5. Discuss what the results establish for a simulated TEP plant and what would require transfer experiments.

A submission-ready snapshot contains an openly licensed dataset, a versioned DOI, pinned simulation and scoring code, and a clean-environment reproduction by someone outside the project. The first paper can use the existing conceptual engineering sheets. Design-rated hydraulics, a second simulator, and the 3D viewer are independent extensions. Computers & Chemical Engineering is a candidate for the benchmark study. Scientific Data is a candidate if the central contribution is the validated data resource. [Scientific Data reviewer criteria](https://www.nature.com/sdata/policies/for-referees)

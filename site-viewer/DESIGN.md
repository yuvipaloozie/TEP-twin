# Viewer design

The viewer is an operations-style replay tool. The plant takes up the main canvas. A narrow side panel keeps the selected faceplate and trend visible while the operator orbits the model. A single replay bar controls both the canvas and faceplates.

- Neutral steel, concrete and interface colors keep equipment readable by shape. Muted piping colors identify services. Blue indicates selection, and amber marks the modeled event.
- Compact system sans typography and monospaced tags keep equipment identity, time, and values easy to scan. The blue focus outline is common to keyboard controls.
- The main interaction is hover-to-inspect and click-to-pin. The accessible equipment list gives the same pinned detail on touch and keyboard. The trend uses a shared scale between the two runs for the same metric.
- The scene is rendered from hand-authored Three.js geometry. The README image is a browser capture of the actual viewer.

References: the [ISA High Performance HMI overview](https://www.isa.org/getmedia/06130a38-f7af-4b35-8c9c-2c34f25c1977/The-High-Performance-HMI-Overview-v2-01.pdf) for state color discipline, and the [Awesome DESIGN.md Linear analysis](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md) for density, hairline separators and restrained selection treatment.

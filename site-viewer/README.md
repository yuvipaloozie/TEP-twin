# TEP Twin 3D process site

Open [index.html](index.html) from a local checkout in a WebGL 2 browser. The checked-in viewer bundle includes its geometry and the two released simulator runs. It opens locally without an app server.

- Drag to orbit, scroll to zoom, or choose the top view.
- Hover over equipment or its tag to see its faceplate. Click or use the equipment list to pin a faceplate. The list works on touch and from a keyboard.
- Select a run and scrub elapsed time. The trend shows the selected asset’s primary variable across the run. The marker at hour 8 denotes the scheduled IDV(4) onset.
- Select **Cooling loop** to focus on TCV-102 and highlight its water lines. The valve faceplate reports **commanded travel**, plus modeled cooling-water outlet temperature.

The browser view uses open-source Three.js. It is a read-only replay of two synthetic, historical runs. Geometry follows the PFD topology on an illustrative equipment layout. Pipe routes use orthogonal centerlines, rounded elbows and shared equipment-port coordinates. Pipe diameters, elevations, locations and support geometry are illustrative. The [cooling sizing note](../design/reactor-cooling-sizing.md) carries the separate hydraulic assumptions.

## Rebuild

With Node.js, run `npm ci` and `npm run build` in this folder. The build reads the repo's run manifest and CSV files, keeps the faceplate channels, and embeds the replay samples in `viewer.js`. See [Three.js license](THREE-LICENSE.txt) and [design conventions](DESIGN.md).

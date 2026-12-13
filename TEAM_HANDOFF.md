# Team handoff — what each person edits

The site is organized so teammates can add material in four places without rebuilding anything.

## Sara: electronics and diagram

1. Create/verify the circuit diagram from the actual ESP32, PCA9685, UBEC, battery, common ground, and sensor connections.
2. Save it as `assets/images/wiring-diagram.png` (PNG recommended, about 1600 px wide).
3. The website automatically displays it. In `index.html`, find `id="wiring"` and update the paragraph to distinguish wired hardware from planned connections.
4. Ensure no image contains private credentials or personal information.

## Emmanuel: Webots and controller evidence

1. Export a Webots simulation as a screen recording or compatible video: `assets/media/webots-demo.mp4`.
2. Confirm draft metrics from the final log files. In `index.html`, find `class="metric-row"` and update the numbers and captions. Preserve `WEBOTS · SIMULATED` unless they are truly measurements from the physical robot.
3. Provide one short caption describing controller modes and the baseline.
4. If available, add a properly labeled plot or two and reference the matching final report page/figure.
5. If you want browser-controlled Webots, note that **GitHub Pages is only a static host**. Webots supports streaming scenes via a separately running server, but this requires a hosted Webots instance, network exposure, server operations, and additional integration. The simpler alternative is exporting a Webots 3D animation (`.w3d` and animation data) or showing an MP4. A server-rendered or streaming simulation is an optional future feature, not a final-submission dependency.

## Allen: mechanical story, photos and CAD

1. Review the actual physical photos already included and replace or add clear views of V12C or the final build.
2. The 3D viewer already loads the actual V12C yoke, enlarged 1.3x wheel, and initial cart frame.
3. If you change a model, put its STL in `assets/models/` and edit the corresponding `data-model` path in `index.html`.
4. Update any captions where an early prototype differs from the final printed assembly. Remember that STL meshes visible to website visitors are downloadable and not confidential.

## Zach: content review / media

1. Confirm actual contributions and update the member's description in `#team`.
2. Add any final-system photos and actual demonstration footage, and check the claims in `#hardware` for correct dates/stages.

## All: report and quality

1. Produce a final PDF containing appendices and a working website URL at the **end of the abstract**.
2. Add it as `assets/docs/final-report.pdf`, check that the website buttons switch from the working draft.
3. Keep distinct labels: **PHYSICAL PROTOTYPE**, **WEBOTS SIMULATED**, **CAD MODEL**, or **PLANNED**.
4. Open the published site in a private browser and check the report, all images, videos, links, and 3D model viewer.
5. Have each team member read the entire final report and the website claims.

## IMPORTANT: embedding ≠ encrypting

No encryption key placed in client-side JavaScript can protect public STL assets: the browser must download the geometry to show it. If a file must stay private, don't upload it to a public static site. Show a rendered image/video instead. Likewise, keeping `snaky_controller.py` out of the repository prevents code disclosure, while hosting a recorded Webots demo does not require publishing the controller source.

### Adding evidence to the public gallery
Add each new photograph to `assets/images/` and register it in `assets/gallery.json` with `src`, `title`, `category` and descriptive `alt`. A file alone will not automatically appear. Keep provenance accurate: label physical photos `PHYSICAL HARDWARE` and renders `CAD` or `WEBOTS`.

### Portrait/poorly framed video
`assets/media/final-demo.mp4` is shown using a player with zoom and vertical-position sliders; users can focus on the lower portion of a phone recording. For the best result, reframe the source clip with an editor, leaving the original untouched.

### Simulation source
`assets/downloads/snaky-webots-source.zip` is the archived Webots project containing V4-era yoke and original 28.5 mm wheel meshes. Do not describe it as a validation of V12C or the 1.3x physical wheels.

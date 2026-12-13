# Snaky — ES155 project website

A one-page, responsive website for the ES155 snake robot. It uses **plain HTML, CSS, and JavaScript**; there is no build system, React project, Node installation, or deployment workflow to maintain. Three.js is fetched from a pinned public CDN for the interactive STL viewer. The static site works on GitHub Pages.

## 1. Start it locally in VS Code

1. Unzip this folder and open **the folder that contains `index.html`** in Visual Studio Code.
2. Open a VS Code terminal: **Terminal → New Terminal**.
3. Run:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit **http://localhost:8000/** in a browser. (On Windows, `py -m http.server 8000` also works.)
5. To stop the server: press `Ctrl+C` in the terminal.

**Do not double-click `index.html` and expect the STL viewer to work.** Browsers may block loading local STL files when the page uses `file://`. Serve the directory over HTTP. The 3D viewer needs access to jsDelivr to download the Three.js library; the rest of the site is standalone.

## 2. Publish with GitHub Pages

**Create a repository first:** on GitHub, create a public repository such as `snaky-es155`. Upload or push everything inside this folder, including `index.html` at the repository root.

From the VS Code terminal, if the folder is not already a Git repository:

```bash
git init
git add .
git commit -m "Create Snaky project website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/snaky-es155.git
git push -u origin main
```

Git may ask you to sign in. Replace `YOUR-USERNAME`. If you cloned the repository rather than created it locally, skip `git init` and `git remote add`.

On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` → Folder: `/(root)` → Save**.

Your website URL will usually be:

`https://YOUR-USERNAME.github.io/snaky-es155/`

It is a public website. Never commit secret keys, private information, or files you are not allowed to share.

## 3. Fast handoff to teammates

| Owner | What to add | Where |
|---|---|---|
| Allen | Actual prototype photos and brief descriptions; review hardware claims | `assets/images/` and the `#hardware` / `#media` sections in `index.html` |
| Sara | Verified wiring diagram and circuit explanations | Save `assets/images/wiring-diagram.png` (it appears automatically) and edit the paragraph in `#wiring` |
| Emmanuel | Webots video, controller evidence, corrected simulation results | Save `assets/media/webots-demo.mp4`; edit metric cards in `#controls` and review their claims |
| Zach | Review team role and integration story, add remaining physical demo assets | `#team`, `assets/images/`, `assets/media/` |
| All | Check simulation-versus-hardware labels, claims, final PDF, permissions, and links | Entire website |

The owner descriptions above are **suggested assignments**, not verified statements of everyone's final project contributions. Review `#team` against actual work.

## 4. Add the final report — REQUIRED FOR SUBMISSION

The included `assets/docs/report-draft.pdf` is a **working draft**, not a finalized deliverable. Currently the prominent report button correctly says this is a draft.

1. Export the team-approved report as a PDF with its complete appendices.
2. Name it **`final-report.pdf`** and put it in `assets/docs/`.
3. The site automatically switches all `data-report-link` buttons to the final PDF and removes the draft warning once the PDF exists.
4. Put the **public GitHub Pages URL at the end of the report abstract** as required by the assignment.
5. Verify the PDF link from an incognito/private browser, with no Harvard sign-in.
6. Submit the final PDF through the course Google Drive process; the website URL is included in the PDF's abstract according to the final guidelines.

**Do not mistake this starter draft for the completed final report.** The assignment calls for hardware measurements and controller comparisons; the teammate draft focuses on Webots simulation. The team should resolve those gaps rather than relabel simulation as hardware evidence.

## 5. Add media and gallery photos

* **Physical demo:** `assets/media/final-demo.mp4` — this loads in the physical demonstration section.
* **Webots recording:** `assets/media/webots-demo.mp4` — this loads in the distinct simulation section.
* **Wiring diagram:** `assets/images/wiring-diagram.png` — appears in the electronics section.
* **Final PDF:** `assets/docs/final-report.pdf` — replaces all draft-report links.

**Extra gallery images:** Put the image in `assets/images/`, then add an entry to `assets/gallery.json` as shown below. Browsers cannot automatically list files in a GitHub Pages folder, so adding an arbitrary image file alone does not make it appear in the gallery. The original four gallery entries remain visible.

```json
[
  {
    "src": "assets/images/assembled-snake.jpg",
    "title": "Connected joint prototype",
    "category": "PHYSICAL HARDWARE",
    "alt": "Three connected servo carts on a tabletop"
  }
]
```

The physical video player detects portrait orientation and includes **zoom** and **vertical framing** sliders for recordings where the robot occupies only the lower part of the frame. Set zoom 1.0 and framing 0 to see the full original recording; do not use framing controls as a replacement for a legible demonstration.

Use H.264 MP4 for broad support. Compress large videos or use a public YouTube embed, and test every media URL. The package includes `assets/downloads/snaky-webots-source.zip` (archived V4-era model, not the later V12C mechanical part), `assets/data/sweep_results.json`, and `assets/images/webots-sweep.png`. Webots clips must be labeled simulated. A full desktop Webots program does not run on a static GitHub Pages host; see `TEAM_HANDOFF.md` for alternatives.

## 6. Change the text or colors

* `index.html`: all section content, captions, controller numbers, team descriptions, and model selections.
* `styles.css`: colors, layout, typography. Change `--accent` near the beginning to adjust the green highlight.
* `js/main.js`: the animated gait illustration and auto-detected media.
* `js/stl-viewer.js`: Three.js STL viewer interaction.
* `assets/models/*.stl`: 3D files from the CAD repository. Keep their names or update the corresponding `data-model` value in `index.html`.

All images have accessible `alt` text, and the site uses semantic headings and mobile-friendly sizing.

## 7. Git collaboration (low-conflict workflow)

Add teammates in **Settings → Collaborators** in your GitHub repository. Each teammate clones the repo and creates a branch for their work:

```bash
git clone https://github.com/YOUR-USERNAME/snaky-es155.git
cd snaky-es155
git checkout -b feature/wiring-diagram
# Add or modify files
git add .
git commit -m "Add verified wiring diagram"
git push -u origin feature/wiring-diagram
```

Then open a GitHub **Pull Request** and merge after review. This is especially useful if multiple teammates would otherwise edit `index.html` simultaneously.

## 8. Known limitations / checks

* The site is not deployed for you; deploy it to your own GitHub repository.
* The 3D viewer requires external Three.js CDN access. Without it, visitors get a readable fallback and can download each STL file.
* The STL viewer shows **geometry**, not a functioning multibody simulation.
* The hero animation is a **kinematic illustration**, not a simulation or measured motion.
* Numbers shown in the simulation cards came from the previously shared draft final report, not validated physical logs. They are prominently labeled and must be confirmed.
* The physical demonstration and Webots recording are missing until teammates add the actual files.
* The final report link cannot satisfy the requirement until `final-report.pdf` is added and tested.
* The Webots development screenshot includes console warnings; do not use it to claim a successful simulation experiment.

## 9. Final submission checklist

See `SUBMISSION_CHECKLIST.md` and follow the course's exact assignment file.

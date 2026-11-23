# OceanEcho Innovation Limited

Research website for OceanEcho Innovation Limited. The pages are static HTML. GitHub Pages can serve them with no build step.

## Pages

- Home — what the company does
- Field survey — horseshoe crab contract, water sampling
- Restoration — prepared specimens
- Photogrammetry — scanner photographs and turnable bone models
- 3D printing — printed specimens

## Add a photograph

Photographs stay in this repository. A Google Drive link will not display as an image on the page.

1. Reduce the long edge to about 2000 pixels. Use JPEG or PNG. A web photo should be well under 1 MB. GitHub rejects a single file over 100 MB.
2. Save the file in the folder for that page.
3. Open the `gallery.js` file in the same folder and add one line inside the list. Remove the line again if you take the file out.

| Page | Put the file here | Then edit |
| --- | --- | --- |
| Field survey | `assets/photos/field/` | `assets/photos/field/gallery.js` |
| Restoration | `assets/photos/restoration/` | `assets/photos/restoration/gallery.js` |
| Photogrammetry | `assets/photos/scan/` | `assets/photos/scan/gallery.js` |
| 3D printing | `assets/prints/` | `assets/prints/gallery.js` |

Field survey lines need a group, either `survey` (mudflat, tagging, receivers) or `water`:

```js
{ file: "water-sampling-01.jpg", group: "water", caption: "Water sampling, Deep Bay. Date to be added." },
```

Restoration lines need a group: `bryde`, `longman`, `finless`, `humpback`, or `calf`.

```js
{ file: "calf-skull-01.jpg", group: "calf", caption: "Calf porpoise skull. Place and date." },
```

Scanner photographs and prints do not need a group. A print can link to its scan:

```js
{ file: "print-skull-01.jpg", caption: "Printed calf porpoise skull.", link: "../photogrammetry/index.html#models" },
```

The page shows a picture only after that line exists. A missing file is left out rather than shown as a broken image.

## Add a 3D model

Save a compressed `.glb` in `assets/models/`, well under 100 MB. Simplify a large scan first, and keep the archive mesh with the project record rather than in this repository. Then add a line to `assets/models/gallery.js`:

```js
{ file: "porpoise-skull.glb", caption: "Calf porpoise skull" },
```

The caption is the label on the viewer on the Photogrammetry page.

## Contact email

The home page still says `[your email]`. Replace that text in `index.html` before the site is public.

## Publish on GitHub Pages

1. Push this repository to GitHub.
2. Open Settings, then Pages.
3. Under Build and deployment, choose branch `main` and folder `/ (root)`.
4. The site will be at `https://<user>.github.io/OceanEcho-website/`.

To preview on your own computer, from this folder run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

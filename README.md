# PrintForge: image → 3D model → print

A website that turns a picture into a 3D-printable model using AI that runs **in the visitor's browser**, then exports a file for the slicer they use, with settings tuned for their printer and filament.

**Live site: https://guyka2212.github.io/3d-model-to-print/**

Nothing is uploaded to a server. Images, models and AI inference all stay on the user's computer.

## Features

- **Image → 3D with in-browser AI** ([Transformers.js](https://github.com/huggingface/transformers.js) on WebGPU, falling back to WASM):
  - Depth estimation: Depth-Anything V2 (Small or Base)
  - Background removal: RMBG-1.4, falling back to ISNet, then MODNet
  - If the models can't load (offline, blocked), it falls back to a brightness-based depth estimate and a colour-key cut-out, so it always works
- **8 local styles**: 3D object, Box / building, Relief plaque, 3D figurine (puffy), Low-poly, Lithophane, Cut-out sign, Voxel / blocky. Each style has its own sliders (size, thickness, detail, smoothing and more).
  - **Box / building** finds the flat faces in the AI depth (gradient clustering + plane fitting) and rebuilds them as perfect planes, so edges and ridges come out straight and crisp. In convex mode the outline is straightened too.
  - Small images are upscaled before processing, so cut-out outlines stay smooth.
- **Optional 360° models via an online service** (Meshy or Tripo): a complete model including the back and sides. This is the only feature that uploads anything: your image goes to the service you pick, using your own API key and credits. The key is kept only in your browser if you tick "remember". If a service blocks direct browser requests, deploy the tiny free proxy in `proxy/cloudflare-worker.js` and paste its URL under Advanced.
- **Accepted inputs**: PNG, JPG, WebP, BMP, GIF, AVIF, SVG (or paste from the clipboard), plus 3D models: **STL, STEP/STP, IGES, BREP** (via OpenCascade WASM), **OBJ, 3MF, PLY, GLB/GLTF**
- **Printer-aware settings**: about 40 printers (Bambu Lab, Prusa, Creality, Elegoo, Anycubic, QIDI, Sovol, Voron, UltiMaker, Artillery, or custom) × nozzle × filament (PLA, PETG, ABS, ASA, TPU, PA-CF…) × quality × purpose. The engine picks layer height, walls, infill, temperatures, speeds (capped by the hotend's volumetric flow), retraction, and supports and brim based on the overhangs and bed contact it measures on the model.
- **One-click export per slicer**:

| Slicer | What you get |
| --- | --- |
| Bambu Studio, OrcaSlicer, Creality Print 5/6, ElegooSlicer, Anycubic Slicer Next | `.3mf` with the tuned process settings attached to the object (`Metadata/model_settings.config`) |
| PrusaSlicer, SuperSlicer | `.3mf` with per-object settings (`Metadata/Slic3r_PE_model.config`) |
| UltiMaker Cura | `.zip` containing `.stl`, a `.curaprofile` and `SETTINGS.txt` |

  Settings are attached **per object**, so the slicer keeps your own printer profile (start G-code, bed mesh and so on) and filament profile. Only the print settings are overridden. Filament temperatures are shown in the dialog and in the settings sheet.

- Tools: auto-orient, fit to bed, rotate, scale, overhang preview, a backlit lithophane preview, and filament and time estimates.
- Plain STL / 3MF / OBJ export too.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

The build is a static site. Host `dist/` anywhere (GitHub Pages, Netlify, Vercel, S3). This repo deploys itself: `.github/workflows/deploy.yml` builds the site on every push to `main` (or the development branch) and publishes it to the `gh-pages` branch, which GitHub Pages serves.

AI model weights (about 50–200 MB) download from the Hugging Face Hub the first time someone uses them, and the browser caches them after that. WebGPU (Chrome, Edge, recent Safari) is much faster than the WASM fallback.

## Project layout

```
src/
  main.js              UI wiring
  viewer.js            Three.js build-plate preview
  ai/worker.js         Transformers.js models (runs in a Web Worker)
  image/process.js     image loading, masks, blur, distance transform, fallbacks
  mesh/generate.js     the 6 styles → closed, watertight meshes
  mesh/analyze.js      volume, overhangs, bed contact
  settings/recommend.js  printer × filament × quality → settings
  io/importers.js      STL / OBJ / PLY / GLTF / 3MF / STEP / IGES / BREP
  io/exporters.js      STL / OBJ / 3MF + slicer-specific packages
  data/                printers, materials, slicers
```

## Notes and licences

- RMBG-1.4 is released by BRIA AI for **non-commercial use**. For a commercial site, remove it from `BG_MODELS` in `src/ai/worker.js`. ISNet and MODNet are used instead.
- Depth-Anything V2 Small is Apache-2.0. The Base model is CC-BY-NC-4.0.
- The settings are good starting points, not a calibration. Run your printer's flow and temperature calibration for best results.

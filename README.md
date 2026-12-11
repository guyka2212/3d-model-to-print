# PrintForge: image → 3D model → print

A website that turns a picture into a 3D-printable model using AI that runs **in the visitor's browser**, then exports a file for the slicer they use, with settings tuned for their printer and filament.

**Live site: https://guyka2212.github.io/3d-model-to-print/**

Nothing is uploaded to a server. Images, models and AI inference all stay on the user's computer.

## Features

- **Full 3D from one photo with in-browser AI ("AI 3D (full 360°)")**, two AIs:
  - *Detailed shapes*: [TripoSG](https://github.com/VAST-AI-Research/TripoSG) (VAST-AI-Research, SIGGRAPH 2025, MIT; the compressed WebGPU build [cgb/triposg-onnx-webgpu](https://huggingface.co/cgb/triposg-onnx-webgpu), ~3.5 GB, downloaded once and streamed into the browser's cache) is a 1.5B-parameter rectified-flow diffusion transformer over an SDF latent: crisp edges, flat faces and separate parts (wheels, handles) instead of soft blobs. It needs WebGPU with 16-bit floats; "Shape steps" (default 25) trades time for cleaner surfaces. It has no colours, so the photo is projected onto the seen side and its blurred colours carried through to the back. It needs a sharp photo of the whole object: when the field it returns has no clear shape (blurry, dark or cropped photos), or WebGPU can't run it, the app switches to TripoSR by itself and says why. Untick "Detailed shapes" to always use TripoSR.
  - *Fast*: [TripoSR](https://github.com/VAST-AI-Research/TripoSR) (Tripo AI + Stability AI, MIT; the 8-bit browser build [cgb/triposr-onnx-webgpu](https://huggingface.co/cgb/triposr-onnx-webgpu), ~485 MB, downloaded once and kept in the browser's cache) builds the whole object, back and sides included: handles, holes and the far side are really there, not guessed from a depth map. It runs on [ONNX Runtime Web](https://onnxruntime.ai/), on WebGPU (seconds) or WASM (about a minute). The cut-out is cleaned first (shadows and the floor taken out with the depth map, so they aren't built). The surface is extracted from the AI's density field (coarse-to-fine grid, smoothed, closed and watertight), a photo taken from above is stood upright on its flat bottom, the photo itself is painted onto the side the camera saw (the camera is fitted to the outline), and the unseen side gets the AI's colours matched to the photo's. Recognition picks it for 3D things (not boxes, faces, flat artwork or scenes) when the browser has WebGPU; it can be switched off ("Use the full 3D AI…").
- **Image → 3D with in-browser AI** ([Transformers.js](https://github.com/huggingface/transformers.js) on WebGPU, falling back to WASM):
  - Depth estimation: Depth-Anything V2 (Small or Base)
  - Background removal: RMBG-1.4, falling back to ISNet, then MODNet
  - If the models can't load (offline, blocked), it falls back to a brightness-based depth estimate and a colour-key cut-out, so it always works
- **Object recognition picks the best build**: a small zero-shot image model (MobileCLIP-S0, ~23 MB, also in the browser) recognises what the photo shows: a box, building, round object (helmet, ball, fruit), bottle or cup, ring shape, person, animal, toy, vehicle, shoe, gadget, tool, furniture, plant, face, flat artwork or a whole scene. It then chooses the style and settings that the fidelity tests found best for that kind of thing. Boxes are rebuilt as real 3D boxes. Faces and scenes become relief plaques, and flat artwork a cut-out sign. Round and organic things become full 3D objects with a back: the hidden side is rounded, about as thick as the part is wide (deeper for ball-like things), and the front curves down to meet it at the outline. Closed, rounded things (helmets, balls, fruit) are built as one solid body with a rounded front that curves down to meet the back on every side (the AI depth adds the surface detail): openings the camera looks into, such as a helmet's face opening, are filled in however wide they are (the front is lifted to its concave envelope; a ball or a cone stays unchanged), gaps and bites in the outline are closed, and thin strands such as a hand holding the object are trimmed. Sides the camera never saw get softly blended colours instead of stretched stripes. It can be switched off ("Recognise what is in the photo…").
- **9 local styles**: AI 3D (full 360°), 3D object, Box / building, Relief plaque, 3D figurine (puffy), Low-poly, Lithophane, Cut-out sign, Voxel / blocky. Each style has its own sliders (size, thickness, detail, smoothing and more).
  - **Box / building** finds the flat faces in the AI depth (gradient clustering + plane fitting) and rebuilds them as perfect planes, so edges and ridges come out straight and crisp. In convex mode the outline is straightened too.
  - **Rebuild as a real 3D box** (on by default): when the photo shows 2–3 sides of a box, it works out the box's true depth from how the faces meet at right angles (or from the hexagon outline), and builds a complete cuboid that stands on its bottom face, not a one-sided relief. In "3D object", a box-like photo shows a hint to switch to this style.
  - **Cleaner cut-outs**: the AI depth is used to fix the background mask. Cast shadows that sit at floor/wall depth are removed, and missing bites in front of the background are added back. Large holes such as a donut hole or a mug handle stay open.
  - Small images are upscaled before processing, so cut-out outlines stay smooth.
- **Colour models**: every style (except the lithophane) takes its colours from the photo, shown in the **Colour** view.
  - Shadows and shading are taken out of the colours (a Retinex method guided by the AI depth), so a side of a box in shadow doesn't print darker than the rest.
  - The rebuilt 3D box gets the photo on every side; hidden sides borrow the opposite side's colours.
  - Colours of imported models are kept too: vertex colours (OBJ, PLY, GLB), part colours (GLB, 3MF, STEP) and textures (GLB, including the 360° online models).
- **Multi-colour printing**: in the Print dialog, pick 2–8 colours (AMS, MMU or tool changer). The model's colours are reduced to that many clearly different filament colours, and the slicer file comes already painted (Bambu Studio / OrcaSlicer `paint_color`, PrusaSlicer `mmu_segmentation`, standard 3MF colour groups). The slicer only shows the painting once its project has that many filaments, so the dialog lists the steps (add filaments with +, set their colours). The "Colour OBJ" gives each face exactly its filament's colour: Bambu Studio and OrcaSlicer turn those colours into filaments automatically when it is opened. Without colours chosen, the OBJ keeps the full photo colours as vertex colours.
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

## Fidelity tests

`tools/fidelity/` checks how close the 3D model is to the photographed object, over 12 test objects (box, carton, can, cone, donut, mug, figure, mushroom, car, house…), several of them painted in more than one colour:

- `npm run fidelity` renders each object with known geometry, simulates the AI's depth and mask, builds the mesh and reports outline IoU, shape error, rim error, surface-normal error colour error (against the object's true, unlit colours) and a whole-object volume score (front and back depth against the real object's). `--auto` builds each test object the way recognition would.
- `NODE_USE_ENV_PROXY=1 node tools/classify/make-labels.mjs` rebuilds the recogniser's label embeddings (`src/ai/labels.json`); `node tools/classify/test.mjs photo.jpg …` shows what it recognises in your own photos. Add `--png` to write side-by-side images to `tools/fidelity/out/`.
- The full-3D AI: `tools/fidelity/tsr-scenes.mjs` builds its models of the real-AI test photos with onnxruntime-node (see the file for the steps), then `PF_REAL=tools/fidelity/real PF_TSR=<folder> node tools/fidelity/eval.mjs --style=ai3d`. Its scores are in the camera's frame, so an object it stood upright (photographed from above) scores lower than it looks.
- To test with the **real** in-browser AI: `node tools/fidelity/make-photos.mjs`, then `npm run build && npx vite preview --port 4173` and `node tools/fidelity/real-ai.cjs` (downloads the models from Hugging Face), then `PF_REAL=tools/fidelity/real npm run fidelity`.

## Project layout

```
src/
  main.js              UI wiring
  viewer.js            Three.js build-plate preview
  ai/worker.js         Transformers.js models + the full-3D AIs (runs in a Web Worker)
  mesh/tsr.js          full-3D AI (fast): photo prep, triplane sampling, surface, levelling, photo colours
  mesh/tsg.js          full-3D AI (detailed): photo prep, flow schedule, SDF surface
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
- TripoSR is MIT (its DINO image encoder Apache-2.0). TripoSG is MIT (its DINOv2 encoder Apache-2.0, Meta AI); its reference pipeline's background remover is non-commercial and is not used here.
- The settings are good starting points, not a calibration. Run your printer's flow and temperature calibration for best results.

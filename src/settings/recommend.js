// The "brain": picks print settings from printer + nozzle + filament + quality
// + what the model looks like. Output is slicer-neutral; exporters translate it.

export const QUALITIES = [
  { id: 'draft', name: 'Draft (fast)', layerFactor: 0.7, speedFactor: 1.0 },
  { id: 'standard', name: 'Standard', layerFactor: 0.5, speedFactor: 0.9 },
  { id: 'fine', name: 'Fine detail', layerFactor: 0.3, speedFactor: 0.75 },
  { id: 'ultra', name: 'Ultra detail', layerFactor: 0.2, speedFactor: 0.6 },
];

export const PURPOSES = [
  { id: 'decorative', name: 'Decorative / display' },
  { id: 'functional', name: 'Functional part' },
  { id: 'strong', name: 'Maximum strength' },
];

const round = (v, step) => Math.round(v / step) * step;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * @param {object} o
 * @param {object} o.printer
 * @param {object} o.material
 * @param {number} o.nozzle
 * @param {string} o.quality
 * @param {string} o.purpose
 * @param {string} o.style  generator style id, or 'imported'
 * @param {object} o.analysis from analyzeGeometry
 */
export function recommend({ printer, material, nozzle, quality, purpose, style, analysis }) {
  const q = QUALITIES.find((x) => x.id === quality) || QUALITIES[1];
  const notes = [];
  const warnings = [];

  // ---- Layer height: a fraction of the nozzle, snapped to 0.04mm-ish steps
  let layer = clamp(nozzle * q.layerFactor, nozzle * 0.2, nozzle * 0.75);
  if (nozzle === 0.4) layer = { draft: 0.28, standard: 0.2, fine: 0.12, ultra: 0.08 }[q.id];
  if (style === 'lithophane') { layer = Math.min(layer, 0.12); notes.push('Lithophane: thin layers make smoother shading.'); }
  if (style === 'relief' || style === 'figurine' || style === 'object') layer = Math.min(layer, nozzle === 0.4 ? 0.16 : layer);
  if (style === 'voxel' || style === 'lowpoly') layer = Math.max(layer, Math.min(0.2, nozzle * 0.5));
  layer = round(layer, 0.01);
  const firstLayer = round(clamp(nozzle * 0.5, 0.2, nozzle * 0.75), 0.01);
  const lineWidth = round(nozzle * 1.05, 0.01);

  // ---- Walls / shells / infill
  let walls = 2, infill = 15, pattern = 'gyroid';
  if (purpose === 'functional') { walls = 3; infill = 25; pattern = 'gyroid'; }
  if (purpose === 'strong') { walls = 5; infill = 40; pattern = 'gyroid'; }
  if (style === 'lithophane') { walls = 10; infill = 100; pattern = 'rectilinear'; notes.push('Lithophane: printed 100% solid so light passes through evenly.'); }
  if (style === 'figurine' || style === 'lowpoly' || style === 'object' || style === 'box' || style === 'ai3d') { walls = Math.max(walls, 3); infill = Math.max(infill, 12); }
  if (style === 'silhouette' || style === 'relief') walls = Math.max(walls, 3);
  const shellMm = purpose === 'strong' ? 1.2 : purpose === 'functional' ? 1.0 : 0.8;
  let topLayers = Math.max(4, Math.ceil(shellMm / layer));
  let bottomLayers = Math.max(3, Math.ceil((shellMm * 0.8) / layer));
  if (style === 'lithophane') { topLayers = 0; bottomLayers = 0; }

  // ---- Temperatures (faster printers run hotter to keep up with flow)
  const fast = printer.speedClass >= 150;
  let nozzleTemp = fast ? material.nozzleFast : material.nozzle;
  nozzleTemp = Math.min(nozzleTemp, printer.maxNozzle);
  let bedTemp = Math.min(material.bed, printer.maxBed);
  if (bedTemp < material.bed) warnings.push(`${material.name} likes a ${material.bed}°C bed but this printer tops out at ${printer.maxBed}°C. Use glue stick or a brim.`);
  if (material.needsEnclosure && !printer.enclosed) warnings.push(`${material.name} warps without an enclosure. Expect issues on an open-frame printer, or switch to PLA/PETG.`);
  if (material.id === 'TPU' && printer.extruder === 'bowden') warnings.push('TPU on a Bowden extruder is hard. Print very slowly (15 mm/s) and loosen the extruder tension.');
  if (material.id === 'PA-CF') notes.push('Carbon-fibre filament wears out brass nozzles. Use hardened steel.');

  // ---- Speeds: printer class × material × quality, then capped by volumetric flow
  const base = printer.speedClass; // outer wall reference
  const sf = material.speedFactor * q.speedFactor;
  const maxFlow = Math.min(printer.maxFlow, material.flowCap) * (nozzle >= 0.6 ? 1.4 : nozzle <= 0.25 ? 0.4 : 1);
  const flowCap = maxFlow / (layer * lineWidth); // mm/s for that line
  const capped = (v) => Math.round(clamp(Math.min(v, flowCap, printer.maxSpeed), 10, 600));
  let speeds = {
    outerWall: capped(base * sf),
    innerWall: capped(base * 1.5 * sf),
    infill: capped(base * 1.6 * sf),
    solidInfill: capped(base * 1.4 * sf),
    topSurface: capped(base * 0.9 * sf),
    support: capped(base * 1.2 * sf),
    firstLayer: Math.round(clamp(base * 0.25, 15, 50) * (material.id === 'TPU' ? 0.6 : 1)),
    travel: Math.round(Math.min(printer.maxSpeed, printer.kinematics === 'corexy' ? 500 : printer.speedClass >= 150 ? 400 : 150)),
  };
  if (style === 'lithophane') { speeds.outerWall = Math.min(speeds.outerWall, 60); speeds.innerWall = Math.min(speeds.innerWall, 80); speeds.solidInfill = Math.min(speeds.solidInfill, 80); }
  if (flowCap < base * 1.5 * sf) notes.push(`Speeds capped at ~${Math.round(flowCap)} mm/s by how fast the hotend can melt ${material.name} (${maxFlow.toFixed(0)} mm³/s).`);
  const accel = printer.accel;

  // ---- Retraction
  let retract = printer.extruder === 'bowden' ? 5 : printer.firmware === 'bambu' ? 0.8 : 0.8;
  retract = round(retract * material.retractScale, 0.1);
  const retractSpeed = printer.extruder === 'bowden' ? 40 : material.id === 'TPU' ? 20 : 35;

  // ---- Cooling
  const fanMin = material.fanMin, fanMax = material.fanMax;

  // ---- Supports: from real overhang area on this model
  let supports = false, supportStyle = 'tree';
  if (analysis) {
    if (analysis.overhangArea > 20 && analysis.overhangRatio > 0.005) {
      supports = true;
      notes.push(`Supports ON: ${Math.round(analysis.overhangArea)} mm² of the surface overhangs more than ${material.maxOverhangAngle}°. Tree supports are easier to remove.`);
    } else {
      notes.push('Supports OFF: no significant overhangs detected.');
    }
  }
  if (style === 'box' || style === 'object' || style === 'figurine' || style === 'lowpoly' || style === 'relief' || style === 'lithophane' || style === 'silhouette' || style === 'voxel') {
    // our generated models are built to print flat-side-down
    if (analysis && analysis.overhangRatio < 0.02) supports = false;
  }

  // ---- Bed adhesion: brim for tall/narrow parts, small contact, or warping materials
  let brim = false, brimWidth = 0;
  if (analysis) {
    const footprint = Math.max(analysis.contactArea, 1);
    const tallness = analysis.size.z / Math.sqrt(footprint);
    if (tallness > 3 || analysis.contactArea < 80) { brim = true; brimWidth = 5; notes.push('Brim ON: small contact area with the bed relative to the height.'); }
  }
  if (material.needsEnclosure || material.id === 'PA-CF') { brim = true; brimWidth = Math.max(brimWidth, 6); notes.push(`Brim ON: ${material.name} tends to warp at the corners.`); }
  if (style === 'lithophane') { brim = true; brimWidth = Math.max(brimWidth, 4); }

  // ---- Surface finish
  const ironing = (style === 'silhouette') && quality !== 'draft';
  const seam = style === 'imported' ? 'aligned' : 'back';

  // ---- Fit check
  if (analysis) {
    const [bx, by, bz] = printer.bed;
    if (analysis.size.x > bx || analysis.size.y > by || analysis.size.z > bz) {
      warnings.push(`Model (${analysis.size.x.toFixed(0)}×${analysis.size.y.toFixed(0)}×${analysis.size.z.toFixed(0)} mm) is bigger than the ${printer.name} build volume (${bx}×${by}×${bz} mm). Scale it down or click "Fit to bed".`);
    }
  }

  // ---- Estimates
  let est = null;
  if (analysis) {
    const shell = Math.min(analysis.volume, analysis.area * (walls * lineWidth * 0.5 + 0.5 * (topLayers + bottomLayers) * layer * 0.5));
    const interior = Math.max(0, analysis.volume - shell);
    const plastic = shell + interior * (infill / 100) + (supports ? analysis.overhangArea * 2 : 0); // mm³
    const grams = (plastic / 1000) * material.density;
    const meters = plastic / (Math.PI * 1.75 * 1.75 / 4) / 1000;
    const avgFlow = Math.min(maxFlow * 0.55, ((speeds.outerWall + speeds.infill) / 2) * layer * lineWidth * 0.6);
    const minutes = plastic / Math.max(0.5, avgFlow) / 60 + (analysis.size.z / layer) * (fast ? 0.03 : 0.05) + 3;
    est = { grams, meters, minutes };
  }

  return {
    layer, firstLayer, lineWidth, nozzle,
    walls, topLayers, bottomLayers, infill, pattern,
    nozzleTemp, nozzleTempFirst: Math.min(printer.maxNozzle, nozzleTemp + 5), bedTemp, bedTempFirst: Math.min(printer.maxBed, bedTemp + 5),
    fanMin, fanMax,
    speeds, accel,
    retract, retractSpeed,
    supports, supportStyle, supportAngle: 90 - material.maxOverhangAngle,
    brim, brimWidth,
    ironing, seam,
    material: material.id,
    filamentDiameter: printer.filamentDiameter || 1.75,
    notes, warnings, estimate: est,
  };
}

/** Human-readable rows for the UI and SETTINGS.txt */
export function settingsTable(s) {
  return [
    ['Layer height', `${s.layer} mm (first layer ${s.firstLayer} mm)`],
    ['Line width', `${s.lineWidth} mm on a ${s.nozzle} mm nozzle`],
    ['Walls', `${s.walls}`],
    ['Top / bottom layers', `${s.topLayers} / ${s.bottomLayers}`],
    ['Infill', `${s.infill}% ${s.pattern}`],
    ['Nozzle temp', `${s.nozzleTemp}°C (first layer ${s.nozzleTempFirst}°C)`],
    ['Bed temp', `${s.bedTemp}°C (first layer ${s.bedTempFirst}°C)`],
    ['Part cooling fan', `${s.fanMin}–${s.fanMax}%`],
    ['Outer / inner wall speed', `${s.speeds.outerWall} / ${s.speeds.innerWall} mm/s`],
    ['Infill speed', `${s.speeds.infill} mm/s`],
    ['First layer speed', `${s.speeds.firstLayer} mm/s`],
    ['Travel speed', `${s.speeds.travel} mm/s`],
    ['Retraction', `${s.retract} mm @ ${s.retractSpeed} mm/s`],
    ['Supports', s.supports ? `Yes (${s.supportStyle})` : 'No'],
    ['Brim', s.brim ? `${s.brimWidth} mm` : 'No'],
    ['Ironing', s.ironing ? 'Top surfaces' : 'No'],
    ['Seam', s.seam],
  ];
}

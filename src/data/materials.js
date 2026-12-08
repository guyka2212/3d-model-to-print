// Filament defaults. Temperatures are mid-range for common brands; the
// recommendation engine nudges them for speed (faster = hotter).
export const MATERIALS = [
  { id: 'PLA', name: 'PLA', nozzle: 210, nozzleFast: 220, bed: 60, fanMin: 100, fanMax: 100, density: 1.24, speedFactor: 1.0, flowCap: 21, needsEnclosure: false, retractScale: 1.0, maxOverhangAngle: 50, notes: 'Easiest to print. Great for figurines, reliefs and lithophanes.' },
  { id: 'PLA+', name: 'PLA+ / Tough PLA', nozzle: 220, nozzleFast: 230, bed: 60, fanMin: 80, fanMax: 100, density: 1.24, speedFactor: 0.95, flowCap: 18, needsEnclosure: false, retractScale: 1.0, maxOverhangAngle: 50, notes: 'Slightly tougher PLA. Prints like PLA, a bit hotter.' },
  { id: 'PLA-Silk', name: 'Silk PLA', nozzle: 220, nozzleFast: 225, bed: 60, fanMin: 100, fanMax: 100, density: 1.24, speedFactor: 0.6, flowCap: 12, needsEnclosure: false, retractScale: 1.0, maxOverhangAngle: 45, notes: 'Shiny finish looks best printed slowly.' },
  { id: 'PETG', name: 'PETG', nozzle: 240, nozzleFast: 250, bed: 75, fanMin: 30, fanMax: 50, density: 1.27, speedFactor: 0.75, flowCap: 14, needsEnclosure: false, retractScale: 1.2, maxOverhangAngle: 45, notes: 'Strong and heat resistant. Use glue stick or textured PEI to avoid it bonding too well.' },
  { id: 'ABS', name: 'ABS', nozzle: 250, nozzleFast: 260, bed: 100, fanMin: 0, fanMax: 30, density: 1.04, speedFactor: 0.85, flowCap: 18, needsEnclosure: true, retractScale: 1.0, maxOverhangAngle: 45, notes: 'Needs an enclosure to avoid warping and cracking. Ventilate the room.' },
  { id: 'ASA', name: 'ASA', nozzle: 255, nozzleFast: 265, bed: 100, fanMin: 0, fanMax: 30, density: 1.07, speedFactor: 0.85, flowCap: 18, needsEnclosure: true, retractScale: 1.0, maxOverhangAngle: 45, notes: 'UV-resistant ABS alternative. Needs an enclosure.' },
  { id: 'TPU', name: 'TPU 95A (flexible)', nozzle: 225, nozzleFast: 230, bed: 45, fanMin: 50, fanMax: 80, density: 1.21, speedFactor: 0.2, flowCap: 3.6, needsEnclosure: false, retractScale: 0.4, maxOverhangAngle: 40, notes: 'Print slowly. Bowden printers struggle with TPU.' },
  { id: 'PA-CF', name: 'Nylon CF (PA-CF)', nozzle: 280, nozzleFast: 290, bed: 90, fanMin: 0, fanMax: 20, density: 1.15, speedFactor: 0.6, flowCap: 12, needsEnclosure: true, retractScale: 1.0, maxOverhangAngle: 45, notes: 'Needs a hardened steel nozzle, dry filament and an enclosure.' },
];

export function getMaterial(id) {
  return MATERIALS.find((m) => m.id === id) || MATERIALS[0];
}

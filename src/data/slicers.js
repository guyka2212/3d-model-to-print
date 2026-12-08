// Slicers we can export for, and which file "dialect" each one understands.
//   bbl   = Bambu-style 3MF project (per-object settings in Metadata/model_settings.config)
//   prusa = PrusaSlicer-style 3MF (per-object settings in Metadata/Slic3r_PE_model.config)
//   cura  = STL + .curaprofile + settings sheet
export const SLICERS = [
  { id: 'bambu', name: 'Bambu Studio', format: 'bbl', app: 'BambuStudio-02.03.00.70', howTo: 'Open the .3mf in Bambu Studio (File → Open Project or drag & drop). Pick your printer and filament at the top left. The tuned settings are already attached to the object: right-click it → "Edit process settings" to see them.' },
  { id: 'orca', name: 'OrcaSlicer', format: 'bbl', app: 'OrcaSlicer-02.03.01', howTo: 'Open the .3mf in OrcaSlicer. Pick your printer and filament. The tuned settings are attached to the object (look for the gear icon next to it in the object list).' },
  { id: 'creality', name: 'Creality Print 5/6', format: 'bbl', app: 'OrcaSlicer-02.03.01', howTo: 'Creality Print 5 and newer are based on OrcaSlicer and read the same 3MF. Open the file, pick your printer, and the per-object settings come with it.' },
  { id: 'elegoo', name: 'ElegooSlicer', format: 'bbl', app: 'OrcaSlicer-02.03.01', howTo: 'ElegooSlicer is based on OrcaSlicer. Open the .3mf, pick your printer, and the per-object settings come with it.' },
  { id: 'anycubic', name: 'Anycubic Slicer Next', format: 'bbl', app: 'OrcaSlicer-02.03.01', howTo: 'Anycubic Slicer Next is based on Bambu Studio and Orca. Open the .3mf, pick your printer, and the per-object settings come with it.' },
  { id: 'prusa', name: 'PrusaSlicer', format: 'prusa', howTo: 'Open the .3mf in PrusaSlicer (drag & drop). Pick your printer and filament in the right panel. The tuned settings are attached to the object: the wrench and gear icons under it in the object list.' },
  { id: 'superslicer', name: 'SuperSlicer', format: 'prusa', howTo: 'SuperSlicer reads PrusaSlicer 3MF files. Open it, and the per-object settings appear under the object.' },
  { id: 'cura', name: 'UltiMaker Cura', format: 'cura', howTo: 'Unzip. Open the .stl in Cura. Then go to Preferences → Configure Cura → Profiles → Import and choose the .curaprofile. If Cura says the profile is for a different machine, use the SETTINGS.txt values instead (search for each name in the Custom settings panel).' },
];

export function getSlicer(id) {
  return SLICERS.find((s) => s.id === id) || SLICERS[0];
}

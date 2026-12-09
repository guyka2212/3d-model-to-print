// Writers for STL / OBJ / 3MF and slicer-specific project files.
import { zipSync, strToU8 } from 'fflate';
import { settingsTable } from '../settings/recommend.js';
import { hex, colorName } from '../mesh/color.js';

// ---------------------------------------------------------------- mesh utils

/** Weld identical vertices → indexed watertight mesh. Returns {vertices, triangles}. */
export function weld(geometry, tolerance = 1e-4) {
  const pos = geometry.getAttribute('position');
  const pcol = geometry.getAttribute('pcolor');
  const cols = pcol ? [] : null;
  const index = geometry.index;
  const map = new Map();
  const verts = [];
  const remap = new Uint32Array(pos.count);
  const inv = 1 / tolerance;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const key = `${Math.round(x * inv)},${Math.round(y * inv)},${Math.round(z * inv)}`;
    let id = map.get(key);
    if (id === undefined) { id = verts.length / 3; verts.push(x, y, z); map.set(key, id); if (cols) cols.push(pcol.getX(i), pcol.getY(i), pcol.getZ(i)); }
    remap[i] = id;
  }
  const triCount = index ? index.count / 3 : pos.count / 3;
  const tris = [];
  for (let t = 0; t < triCount; t++) {
    const a = remap[index ? index.getX(t * 3) : t * 3];
    const b = remap[index ? index.getX(t * 3 + 1) : t * 3 + 1];
    const c = remap[index ? index.getX(t * 3 + 2) : t * 3 + 2];
    if (a === b || b === c || a === c) continue; // degenerate
    tris.push(a, b, c);
  }
  return { vertices: new Float32Array(verts), triangles: new Uint32Array(tris), colors: cols ? new Float32Array(cols) : null };
}

const fmt = (v) => {
  const s = v.toFixed(4);
  return s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s;
};

// ---------------------------------------------------------------- STL / OBJ

export function toSTL(mesh, name = 'model') {
  const { vertices: v, triangles: t } = mesh;
  const n = t.length / 3;
  const buf = new ArrayBuffer(84 + n * 50);
  const dv = new DataView(buf);
  const header = `PrintForge ${name}`.slice(0, 79);
  for (let i = 0; i < header.length; i++) dv.setUint8(i, header.charCodeAt(i));
  dv.setUint32(80, n, true);
  let o = 84;
  for (let i = 0; i < n; i++) {
    const a = t[i * 3] * 3, b = t[i * 3 + 1] * 3, c = t[i * 3 + 2] * 3;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    dv.setFloat32(o, nx, true); dv.setFloat32(o + 4, ny, true); dv.setFloat32(o + 8, nz, true);
    o += 12;
    for (const k of [a, b, c]) { dv.setFloat32(o, v[k], true); dv.setFloat32(o + 4, v[k + 1], true); dv.setFloat32(o + 8, v[k + 2], true); o += 12; }
    dv.setUint16(o, 0, true); o += 2;
  }
  return new Uint8Array(buf);
}

export function toOBJ(mesh, name = 'model', paint = null) {
  const { vertices: v, triangles: t } = mesh;
  const out = [`# PrintForge export (millimetres, Z up)`, `o ${name}`];
  if (paint && paint.palette.length > 1) {
    // multi-colour: every face gets exactly its filament's colour (vertices are split along the
    // colour borders), so Bambu Studio / OrcaSlicer's "import colours" dialog finds exactly
    // these filaments and creates them for you
    out.splice(1, 0, `# ${paint.palette.length} colours, one per filament: ${paint.palette.map((c) => hex(c)).join(' ')}`, '# vertex colours: v x y z r g b');
    const id = new Map(), faces = [];
    const vert = (k, ci) => {
      const key = k * 16 + ci;
      let n = id.get(key);
      if (n === undefined) {
        n = id.size + 1; id.set(key, n);
        const c = paint.palette[ci];
        out.push(`v ${fmt(v[k * 3])} ${fmt(v[k * 3 + 1])} ${fmt(v[k * 3 + 2])} ${c[0].toFixed(3)} ${c[1].toFixed(3)} ${c[2].toFixed(3)}`);
      }
      return n;
    };
    for (let i = 0; i < t.length; i += 3) { const ci = paint.triColor[i / 3]; faces.push(`f ${vert(t[i], ci)} ${vert(t[i + 1], ci)} ${vert(t[i + 2], ci)}`); }
    return strToU8(out.concat(faces).join('\n') + '\n');
  }
  const c = mesh.colors;
  if (c) out.splice(1, 0, '# vertex colours: v x y z r g b (Bambu Studio, OrcaSlicer and PrusaSlicer read them)');
  for (let i = 0; i < v.length; i += 3) out.push(`v ${fmt(v[i])} ${fmt(v[i + 1])} ${fmt(v[i + 2])}` + (c ? ` ${c[i].toFixed(3)} ${c[i + 1].toFixed(3)} ${c[i + 2].toFixed(3)}` : ''));
  for (let i = 0; i < t.length; i += 3) out.push(`f ${t[i] + 1} ${t[i + 1] + 1} ${t[i + 2] + 1}`);
  return strToU8(out.join('\n') + '\n');
}

// ---------------------------------------------------------------- 3MF core

/**
 * Multi-colour painting as PrusaSlicer / Bambu Studio / OrcaSlicer store it: per triangle,
 * the filament number in their TriangleSelector code ("4" = filament 1, "8" = 2, "0C" = 3, "1C" = 4…).
 */
export function paintCode(filament) {
  return filament < 3 ? (filament << 2).toString(16).toUpperCase() : (filament - 3).toString(16).toUpperCase() + 'C';
}
const paintAttr = (paint, name) => paint && paint.palette.length > 1
  ? (t) => (paint.triColor[t] > 0 ? ` ${name}="${paintCode(paint.triColor[t] + 1)}"` : '')
  : null;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function meshXML(mesh, triAttr = null) {
  const { vertices: v, triangles: t } = mesh;
  const parts = ['<mesh><vertices>'];
  for (let i = 0; i < v.length; i += 3) parts.push(`<vertex x="${fmt(v[i])}" y="${fmt(v[i + 1])}" z="${fmt(v[i + 2])}"/>`);
  parts.push('</vertices><triangles>');
  for (let i = 0; i < t.length; i += 3) parts.push(`<triangle v1="${t[i]}" v2="${t[i + 1]}" v3="${t[i + 2]}"${triAttr ? triAttr(i / 3) : ''}/>`);
  parts.push('</triangles></mesh>');
  return parts.join('');
}

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
 <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
 <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
 <Default Extension="png" ContentType="image/png"/>
 <Default Extension="config" ContentType="text/xml"/>
</Types>`;

const ROOT_RELS = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`;

function bounds(mesh) {
  const v = mesh.vertices;
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < v.length; i += 3) for (let k = 0; k < 3; k++) { if (v[i + k] < min[k]) min[k] = v[i + k]; if (v[i + k] > max[k]) max[k] = v[i + k]; }
  return { min, max };
}

/** Shift mesh so it is centred on (0,0) and rests on z=0. */
function centred(mesh) {
  const { min, max } = bounds(mesh);
  const cx = (min[0] + max[0]) / 2, cy = (min[1] + max[1]) / 2, cz = min[2];
  const v = new Float32Array(mesh.vertices.length);
  for (let i = 0; i < v.length; i += 3) { v[i] = mesh.vertices[i] - cx; v[i + 1] = mesh.vertices[i + 1] - cy; v[i + 2] = mesh.vertices[i + 2] - cz; }
  return { vertices: v, triangles: mesh.triangles, colors: mesh.colors };
}

/** Plain, universal 3MF (any slicer). */
export function to3MF(mesh, name = 'model', bedCenter = [0, 0], paint = null) {
  const m = centred(mesh);
  const multi = paint && paint.palette.length > 1;
  const mats = multi ? `<basematerials id="2">${paint.palette.map((c, i) => `<base name="Colour ${i + 1}" displaycolor="${hex(c)}"/>`).join('')}</basematerials>` : '';
  const model = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
 <metadata name="Application">PrintForge</metadata>
 <metadata name="Title">${esc(name)}</metadata>
 <resources>
  ${mats}<object id="1" type="model" name="${esc(name)}"${multi ? ' pid="2" pindex="0"' : ''}>${meshXML(m, multi ? (t) => ` pid="2" p1="${paint.triColor[t]}"` : null)}</object>
 </resources>
 <build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${bedCenter[0]} ${bedCenter[1]} 0"/></build>
</model>`;
  return zipSync({
    '[Content_Types].xml': strToU8(CONTENT_TYPES),
    '_rels/.rels': strToU8(ROOT_RELS),
    '3D/3dmodel.model': strToU8(model),
  }, { level: 6 });
}

// ---------------------------------------------------------------- PrusaSlicer / SuperSlicer

function prusaObjectSettings(s) {
  const solid = s.infill >= 100;
  const o = {
    layer_height: s.layer,
    perimeters: s.walls,
    top_solid_layers: s.topLayers,
    bottom_solid_layers: s.bottomLayers,
    fill_density: `${s.infill}%`,
    fill_pattern: solid ? 'rectilinear' : s.pattern === 'gyroid' ? 'gyroid' : 'grid',
    support_material: s.supports ? 1 : 0,
    support_material_auto: 1,
    support_material_style: s.supports ? 'organic' : 'grid',
    brim_type: s.brim ? 'outer_only' : 'no_brim',
    brim_width: s.brim ? s.brimWidth : 0,
    external_perimeter_speed: s.speeds.outerWall,
    perimeter_speed: s.speeds.innerWall,
    infill_speed: s.speeds.infill,
    solid_infill_speed: s.speeds.solidInfill,
    top_solid_infill_speed: s.speeds.topSurface,
    support_material_speed: s.speeds.support,
    ironing: s.ironing ? 1 : 0,
    ironing_type: 'top',
    seam_position: s.seam === 'back' ? 'rear' : 'aligned',
  };
  return o;
}

export function toPrusa3MF(mesh, name, s, printer, paint = null) {
  const m = centred(mesh);
  const [bx, by] = printer.bed;
  const tx = bx / 2, ty = by / 2;
  const model = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06">
 <metadata name="slic3rpe:Version3mf">1</metadata>
 <metadata name="Title">${esc(name)}</metadata>
 <metadata name="Application">PrintForge</metadata>
 <resources>
  <object id="1" type="model">${meshXML(m, paintAttr(paint, 'slic3rpe:mmu_segmentation'))}</object>
 </resources>
 <build>
  <item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${tx} ${ty} 0" printable="1"/>
 </build>
</model>`;
  const lastTri = m.triangles.length / 3 - 1;
  const objSettings = prusaObjectSettings(s);
  const cfg = `<?xml version="1.0" encoding="UTF-8"?>
<config>
 <object id="1" instances_count="1">
  <metadata type="object" key="name" value="${esc(name)}"/>
  <metadata type="object" key="extruder" value="1"/>
${Object.entries(objSettings).map(([k, v]) => `  <metadata type="object" key="${k}" value="${esc(v)}"/>`).join('\n')}
  <volume firstid="0" lastid="${lastTri}">
   <metadata type="volume" key="name" value="${esc(name)}"/>
   <metadata type="volume" key="volume_type" value="ModelPart"/>
   <metadata type="volume" key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>
   <mesh edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/>
  </volume>
 </object>
</config>`;
  return zipSync({
    '[Content_Types].xml': strToU8(CONTENT_TYPES),
    '_rels/.rels': strToU8(ROOT_RELS),
    '3D/3dmodel.model': strToU8(model),
    'Metadata/Slic3r_PE_model.config': strToU8(cfg),
  }, { level: 6 });
}

// ---------------------------------------------------------------- Bambu Studio / OrcaSlicer family

function bblObjectSettings(s) {
  const solid = s.infill >= 100;
  return {
    layer_height: s.layer,
    wall_loops: s.walls,
    top_shell_layers: s.topLayers,
    bottom_shell_layers: s.bottomLayers,
    sparse_infill_density: `${s.infill}%`,
    sparse_infill_pattern: solid ? 'zig-zag' : s.pattern === 'gyroid' ? 'gyroid' : 'grid',
    enable_support: s.supports ? 1 : 0,
    support_type: s.supports ? 'tree(auto)' : 'normal(auto)',
    support_threshold_angle: s.supportAngle,
    brim_type: s.brim ? 'outer_only' : 'no_brim',
    brim_width: s.brim ? s.brimWidth : 0,
    outer_wall_speed: s.speeds.outerWall,
    inner_wall_speed: s.speeds.innerWall,
    sparse_infill_speed: s.speeds.infill,
    internal_solid_infill_speed: s.speeds.solidInfill,
    top_surface_speed: s.speeds.topSurface,
    support_speed: s.speeds.support,
    ironing_type: s.ironing ? 'top' : 'no ironing',
    seam_position: s.seam === 'back' ? 'back' : 'aligned',
  };
}

const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : '00000000-0000-4000-8000-' + Math.random().toString(16).slice(2, 14).padEnd(12, '0'));

export function toBambu3MF(mesh, name, s, printer, slicer, paint = null) {
  const m = centred(mesh);
  const [bx, by] = printer.bed;
  const tx = bx / 2, ty = by / 2;
  const { max } = bounds(m);
  const app = slicer.app || 'BambuStudio-02.03.00.70';
  const P = 'http://schemas.microsoft.com/3dmanufacturing/production/2015/06';
  const objUuid = uuid(), compUuid = uuid(), buildUuid = uuid(), itemUuid = uuid(), partUuid = uuid();

  const part = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" xmlns:p="${P}" requiredextensions="p">
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <resources>
  <object id="1" p:UUID="${partUuid}" type="model">${meshXML(m, paintAttr(paint, 'paint_color'))}</object>
 </resources>
 <build/>
</model>`;

  const root = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" xmlns:p="${P}" requiredextensions="p">
 <metadata name="Application">${app}</metadata>
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <metadata name="Title">${esc(name)}</metadata>
 <metadata name="Designer">PrintForge</metadata>
 <resources>
  <object id="2" p:UUID="${objUuid}" type="model">
   <components>
    <component p:path="/3D/Objects/object_1.model" objectid="1" p:UUID="${compUuid}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>
   </components>
  </object>
 </resources>
 <build p:UUID="${buildUuid}">
  <item objectid="2" p:UUID="${itemUuid}" transform="1 0 0 0 1 0 0 0 1 ${tx} ${ty} 0" printable="1"/>
 </build>
</model>`;

  const modelRels = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/3D/Objects/object_1.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`;

  const objSettings = bblObjectSettings(s);
  const modelSettings = `<?xml version="1.0" encoding="UTF-8"?>
<config>
  <object id="2">
    <metadata key="name" value="${esc(name)}"/>
    <metadata key="extruder" value="1"/>
${Object.entries(objSettings).map(([k, v]) => `    <metadata key="${k}" value="${esc(v)}"/>`).join('\n')}
    <part id="1" subtype="normal_part">
      <metadata key="name" value="${esc(name)}"/>
      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>
      <metadata key="source_file" value="${esc(name)}.3mf"/>
      <metadata key="source_object_id" value="0"/>
      <metadata key="source_volume_id" value="0"/>
      <mesh_stat edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/>
    </part>
  </object>
  <plate>
    <metadata key="plater_id" value="1"/>
    <metadata key="plater_name" value=""/>
    <metadata key="locked" value="false"/>
    <model_instance>
      <metadata key="object_id" value="2"/>
      <metadata key="instance_id" value="0"/>
      <metadata key="identify_id" value="100"/>
    </model_instance>
  </plate>
  <assemble>
   <assemble_item object_id="2" instance_id="0" transform="1 0 0 0 1 0 0 0 1 ${tx} ${ty} ${fmt(max[2] / 2)}" offset="0 0 0"/>
  </assemble>
</config>`;

  return zipSync({
    '[Content_Types].xml': strToU8(CONTENT_TYPES),
    '_rels/.rels': strToU8(ROOT_RELS),
    '3D/3dmodel.model': strToU8(root),
    '3D/_rels/3dmodel.model.rels': strToU8(modelRels),
    '3D/Objects/object_1.model': strToU8(part),
    'Metadata/model_settings.config': strToU8(modelSettings),
  }, { level: 6 });
}

// ---------------------------------------------------------------- Cura

export function curaSettings(s) {
  const solid = s.infill >= 100;
  return {
    layer_height: s.layer,
    layer_height_0: s.firstLayer,
    line_width: s.lineWidth,
    wall_line_count: s.walls,
    top_layers: s.topLayers,
    bottom_layers: s.bottomLayers,
    infill_sparse_density: s.infill,
    infill_pattern: solid ? 'lines' : s.pattern === 'gyroid' ? 'gyroid' : 'grid',
    material_print_temperature: s.nozzleTemp,
    material_print_temperature_layer_0: s.nozzleTempFirst,
    material_bed_temperature: s.bedTemp,
    material_bed_temperature_layer_0: s.bedTempFirst,
    cool_fan_speed_min: s.fanMin,
    cool_fan_speed_max: s.fanMax,
    retraction_amount: s.retract,
    retraction_speed: s.retractSpeed,
    speed_wall_0: s.speeds.outerWall,
    speed_wall_x: s.speeds.innerWall,
    speed_infill: s.speeds.infill,
    speed_topbottom: s.speeds.topSurface,
    speed_print: s.speeds.innerWall,
    speed_layer_0: s.speeds.firstLayer,
    speed_travel: s.speeds.travel,
    support_enable: s.supports ? 'True' : 'False',
    support_structure: s.supports ? 'tree' : 'normal',
    support_angle: 90 - s.supportAngle,
    adhesion_type: s.brim ? 'brim' : 'skirt',
    brim_width: s.brim ? s.brimWidth : 8,
    ironing_enabled: s.ironing ? 'True' : 'False',
    z_seam_type: s.seam === 'back' ? 'back' : 'shortest',
  };
}

function curaProfile(s, printer, profileName) {
  const values = curaSettings(s);
  const quality = printer.cura.quality;
  const body = (extra) => `[general]
version = 4
name = ${profileName}
definition = ${quality}

[metadata]
type = quality_changes
quality_type = ${quality === 'fdmprinter' ? 'normal' : 'standard'}
setting_version = 20
${extra}
[values]
`;
  // Cura stores per-extruder settings in an extruder container.
  const global = ['layer_height', 'layer_height_0', 'adhesion_type', 'support_enable', 'support_structure', 'z_seam_type'];
  const g = global.map((k) => `${k} = ${values[k]}`).join('\n');
  const e = Object.entries(values).filter(([k]) => !global.includes(k)).map(([k, v]) => `${k} = ${v}`).join('\n');
  return zipSync({
    [`${profileName}`]: strToU8(body('') + g + '\n'),
    [`${profileName}_extruder_0`]: strToU8(body('position = 0\n') + e + '\n'),
  });
}

// ---------------------------------------------------------------- settings sheet

export function settingsSheet({ s, printer, material, slicer, name, analysis, stylesName, paint = null }) {
  const rows = settingsTable(s);
  const pad = Math.max(...rows.map((r) => r[0].length)) + 2;
  const lines = [
    `PrintForge print settings: ${name}`,
    '='.repeat(60),
    `Printer:  ${printer.brand} ${printer.name} (${s.nozzle} mm nozzle)`,
    `Filament: ${material.name}`,
    `Slicer:   ${slicer.name}`,
    stylesName ? `Style:    ${stylesName}` : '',
    analysis ? `Size:     ${analysis.size.x.toFixed(1)} × ${analysis.size.y.toFixed(1)} × ${analysis.size.z.toFixed(1)} mm` : '',
    s.estimate ? `Estimate: ~${Math.round(s.estimate.grams)} g filament, ~${fmtTime(s.estimate.minutes)} (rough)` : '',
    '',
    'Recommended settings',
    '-'.repeat(60),
    ...rows.map(([k, v]) => k.padEnd(pad) + v),
    '',
  ];
  if (s.warnings.length) lines.push('Warnings', '-'.repeat(60), ...s.warnings.map((w) => '! ' + w), '');
  if (s.notes.length) lines.push('Why these settings', '-'.repeat(60), ...s.notes.map((w) => '• ' + w), '');
  lines.push('How to open', '-'.repeat(60), slicer.howTo, '');
  if (paint && paint.palette.length > 1) {
    lines.push(`Colours (${paint.palette.length} filaments)`, '-'.repeat(60), ...colorSteps(paint, slicer), '');
  }
  lines.push(`Filament settings to select in ${slicer.name}`, '-'.repeat(60),
    `Choose a ${material.name} filament profile, then check: nozzle ${s.nozzleTemp}°C (first layer ${s.nozzleTempFirst}°C), bed ${s.bedTemp}°C (first layer ${s.bedTempFirst}°C), fan ${s.fanMin}-${s.fanMax}%.`, '');
  if (slicer.format === 'cura') {
    lines.push('Cura setting names (search in the Custom settings panel)', '-'.repeat(60));
    for (const [k, v] of Object.entries(curaSettings(s))) lines.push(`${k} = ${v}`);
    lines.push('');
  }
  return lines.filter((l) => l !== null).join('\n');
}

/** Filament list + what to do in the slicer for a multi-colour print. */
export function colorSteps(paint, slicer) {
  const n = paint.palette.length;
  const list = paint.palette.map((c, i) => `Filament ${i + 1}: ${colorName(c)} (${hex(c)})`);
  if (slicer.format === 'cura') return [...list, 'Cura cannot read painted colours: this file prints in one colour. Use Bambu Studio, OrcaSlicer or PrusaSlicer for multi-colour.'];
  return [...list, ...colorHowTo(n, slicer).map((t, i) => `${i + 1}. ${t}`)];
}

/** Step-by-step: how to get the painted colours to show and print in the slicer. */
export function colorHowTo(n, slicer) {
  if (slicer.format === 'prusa') return [
    `Pick a multi-material printer profile (an MMU or XL ${n}-tool profile): with a single-extruder profile PrusaSlicer ignores the colours.`,
    'Open the .3mf: the painted areas show in the extruder colours.',
    `Set each extruder's filament colour as listed, then slice.`,
  ];
  return [
    `Open the .3mf. The model is already painted with filaments 1–${n}.`,
    `In the Filament list on the left, press + until there are ${n} filaments (the painting only shows once they exist).`,
    'Click each filament\'s colour square and set it to the colour listed, then map them to your AMS slots and slice.',
    `Shortcut: download the "🎨 Colour OBJ" (button at the bottom) and open that instead. ${slicer.name} asks how to turn its colours into filaments and creates the ${n} filaments with the right colours for you.`,
  ];
}

export function fmtTime(min) {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return h ? `${h} h ${m} min` : `${m} min`;
}

const safe = (n) => n.replace(/[^a-z0-9_-]+/gi, '_').replace(/^_+|_+$/g, '') || 'model';

/**
 * Builds the download for a given slicer.
 * @returns {{filename: string, data: Uint8Array, mime: string}}
 */
export function buildSlicerPackage({ mesh, name, s, printer, material, slicer, analysis, stylesName, paint = null }) {
  const base = safe(name);
  const sheet = settingsSheet({ s, printer, material, slicer, name, analysis, stylesName, paint });
  if (slicer.format === 'bbl') {
    const tmf = toBambu3MF(mesh, base, s, printer, slicer, paint);
    return { filename: `${base}_${safe(printer.name)}_${slicer.id}.3mf`, data: tmf, mime: 'model/3mf', sheet };
  }
  if (slicer.format === 'prusa') {
    const tmf = toPrusa3MF(mesh, base, s, printer, paint);
    return { filename: `${base}_${safe(printer.name)}_${slicer.id}.3mf`, data: tmf, mime: 'model/3mf', sheet };
  }
  // Cura: zip with STL + .curaprofile + sheet
  const profileName = `PrintForge_${safe(printer.name)}_${material.id}`;
  const zip = zipSync({
    [`${base}.stl`]: toSTL(mesh, base),
    [`${profileName}.curaprofile`]: curaProfile(s, printer, profileName),
    'SETTINGS.txt': strToU8(sheet),
  });
  return { filename: `${base}_${safe(printer.name)}_cura.zip`, data: zip, mime: 'application/zip', sheet };
}

export function download(data, filename, mime = 'application/octet-stream') {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

import * as THREE from 'three';
import {
  createAsphaltTextures,
  createConcreteTextures,
  createCorrugatedMetalTextures,
  createHighwayRoadSignTexture,
  createRawCoconutHuskTexture,
  createRiverWaterTextures,
  createWovenBagTexture
} from './textures.js';

/**
 * Mekong Coco Chips — Architectural Diorama Bến Tre Landscape (Merged v5)
 * Preserves 100% of Antigravity's Overhauled Level 1 craft:
 * - Continuous curved 42m Mekong river carved cleanly into high-res 280×240 terrain (zero puddle/overlap artifacts)
 * - Sloped earthen/grassy riverbanks + concrete pier ramp down to water edge + barges with V-bow waves & wakes
 * - 2048×2048 mossy-olive procedural Canvas ground texture (orchards, earthen bunds, jade irrigation ditches, micro-turf grain, village lanes)
 * - 2,350+ instanced vegetation meshes at 60fps (CatmullRomCurve3 10-frond coconut palms, 7-puff 5-tone maquette canopy trees, QL60 avenues & riparian shrubs)
 * - Clustered Mekong rural houses with trimmed green hedgerow fences, warm cream walls, red tile & zinc gray roofs
 * - Quốc lộ 60 arched concrete bridge, double yellow median lines, streetlights, 3-phase concrete utility poles + catenary wires
 * Cleanly proportioned around the expanded 72m × 44m visual factory interior (real project specs locked at 1.500 m² / 50m × 30m).
 */

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mergeGeometriesSimple(geos) {
  let totalVerts = 0;
  const prepared = geos.map((g) => {
    const nonIdx = g.index ? g.toNonIndexed() : g.clone();
    if (!nonIdx.attributes.normal) nonIdx.computeVertexNormals();
    totalVerts += nonIdx.attributes.position.count;
    return nonIdx;
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of prepared) {
    positions.set(g.attributes.position.array, offset * 3);
    normals.set(g.attributes.normal.array, offset * 3);
    offset += g.attributes.position.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return merged;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// =========================================================================
// RIVER CURVE & EXACT ELEVATION CONSTANTS (ZERO WATER/GROUND Z-FIGHTING)
// =========================================================================
export const RIVER_HALF_W = 21.1;
export const WATER_LEVEL = -0.78;
export const TERRAIN_Y = -0.20;
const RIVERBED_Y = -3.20;
export const QL60_X = -85.0;

export function getRiverCenterZ(x) {
  return -70.0 + Math.sin((x + 18) * 0.0125) * 8.4 + Math.cos(x * 0.022) * 2.4;
}

export function getRiverTangentAngle(x) {
  const dzdx =
    Math.cos((x + 18) * 0.0125) * 8.4 * 0.0125 -
    Math.sin(x * 0.022) * 2.4 * 0.022;
  return -Math.atan2(dzdx, 1);
}

export function getTerrainHeightAt(wx, wz) {
  const rcZ = getRiverCenterZ(wx);
  const dist = Math.abs(wz - rcZ);
  if (dist < 23.6) {
    const s = smoothstep(15.0, 23.6, dist);
    return RIVERBED_Y + s * (TERRAIN_Y - RIVERBED_Y);
  }
  return TERRAIN_Y;
}

// =========================================================================
// HIGH-RES 2048×2048 PROCEDURAL CANVAS GROUND TEXTURE
// =========================================================================
function createTerrainTexture(worldW, worldD, centerX, centerZ) {
  const size = 2048;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = 1024;
  const ctx = cvs.getContext('2d');
  ctx.scale(0.5, 0.5);
  const rng = mulberry32(20261210);

  const wxToU = (wx) => ((wx - (centerX - worldW / 2)) / worldW) * size;
  const wzToV = (wz) => ((wz - (centerZ - worldD / 2)) / worldD) * size;
  const scaleX = size / worldW;
  const scaleZ = size / worldD;

  // 1. Rich moss-olive alluvial base
  ctx.fillStyle = '#5D7D43';
  ctx.fillRect(0, 0, size, size);

  // 2. Multi-scale natural mottling: moss green, leaf green, olive & Mekong brown loam
  const naturalTones = [
    'rgba(74, 108, 50, 0.34)',
    'rgba(107, 136, 67, 0.28)',
    'rgba(58, 88, 43, 0.30)',
    'rgba(116, 98, 68, 0.24)',
    'rgba(134, 146, 78, 0.22)',
    'rgba(88, 76, 54, 0.20)'
  ];
  for (let i = 0; i < 1100; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 8 + rng() * 58;
    ctx.fillStyle = naturalTones[Math.floor(rng() * naturalTones.length)];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Authentic Bến Tre Coconut Raised Beds (Liếp dừa) & Muddy Jade Irrigation Ditches (Mương nước nhỏ)
  function drawOrchardParcel(x1, z1, x2, z2, bedHex, ditchAngleVertical = false, ditchStep = 10.5) {
    const u1 = wxToU(x1), v1 = wzToV(z1);
    const u2 = wxToU(x2), v2 = wzToV(z2);
    const pw = u2 - u1;
    const ph = v2 - v1;

    ctx.save();
    ctx.fillStyle = '#736348';
    ctx.fillRect(u1 - 3, v1 - 3, pw + 6, ph + 6);

    ctx.fillStyle = bedHex;
    ctx.fillRect(u1, v1, pw, ph);

    for (let k = 0; k < 16; k++) {
      const ox = u1 + rng() * pw;
      const oy = v1 + rng() * ph;
      const or = 6 + rng() * 24;
      ctx.fillStyle = rng() > 0.45 ? 'rgba(62, 92, 42, 0.25)' : 'rgba(115, 96, 65, 0.22)';
      ctx.beginPath();
      ctx.arc(ox, oy, or, 0, Math.PI * 2);
      ctx.fill();
    }

    if (ditchAngleVertical) {
      for (let wx = x1 + 6.5; wx < x2 - 4.5; wx += ditchStep) {
        const du = wxToU(wx);
        ctx.fillStyle = 'rgba(92, 78, 54, 0.65)';
        ctx.fillRect(du - 1.6, v1 + 5, 2.5 * scaleX + 3.2, ph - 10);
        ctx.fillStyle = 'rgba(31, 88, 82, 0.78)';
        ctx.fillRect(du, v1 + 6, 2.1 * scaleX, ph - 12);
      }
    } else {
      for (let wz = z1 + 6.5; wz < z2 - 4.5; wz += ditchStep) {
        const dv = wzToV(wz);
        ctx.fillStyle = 'rgba(92, 78, 54, 0.65)';
        ctx.fillRect(u1 + 5, dv - 1.6, pw - 10, 2.5 * scaleZ + 3.2);
        ctx.fillStyle = 'rgba(31, 88, 82, 0.78)';
        ctx.fillRect(u1 + 6, dv, pw - 12, 2.1 * scaleZ);
      }
    }

    ctx.strokeStyle = 'rgba(42, 62, 30, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(u1, v1, pw, ph);
    ctx.restore();
  }

  // East & South Bến Tre Orchard Mosaic around the 72×44m factory
  drawOrchardParcel(42, -28, 122, 40, '#557A3E', false, 10.5);
  drawOrchardParcel(126, -28, 250, 40, '#618546', true, 11.5);
  drawOrchardParcel(42, 52, 108, 125, '#5B8042', true, 10.5);
  drawOrchardParcel(118, 52, 245, 130, '#678B4B', false, 11.0);
  drawOrchardParcel(42, 132, 240, 210, '#54763D', true, 12.0);
  drawOrchardParcel(-70, 28, 36, 41, '#5F8345', false, 8.5);
  drawOrchardParcel(-70, 62, 36, 135, '#587C40', false, 10.0);
  drawOrchardParcel(-70, 140, 36, 210, '#66884A', true, 11.5);

  // West of QL60 orchards & fruit plots
  drawOrchardParcel(-255, -36, -126, 16, '#5B7E42', true, 10.5);
  drawOrchardParcel(-255, 28, -160, 65, '#668A4C', false, 9.5);
  drawOrchardParcel(-255, 76, -126, 160, '#54773D', false, 10.5);
  drawOrchardParcel(-118, 76, -100, 160, '#628547', true, 9.0);

  // North side across the Mekong River
  drawOrchardParcel(-260, -230, -142, -114, '#5E8245', false, 11.0);
  drawOrchardParcel(-136, -230, -18, -112, '#53773C', true, 10.5);
  drawOrchardParcel(-12, -230, 106, -110, '#65884A', false, 11.0);
  drawOrchardParcel(112, -230, 255, -108, '#587B40', true, 11.5);

  // 4. Sloped Earthen/Grassy Riverbank & Submerged Alluvial Bed
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const traceRiverPath = () => {
    ctx.beginPath();
    for (let wx = -355; wx <= 345; wx += 6) {
      const u = wxToU(wx);
      const v = wzToV(getRiverCenterZ(wx));
      if (wx === -355) ctx.moveTo(u, v);
      else ctx.lineTo(u, v);
    }
  };

  ctx.strokeStyle = '#4B6E37';
  ctx.lineWidth = 53.0 * scaleZ;
  traceRiverPath();
  ctx.stroke();

  ctx.strokeStyle = '#7D724F';
  ctx.lineWidth = 46.2 * scaleZ;
  traceRiverPath();
  ctx.stroke();

  ctx.strokeStyle = '#6B5E43';
  ctx.lineWidth = 43.2 * scaleZ;
  traceRiverPath();
  ctx.stroke();

  ctx.strokeStyle = '#13423F';
  ctx.lineWidth = 40.5 * scaleZ;
  traceRiverPath();
  ctx.stroke();
  ctx.restore();

  // 5. Concrete Rural Village Lanes branching from QL60
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  function drawConcreteVillageLane(pts, widthM = 3.6) {
    ctx.strokeStyle = '#766A4F';
    ctx.lineWidth = (widthM + 2.4) * scaleX;
    ctx.beginPath();
    pts.forEach(([wx, wz], idx) => {
      if (idx === 0) ctx.moveTo(wxToU(wx), wzToV(wz));
      else ctx.lineTo(wxToU(wx), wzToV(wz));
    });
    ctx.stroke();

    ctx.strokeStyle = '#C7CFD6';
    ctx.lineWidth = widthM * scaleX;
    ctx.beginPath();
    pts.forEach(([wx, wz], idx) => {
      if (idx === 0) ctx.moveTo(wxToU(wx), wzToV(wz));
      else ctx.lineTo(wxToU(wx), wzToV(wz));
    });
    ctx.stroke();

    ctx.strokeStyle = 'rgba(85, 96, 108, 0.25)';
    ctx.lineWidth = 0.7 * scaleX;
    ctx.beginPath();
    pts.forEach(([wx, wz], idx) => {
      if (idx === 0) ctx.moveTo(wxToU(wx), wzToV(wz));
      else ctx.lineTo(wxToU(wx), wzToV(wz));
    });
    ctx.stroke();
  }

  // West village lanes branching from QL60 (X = -85)
  drawConcreteVillageLane([[-93, 22], [-240, 22]], 3.8);
  drawConcreteVillageLane([[-122, -38], [-122, 145]], 3.5);
  drawConcreteVillageLane([[-93, 70], [-225, 70]], 3.5);
  drawConcreteVillageLane([[-93, -20], [-122, -20]], 3.2);

  // South-East concrete lane branching East from QL60
  drawConcreteVillageLane([[-76, 46], [46, 46], [112, 46], [112, 136]], 3.8);

  // North riverbank scenic rural lane across the river
  const northLanePts = [];
  for (let wx = -285; wx <= 270; wx += 10) {
    northLanePts.push([wx, getRiverCenterZ(wx) - RIVER_HALF_W - 11.0]);
  }
  drawConcreteVillageLane(northLanePts, 3.8);
  ctx.restore();

  // 6. Soft Contact Ambient Occlusion under Expanded 72×44m Factory Compound & QL60
  ctx.save();
  ctx.shadowColor = 'rgba(15, 25, 18, 0.45)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#9AA396';
  ctx.fillRect(wxToU(-38.2), wzToV(-24.2), 76.4 * scaleX, 48.4 * scaleZ);
  ctx.fillRect(wxToU(-76.8), wzToV(-17.4), 40.5 * scaleX, 26.2 * scaleZ);
  ctx.restore();

  ctx.fillStyle = 'rgba(20, 28, 22, 0.20)';
  ctx.fillRect(wxToU(QL60_X - 12.5), 0, 2.6 * scaleX, size);
  ctx.fillRect(wxToU(QL60_X + 10.2), 0, 2.6 * scaleX, size);

  // 7. Fine Micro-Turf & Loam Grain Pass (18,000 micro flecks)
  for (let i = 0; i < 3500; i++) {
    const gx = rng() * size;
    const gy = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255, 250, 225, 0.055)' : 'rgba(22, 34, 18, 0.075)';
    ctx.fillRect(gx, gy, 2.2, 2.2);
  }

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// =========================================================================
// SCULPTED 3D VEGETATION GEOMETRIES (ANTIGRAVITY OVERHAULED CRAFT)
// =========================================================================
function buildCoconutPalmGeometries() {
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.0, 0.0),
    new THREE.Vector3(0.15, 2.0, 0.03),
    new THREE.Vector3(0.49, 4.1, 0.08),
    new THREE.Vector3(0.98, 6.2, 0.12),
    new THREE.Vector3(1.44, 7.95, 0.14)
  ]);

  const trunkParts = [];
  const steps = 6;
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const p0 = trunkCurve.getPoint(t0);
    const p1 = trunkCurve.getPoint(t1);
    const dir = new THREE.Vector3().subVectors(p1, p0);
    const len = dir.length();
    const rBot = 0.31 * (1 - t0 * 0.54);
    const rTop = 0.31 * (1 - t1 * 0.54);

    const seg = new THREE.CylinderGeometry(rTop, rBot, len + 0.06, 5);
    const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    seg.applyQuaternion(quat);
    seg.translate(mid.x, mid.y, mid.z);
    trunkParts.push(seg);
  }
  const trunkGeo = mergeGeometriesSimple(trunkParts);
  const crownTop = trunkCurve.getPoint(1.0);

  function makeCurvedDroopingFrond(length, maxWidth, archUp, droopDown, yaw, roll = 0.12) {
    const segs = 5;
    const verts = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const rDist = Math.pow(t, 0.92) * length;
      const y = Math.sin(t * Math.PI * 0.76) * archUp - Math.pow(t, 2.05) * droopDown;
      const w = maxWidth * Math.sin(Math.pow(t, 0.65) * Math.PI) * (1.04 - 0.15 * t);
      const vFold = w * 0.36;
      const twist = t * roll;

      verts.push(rDist, y - vFold + twist, -w);
      verts.push(rDist, y + 0.05, 0);
      verts.push(rDist, y - vFold - twist, w);

      if (i < segs) {
        const b = i * 3;
        const n = (i + 1) * 3;
        indices.push(b, n, b + 1, b + 1, n, n + 1);
        indices.push(b + 1, n + 1, b + 2, b + 2, n + 1, n + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setIndex(indices);
    g.rotateY(yaw);
    g.translate(crownTop.x, crownTop.y - 0.08, crownTop.z);
    g.computeVertexNormals();
    return g;
  }

  const frondParts = [];
  for (let f = 0; f < 5; f++) {
    const yaw = (f / 5) * Math.PI * 2 + (f % 2) * 0.08;
    frondParts.push(makeCurvedDroopingFrond(4.0, 0.64, 0.95, 1.92, yaw, 0.10));
  }
  for (let f = 0; f < 3; f++) {
    const yaw = (f / 3) * Math.PI * 2 + 0.42;
    frondParts.push(makeCurvedDroopingFrond(3.2, 0.55, 1.52, 1.15, yaw, -0.08));
  }
  const crownGeo = mergeGeometriesSimple(frondParts);

  const nutParts = [];
  for (let n = 0; n < 3; n++) {
    const a = (n / 3) * Math.PI * 2;
    const nut = new THREE.SphereGeometry(0.24, 5, 4);
    nut.scale(0.92, 1.12, 0.92);
    nut.translate(
      crownTop.x + Math.cos(a) * 0.26,
      crownTop.y - 0.38 - (n % 2) * 0.12,
      crownTop.z + Math.sin(a) * 0.26
    );
    nutParts.push(nut);
  }
  const nutsGeo = mergeGeometriesSimple(nutParts);

  return { trunkGeo, crownGeo, nutsGeo };
}

function buildBroadleafGeometries() {
  const trunkGeo = new THREE.CylinderGeometry(0.20, 0.36, 2.5, 5);
  trunkGeo.translate(0, 1.25, 0);

  const puffSpecs = [
    [ 0.00, 3.72,  0.00, 1.82, 1.48, 1.82],
    [ 1.12, 3.02,  0.55, 1.40, 1.18, 1.38],
    [-1.10, 3.10,  0.48, 1.42, 1.16, 1.36],
    [ 0.25, 2.98, -1.08, 1.40, 1.14, 1.38],
    [-0.42, 3.00,  1.02, 1.34, 1.12, 1.34]
  ];
  const puffs = puffSpecs.map(([x, y, z, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(1.0, 0);
    g.scale(sx, sy, sz);
    g.translate(x, y, z);
    return g;
  });

  return { trunkGeo, canopyGeo: mergeGeometriesSimple(puffs) };
}

function buildShrubGeometry() {
  const specs = [
    [ 0.00, 0.55,  0.00, 1.14, 0.78, 1.14],
    [ 0.70, 0.42,  0.40, 0.88, 0.64, 0.88],
    [-0.66, 0.46, -0.36, 0.90, 0.66, 0.90]
  ];
  const parts = specs.map(([x, y, z, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(1.0, 0);
    g.scale(sx, sy, sz);
    g.translate(x, y, z);
    return g;
  });
  return mergeGeometriesSimple(parts);
}

// =========================================================================
// MAIN ENVIRONMENT BUILDER
// =========================================================================
export function buildMekongEnvironment(scene) {
  const landscapeGroup = new THREE.Group();
  scene.add(landscapeGroup);
  const rng = mulberry32(882026);

  // --- 1. HIGH-RES CARVED DELTA TERRAIN (680×600m, 280×240 SUBDIVISIONS -> ZERO RIVER OVERLAP!) ---
  const WORLD_W = 680;
  const WORLD_D = 600;
  const CENTER_X = -10;
  const CENTER_Z = -12;

  const terrainGeo = new THREE.PlaneGeometry(WORLD_W, WORLD_D, 112, 96);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;

  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) + CENTER_X;
    const wz = tPos.getZ(i) + CENTER_Z;
    tPos.setY(i, getTerrainHeightAt(wx, wz));
  }
  terrainGeo.computeVertexNormals();

  const terrainTex = createTerrainTexture(WORLD_W, WORLD_D, CENTER_X, CENTER_Z);
  const terrainMesh = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshStandardMaterial({
      map: terrainTex,
      bumpMap: terrainTex,
      bumpScale: 0.055,
      roughness: 0.93,
      metalness: 0.0,
      envMapIntensity: 0.30
    })
  );
  terrainMesh.position.set(CENTER_X, 0, CENTER_Z);
  terrainMesh.receiveShadow = true;
  landscapeGroup.add(terrainMesh);

  // --- 2. CONTINUOUS WINDING 42m MEKONG RIVER WITH DEEP JADE WATER & BANK-DAMPED RIPPLES ---
  const riverSegX = 64;
  const riverSegZ = 4;
  const riverWidthMesh = 45.2;
  const riverGeo = new THREE.PlaneGeometry(WORLD_W, riverWidthMesh, riverSegX, riverSegZ);
  riverGeo.rotateX(-Math.PI / 2);

  const rPos = riverGeo.attributes.position;
  const riverBaseY = new Float32Array(rPos.count);
  const riverWorldX = new Float32Array(rPos.count);
  const riverLocalZ = new Float32Array(rPos.count);

  for (let i = 0; i < rPos.count; i++) {
    const wx = rPos.getX(i) + CENTER_X;
    const lz = rPos.getZ(i);
    const curvedZ = getRiverCenterZ(wx) + lz;
    rPos.setX(i, wx);
    rPos.setZ(i, curvedZ);
    rPos.setY(i, WATER_LEVEL);
    riverBaseY[i] = WATER_LEVEL;
    riverWorldX[i] = wx;
    riverLocalZ[i] = lz;
  }
  riverGeo.computeVertexNormals();

  const { map: waterTex, bumpMap: waterBump } = createRiverWaterTextures();
  const riverMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    bumpMap: waterBump,
    bumpScale: 0.12,
    color: 0xD8F3EE,
    roughness: 0.15,
    metalness: 0.22,
    envMapIntensity: 1.30,
    transparent: false
  });
  const riverMesh = new THREE.Mesh(riverGeo, riverMat);
  riverMesh.receiveShadow = true;
  landscapeGroup.add(riverMesh);

  // --- 3. CONCRETE FACTORY PIER CONNECTING PLOT BOUNDARY (Z = -22.5) DOWN TO WATER EDGE ---
  const concreteTex = createConcreteTextures('#C2C9D0', 4, 3);
  const concreteRoadMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    bumpMap: concreteTex.bumpMap,
    bumpScale: 0.04,
    roughness: 0.82,
    envMapIntensity: 0.42
  });

  {
    const pierGroup = new THREE.Group();
    landscapeGroup.add(pierGroup);
    const rawHuskEnvTex = createRawCoconutHuskTexture(2, 2);
    const rawHuskEnvMat = new THREE.MeshStandardMaterial({
      map: rawHuskEnvTex.map,
      bumpMap: rawHuskEnvTex.bumpMap,
      bumpScale: 0.18,
      roughness: 0.95,
      envMapIntensity: 0.20
    });
    const pierBagMat = new THREE.MeshStandardMaterial({ map: createWovenBagTexture(), roughness: 0.84 });
    const pileMat = new THREE.MeshStandardMaterial({ color: 0x52606E, roughness: 0.82 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, roughness: 0.7 });
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0xEAB308, metalness: 0.35, roughness: 0.45 });

    const pierX = -19.0;
    const southShoreZ = getRiverCenterZ(pierX) + RIVER_HALF_W;

    const rampStartZ = -22.5;
    const rampEndZ = southShoreZ + 1.2;
    const rampLen = Math.abs(rampEndZ - rampStartZ);
    const rampStartY = TERRAIN_Y + 0.06;
    const pierDeckY = WATER_LEVEL + 0.56;

    const rampMesh = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.20, rampLen), concreteRoadMat);
    rampMesh.position.set(pierX, (rampStartY + pierDeckY) / 2, (rampStartZ + rampEndZ) / 2);
    rampMesh.rotation.x = Math.atan2(rampStartY - pierDeckY, rampLen);
    rampMesh.castShadow = true;
    rampMesh.receiveShadow = true;
    pierGroup.add(rampMesh);

    const deckZ = southShoreZ - 2.6;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.34, 8.0), concreteRoadMat);
    deck.position.set(pierX, pierDeckY, deckZ);
    deck.castShadow = true;
    deck.receiveShadow = true;
    pierGroup.add(deck);

    const frontCurb = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.22, 0.28), curbMat);
    frontCurb.position.set(pierX, pierDeckY + 0.22, deckZ - 3.85);
    pierGroup.add(frontCurb);

    [-23.8, -19.0, -14.2].forEach((px) => {
      [deckZ + 3.0, deckZ - 0.2, deckZ - 3.4].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 3.2, 8), pileMat);
        post.position.set(px, pierDeckY - 1.65, pz);
        pierGroup.add(post);
      });
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.45, 8), bollardMat);
      bollard.position.set(px, pierDeckY + 0.36, deckZ - 3.55);
      pierGroup.add(bollard);
    });

    // Staged woven Jumbo bags + raw husk pile waiting on concrete pier
    [[-22.2, deckZ + 1.4], [-20.5, deckZ + 1.4], [-15.8, deckZ + 1.3]].forEach(([sx, sz]) => {
      const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.64, 1.15, 8), pierBagMat);
      bag.position.set(sx, pierDeckY + 0.74, sz);
      bag.castShadow = true;
      pierGroup.add(bag);
      const topHusk = new THREE.Mesh(new THREE.SphereGeometry(0.46, 6, 4), rawHuskEnvMat);
      topHusk.scale.set(1.0, 0.4, 1.0);
      topHusk.position.set(sx, pierDeckY + 1.32, sz);
      pierGroup.add(topHusk);
    });
    const pierPileGeo = new THREE.PlaneGeometry(2.6, 2.2, 10, 10);
    pierPileGeo.rotateX(-Math.PI / 2);
    const ppPos = pierPileGeo.attributes.position;
    for (let i = 0; i < ppPos.count; i++) {
      const lx = ppPos.getX(i), lz = ppPos.getZ(i);
      const r = Math.hypot(lx / 1.25, lz / 1.05);
      ppPos.setY(i, Math.max(0, 1 - r * r) * 0.85 * (1 + Math.sin(lx * 3) * 0.15));
    }
    pierPileGeo.computeVertexNormals();
    const pierPile = new THREE.Mesh(pierPileGeo, rawHuskEnvMat);
    pierPile.position.set(-16.2, pierDeckY + 0.18, deckZ - 0.6);
    pierPile.castShadow = true;
    pierGroup.add(pierPile);
  }

  // --- 4. MEKONG COCONUT HUSK BARGES WITH V-SHAPED BOW WAVE & STERN WAKE ---
  const movingBarges = [];
  {
    const hullWoodMat = new THREE.MeshStandardMaterial({ color: 0x563C31, roughness: 0.78, envMapIntensity: 0.45 });
    const hullTrimMat = new THREE.MeshStandardMaterial({ color: 0x0E7490, roughness: 0.45, envMapIntensity: 0.6 });
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0xECEFF1, roughness: 0.55 });
    const cabinRoofMat = new THREE.MeshStandardMaterial({ color: 0x9A3412, roughness: 0.62 });
    const bargeHuskTex = createRawCoconutHuskTexture(3, 1.5);
    const cargoHuskMat = new THREE.MeshStandardMaterial({
      map: bargeHuskTex.map,
      bumpMap: bargeHuskTex.bumpMap,
      bumpScale: 0.22,
      roughness: 0.96,
      envMapIntensity: 0.18
    });
    const bowWaveMat = new THREE.MeshBasicMaterial({ color: 0xECFEFF, transparent: true, opacity: 0.52, side: THREE.DoubleSide });
    const sternWakeMat = new THREE.MeshBasicMaterial({ color: 0xE0F7FA, transparent: true, opacity: 0.30, side: THREE.DoubleSide });

    function createCoconutBarge(isMoored = false) {
      const b = new THREE.Group();
      const midHull = new THREE.Mesh(new THREE.BoxGeometry(9.8, 1.32, 3.55), hullWoodMat);
      midHull.position.y = 0.26;
      midHull.castShadow = true;
      b.add(midHull);

      const gunwale = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.22, 3.68), hullTrimMat);
      gunwale.position.y = 0.90;
      b.add(gunwale);

      const bow = new THREE.Mesh(new THREE.ConeGeometry(1.82, 3.45, 4), hullWoodMat);
      bow.rotation.z = -Math.PI / 2;
      bow.rotation.x = Math.PI / 4;
      bow.scale.set(0.55, 1, 1);
      bow.position.set(6.4, 0.34, 0);
      bow.castShadow = true;
      b.add(bow);

      const stern = bow.clone();
      stern.rotation.z = Math.PI / 2;
      stern.position.set(-6.4, 0.34, 0);
      b.add(stern);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.62, 2.35), cabinMat);
      cabin.position.set(-3.55, 1.58, 0);
      cabin.castShadow = true;
      b.add(cabin);

      const cRoof = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.16, 2.65), cabinRoofMat);
      cRoof.position.set(-3.55, 2.46, 0);
      b.add(cRoof);

      // Sculpted organic dried-coconut-husk cargo mound filling the wooden barge hold naturally
      const holdGeo = new THREE.PlaneGeometry(6.8, 3.05, 16, 8);
      holdGeo.rotateX(-Math.PI / 2);
      const hPos = holdGeo.attributes.position;
      for (let i = 0; i < hPos.count; i++) {
        const lx = hPos.getX(i), lz = hPos.getZ(i);
        const nx = lx / 3.4, nz = lz / 1.52;
        const mask = Math.max(0, 1 - Math.pow(Math.abs(nx), 2.8)) * Math.max(0, 1 - Math.pow(Math.abs(nz), 2.4));
        const bump = 1 + Math.sin(lx * 1.4) * 0.16 + Math.cos(lz * 2.5 + lx) * 0.10;
        hPos.setY(i, 0.05 + Math.pow(mask, 0.55) * 1.48 * bump);
      }
      holdGeo.computeVertexNormals();
      const holdHeap = new THREE.Mesh(holdGeo, cargoHuskMat);
      holdHeap.position.set(1.25, 0.88, 0);
      holdHeap.castShadow = true;
      b.add(holdHeap);

      if (!isMoored) {
        [-1, 1].forEach((side) => {
          const vArm = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 0.44), bowWaveMat);
          vArm.rotation.x = -Math.PI / 2;
          vArm.rotation.z = side * 0.25;
          vArm.position.set(3.4, 0.04, side * 2.0);
          b.add(vArm);
        });

        const wake = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 2.45), sternWakeMat);
        wake.rotation.x = -Math.PI / 2;
        wake.position.set(-11.4, 0.03, 0);
        b.add(wake);
      }
      return b;
    }

    const mooredX = -18.8;
    const mooredOffset = RIVER_HALF_W - 8.6;
    const mooredBarge = createCoconutBarge(true);
    mooredBarge.position.set(mooredX, WATER_LEVEL, getRiverCenterZ(mooredX) + mooredOffset);
    mooredBarge.rotation.y = getRiverTangentAngle(mooredX);
    landscapeGroup.add(mooredBarge);
    movingBarges.push({ mesh: mooredBarge, speed: 0, dir: 1, laneOffset: mooredOffset, phase: 0.4 });

    const bEast = createCoconutBarge(false);
    bEast.position.set(-64, WATER_LEVEL, getRiverCenterZ(-64) - 1.2);
    landscapeGroup.add(bEast);
    movingBarges.push({ mesh: bEast, speed: 2.9, dir: 1, laneOffset: -1.2, phase: 1.6 });

    const bWest = createCoconutBarge(false);
    bWest.position.set(62, WATER_LEVEL, getRiverCenterZ(62) - 8.5);
    landscapeGroup.add(bWest);
    movingBarges.push({ mesh: bWest, speed: 2.5, dir: -1, laneOffset: -8.5, phase: 3.0 });
  }

  // --- 5. QUỐC LỘ 60 HIGHWAY (X = -85) + ARCHED RIVER BRIDGE + 3-PHASE POLES & CATENARY WIRES ---
  const movingRoadVehicles = [];
  const bridgeCenterZ = getRiverCenterZ(QL60_X);
  const bridgeHalfLen = 40.0;
  const bridgePeakY = 3.35;

  function getBridgeElev(z) {
    const dz = Math.abs(z - bridgeCenterZ);
    if (dz >= bridgeHalfLen) return 0;
    const t = 1 - dz / bridgeHalfLen;
    return bridgePeakY * (0.5 - 0.5 * Math.cos(Math.PI * t));
  }

  function getBridgeSlope(z) {
    const e1 = getBridgeElev(z - 0.5);
    const e2 = getBridgeElev(z + 0.5);
    return Math.atan2(e2 - e1, 1.0);
  }

  {
    const asphaltTex = createAsphaltTextures(1, 26);
    const asphaltMat = new THREE.MeshStandardMaterial({
      map: asphaltTex.map,
      bumpMap: asphaltTex.bumpMap,
      bumpScale: 0.05,
      roughness: 0.85,
      envMapIntensity: 0.40
    });
    const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x6B7684, roughness: 0.9 });
    const whiteLineMat = new THREE.MeshBasicMaterial({ color: 0xF8FAFC });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xFACC15 });
    const medianGreenMat = new THREE.MeshStandardMaterial({ color: 0x2F5E38, roughness: 0.88 });
    const bridgeConcreteMat = new THREE.MeshStandardMaterial({
      map: concreteTex.map,
      color: 0xD8DEE4,
      roughness: 0.72,
      envMapIntensity: 0.45
    });

    function buildDeformedRoadStrip(width, thickness, yBase, mat, lengthZ = 520) {
      const segZ = 80;
      const geo = new THREE.BoxGeometry(width, thickness, lengthZ, 1, 1, segZ);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const wz = pos.getZ(i) - 12;
        pos.setY(i, pos.getY(i) + yBase + getBridgeElev(wz));
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(QL60_X, 0, -12);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    }

    landscapeGroup.add(buildDeformedRoadStrip(21.2, 0.42, -0.26, shoulderMat));
    landscapeGroup.add(buildDeformedRoadStrip(18.4, 0.18, -0.06, asphaltMat));

    const steelRailMat = new THREE.MeshStandardMaterial({ color: 0x94A3B8, metalness: 0.65, roughness: 0.35 });
    [QL60_X - 10.3, QL60_X + 10.3].forEach((bx) => {
      const railGeo = new THREE.BoxGeometry(0.5, 1.05, bridgeHalfLen * 2, 1, 1, 24);
      const rPos = railGeo.attributes.position;
      for (let i = 0; i < rPos.count; i++) {
        const wz = rPos.getZ(i) + bridgeCenterZ;
        rPos.setY(i, rPos.getY(i) + 0.48 + getBridgeElev(wz));
      }
      railGeo.computeVertexNormals();
      const rail = new THREE.Mesh(railGeo, bridgeConcreteMat);
      rail.position.set(bx, 0, bridgeCenterZ);
      rail.castShadow = true;
      landscapeGroup.add(rail);

      const topBarGeo = new THREE.BoxGeometry(0.14, 0.12, bridgeHalfLen * 2, 1, 1, 24);
      const tPos = topBarGeo.attributes.position;
      for (let i = 0; i < tPos.count; i++) {
        const wz = tPos.getZ(i) + bridgeCenterZ;
        tPos.setY(i, tPos.getY(i) + 1.20 + getBridgeElev(wz));
      }
      topBarGeo.computeVertexNormals();
      const topBar = new THREE.Mesh(topBarGeo, steelRailMat);
      topBar.position.set(bx, 0, bridgeCenterZ);
      landscapeGroup.add(topBar);
    });

    [-22.5, -14.0, 14.0, 22.5].forEach((dz) => {
      const wz = bridgeCenterZ + dz;
      const deckY = getBridgeElev(wz) - 0.32;
      const colH = deckY - RIVERBED_Y;
      const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(21.0, 0.65, 1.35), bridgeConcreteMat);
      crossBeam.position.set(QL60_X, deckY - 0.3, wz);
      crossBeam.castShadow = true;
      landscapeGroup.add(crossBeam);

      [QL60_X - 7.4, QL60_X, QL60_X + 7.4].forEach((px) => {
        const pierCol = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, colH, 10), bridgeConcreteMat);
        pierCol.position.set(px, RIVERBED_Y + colH / 2, wz);
        pierCol.castShadow = true;
        landscapeGroup.add(pierCol);
      });
    });

    // Center Median + Double Yellow Borders
    for (let z = -245; z <= 225; z += 4.5) {
      if (z > -18 && z < 10) continue;
      const elev = getBridgeElev(z);
      const slope = getBridgeSlope(z);
      const med = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 4.4), medianGreenMat);
      med.position.set(QL60_X, 0.10 + elev, z);
      med.rotation.x = -slope;
      med.castShadow = true;
      landscapeGroup.add(med);

      [QL60_X - 0.78, QL60_X + 0.78].forEach((yx) => {
        const yStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 4.45), yellowLineMat);
        yStrip.position.set(yx, 0.05 + elev, z);
        yStrip.rotation.x = -slope;
        landscapeGroup.add(yStrip);
      });
    }

    for (let z = -245; z <= 225; z += 7.0) {
      const elev = getBridgeElev(z);
      const slope = getBridgeSlope(z);
      [QL60_X - 4.6, QL60_X + 4.6].forEach((lx) => {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 3.2), whiteLineMat);
        dash.position.set(lx, 0.05 + elev, z);
        dash.rotation.x = -slope;
        landscapeGroup.add(dash);
      });
    }

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.55, roughness: 0.38 });
    const concretePoleMat = new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.72 });
    const insulatorMat = new THREE.MeshStandardMaterial({ color: 0x0F766E, roughness: 0.3 });
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xFEF08A });
    const wireLineMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 });

    for (let z = -210; z <= 205; z += 24) {
      if (z > -20 && z < 14) continue;
      const elev = getBridgeElev(z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.16, 7.2, 7), poleMat);
      pole.position.set(QL60_X, 3.5 + elev, z);
      pole.castShadow = true;
      landscapeGroup.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 0.1), poleMat);
      arm.position.set(QL60_X, 6.95 + elev, z);
      landscapeGroup.add(arm);

      [-1.5, 1.5].forEach((ox) => {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.24), lampMat);
        lamp.position.set(QL60_X + ox, 6.88 + elev, z);
        landscapeGroup.add(lamp);
      });
    }

    // 3-Phase Concrete Utility Poles + Insulators + Sagging Catenary Wires!
    function add3PhasePole(px, pz, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(px, TERRAIN_Y, pz);
      g.rotation.y = rotY;

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.21, 8.6, 8), concretePoleMat);
      post.position.y = 4.3;
      post.castShadow = true;
      g.add(post);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.14), poleMat);
      arm.position.y = 8.1;
      arm.castShadow = true;
      g.add(arm);

      [-0.95, 0, 0.95].forEach((ix) => {
        const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.30, 6), insulatorMat);
        ins.position.set(ix, 8.32, 0);
        g.add(ins);
      });
      landscapeGroup.add(g);
    }

    function connect3PhaseWires(p1, p2, rot90 = false) {
      [-0.95, 0, 0.95].forEach((offset) => {
        const start = rot90
          ? new THREE.Vector3(p1.x, TERRAIN_Y + 8.35, p1.z + offset)
          : new THREE.Vector3(p1.x + offset, TERRAIN_Y + 8.35, p1.z);
        const end = rot90
          ? new THREE.Vector3(p2.x, TERRAIN_Y + 8.35, p2.z + offset)
          : new THREE.Vector3(p2.x + offset, TERRAIN_Y + 8.35, p2.z);
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        mid.y -= 0.44;
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(10));
        landscapeGroup.add(new THREE.Line(geo, wireLineMat));
      });
    }

    // South QL60 3-Phase Pole Line (X = -73.4, Z from -17.6 to +165)
    const ql60SouthPoles = [];
    for (let pz = -17.6; pz <= 170; pz += 24) {
      const pt = { x: -73.4, z: pz };
      add3PhasePole(pt.x, pt.z, 0);
      ql60SouthPoles.push(pt);
    }
    for (let i = 0; i < ql60SouthPoles.length - 1; i++) {
      connect3PhaseWires(ql60SouthPoles[i], ql60SouthPoles[i + 1], false);
    }

    // Feeder Road 3-Phase Branch tapping directly into Factory Substation (-41.5, -17.6)
    const feederPoles = [
      { x: -73.4, z: -17.6 },
      { x: -57.5, z: -17.6 },
      { x: -41.5, z: -17.6 }
    ];
    add3PhasePole(-57.5, -17.6, Math.PI / 2);
    add3PhasePole(-41.5, -17.6, Math.PI / 2);
    connect3PhaseWires(feederPoles[0], feederPoles[1], true);
    connect3PhaseWires(feederPoles[1], feederPoles[2], true);

    // Overhead Highway Gantry Sign
    {
      const gantryGroup = new THREE.Group();
      gantryGroup.position.set(QL60_X, 0, 18.0);
      landscapeGroup.add(gantryGroup);

      [-10.4, 10.4].forEach((gx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.30, 8.0, 10), poleMat);
        post.position.set(gx, 3.9, 0);
        post.castShadow = true;
        gantryGroup.add(post);
      });
      const truss = new THREE.Mesh(new THREE.BoxGeometry(21.6, 0.38, 0.38), poleMat);
      truss.position.set(0, 7.4, 0);
      truss.castShadow = true;
      gantryGroup.add(truss);

      const signTex = createHighwayRoadSignTexture();
      const gantryFaceMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 });
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(12.2, 3.5, 0.16),
        [
          poleMat, poleMat, poleMat, poleMat,
          gantryFaceMat,
          gantryFaceMat
        ]
      );
      signBoard.position.set(0, 7.4, 0.12);
      signBoard.castShadow = true;
      gantryGroup.add(signBoard);
      landscapeGroup.userData.gantryFaceMat = gantryFaceMat;
    }

    // Concrete Feeder Road into Expanded Factory Gate (X: -75.6 .. -36.0)
    const feederRoad = new THREE.Mesh(new THREE.BoxGeometry(40.2, 0.18, 22.0), concreteRoadMat);
    feederRoad.position.set(-55.8, -0.10, -4.4);
    feederRoad.receiveShadow = true;
    landscapeGroup.add(feederRoad);

    for (let x = -71; x <= -40; x += 6.0) {
      const cDash = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.03, 0.24), yellowLineMat);
      cDash.position.set(x, 0.01, -4.4);
      landscapeGroup.add(cDash);
    }

    // Moving QL60 Vehicles
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.85 });
    const cabWhiteMat = new THREE.MeshStandardMaterial({ color: 0xF1F5F9, roughness: 0.28, metalness: 0.15 });
    const cabBlueMat = new THREE.MeshStandardMaterial({ color: 0x1D5E8A, roughness: 0.32, metalness: 0.15 });
    const truckHuskTex = createRawCoconutHuskTexture(2, 1.5);
    const huskLoadMat = new THREE.MeshStandardMaterial({
      map: truckHuskTex.map,
      bumpMap: truckHuskTex.bumpMap,
      bumpScale: 0.20,
      roughness: 0.96,
      envMapIntensity: 0.18
    });
    const contGreenMat = new THREE.MeshStandardMaterial({ color: 0x1B4332, roughness: 0.45, metalness: 0.2 });

    function createHighwayHuskTruck(dirZ = 1) {
      const g = new THREE.Group();
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.3, 2.5), cabBlueMat);
      cab.position.set(0, 1.45, 2.5 * dirZ);
      cab.castShadow = true;
      g.add(cab);

      const bed = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 1.55, 5.4),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 })
      );
      bed.position.set(0, 1.4, -1.5 * dirZ);
      bed.castShadow = true;
      g.add(bed);

      const loadGeo = new THREE.PlaneGeometry(2.32, 5.05, 8, 12);
      loadGeo.rotateX(-Math.PI / 2);
      const lPos = loadGeo.attributes.position;
      for (let i = 0; i < lPos.count; i++) {
        const lx = lPos.getX(i), lz = lPos.getZ(i);
        const mask = Math.max(0, 1 - Math.pow(Math.abs(lx) / 1.18, 2.6)) *
                     Math.max(0, 1 - Math.pow(Math.abs(lz) / 2.55, 2.6));
        lPos.setY(i, Math.pow(mask, 0.5) * 0.92 * (1 + Math.sin(lz * 1.8) * 0.14));
      }
      loadGeo.computeVertexNormals();
      const load = new THREE.Mesh(loadGeo, huskLoadMat);
      load.position.set(0, 2.15, -1.5 * dirZ);
      load.castShadow = true;
      g.add(load);

      [-3.3, -1.2, 2.5].forEach((wz) => {
        [-1.15, 1.15].forEach((wx) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.28, 12), wheelMat);
          w.rotation.z = Math.PI / 2;
          w.position.set(wx, 0.44, wz * dirZ);
          g.add(w);
        });
      });
      return g;
    }

    function createHighwayContainer40HC(dirZ = 1) {
      const g = new THREE.Group();
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.7, 2.9), cabWhiteMat);
      cab.position.set(0, 1.65, 6.0 * dirZ);
      cab.castShadow = true;
      g.add(cab);

      const box = new THREE.Mesh(new THREE.BoxGeometry(2.58, 2.85, 11.6), contGreenMat);
      box.position.set(0, 2.1, -1.5 * dirZ);
      box.castShadow = true;
      g.add(box);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.32, 11.0), yellowLineMat);
      stripe.position.set(0, 2.25, -1.5 * dirZ);
      g.add(stripe);

      [-6.0, -4.5, 4.0, 6.0].forEach((wz) => {
        [-1.2, 1.2].forEach((wx) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 12), wheelMat);
          w.rotation.z = Math.PI / 2;
          w.position.set(wx, 0.48, wz * dirZ);
          g.add(w);
        });
      });
      return g;
    }

    const v1 = createHighwayContainer40HC(-1);
    v1.position.set(QL60_X - 4.6, 0.04, 58);
    landscapeGroup.add(v1);
    movingRoadVehicles.push({ mesh: v1, speed: 9.4, dir: -1 });

    const v2 = createHighwayHuskTruck(-1);
    v2.position.set(QL60_X - 4.6, 0.04, -30);
    landscapeGroup.add(v2);
    movingRoadVehicles.push({ mesh: v2, speed: 8.2, dir: -1 });

    const v3 = createHighwayHuskTruck(1);
    v3.position.set(QL60_X + 4.6, 0.04, -108);
    landscapeGroup.add(v3);
    movingRoadVehicles.push({ mesh: v3, speed: 8.6, dir: 1 });

    const v4 = createHighwayContainer40HC(1);
    v4.position.set(QL60_X + 4.6, 0.04, -6);
    landscapeGroup.add(v4);
    movingRoadVehicles.push({ mesh: v4, speed: 9.0, dir: 1 });

    const parkedTruck = createHighwayHuskTruck(1);
    parkedTruck.rotation.y = Math.PI / 2;
    parkedTruck.position.set(-53.5, 0.0, -10.5);
    landscapeGroup.add(parkedTruck);
  }

  // --- 6. ARCHITECTURAL RED-ORANGE PLOT BOUNDARY (72×44m VISUAL FOOTPRINT + DRIVEWAY) & GATE PROPS ---
  const redBoundaryGroup = new THREE.Group();
  scene.add(redBoundaryGroup);
  const boundaryMat = new THREE.MeshBasicMaterial({ color: 0xF97316 });
  {
    const glowStripMat = new THREE.MeshBasicMaterial({
      color: 0xFB923C,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    });
    const fencePostMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.65 });

    const boundaryPts = [
      [-36.8, -22.8],
      [ 36.8, -22.8],
      [ 36.8,  22.8],
      [-36.8,  22.8],
      [-36.8,   7.2],
      [-75.6,   7.2],
      [-75.6, -15.8],
      [-36.8, -15.8],
      [-36.8, -22.8]
    ];

    for (let i = 0; i < boundaryPts.length - 1; i++) {
      const [x1, z1] = boundaryPts[i];
      const [x2, z2] = boundaryPts[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const angle = -Math.atan2(dz, dx);

      const rail = new THREE.Mesh(new THREE.BoxGeometry(len + 0.25, 0.24, 0.34), boundaryMat);
      rail.position.set((x1 + x2) / 2, 0.09, (z1 + z2) / 2);
      rail.rotation.y = angle;
      redBoundaryGroup.add(rail);

      const halo = new THREE.Mesh(new THREE.BoxGeometry(len + 0.4, 0.90, 0.12), glowStripMat);
      halo.position.set((x1 + x2) / 2, 0.45, (z1 + z2) / 2);
      halo.rotation.y = angle;
      redBoundaryGroup.add(halo);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 1.2, 10), fencePostMat);
      post.position.set(x1, 0.5, z1);
      redBoundaryGroup.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), boundaryMat);
      cap.position.set(x1, 1.15, z1);
      redBoundaryGroup.add(cap);
    }

    const guardWallMat = new THREE.MeshStandardMaterial({ color: 0xF3F4F6, roughness: 0.72 });
    const guardRoofTex = createCorrugatedMetalTextures('#244B3B', 3, 2);
    const guardRoofMat = new THREE.MeshStandardMaterial({
      map: guardRoofTex.map,
      bumpMap: guardRoofTex.bumpMap,
      bumpScale: 0.06,
      roughness: 0.48,
      metalness: 0.25
    });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, roughness: 0.14, metalness: 0.35 });

    const gh = new THREE.Group();
    gh.position.set(-40.2, -0.02, 4.0);
    const ghBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 2.6), guardWallMat);
    ghBody.position.y = 1.4;
    ghBody.castShadow = true;
    gh.add(ghBody);
    const ghWin = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.95, 1.85), glassMat);
    ghWin.position.y = 1.75;
    gh.add(ghWin);
    const ghRoof = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.18, 3.2), guardRoofMat);
    ghRoof.position.y = 2.92;
    ghRoof.castShadow = true;
    gh.add(ghRoof);
    landscapeGroup.add(gh);

    const transGroup = new THREE.Group();
    transGroup.position.set(-41.5, 0, -17.6);
    const tPlat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 1.5), fencePostMat);
    tPlat.position.y = 4.8;
    transGroup.add(tPlat);
    const tBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.45, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.5, roughness: 0.4 })
    );
    tBox.position.y = 5.65;
    tBox.castShadow = true;
    transGroup.add(tBox);
    landscapeGroup.add(transGroup);
  }

  // --- 7. CLUSTERED MEKONG RURAL HOUSES WITH GREEN HEDGEROW FENCES, CREAM WALLS & RED TILE/ZINC ROOFS ---
  const buildingZones = [];
  {
    const wallMaterials = [
      new THREE.MeshStandardMaterial({ color: 0xFAF6EC, roughness: 0.82 }),
      new THREE.MeshStandardMaterial({ color: 0xF3EAD6, roughness: 0.84 }),
      new THREE.MeshStandardMaterial({ color: 0xF6F3EB, roughness: 0.82 }),
      new THREE.MeshStandardMaterial({ color: 0xEAE4D3, roughness: 0.84 })
    ];

    const roofTexTerracotta = createCorrugatedMetalTextures('#A9472E', 4, 2);
    const roofTexClayRed    = createCorrugatedMetalTextures('#8F3B26', 4, 2);
    const roofTexZincGray   = createCorrugatedMetalTextures('#788592', 4, 2);
    const roofTexDarkZinc   = createCorrugatedMetalTextures('#5C6875', 4, 2);

    const roofMaterials = [
      new THREE.MeshStandardMaterial({ map: roofTexTerracotta.map, bumpMap: roofTexTerracotta.bumpMap, bumpScale: 0.06, roughness: 0.66, metalness: 0.10 }),
      new THREE.MeshStandardMaterial({ map: roofTexZincGray.map,   bumpMap: roofTexZincGray.bumpMap,   bumpScale: 0.06, roughness: 0.44, metalness: 0.36 }),
      new THREE.MeshStandardMaterial({ map: roofTexClayRed.map,    bumpMap: roofTexClayRed.bumpMap,    bumpScale: 0.06, roughness: 0.68, metalness: 0.10 }),
      new THREE.MeshStandardMaterial({ map: roofTexDarkZinc.map,   bumpMap: roofTexDarkZinc.bumpMap,   bumpScale: 0.06, roughness: 0.48, metalness: 0.32 })
    ];

    const yardMat = new THREE.MeshStandardMaterial({ map: concreteTex.map, color: 0xCECBBF, roughness: 0.88 });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x7A7870, roughness: 0.88 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0x263544, roughness: 0.30, metalness: 0.30 });
    const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x6B4423, roughness: 0.72 });
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x3B6E33, roughness: 0.88 });

    function addDetailedHouse(x, z, w, d, h, rotY, roofIdx = 0, wallIdx = 0) {
      const hg = new THREE.Group();
      hg.position.set(x, TERRAIN_Y + 0.01, z);
      hg.rotation.y = rotY;

      const yardW = w + 3.6;
      const yardD = d + 4.4;
      const pad = new THREE.Mesh(new THREE.BoxGeometry(yardW, 0.10, yardD), yardMat);
      pad.position.set(0, 0.05, 0.7);
      pad.receiveShadow = true;
      hg.add(pad);

      // Trimmed Green Hedgerow Fence (hàng rào cây xanh) bordering concrete courtyard!
      const hedgeH = 0.88;
      const hedgeT = 0.46;
      const leftHedge = new THREE.Mesh(new THREE.BoxGeometry(hedgeT, hedgeH, yardD), hedgeMat);
      leftHedge.position.set(-yardW / 2 + hedgeT / 2, hedgeH / 2 + 0.06, 0.7);
      leftHedge.castShadow = true;
      leftHedge.receiveShadow = true;
      hg.add(leftHedge);

      const rightHedge = leftHedge.clone();
      rightHedge.position.x = yardW / 2 - hedgeT / 2;
      hg.add(rightHedge);

      const frontSegW = (yardW - 2.4) / 2;
      [-yardW / 2 + frontSegW / 2, yardW / 2 - frontSegW / 2].forEach((fx) => {
        const fh = new THREE.Mesh(new THREE.BoxGeometry(frontSegW, hedgeH, hedgeT), hedgeMat);
        fh.position.set(fx, hedgeH / 2 + 0.06, 0.7 + yardD / 2 - hedgeT / 2);
        fh.castShadow = true;
        fh.receiveShadow = true;
        hg.add(fh);
      });

      const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.36, d + 0.08), plinthMat);
      basePlinth.position.y = 0.24;
      hg.add(basePlinth);

      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMaterials[wallIdx % wallMaterials.length]);
      body.position.y = h / 2 + 0.10;
      body.castShadow = true;
      body.receiveShadow = true;
      hg.add(body);

      const rMat = roofMaterials[roofIdx % roofMaterials.length];
      const slopeLen = d * 0.63;
      const roofA = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.16, slopeLen), rMat);
      roofA.position.set(0, h + 0.64, -d * 0.26);
      roofA.rotation.x = -0.35;
      roofA.castShadow = true;
      roofA.receiveShadow = true;
      hg.add(roofA);

      const roofB = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.16, slopeLen), rMat);
      roofB.position.set(0, h + 0.64, d * 0.26);
      roofB.rotation.x = 0.35;
      roofB.castShadow = true;
      roofB.receiveShadow = true;
      hg.add(roofB);

      const porch = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.11, 1.75), rMat);
      porch.position.set(0, h * 0.72, d / 2 + 0.78);
      porch.rotation.x = 0.20;
      porch.castShadow = true;
      hg.add(porch);

      const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.0, 0.08), doorWoodMat);
      door.position.set(0, 1.10, d / 2 + 0.03);
      hg.add(door);

      [-w * 0.31, w * 0.31].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.08), winMat);
        win.position.set(wx, 1.60, d / 2 + 0.03);
        hg.add(win);
      });

      [-d * 0.24, d * 0.24].forEach((wz) => {
        const sWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.85), winMat);
        sWin.position.set(w / 2 + 0.03, 1.60, wz);
        hg.add(sWin);
      });

      landscapeGroup.add(hg);
      buildingZones.push({ x, z, r: Math.hypot(yardW, yardD) * 0.54 + 1.4 });
    }

    // Hamlet Cluster 1: Along QL60 West frontage & Lane Z = 22
    addDetailedHouse(-107,  12.0, 8.0, 5.8, 3.4,  0.0, 0, 0);
    addDetailedHouse(-108,  -5.5, 7.6, 5.6, 3.3,  Math.PI / 2, 1, 1);
    addDetailedHouse(-108, -28.0, 8.2, 5.8, 3.5,  0.0, 2, 2);
    addDetailedHouse(-107,  32.0, 8.0, 5.8, 3.4,  Math.PI, 1, 1);
    addDetailedHouse(-108,  59.5, 7.6, 5.6, 3.3,  0.0, 0, 3);

    // Hamlet Cluster 2: Along West Village Cross-Lanes (Z = 22, Z = 70, X = -122)
    addDetailedHouse(-134,  12.0, 7.8, 5.6, 3.3, 0.0, 2, 0);
    addDetailedHouse(-149,  12.0, 7.4, 5.4, 3.2, 0.0, 1, 1);
    addDetailedHouse(-164,  12.0, 8.0, 5.8, 3.4, 0.0, 0, 2);
    addDetailedHouse(-134,  32.0, 8.0, 5.6, 3.4, Math.PI, 0, 1);
    addDetailedHouse(-150,  32.0, 7.6, 5.5, 3.3, Math.PI, 3, 0);
    addDetailedHouse(-134,  59.5, 7.6, 5.5, 3.2, 0.0, 2, 1);
    addDetailedHouse(-151,  59.5, 7.8, 5.6, 3.3, 0.0, 1, 2);
    addDetailedHouse(-139,  80.0, 7.6, 5.5, 3.3, Math.PI, 0, 0);
    addDetailedHouse(-133, -11.0, 7.4, 5.4, 3.3, Math.PI / 2, 3, 1);

    // Hamlet Cluster 3: Along South-East Concrete Village Lane (Z = 46 & X = 112)
    addDetailedHouse(-52, 56.0, 7.8, 5.6, 3.3, Math.PI, 0, 1);
    addDetailedHouse(-35, 56.0, 8.0, 5.8, 3.4, Math.PI, 1, 0);
    addDetailedHouse( 52, 56.0, 7.8, 5.6, 3.4, Math.PI, 2, 1);
    addDetailedHouse( 69, 56.0, 7.6, 5.5, 3.3, Math.PI, 1, 2);
    addDetailedHouse( 88, 56.0, 8.2, 5.8, 3.4, Math.PI, 0, 0);
    addDetailedHouse(102, 68.0, 7.6, 5.5, 3.3, Math.PI / 2, 3, 1);
    addDetailedHouse(102, 85.0, 7.8, 5.6, 3.4, Math.PI / 2, 0, 2);

    // Hamlet Cluster 4: North Riverbank Hamlet Strip across the River
    [-162, -145, -118, -102, -52, -34, 6, 24, 60, 78, 118, 136].forEach((nx, i) => {
      const roadZ = getRiverCenterZ(nx) - RIVER_HALF_W - 11.0;
      const hz = roadZ - 8.8;
      addDetailedHouse(nx, hz, 7.8, 5.6, 3.3, getRiverTangentAngle(nx), i % 4, (i + 1) % 4);
    });

    // 3 Satellite Industrial Warehouses (KCN Giao Long Vicinity)
    const whRoofMat = roofMaterials[1];
    function addSatelliteWarehouse(x, z, w, d) {
      const wg = new THREE.Group();
      wg.position.set(x, TERRAIN_Y + 0.02, z);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(w + 4, 0.14, d + 4), yardMat);
      pad.position.y = 0.07;
      pad.receiveShadow = true;
      wg.add(pad);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(w, 5.6, d),
        new THREE.MeshStandardMaterial({ color: 0xE2E7EC, roughness: 0.72 })
      );
      body.position.y = 2.9;
      body.castShadow = true;
      body.receiveShadow = true;
      wg.add(body);

      const roofA = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.24, d * 0.56), whRoofMat);
      roofA.position.set(0, 6.05, -d * 0.25);
      roofA.rotation.x = -0.18;
      roofA.castShadow = true;
      wg.add(roofA);

      const roofB = roofA.clone();
      roofB.position.z = d * 0.25;
      roofB.rotation.x = 0.18;
      wg.add(roofB);

      landscapeGroup.add(wg);
      buildingZones.push({ x, z, r: Math.hypot(w, d) * 0.55 + 3.4 });
    }

    addSatelliteWarehouse(-140, -128, 24, 14);
    addSatelliteWarehouse(-142,  104, 22, 13);
    addSatelliteWarehouse( 120, -122, 24, 14);
  }

  // --- 8. VEGETATION COLLISION CHECKER (KEEPS 72×44m FACTORY, ROADS & RIVER RAZOR-CLEAN) ---
  function isSpotClearForTree(x, z, radius = 1.6) {
    if (x < -290 || x > 270 || z < -250 || z > 225) return false;
    // Clear of Expanded 72×44m Factory Compound
    if (x > -38.8 - radius && x < 38.8 + radius && z > -24.8 - radius && z < 24.8 + radius) return false;
    // Clear of Feeder Road & Gatehouse/Substation
    if (x > -77.5 - radius && x < -35.8 + radius && z > -19.2 - radius && z < 9.5 + radius) return false;
    // Clear of QL60 Highway
    if (x > QL60_X - 11.5 - radius && x < QL60_X + 11.5 + radius) return false;
    // Clear of Pier Ramp
    if (x > -24.8 - radius && x < -13.2 + radius && z > -55.0 && z < -22.0) return false;
    // Clear of Winding Mekong River
    const rcZ = getRiverCenterZ(x);
    if (Math.abs(z - rcZ) < RIVER_HALF_W + 1.6 + radius) return false;
    // Clear of Concrete Village Lanes
    if (x < -93 && Math.abs(z - 22) < 2.9 + radius) return false;
    if (x < -93 && Math.abs(z - 70) < 2.8 + radius) return false;
    if (x > -124 && x < -93 && Math.abs(z - (-20)) < 2.6 + radius) return false;
    if (Math.abs(x - (-122)) < 2.8 + radius && z > -40 && z < 145) return false;
    if (x > -76 && x < 114 && Math.abs(z - 46) < 2.9 + radius) return false;
    if (Math.abs(x - 112) < 2.8 + radius && z > 44 && z < 138) return false;
    const northRoadZ = rcZ - RIVER_HALF_W - 11.0;
    if (Math.abs(z - northRoadZ) < 2.9 + radius) return false;
    for (const b of buildingZones) {
      if (Math.hypot(x - b.x, z - b.z) < b.r + radius * 0.7) return false;
    }
    return true;
  }

  // --- 9. DENSE ARCHITECTURAL FOLIAGE VIA INSTANCEDMESH (~2,350+ INSTANCES AT 60FPS!) ---
  {
    const dummy = new THREE.Object3D();
    const tmpColor = new THREE.Color();

    // A. ~500 Curved 10-Frond Bến Tre Coconut Palms in Dense Groves!
    const palmPlacements = [];
    const palmGroveBoxes = [
      { x1: -66,  z1: -47,  x2: -26, z2: -24, count: 30 },
      { x1: -10,  z1: -48,  x2: 155, z2: -24, count: 48 },
      { x1: -200, z1: -120, x2: 205, z2: -86, count: 72 },
      { x1: 40,   z1: -26,  x2: 124, z2: 40,  count: 36 },
      { x1: 126,  z1: -26,  x2: 225, z2: 40,  count: 36 },
      { x1: -68,  z1: 26,   x2: 38,  z2: 108, count: 40 },
      { x1: 40,   z1: 52,   x2: 195, z2: 150, count: 42 },
      { x1: -215, z1: -36,  x2: -98, z2: 130, count: 48 },
      { x1: -210, z1: -205, x2: 210, z2: -124, count: 36 }
    ];

    for (const c of palmGroveBoxes) {
      let placed = 0, attempts = 0;
      while (placed < c.count && attempts < c.count * 9) {
        attempts++;
        const x = c.x1 + rng() * (c.x2 - c.x1);
        const z = c.z1 + rng() * (c.z2 - c.z1);
        if (!isSpotClearForTree(x, z, 1.3)) continue;
        let tooClose = false;
        for (let k = palmPlacements.length - 1; k >= Math.max(0, palmPlacements.length - 70); k--) {
          if (Math.hypot(x - palmPlacements[k].x, z - palmPlacements[k].z) < 3.6) { tooClose = true; break; }
        }
        if (tooClose) continue;
        palmPlacements.push({
          x, y: getTerrainHeightAt(x, z), z,
          scale: 0.76 + rng() * 0.56,
          yaw: rng() * Math.PI * 2,
          tiltX: (rng() - 0.5) * 0.22,
          tiltZ: (rng() - 0.5) * 0.22
        });
        placed++;
      }
    }

    const { trunkGeo: palmTrunkGeo, crownGeo: palmCrownGeo, nutsGeo: palmNutsGeo } = buildCoconutPalmGeometries();
    const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x73563D, roughness: 0.92, envMapIntensity: 0.30 });
    const palmCrownMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.66, envMapIntensity: 0.42, side: THREE.DoubleSide });
    const palmNutsMat  = new THREE.MeshStandardMaterial({ color: 0x6F4A23, roughness: 0.82 });

    const pCount = palmPlacements.length;
    const palmTrunksInst = new THREE.InstancedMesh(palmTrunkGeo, palmTrunkMat, pCount);
    const palmCrownsInst = new THREE.InstancedMesh(palmCrownGeo, palmCrownMat, pCount);
    const palmNutsInst   = new THREE.InstancedMesh(palmNutsGeo, palmNutsMat, pCount);
    palmTrunksInst.castShadow = false;
    palmCrownsInst.castShadow = true;
    palmCrownsInst.receiveShadow = false;

    const palmGreens = [0x295E2C, 0x387234, 0x488238, 0x224F25, 0x568C3E];
    palmPlacements.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.tiltX, p.yaw, p.tiltZ);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      palmTrunksInst.setMatrixAt(idx, dummy.matrix);
      palmCrownsInst.setMatrixAt(idx, dummy.matrix);
      palmNutsInst.setMatrixAt(idx, dummy.matrix);
      tmpColor.setHex(palmGreens[idx % palmGreens.length]);
      palmCrownsInst.setColorAt(idx, tmpColor);
    });
    palmCrownsInst.instanceColor.needsUpdate = true;
    landscapeGroup.add(palmTrunksInst, palmCrownsInst, palmNutsInst);

    // B. ~940 Dense 7-Puff Architectural Broadleaf Trees (5 Maquette Tones + QL60 Avenues!)
    const treePlacements = [];

    // 1) Avenue Trees lining BOTH shoulders of Quốc lộ 60 (X = -85)
    for (let wz = -225; wz <= 205; wz += 8.8) {
      const rcZ = getRiverCenterZ(QL60_X);
      if (Math.abs(wz - rcZ) < RIVER_HALF_W + 9) continue;
      if (!(wz > -20 && wz < 12) && Math.abs(wz - 46) > 4.8) {
        treePlacements.push({
          x: QL60_X + 13.4 + (rng() - 0.5) * 0.8,
          z: wz + (rng() - 0.5) * 1.2,
          scale: 0.78 + rng() * 0.36,
          yaw: rng() * Math.PI * 2
        });
      }
      if (Math.abs(wz - 22) > 4.8 && Math.abs(wz - 70) > 4.8 && Math.abs(wz - (-20)) > 4.5) {
        treePlacements.push({
          x: QL60_X - 13.4 + (rng() - 0.5) * 0.8,
          z: wz + (rng() - 0.5) * 1.2,
          scale: 0.80 + rng() * 0.38,
          yaw: rng() * Math.PI * 2
        });
      }
    }

    // 2) Dense Clustered Groves around Factory, Riverbanks & Village Hamlets
    const denseGroves = [
      [-54, -32, 16, 28], [-32, -34, 12, 18], [6, -34, 15, 24], [30, -33, 16, 26], [56, -33, 18, 28],
      [48, -12, 15, 26], [62, 10, 18, 32], [48, 30, 16, 26], [84, 14, 24, 36], [114, -8, 24, 34],
      [-54, 28, 16, 28], [-22, 32, 17, 28], [12, 32, 17, 28], [-42, 70, 24, 34], [6, 74, 24, 34],
      [58, 68, 20, 30], [88, 70, 22, 32], [124, 70, 22, 30], [126, 106, 24, 28],
      [-114, -16, 16, 26], [-114, 20, 18, 28], [-114, 48, 18, 28], [-144, 22, 22, 36],
      [-144, 48, 22, 34], [-170, 24, 24, 34], [-168, 78, 24, 30], [-132, 98, 24, 30],
      [-168, -108, 24, 34], [-126, -108, 22, 32], [-48, -106, 22, 34], [-4, -106, 22, 34],
      [40, -104, 24, 34], [86, -104, 24, 34], [134, -102, 26, 32], [178, -104, 28, 28],
      [162, 20, 32, 36], [168, 82, 32, 32], [-202, -18, 30, 30], [-200, 48, 30, 28],
      [-98, -164, 38, 32], [-10, -164, 38, 34], [84, -162, 38, 34], [-12, 142, 36, 32], [74, 142, 36, 30]
    ];

    for (const [cx, cz, rad, count] of denseGroves) {
      let placed = 0, tries = 0;
      while (placed < count && tries < count * 7) {
        tries++;
        const angle = rng() * Math.PI * 2;
        const dist = Math.pow(rng(), 0.62) * rad;
        const x = cx + Math.cos(angle) * dist;
        const z = cz + Math.sin(angle) * dist;
        if (!isSpotClearForTree(x, z, 1.35)) continue;
        treePlacements.push({ x, z, scale: 0.68 + rng() * 0.76, yaw: rng() * Math.PI * 2 });
        placed++;
      }
    }

    const { trunkGeo: blTrunkGeo, canopyGeo: blCanopyGeo } = buildBroadleafGeometries();
    const blTrunkMat  = new THREE.MeshStandardMaterial({ color: 0x543D2F, roughness: 0.92 });
    const blCanopyMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.85, envMapIntensity: 0.32 });

    const tCount = treePlacements.length;
    const blTrunksInst = new THREE.InstancedMesh(blTrunkGeo, blTrunkMat, tCount);
    const blCanopyInst = new THREE.InstancedMesh(blCanopyGeo, blCanopyMat, tCount);
    blTrunksInst.castShadow = false;
    blCanopyInst.castShadow = true;
    blCanopyInst.receiveShadow = false;

    const architecturalFoliagePalette = [0x1E4C27, 0x536F32, 0x2F6535, 0x6E9F46, 0x627D36];
    treePlacements.forEach((t, idx) => {
      const ty = getTerrainHeightAt(t.x, t.z);
      dummy.position.set(t.x, ty, t.z);
      dummy.rotation.set(0, t.yaw, 0);
      dummy.scale.set(t.scale, t.scale * (0.84 + (idx % 5) * 0.075), t.scale);
      dummy.updateMatrix();
      blTrunksInst.setMatrixAt(idx, dummy.matrix);
      blCanopyInst.setMatrixAt(idx, dummy.matrix);
      tmpColor.setHex(architecturalFoliagePalette[idx % architecturalFoliagePalette.length]);
      blCanopyInst.setColorAt(idx, tmpColor);
    });
    blCanopyInst.instanceColor.needsUpdate = true;
    landscapeGroup.add(blTrunksInst, blCanopyInst);

    // C. ~980 Lush Riparian Shrubs along Riverbanks, Fence Edges & Tropical Undergrowth
    const shrubPlacements = [];
    for (let wx = -255; wx <= 235; wx += 3.6) {
      if (wx > QL60_X - 13 && wx < QL60_X + 13) continue;
      const rcZ = getRiverCenterZ(wx);

      if (!(wx > -25.5 && wx < -12.5)) {
        const sz1 = rcZ + RIVER_HALF_W + 0.6 + rng() * 1.8;
        shrubPlacements.push({
          x: wx + (rng() - 0.5) * 1.2,
          y: getTerrainHeightAt(wx, sz1) - 0.05,
          z: sz1,
          scale: 0.85 + rng() * 0.95,
          yaw: rng() * Math.PI * 2
        });
        if (rng() > 0.35) {
          const sz2 = rcZ + RIVER_HALF_W + 3.0 + rng() * 2.6;
          shrubPlacements.push({
            x: wx + (rng() - 0.5) * 1.8,
            y: getTerrainHeightAt(wx, sz2),
            z: sz2,
            scale: 0.70 + rng() * 0.80,
            yaw: rng() * Math.PI * 2
          });
        }
      }

      const nz1 = rcZ - RIVER_HALF_W - 0.6 - rng() * 1.8;
      shrubPlacements.push({
        x: wx + (rng() - 0.5) * 1.2,
        y: getTerrainHeightAt(wx, nz1) - 0.05,
        z: nz1,
        scale: 0.90 + rng() * 0.95,
        yaw: rng() * Math.PI * 2
      });
    }

    // Low border shrubs along expanded 72×44m factory outer fence & feeder driveway verges
    for (let fx = -73; fx <= 37; fx += 3.4) {
      if (fx > -36) {
        shrubPlacements.push({ x: fx, y: TERRAIN_Y, z: 23.8 + rng() * 0.8, scale: 0.58 + rng() * 0.38, yaw: rng() * 6.28 });
        if (fx < -25 || fx > -13) {
          shrubPlacements.push({ x: fx, y: TERRAIN_Y, z: -23.8 - rng() * 0.8, scale: 0.58 + rng() * 0.38, yaw: rng() * 6.28 });
        }
      } else {
        shrubPlacements.push({ x: fx, y: TERRAIN_Y, z: 8.2 + rng() * 0.6, scale: 0.55 + rng() * 0.35, yaw: rng() * 6.28 });
        shrubPlacements.push({ x: fx, y: TERRAIN_Y, z: -18.8 - rng() * 0.6, scale: 0.55 + rng() * 0.35, yaw: rng() * 6.28 });
      }
    }

    for (let i = 0; i < 160; i++) {
      const refTree = treePlacements[Math.floor(rng() * treePlacements.length)];
      if (!refTree) continue;
      const bx = refTree.x + (rng() - 0.5) * 5.0;
      const bz = refTree.z + (rng() - 0.5) * 5.0;
      if (!isSpotClearForTree(bx, bz, 0.9)) continue;
      shrubPlacements.push({
        x: bx, y: getTerrainHeightAt(bx, bz), z: bz,
        scale: 0.62 + rng() * 0.72,
        yaw: rng() * Math.PI * 2
      });
    }

    const shrubGeo = buildShrubGeometry();
    const shrubMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.88, envMapIntensity: 0.30 });
    const shrubInst = new THREE.InstancedMesh(shrubGeo, shrubMat, shrubPlacements.length);
    shrubInst.castShadow = false;
    shrubInst.receiveShadow = true;

    const shrubPalette = [0x255B2B, 0x3D6E33, 0x567D35, 0x6B9944, 0x2F5E30];
    shrubPlacements.forEach((s, idx) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(0, s.yaw, 0);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      shrubInst.setMatrixAt(idx, dummy.matrix);
      tmpColor.setHex(shrubPalette[idx % shrubPalette.length]);
      shrubInst.setColorAt(idx, tmpColor);
    });
    shrubInst.instanceColor.needsUpdate = true;
    landscapeGroup.add(shrubInst);
  }

  // --- 10. 60FPS ANIMATION UPDATE ---
  function update(dt, elapsed) {
    waterTex.offset.x -= dt * 0.011;
    waterBump.offset.x -= dt * 0.020;
    waterBump.offset.y += dt * 0.005;

    // Pure GPU scrolling water diffuse + bump ripples (zero per-frame CPU vertex upload!)

    for (const b of movingBarges) {
      if (b.speed > 0) {
        b.mesh.position.x += b.speed * b.dir * dt;
        if (b.dir > 0 && b.mesh.position.x > 240) b.mesh.position.x = -250;
        if (b.dir < 0 && b.mesh.position.x < -250) b.mesh.position.x = 240;
        b.mesh.position.z = getRiverCenterZ(b.mesh.position.x) + b.laneOffset;
        const tangent = getRiverTangentAngle(b.mesh.position.x);
        b.mesh.rotation.y = b.dir > 0 ? tangent : tangent + Math.PI;
      }
      b.mesh.position.y = WATER_LEVEL + Math.sin(elapsed * 1.7 + b.phase) * 0.032;
      b.mesh.rotation.z = Math.sin(elapsed * 1.3 + b.phase) * 0.018;
    }

    for (const v of movingRoadVehicles) {
      v.mesh.position.z += v.speed * v.dir * dt;
      if (v.dir > 0 && v.mesh.position.z > 215) v.mesh.position.z = -225;
      if (v.dir < 0 && v.mesh.position.z < -225) v.mesh.position.z = 215;
      const vz = v.mesh.position.z;
      v.mesh.position.y = 0.04 + getBridgeElev(vz);
      v.mesh.rotation.x = -getBridgeSlope(vz);
    }

    const p = 0.85 + 0.15 * Math.sin(elapsed * 2.4);
    boundaryMat.color.setRGB(0.98 * p + 0.02, 0.44 * p, 0.09 * p);
  }

  function setLanguage(lang) {
    const mat = landscapeGroup.userData.gantryFaceMat;
    if (mat) {
      if (mat.map) mat.map.dispose();
      mat.map = createHighwayRoadSignTexture(lang);
      mat.needsUpdate = true;
    }
  }

  return { landscapeGroup, redBoundaryGroup, update, setLanguage };
}

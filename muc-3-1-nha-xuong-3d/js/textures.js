import * as THREE from 'three';

/**
 * Procedural PBR Texture Library v4 — Mekong Coco Chips 3D Showcase
 * Zero external assets. High-craft diffuse, bump, alpha & UI-display Canvas textures.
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

/** Corrugated industrial metal roof texture (diffuse + bump) */
export function createCorrugatedMetalTextures(baseHex = '#2D5A47', repeatX = 8, repeatY = 4) {
  const size = 256;
  const diffCvs = document.createElement('canvas');
  diffCvs.width = diffCvs.height = size;
  const dCtx = diffCvs.getContext('2d');

  const bumpCvs = document.createElement('canvas');
  bumpCvs.width = bumpCvs.height = size;
  const bCtx = bumpCvs.getContext('2d');

  dCtx.fillStyle = baseHex;
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const ribs = 24;
  const ribW = size / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * ribW;
    const g = dCtx.createLinearGradient(x, 0, x + ribW, 0);
    g.addColorStop(0.0, 'rgba(0,0,0,0.22)');
    g.addColorStop(0.28, 'rgba(255,255,255,0.14)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.04)');
    g.addColorStop(1.0, 'rgba(0,0,0,0.24)');
    dCtx.fillStyle = g;
    dCtx.fillRect(x, 0, ribW, size);

    const bg = bCtx.createLinearGradient(x, 0, x + ribW, 0);
    bg.addColorStop(0.0, '#383838');
    bg.addColorStop(0.35, '#EAEAEA');
    bg.addColorStop(0.65, '#C8C8C8');
    bg.addColorStop(1.0, '#383838');
    bCtx.fillStyle = bg;
    bCtx.fillRect(x, 0, ribW, size);
  }

  dCtx.strokeStyle = 'rgba(0,0,0,0.16)';
  dCtx.lineWidth = 2;
  for (let y = 64; y < size; y += 64) {
    dCtx.beginPath();
    dCtx.moveTo(0, y);
    dCtx.lineTo(size, y);
    dCtx.stroke();
  }

  const rng = mulberry32(4421);
  for (let i = 0; i < 140; i++) {
    dCtx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
    dCtx.fillRect(rng() * size, rng() * size, 3 + rng() * 14, 1 + rng() * 2);
  }

  const map = new THREE.CanvasTexture(diffCvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCvs);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;
  return { map, bumpMap };
}

/** Industrial concrete texture with expansion joints & natural aggregate wear */
export function createConcreteTextures(baseHex = '#B8C0C8', repeatX = 4, repeatY = 3) {
  const size = 256;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(8812);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 4 + rng() * 26;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(30,41,59,0.045)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  ctx.strokeStyle = 'rgba(51, 65, 85, 0.22)';
  ctx.lineWidth = 2;
  for (let p = 0; p < size; p += 64) {
    ctx.beginPath();
    ctx.moveTo(p, 0); ctx.lineTo(p, size);
    ctx.moveTo(0, p); ctx.lineTo(size, p);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** Industrial 5S Epoxy Floor Texture (Clean-room / Wet / Raw concrete variants with subtle safety border & slab grid) */
export function createIndustrialEpoxyFloorTexture({
  baseHex = '#CBD2D9',
  borderHex = '#EAB308',
  hazardStripes = false,
  bayGrid = false,
  wetDrain = false,
  walkwayEdge = null // 'south' | 'north' | 'west' | null
} = {}) {
  const size = 1024;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = 512;
  const ctx = cvs.getContext('2d');
  ctx.scale(0.5, 0.5);
  const rng = mulberry32(3192 + baseHex.charCodeAt(2) * 19);

  // Base epoxy concrete coat
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle industrial wear & forklift tire patina
  for (let i = 0; i < 70; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 10 + rng() * 52;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expansion joint grid
  ctx.strokeStyle = 'rgba(30, 41, 59, 0.16)';
  ctx.lineWidth = 2;
  for (let p = 128; p < size; p += 128) {
    ctx.beginPath();
    ctx.moveTo(p, 0); ctx.lineTo(p, size);
    ctx.moveTo(0, p); ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Optional pallet bay stencil markings (for Zone 5 finished goods warehouse)
  if (bayGrid) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 5;
    ctx.setLineDash([18, 12]);
    for (let x = 64; x < 640; x += 116) {
      ctx.strokeRect(x, 90, 96, 260);
      ctx.strokeRect(x, 660, 96, 260);
    }
    ctx.setLineDash([]);
    // Green center forklift aisle
    ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
    ctx.fillRect(40, 410, 620, 195);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(40, 410); ctx.lineTo(660, 410);
    ctx.moveTo(40, 605); ctx.lineTo(660, 605);
    ctx.stroke();
  }

  // Optional wet-zone stainless drainage trench strip
  if (wetDrain) {
    ctx.fillStyle = '#475569';
    ctx.fillRect(40, size - 135, size - 80, 42);
    ctx.fillStyle = '#CBD5E1';
    for (let x = 52; x < size - 52; x += 18) {
      ctx.fillRect(x, size - 130, 8, 32);
    }
  }

  // Optional green 5S pedestrian walkway strip
  if (walkwayEdge === 'south') {
    ctx.fillStyle = 'rgba(22, 163, 74, 0.24)';
    ctx.fillRect(26, size - 108, size - 52, 74);
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(26, size - 108); ctx.lineTo(size - 26, size - 108);
    ctx.stroke();
  } else if (walkwayEdge === 'north') {
    ctx.fillStyle = 'rgba(22, 163, 74, 0.24)';
    ctx.fillRect(26, 34, size - 52, 74);
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(26, 108); ctx.lineTo(size - 26, 108);
    ctx.stroke();
  }

  // 5S Zone Perimeter Line or Hazard Stripes
  if (hazardStripes) {
    ctx.save();
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 18;
    ctx.strokeRect(16, 16, size - 32, size - 32);
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 18;
    ctx.setLineDash([24, 24]);
    ctx.strokeRect(16, 16, size - 32, size - 32);
    ctx.restore();
  } else {
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 14;
    ctx.strokeRect(16, 16, size - 32, size - 32);
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

/** Perforated cylindrical trommel screen texture + alphaMap (see tumbling coco chips inside!) */
export function createPerforatedScreenTextures(tintHex = '#94A3B8', holeSpacing = 20) {
  const size = 256;
  const dCvs = document.createElement('canvas');
  dCvs.width = dCvs.height = size;
  const dCtx = dCvs.getContext('2d');

  const aCvs = document.createElement('canvas');
  aCvs.width = aCvs.height = size;
  const aCtx = aCvs.getContext('2d');

  dCtx.fillStyle = tintHex;
  dCtx.fillRect(0, 0, size, size);
  aCtx.fillStyle = '#FFFFFF';
  aCtx.fillRect(0, 0, size, size);

  // Punch perforated screening holes
  dCtx.fillStyle = '#1E293B';
  aCtx.fillStyle = '#181818';
  const r = holeSpacing * 0.28;
  for (let y = holeSpacing / 2; y < size; y += holeSpacing) {
    for (let x = holeSpacing / 2; x < size; x += holeSpacing) {
      dCtx.beginPath();
      dCtx.arc(x, y, r, 0, Math.PI * 2);
      dCtx.fill();

      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
    }
  }

  // Structural reinforcement ribs along drum
  dCtx.fillStyle = '#475569';
  aCtx.fillStyle = '#FFFFFF';
  dCtx.fillRect(0, 0, size, 12);
  dCtx.fillRect(0, size - 12, size, 12);
  aCtx.fillRect(0, 0, size, 12);
  aCtx.fillRect(0, size - 12, size, 12);

  const map = new THREE.CanvasTexture(dCvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);

  const alphaMap = new THREE.CanvasTexture(aCvs);
  alphaMap.wrapS = alphaMap.wrapT = THREE.RepeatWrapping;
  alphaMap.repeat.set(3, 2);

  return { map, alphaMap };
}

/** Rich granular Coconut Husk Chips texture (for drying beds, piles & 5kg compressed bricks) */
export function createCocoChipsTexture(baseHex = '#8A4B1A', repeatX = 4, repeatY = 2) {
  const size = 256;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(6055);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const chipColors = ['#A85D22', '#753B12', '#C27834', '#5E2D0C', '#96511C', '#B86E2B'];
  for (let i = 0; i < 520; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const w = 5 + rng() * 13;
    const h = 4 + rng() * 10;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rng() * Math.PI);
    ctx.fillStyle = chipColors[Math.floor(rng() * chipColors.length)];
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** Ribbed black rubber chevron conveyor belt texture */
export function createConveyorBeltTexture() {
  const w = 256;
  const h = 512;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');

  ctx.fillStyle = '#1E252D';
  ctx.fillRect(0, 0, w, h);

  // Molded V-chevron cleats
  ctx.strokeStyle = '#38434F';
  ctx.lineWidth = 10;
  for (let y = 24; y < h; y += 44) {
    ctx.beginPath();
    ctx.moveTo(22, y + 18);
    ctx.lineTo(w / 2, y);
    ctx.lineTo(w - 22, y + 18);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 3);
  return map;
}

/** QC Lab CCTV 8-channel screen & Hanna EC/pH display texture */
export function createMonitorScreenTexture(mode = 'cctv') {
  const w = 512;
  const h = 256;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');

  ctx.fillStyle = '#0B1220';
  ctx.fillRect(0, 0, w, h);

  if (mode === 'cctv') {
    const cols = 4, rows = 2;
    const cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c + 1;
        ctx.fillStyle = idx % 2 === 0 ? '#162535' : '#1B2D3D';
        ctx.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.strokeRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
        ctx.fillStyle = '#22C55E';
        ctx.font = '700 15px monospace';
        ctx.fillText(`CAM-0${idx} LIVE`, c * cw + 12, r * ch + 24);
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(c * cw + cw - 16, r * ch + 18, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 26px monospace';
    ctx.fillText('HANNA QC LAB · COA', 28, 52);
    ctx.fillStyle = '#4ADE80';
    ctx.font = '800 54px monospace';
    ctx.fillText('EC: 0.34 mS/cm', 28, 128);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 34px monospace';
    ctx.fillText('pH: 6.2  |  MOIST: 14.2%', 28, 198);
  }

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Highway asphalt texture with fine stone aggregate & faint tire tracks */
export function createAsphaltTextures(repeatX = 1, repeatY = 24) {
  const size = 512;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = 256;
  const ctx = cvs.getContext('2d');
  ctx.scale(0.5, 0.5);
  const rng = mulberry32(55109);

  ctx.fillStyle = '#364150';
  ctx.fillRect(0, 0, size, size);

  const lanes = [85, 185, 327, 427];
  for (const lx of lanes) {
    const g = ctx.createLinearGradient(lx - 32, 0, lx + 32, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, 'rgba(15,23,42,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(lx - 32, 0, 64, size);
  }

  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(226,232,240,0.08)' : 'rgba(15,23,42,0.14)';
    ctx.fillRect(rng() * size, rng() * size, 1.8, 1.8);
  }

  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(14, 0, 7, size);
  ctx.fillRect(size - 21, 0, 7, size);

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** Water ripple bump texture + turquoise-jade Mekong river diffuse */
export function createRiverWaterTextures() {
  const w = 512;
  const h = 256;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(99117);

  // Natural deep Mekong jade-emerald river gradient (from Antigravity Level 1)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.00, '#5E8D7E');
  grad.addColorStop(0.10, '#3A7971');
  grad.addColorStop(0.28, '#236663');
  grad.addColorStop(0.50, '#1B5858');
  grad.addColorStop(0.72, '#236663');
  grad.addColorStop(0.90, '#3A7971');
  grad.addColorStop(1.00, '#5E8D7E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 220; i++) {
    const x = rng() * w;
    const y = 20 + rng() * (h - 40);
    const len = 35 + rng() * 140;
    const thick = 1.0 + rng() * 2.8;
    ctx.fillStyle = rng() > 0.45 ? 'rgba(218, 248, 244, 0.11)' : 'rgba(12, 68, 72, 0.13)';
    ctx.fillRect(x, y, len, thick);
  }

  for (let i = 0; i < 70; i++) {
    const x = rng() * w;
    const len = 22 + rng() * 64;
    ctx.fillStyle = 'rgba(236, 253, 250, 0.26)';
    ctx.fillRect(x, 6 + rng() * 14, len, 1.8);
    ctx.fillRect(x, h - 20 + rng() * 14, len, 1.8);
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.repeat.set(8, 1);
  map.anisotropy = 4;

  const bSize = 256;
  const bCvs = document.createElement('canvas');
  bCvs.width = bCvs.height = bSize;
  const bCtx = bCvs.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, bSize, bSize);
  for (let i = 0; i < 150; i++) {
    const x = rng() * bSize;
    const y = rng() * bSize;
    const rw = 20 + rng() * 68;
    const rh = 3 + rng() * 8;
    const g = bCtx.createRadialGradient(x, y, 1, x, y, rw * 0.5);
    const bright = rng() > 0.5 ? 'rgba(230,230,230,0.22)' : 'rgba(30,30,30,0.22)';
    g.addColorStop(0, bright);
    g.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = g;
    bCtx.save();
    bCtx.translate(x, y);
    bCtx.scale(1, rh / rw);
    bCtx.beginPath();
    bCtx.arc(0, 0, rw * 0.5, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();
  }

  const bumpMap = new THREE.CanvasTexture(bCvs);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(16, 3);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/** Vietnamese/English highway directional gantry sign */
export function createHighwayRoadSignTexture(lang = 'vi') {
  const w = 1024;
  const h = 320;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');

  ctx.fillStyle = '#0F4C81';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.48, 36);
  ctx.lineTo(w * 0.48, h - 36);
  ctx.stroke();

  const isEn = lang === 'en';

  ctx.fillStyle = '#FCD34D';
  ctx.font = '800 32px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isEn ? '← BEN TRE COCONUT HUBS' : '← VÙNG VỰA DỪA BẾN TRE', 48, 92);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(isEn ? 'Chau Thanh · Mo Cay (10–18 km)' : 'Châu Thành · Mỏ Cày (10–18 km)', 48, 148);
  ctx.fillStyle = '#BAE6FD';
  ctx.font = '700 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(isEn ? 'HIGHWAY NH60 · SOUTHBOUND' : 'QUỐC LỘ 60 · HƯỚNG NAM', 48, 245);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(isEn ? 'RACH MIEU BRIDGE · HCMC →' : 'CẦU RẠCH MIỄU · TP.HCM →', w - 48, 92);

  ctx.fillStyle = '#E0F2FE';
  ctx.font = '600 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(isEn ? 'Cat Lai / Hiep Phuoc Ports (~80 km)' : 'Cảng Cát Lái / Hiệp Phước (~80 km)', w - 48, 148);

  ctx.fillStyle = '#15803D';
  ctx.fillRect(w - 430, 206, 382, 58);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  ctx.strokeRect(w - 430, 206, 382, 58);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isEn ? 'TURN RIGHT: MEKONG COCO PLANT' : 'RẼ PHẢI: XƯỞNG MEKONG COCO', w - 239, 243);

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Factory exterior cladding wall texture with lower moisture-proof dark dado band */
export function createFactoryWallTexture() {
  const w = 512;
  const h = 256;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');

  ctx.fillStyle = '#E8EDF0';
  ctx.fillRect(0, 0, w, h);

  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.04)';
    ctx.fillRect(x, 0, 4, h * 0.68);
  }

  ctx.fillStyle = '#8C97A4';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);
  ctx.fillStyle = '#1B4332';
  ctx.fillRect(0, h * 0.66, w, 6);

  const ao = ctx.createLinearGradient(0, h * 0.85, 0, h);
  ao.addColorStop(0, 'rgba(0,0,0,0)');
  ao.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, h * 0.85, w, h * 0.15);

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(5, 1);
  tex.anisotropy = 4;
  return tex;
}


/** Authentic raw dried coconut husk pile texture (overlapping fibrous curved shells + deep crevices) */
export function createRawCoconutHuskTexture(repeatX = 3, repeatY = 2) {
  const size = 512;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(49103);

  // Deep shadow base between piled husks
  ctx.fillStyle = '#3B2312';
  ctx.fillRect(0, 0, size, size);

  // Draw ~750 overlapping curved dried coconut husk shells (outer tan-brown + inner fibrous ochre)
  const outerShellPalette = ['#7C4E29', '#8E5A30', '#693E1E', '#9E6B3C', '#5C3418', '#A67748'];
  const fiberHighlight = ['#C49460', '#B5824E', '#8B5A2E'];

  for (let i = 0; i < 720; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const rw = 10 + rng() * 18;
    const rh = 5 + rng() * 9;
    const angle = rng() * Math.PI * 2;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Drop shadow underneath each husk piece
    ctx.fillStyle = 'rgba(22, 11, 4, 0.55)';
    ctx.beginPath();
    ctx.ellipse(2, 2.5, rw * 0.62, rh * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    // Husk body (boat/crescent oval)
    ctx.fillStyle = outerShellPalette[Math.floor(rng() * outerShellPalette.length)];
    ctx.beginPath();
    ctx.ellipse(0, 0, rw * 0.58, rh * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner fibrous pith highlight streak
    ctx.strokeStyle = fiberHighlight[Math.floor(rng() * fiberHighlight.length)];
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.35, -rh * 0.1);
    ctx.quadraticCurveTo(0, -rh * 0.32, rw * 0.35, 0);
    ctx.stroke();

    ctx.restore();
  }

  // Fine loose coir fiber strands scattered across the pile
  ctx.lineWidth = 1;
  for (let i = 0; i < 420; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 8 + rng() * 16;
    const a = rng() * Math.PI * 2;
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(198, 152, 98, 0.42)' : 'rgba(62, 34, 15, 0.48)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** Woven polypropylene FIBC Jumbo Bag texture (subtle crosshatch + vertical blue seam) */
export function createWovenBagTexture() {
  const size = 256;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');

  ctx.fillStyle = '#ECEEE9';
  ctx.fillRect(0, 0, size, size);

  // Subtle woven polypropylene grid
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.14)';
  ctx.lineWidth = 1;
  for (let p = 0; p < size; p += 8) {
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(size, p); ctx.stroke();
  }

  // Vertical blue reinforcing stitch stripe + subtle stencil label
  ctx.fillStyle = 'rgba(3, 105, 161, 0.55)';
  ctx.fillRect(14, 0, 8, size);
  ctx.fillRect(size - 22, 0, 8, size);

  ctx.fillStyle = 'rgba(27, 67, 50, 0.72)';
  ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MEKONG COCO', size / 2, size * 0.44);
  ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
  ctx.fillText('VỎ DỪA KHÔ · 500KG', size / 2, size * 0.56);

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}


/** Stacked 5kg Compressed Coco Chips Bricks Pallet Texture (30x30x15cm layers + PET straps + COA barcode) */
export function createStackedBricksTexture() {
  const size = 256;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(77311);

  ctx.fillStyle = '#7C471D';
  ctx.fillRect(0, 0, size, size);

  // 5 horizontal layers x 3 bricks per row
  const rows = 5;
  const cols = 3;
  const rowH = size / rows;
  const colW = size / cols;
  const brickTones = ['#8C5222', '#7A441A', '#9A5D2A', '#6E3B15', '#884F20'];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bx = c * colW + 2;
      const by = r * rowH + 2;
      const bw = colW - 4;
      const bh = rowH - 4;
      ctx.fillStyle = brickTones[(r * 3 + c) % brickTones.length];
      ctx.fillRect(bx, by, bw, bh);

      // Granular compressed coco-chip speckles inside each 5kg block
      for (let k = 0; k < 28; k++) {
        ctx.fillStyle = rng() > 0.5 ? 'rgba(210, 150, 86, 0.35)' : 'rgba(42, 20, 6, 0.35)';
        ctx.fillRect(bx + rng() * (bw - 4), by + rng() * (bh - 3), 3 + rng() * 5, 2 + rng() * 3);
      }

      // Dark seam bevel between bricks
      ctx.strokeStyle = 'rgba(30, 14, 4, 0.72)';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
    }
  }

  // 2 Vertical Green/Yellow PET Strapping Bands securing the pallet
  ctx.fillStyle = '#15803D';
  ctx.fillRect(size * 0.24, 0, 6, size);
  ctx.fillRect(size * 0.74, 0, 6, size);

  // White Export COA & Phytosanitary Barcode Shipping Label on front face
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(size * 0.34, size * 0.36, size * 0.32, size * 0.24);
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2;
  ctx.strokeRect(size * 0.34, size * 0.36, size * 0.32, size * 0.24);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('5KG · EC<0.5', size * 0.50, size * 0.44);
  // Mini barcode bars
  for (let x = size * 0.37; x < size * 0.63; x += 4) {
    ctx.fillRect(x, size * 0.48, (x % 8 === 0) ? 2.5 : 1.2, size * 0.09);
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** Furrowed/Raked Coco Chips Drying Bed Texture (shows sun-drying rake rows!) */
export function createRakedCocoChipsTexture(baseHex = '#9E5C25', highlightHex = '#C68642') {
  const size = 256;
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = size;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(90210 + baseHex.charCodeAt(2));

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Parallel rake furrows along the length of the drying table
  for (let y = 0; y < size; y += 16) {
    const g = ctx.createLinearGradient(0, y, 0, y + 16);
    g.addColorStop(0.0, 'rgba(35, 16, 4, 0.38)');
    g.addColorStop(0.45, 'rgba(255, 220, 170, 0.16)');
    g.addColorStop(1.0, 'rgba(35, 16, 4, 0.32)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y, size, 16);
  }

  // Granular coco-chip pieces scattered over the raked rows
  for (let i = 0; i < 650; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.45 ? highlightHex : '#5E300E';
    ctx.fillRect(x, y, 3 + rng() * 6, 2 + rng() * 4);
  }

  const map = new THREE.CanvasTexture(cvs);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 1);
  map.anisotropy = 4;
  return { map, bumpMap: map };
}

/** QC Lab Production KPI & Batch Tracking Whiteboard */
export function createWhiteboardTexture(lang = 'vi') {
  const w = 512, h = 256;
  const cvs = document.createElement('canvas');
  cvs.width = w; cvs.height = h;
  const ctx = cvs.getContext('2d');
  const isEn = lang === 'en';

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = '#1B4332';
  ctx.fillRect(14, 14, w - 28, 38);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
  ctx.fillText(isEn ? 'SHIFT PLAN & QUALITY CONTROL (COA)' : 'KẾ HOẠCH CA & KIỂM SOÁT CHẤT LƯỢNG (COA)', 28, 39);

  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  for (let y = 92; y < 230; y += 38) {
    ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(w - 18, y); ctx.stroke();
  }

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 16px monospace';
  ctx.fillText(isEn ? 'LOT #BT-12A | EC: 0.34 mS/cm | MOIST: 14.1% | OK' : 'LÔ #BT-12A | EC: 0.34 mS/cm | ẨM: 14.1% | ĐẠT', 22, 80);
  ctx.fillText(isEn ? 'LOT #BT-12B | EC: 0.28 mS/cm | Ca-BUFF     | OK' : 'LÔ #BT-12B | EC: 0.28 mS/cm | Ca-BUFF   | ĐẠT', 22, 118);
  ctx.fillStyle = '#0369A1';
  ctx.fillText(isEn ? 'TANKS 1-2: 36H | HDPE POND: 142/150 m3' : 'BỂ NGÂM 1-2: 36H | HỒ HDPE: 142/150 m3', 22, 156);
  ctx.fillStyle = '#B45309';
  ctx.fillText(isEn ? 'EXPORT 40HC #04: 22 TONS -> CAT LAI PORT' : 'XUẤT CONT 40HC #04: 22 TẤN -> CẢNG CÁT LÁI', 22, 194);
  ctx.fillStyle = '#15803D';
  ctx.fillText(isEn ? 'PLANT 5S & FIRE SAFETY: SAFE · 0 INCIDENTS' : 'PCCC & 5S XƯỞNG: AN TOÀN · 0 SỰ CỐ', 22, 230);

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

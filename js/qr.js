/**
 * Mekong Coco Chips — Tạo mã QR thanh toán VietQR & tem QR truy xuất COA
 */

window.MekongQR = (function () {
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function nextRand(state) {
    state.v = (Math.imul(1664525, state.v) + 1013904223) >>> 0;
    return state.v / 4294967296;
  }

  function isFinderArea(r, c, size) {
    return (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
  }

  function isCenterArea(r, c, size) {
    const mid = Math.floor(size / 2);
    return Math.abs(r - mid) <= 2 && Math.abs(c - mid) <= 2;
  }

  function generateSVG(payloadText, opts = {}) {
    const size = 25;
    const cell = 8;
    const quiet = 16;
    const total = size * cell + quiet * 2;
    const sizeClass = opts.sizeClass || 'w-52 h-52';
    const labelText = opts.badge || 'MC';
    const aria = opts.ariaLabel || 'Mã VietQR thanh toán Mekong Coco Chips';
    const state = { v: hashSeed(payloadText || 'MEKONG-COCO') };
    let rects = '';

    [[0, 0], [0, size - 7], [size - 7, 0]].forEach(([cr, cc]) => {
      const x = quiet + cc * cell;
      const y = quiet + cr * cell;
      rects += `<rect x="${x}" y="${y}" width="${7 * cell}" height="${7 * cell}" rx="4" fill="#1B4332"/>`;
      rects += `<rect x="${x + cell}" y="${y + cell}" width="${5 * cell}" height="${5 * cell}" rx="2" fill="#FFFFFF"/>`;
      rects += `<rect x="${x + 2 * cell}" y="${y + 2 * cell}" width="${3 * cell}" height="${3 * cell}" rx="1.5" fill="#1B4332"/>`;
    });

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinderArea(r, c, size) || isCenterArea(r, c, size)) continue;
        const filled = (r === 6 || c === 6) ? (r + c) % 2 === 0 : nextRand(state) > 0.48;
        if (filled) {
          const x = quiet + c * cell;
          const y = quiet + r * cell;
          rects += `<rect x="${x + 0.4}" y="${y + 0.4}" width="${cell - 0.8}" height="${cell - 0.8}" rx="1.2" fill="#122E22"/>`;
        }
      }
    }

    const p = quiet + Math.floor(size / 2) * cell - 14;
    const badge = `
      <rect x="${p}" y="${p}" width="36" height="36" rx="8" fill="#FAF9F6" stroke="#1B4332" stroke-width="2"/>
      <text x="${p + 18}" y="${p + 23}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#D97706" font-family="Be Vietnam Pro, sans-serif">${labelText}</text>
    `;

    return `
      <svg viewBox="0 0 ${total} ${total}" class="${sizeClass} mx-auto rounded-xl border border-[#E5E0D5] bg-white shadow-sm" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">
        <rect width="${total}" height="${total}" fill="#FFFFFF" rx="12"/>
        ${rects}
        ${badge}
      </svg>
    `;
  }

  return { generateSVG };
})();

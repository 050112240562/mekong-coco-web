/**
 * View: Cổng Nội Bộ Mekong Coco ERP — Tab "Công nghệ & Giám sát (3.5)" & Tab "Tổ chức & Nhân sự (4.1 – 4.2)"
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const QR = window.MekongQR;
  const { escapeHTML: e, formatNum, L, pick } = window.MekongUI;

  const fieldInput = 'w-full px-3 py-2 rounded-xl border border-[#D8D1C4] bg-cream text-xs font-semibold text-forest focus:outline-none focus:border-forest';

  // ==================== TAB 3: CÔNG NGHỆ & GIÁM SÁT (3.5) ====================
  function hannaSection(ui, state) {
    const lang = ui.staffLang || 'vi';
    const tech = window.MEKONG_INTERNAL.techMonitoring;
    const logs = state.hannaLogs || [];

    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-xs overflow-hidden">
        <div class="p-6 bg-cream-warm/70 border-b border-[#E5E0D5] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-terracotta">${L(lang, 'Mục 3.5.1 · Kiểm soát chất lượng xuất xưởng', 'Section 3.5.1 · Outbound Quality Control')}</span>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-forest mt-0.5">${L(lang, 'Nhật ký đo QC Thiết bị Hanna & Tem QR Truy xuất COA', 'Hanna Meter QC Log & Pallet COA QR Labels')}</h3>
            <p class="text-xs text-[#526158] mt-1">${e(pick(tech.hannaEquipment, 'ecPhMeter', lang))} · ${e(pick(tech.hannaEquipment, 'calibrationCycle', lang))}</p>
          </div>
          <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-leaf-pale text-forest text-xs font-bold shrink-0">
            <i data-lucide="activity" class="w-4 h-4"></i>
            <span>${L(lang, 'Ngưỡng xuất kho: EC < 0.5 mS/cm · Ẩm 12%–15%', 'Release spec: EC < 0.5 mS/cm · Moisture 12%–15%')}</span>
          </div>
        </div>

        <div class="p-6 space-y-6">
          <!-- Form ghi nhận kết quả đo Hanna -->
          <form onsubmit="MekongApp.handleAddHannaLog(event)" class="bg-[#FAFBF9] rounded-2xl p-4 border border-[#E5E0D5]">
            <div class="text-xs font-bold text-forest mb-3 flex items-center gap-1.5">
              <i data-lucide="plus-circle" class="w-4 h-4 text-terracotta"></i>
              <span>Ghi nhận kết quả đo mẫu Pallet mới</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
              <input name="palletCode" required placeholder="Mã Pallet (MCC-PLT-...)" value="MCC-PLT-12A-03" class="${fieldInput} font-mono uppercase" />
              <input name="lotCode" required placeholder="Mã Lô COA" value="LOT-2026-12A" class="${fieldInput} font-mono uppercase" />
              <select name="productLine" class="col-span-2 sm:col-span-1 lg:col-span-2 ${fieldInput}">
                ${DATA.products.map((p) => `<option value="${e(p.name)}">${e(p.name)}</option>`).join('')}
              </select>
              <input name="ecValue" type="number" step="0.01" min="0.05" max="2.0" value="0.34" required placeholder="EC (mS/cm)" class="${fieldInput}" title="Chỉ số EC (mS/cm)" />
              <input name="phValue" type="number" step="0.1" min="4.5" max="8.0" value="6.1" required placeholder="pH" class="${fieldInput}" title="Chỉ số pH" />
              <div class="flex gap-2">
                <input name="moistureValue" type="number" step="0.1" min="8" max="25" value="13.3" required placeholder="Ẩm %" class="${fieldInput}" title="Độ ẩm (%)" />
                <button type="submit" class="px-3.5 py-2 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold shrink-0 transition">Lưu QC</button>
              </div>
            </div>
          </form>

          <!-- Bảng nhật ký đo Hanna theo Pallet -->
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-forest text-white text-xs">
                <tr>
                  <th class="py-3 px-4 rounded-tl-xl">Mã Pallet / Lô</th>
                  <th class="py-3 px-4">Sản phẩm</th>
                  <th class="py-3 px-4">Hanna EC</th>
                  <th class="py-3 px-4">Hanna pH</th>
                  <th class="py-3 px-4">Độ ẩm</th>
                  <th class="py-3 px-4">Thời gian đo</th>
                  <th class="py-3 px-4 text-right rounded-tr-xl">Tem QR truy xuất</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#EFECE4]">
                ${logs.map((row) => `
                  <tr class="hover:bg-cream/70">
                    <td class="py-3.5 px-4">
                      <div class="font-mono font-extrabold text-forest">${e(row.palletCode)}</div>
                      <div class="text-[11px] font-mono text-[#526158]">${e(row.lotCode)}</div>
                    </td>
                    <td class="py-3.5 px-4 font-semibold text-[#1C2520]">${e(row.productLine)}</td>
                    <td class="py-3.5 px-4 font-extrabold ${row.passed ? 'text-forest' : 'text-red-700'}">${e(row.ec)}</td>
                    <td class="py-3.5 px-4 font-semibold">${e(row.ph)}</td>
                    <td class="py-3.5 px-4 font-bold text-forest">${e(row.moisture)}</td>
                    <td class="py-3.5 px-4 text-xs text-[#526158]">${e(row.measuredAt)}</td>
                    <td class="py-3.5 px-4 text-right">
                      <button type="button" onclick="MekongApp.openPalletQrModal('${e(row.id)}')"
                        class="px-3 py-1.5 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold transition inline-flex items-center gap-1.5">
                        <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                        <span>Tạo &amp; In tem QR truy xuất COA</span>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function scaleErpSection(ui, state) {
    const lang = ui.staffLang || 'vi';
    const tech = window.MEKONG_INTERNAL.techMonitoring;
    const logs = state.scaleLogs || [];
    const totalRaw = logs.reduce((s, r) => s + r.rawHuskKg, 0);
    const totalChips = logs.reduce((s, r) => s + r.chipsKg, 0);
    const totalByp = logs.reduce((s, r) => s + r.byproductKg, 0);

    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-xs overflow-hidden">
        <div class="p-6 bg-cream-warm/70 border-b border-[#E5E0D5] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-terracotta">${L(lang, 'Mục 3.5.2 · Kiểm soát định mức nguyên liệu & ERP', 'Section 3.5.2 · Yield Norm & ERP Weighing')}</span>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-forest mt-0.5">${L(lang, 'Trạm cân sàn điện tử 1 tấn kết nối ERP (KiotViet Sản xuất / Odoo)', '1-Ton Electronic Floor Scale Linked to ERP (KiotViet / Odoo)')}</h3>
            <p class="text-xs text-[#526158] mt-1">${e(pick(tech.scaleSystem, 'model', lang))} — ${e(pick(tech.scaleSystem, 'erpIntegration', lang))}</p>
          </div>
          <span class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-100 text-forest text-xs font-extrabold shrink-0">
            <span class="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            <span>RS-232 / ERP Online</span>
          </span>
        </div>

        <div class="p-6 space-y-6">
          <div class="bg-[#FAFBF9] rounded-2xl p-5 border border-[#E5E0D5] space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold uppercase tracking-wider text-forest">${L(lang, 'Định mức thu hồi chuẩn theo ca sản xuất (100% Vỏ dừa thô đầu vào)', 'Shift Recovery Standard (100% Raw Coconut Husk Input)')}</div>
              <div class="text-xs text-[#526158]">${L(lang, `Lũy kế ${logs.length} ca gần nhất:`, `Last ${logs.length} shifts:`)} <strong class="text-forest">${formatNum(totalRaw, lang)} kg</strong> → <strong class="text-forest">${formatNum(totalChips, lang)} kg Chips</strong> + <strong class="text-terracotta-dark">${formatNum(totalByp, lang)} kg ${L(lang, 'Mụn/Xơ', 'By-product')}</strong></div>
            </div>

            <div class="w-full h-5 rounded-full overflow-hidden flex border border-[#D8D1C4]">
              <div class="bg-forest h-full flex items-center justify-center text-[10px] font-extrabold text-white" style="width:68%">68% Coco Chips</div>
              <div class="bg-terracotta h-full flex items-center justify-center text-[10px] font-extrabold text-white" style="width:22%">22% ${L(lang, 'Mụn/Xơ', 'Coir/Pith')}</div>
              <div class="bg-slate-400 h-full flex items-center justify-center text-[10px] font-extrabold text-white" style="width:10%">10%</div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${tech.yieldStandard.breakdown.map((b) => `
                <div class="bg-white rounded-xl p-3.5 border border-[#E5E0D5]">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-[#1C2520]">${e(pick(b, 'label', lang))}</span>
                    <span class="text-lg font-extrabold ${b.textCls}">${b.pct}%</span>
                  </div>
                  <p class="text-[11px] text-[#526158] mt-1 leading-snug">${e(pick(b, 'desc', lang))}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Form ghi phiếu cân sàn mới đồng bộ ERP -->
          <form onsubmit="MekongApp.handleAddScaleTicket(event)" class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-cream rounded-2xl p-4 border border-[#E5E0D5]">
            <div class="sm:col-span-4">
              <label class="block text-[11px] font-bold text-forest mb-1">Ca sản xuất</label>
              <input name="shiftName" required value="Ca ngày (07:30 – 16:30)" class="${fieldInput} bg-white" />
            </div>
            <div class="sm:col-span-3">
              <label class="block text-[11px] font-bold text-forest mb-1">Khối lượng vỏ dừa thô cân đầu ca (kg)</label>
              <input name="rawHuskKg" type="number" min="100" max="20000" step="50" value="4400" required class="${fieldInput} bg-white font-bold" />
            </div>
            <div class="sm:col-span-3">
              <label class="block text-[11px] font-bold text-forest mb-1">Phân hệ nhận dữ liệu</label>
              <select name="erpPlatform" class="${fieldInput} bg-white">
                <option value="Odoo Manufacturing">Odoo Manufacturing</option>
                <option value="KiotViet Sản xuất">KiotViet Sản xuất</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <button type="submit" class="w-full py-2 px-3 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold transition inline-flex items-center justify-center gap-1.5">
                <i data-lucide="upload-cloud" class="w-3.5 h-3.5 text-amber-300"></i><span>Chốt phiếu cân</span>
              </button>
            </div>
          </form>

          <!-- Bảng phiếu cân theo ca -->
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-cream-warm/80 text-[#526158] text-xs uppercase">
                <tr>
                  <th class="py-3 px-4">Mã phiếu cân</th>
                  <th class="py-3 px-4">Ca vận hành</th>
                  <th class="py-3 px-4 text-right">Vỏ dừa thô (100%)</th>
                  <th class="py-3 px-4 text-right">Coco Chips (68%)</th>
                  <th class="py-3 px-4 text-right">Mụn/Xơ phụ phẩm (22%)</th>
                  <th class="py-3 px-4 text-right">Hao hụt ẩm/bụi (10%)</th>
                  <th class="py-3 px-4 text-right">Đồng bộ ERP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#EFECE4]">
                ${logs.map((t) => `
                  <tr>
                    <td class="py-3 px-4 font-mono font-bold text-forest">${e(t.ticketId)}</td>
                    <td class="py-3 px-4">
                      <div class="font-semibold text-[#1C2520]">${e(t.shiftName)}</div>
                      <div class="text-[11px] text-[#526158]">${e(t.weighedAt)}</div>
                    </td>
                    <td class="py-3 px-4 text-right font-bold">${formatNum(t.rawHuskKg, lang)} kg</td>
                    <td class="py-3 px-4 text-right font-extrabold text-forest">${formatNum(t.chipsKg, lang)} kg</td>
                    <td class="py-3 px-4 text-right font-bold text-terracotta-dark">
                      ${formatNum(t.byproductKg, lang)} kg
                      ${t.byproductBales ? `<div class="text-[10px] font-semibold text-leaf">+${formatNum(t.byproductBales, lang)} ${L(lang, 'bao vào kho', 'bags to stock')}</div>` : ''}
                    </td>
                    <td class="py-3 px-4 text-right text-[#526158]">${formatNum(t.lossKg, lang)} kg</td>
                    <td class="py-3 px-4 text-right">
                      <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-leaf-pale text-forest text-[11px] font-bold">
                        <i data-lucide="check" class="w-3 h-3"></i>${e(t.erpPlatform)}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function cameraFeedGraphic(cam, idx) {
    const overlays = [
      '<rect x="28" y="64" width="90" height="52" rx="4" stroke="#34D399" stroke-opacity="0.45" fill="#10B981" fill-opacity="0.08"/><rect x="136" y="54" width="104" height="62" rx="4" stroke="#34D399" stroke-opacity="0.45" fill="#10B981" fill-opacity="0.08"/>',
      '<circle cx="90" cy="88" r="24" stroke="#FBBF24" stroke-opacity="0.5" fill="none"/><rect x="148" y="58" width="88" height="58" rx="6" stroke="#34D399" stroke-opacity="0.45" fill="none"/>',
      '<polygon points="36,112 96,56 168,56 232,112" stroke="#34D399" stroke-opacity="0.4" fill="#10B981" fill-opacity="0.06"/><line x1="20" y1="114" x2="260" y2="114" stroke="#6EE7B7" stroke-opacity="0.35"/>',
      '<rect x="44" y="52" width="192" height="62" rx="8" stroke="#34D399" stroke-opacity="0.45" fill="#059669" fill-opacity="0.08"/><line x1="44" y1="84" x2="236" y2="84" stroke="#A7F3D0" stroke-opacity="0.3"/>'
    ];
    return `
      <svg viewBox="0 0 280 148" class="w-full h-36 bg-[#0F1F18] rounded-xl border border-emerald-900/60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-${idx}" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1F3A2E" stroke-width="0.8"/>
          </pattern>
        </defs>
        <rect width="280" height="148" fill="url(#grid-${idx})"/>
        ${overlays[idx % overlays.length]}
        <!-- Crosshair corners -->
        <path d="M14 26 V16 H24 M266 26 V16 H256 M14 122 V132 H24 M266 122 V132 H256" stroke="#6EE7B7" stroke-opacity="0.55" stroke-width="1.5" fill="none"/>
        <circle cx="24" cy="24" r="3.5" fill="#EF4444"/>
        <text x="33" y="27" font-size="9" font-family="monospace" font-weight="700" fill="#ECFDF5">LIVE · ${e(cam.id)}</text>
        <text x="256" y="27" text-anchor="end" font-size="8.5" font-family="monospace" fill="#A7F3D0">${e(cam.fps)}</text>
        <text x="20" y="138" font-size="8.5" font-family="Be Vietnam Pro, sans-serif" fill="#D1FAE5">${e(cam.zoneLabel)}</text>
      </svg>
    `;
  }

  function cctvSection(ui) {
    const lang = ui.staffLang || 'vi';
    const tech = window.MEKONG_INTERNAL.techMonitoring;
    const zone = ui.cctvZone || 'all';
    const cams = zone === 'all' ? tech.cctvCameras : tech.cctvCameras.filter((c) => c.zone === zone);

    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-xs overflow-hidden">
        <div class="p-6 bg-forest-dark text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-amber-300">${L(lang, 'Mục 3.5.3 · An ninh nhà xưởng & Phòng cháy chữa cháy', 'Section 3.5.3 · Plant Security & Fire Safety')}</span>
            <h3 class="font-display text-xl sm:text-2xl font-bold mt-0.5">${L(lang, 'Hệ thống 8 Camera CCTV Trực tuyến & Giám sát PCCC', '8-Camera Live CCTV Grid & Fire Safety Monitor')}</h3>
          </div>
          <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold shrink-0">
            <i data-lucide="flame" class="w-4 h-4 text-emerald-300"></i>
            <span>${L(lang, 'Trạng thái PCCC toàn xưởng: AN TOÀN (8/8 vùng)', 'Plant Fire Safety: ALL CLEAR (8/8 zones)')}</span>
          </div>
        </div>

        <div class="p-6 space-y-5">
          <div class="flex flex-wrap gap-2">
            ${tech.cctvZones.map((z) => `
              <button type="button" onclick="MekongApp.setCctvZone('${z.id}')"
                class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  zone === z.id ? 'bg-forest text-white border-forest' : 'bg-cream text-[#43534A] border-[#E5E0D5] hover:border-forest'
                }">${e(pick(z, 'name', lang))}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${cams.map((cam, idx) => `
              <div class="bg-[#FAFBF9] rounded-2xl p-3.5 border border-[#DCE3DD] flex flex-col justify-between space-y-3">
                <div>
                  ${cameraFeedGraphic(cam, idx)}
                  <div class="mt-3 flex items-center justify-between gap-2">
                    <span class="font-mono text-xs font-extrabold text-forest">${e(cam.id)}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-leaf-pale text-forest">${L(lang, 'PCCC Đạt', 'Fire Safe')}</span>
                  </div>
                  <h4 class="font-bold text-xs sm:text-sm text-[#1C2520] mt-1">${e(pick(cam, 'name', lang))}</h4>
                  <p class="text-[11px] text-[#526158] mt-1 leading-snug">${e(pick(cam, 'detail', lang))}</p>
                </div>
                <div class="pt-2 border-t border-[#E5E0D5] flex items-center gap-1.5 text-[11px] font-semibold text-leaf">
                  <i data-lucide="shield-check" class="w-3.5 h-3.5 shrink-0"></i>
                  <span class="truncate">${e(pick(cam, 'fireStatus', lang))}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  window.MekongViews.staffTech = function (ui, state) {
    return `<div class="view-animate space-y-8">${hannaSection(ui, state)}${scaleErpSection(ui, state)}${cctvSection(ui)}</div>`;
  };

  // ==================== MODAL IN TEM QR TRUY XUẤT PALLET (COA) ====================
  window.MekongViews.palletQrModal = function (logEntry) {
    const payload = `MEKONG-COA|${logEntry.palletCode}|${logEntry.lotCode}|EC:${logEntry.ec}|PH:${logEntry.ph}|M:${logEntry.moisture}`;
    const qrSvg = QR.generateSVG(payload, { sizeClass: 'w-40 h-40', badge: 'COA', ariaLabel: `Tem QR truy xuất ${logEntry.palletCode}` });

    return `
      <div class="bg-forest text-white px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <i data-lucide="qr-code" class="w-5 h-5 text-amber-300"></i>
          <span class="font-bold text-sm">Tem QR Truy xuất Chất lượng Pallet (Chuẩn A6)</span>
        </div>
        <button type="button" onclick="MekongApp.closePalletQrModal()" class="p-1.5 rounded-lg hover:bg-white/10">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="p-6 space-y-5">
        <div id="printable-pallet-label" class="rounded-2xl border-2 border-forest bg-white p-5 space-y-4">
          <div class="border-b-2 border-forest pb-3 flex items-start justify-between gap-3">
            <div>
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-terracotta">${e(DATA.brand.englishName)}</div>
              <div class="font-display font-bold text-lg text-forest leading-tight">Mekong Coco Chips — Coco Chips Sạch EC</div>
              <div class="text-[11px] text-[#526158]">Nhà máy CCN Giao Long, Châu Thành, Bến Tre</div>
            </div>
            <span class="px-2.5 py-1 rounded bg-forest text-white font-mono text-xs font-extrabold">PASSED</span>
          </div>

          <div class="grid grid-cols-12 gap-4 items-center">
            <div class="col-span-5 text-center">
              ${qrSvg}
              <div class="text-[10px] font-mono font-bold text-forest mt-1">${e(logEntry.palletCode)}</div>
            </div>
            <div class="col-span-7 space-y-2 text-xs">
              <div><span class="text-[#526158]">Mã Pallet:</span> <strong class="font-mono text-sm text-forest">${e(logEntry.palletCode)}</strong></div>
              <div><span class="text-[#526158]">Mã Lô COA:</span> <strong class="font-mono text-forest">${e(logEntry.lotCode)}</strong></div>
              <div><span class="text-[#526158]">Quy cách:</span> <strong class="text-[#1C2520]">${e(logEntry.productLine)}</strong></div>
              <div class="grid grid-cols-3 gap-1.5 pt-1">
                <div class="p-2 rounded-lg bg-leaf-pale/70 text-center">
                  <div class="text-[10px] text-[#526158]">Hanna EC</div>
                  <div class="font-extrabold text-forest">${e(logEntry.ec)}</div>
                </div>
                <div class="p-2 rounded-lg bg-leaf-pale/70 text-center">
                  <div class="text-[10px] text-[#526158]">pH</div>
                  <div class="font-extrabold text-forest">${e(logEntry.ph)}</div>
                </div>
                <div class="p-2 rounded-lg bg-terracotta-soft/80 text-center">
                  <div class="text-[10px] text-terracotta-dark">Độ ẩm</div>
                  <div class="font-extrabold text-terracotta-dark">${e(logEntry.moisture)}</div>
                </div>
              </div>
              <div class="text-[11px] text-[#526158] pt-1">Kiểm định lúc: ${e(logEntry.measuredAt)} · ${e(logEntry.inspector)}</div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-end gap-3">
          <button type="button" onclick="MekongApp.closePalletQrModal()" class="px-4 py-2.5 rounded-xl border border-[#D8D1C4] text-xs font-semibold text-[#43534A] hover:bg-cream">Đóng</button>
          <button type="button" onclick="MekongApp.printPalletLabel()"
            class="px-5 py-2.5 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold transition inline-flex items-center gap-2">
            <i data-lucide="printer" class="w-4 h-4 text-amber-300"></i>
            <span>In tem QR dán Pallet</span>
          </button>
        </div>
      </div>
    `;
  };

  // ==================== TAB 4: TỔ CHỨC & NHÂN SỰ (4.1 – 4.2) ====================
  function findSelectedUnit(hr, selectedId) {
    if (selectedId === hr.directorNode.id) return hr.directorNode;
    return [...hr.indirectUnits, ...hr.directUnits].find((u) => u.id === selectedId) || hr.indirectUnits[0];
  }

  function orgUnitButton(unit, selectedId, accent, lang) {
    const active = unit.id === selectedId;
    const baseCls = active
      ? 'bg-forest text-white border-forest shadow-md ring-2 ring-amber-400/60'
      : accent === 'sga'
        ? 'bg-white text-[#1C2520] border-[#D8D1C4] hover:border-forest'
        : 'bg-cream text-[#1C2520] border-[#CFE3D6] hover:border-leaf';

    return `
      <button type="button" onclick="MekongApp.selectOrgUnit('${unit.id}')"
        class="w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between gap-2 ${baseCls}">
        <div>
          <div class="font-bold text-xs sm:text-sm">${e(pick(unit, 'title', lang))}</div>
          <div class="text-[11px] ${active ? 'text-emerald-200' : 'text-[#526158]'} mt-0.5">${e(pick(unit, 'accounting', lang))}</div>
        </div>
        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${active ? 'bg-amber-400 text-forest-dark' : 'bg-leaf-pale text-forest'}">
          ${e(pick(unit, 'headcount', lang))}
        </span>
      </button>
    `;
  }

  function orgChartSection(ui, hr) {
    const lang = ui.staffLang || 'vi';
    const selected = findSelectedUnit(hr, ui.selectedOrgUnit);
    const bodActive = selected.id === hr.directorNode.id;
    const duties = lang === 'en' && selected.dutiesEn ? selected.dutiesEn : selected.duties;

    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-xs overflow-hidden">
        <div class="p-6 bg-botanical text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-amber-300">${L(lang, 'Mục 4.1 · Mô hình quản trị tinh gọn', 'Section 4.1 · Lean Plant Organization')}</span>
            <h3 class="font-display text-xl sm:text-2xl font-bold mt-0.5">${L(lang, 'Sơ đồ Tổ chức Nhà máy Mekong Coco', 'Mekong Coco Plant Organization Chart')}</h3>
            <p class="text-xs text-emerald-100/90 mt-1">${L(lang, 'Chế độ làm việc:', 'Operating schedule:')} <strong>${e(pick(hr.operatingRegime, 'shiftPattern', lang))}</strong> · <strong>${e(pick(hr.operatingRegime, 'workingDays', lang))}</strong> · ${L(lang, 'Tổng định biên:', 'Total headcount:')} <strong>${e(pick(hr.operatingRegime, 'totalHeadcount', lang))}</strong></p>
          </div>
          <span class="text-xs font-semibold px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-amber-200 shrink-0">
            ${L(lang, 'Nhấn vào từng bộ phận để xem nhiệm vụ', 'Click any unit to view responsibilities')}
          </span>
        </div>

        <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-4">
            <div class="max-w-md mx-auto">
              <button type="button" onclick="MekongApp.selectOrgUnit('${hr.directorNode.id}')"
                class="w-full p-4 rounded-2xl border-2 text-center transition ${
                  bodActive ? 'bg-forest text-white border-forest ring-2 ring-amber-400' : 'bg-cream-warm text-forest border-forest/40 hover:border-forest'
                }">
                <div class="text-[10px] font-extrabold uppercase tracking-widest ${bodActive ? 'text-amber-300' : 'text-terracotta'}">${L(lang, 'Cấp điều hành cao nhất', 'Top Leadership')}</div>
                <div class="font-display font-bold text-base sm:text-lg mt-0.5">${e(pick(hr.directorNode, 'title', lang))}</div>
                <div class="text-[11px] ${bodActive ? 'text-emerald-200' : 'text-[#526158]'}">${e(pick(hr.directorNode, 'subtitle', lang))}</div>
              </button>
              <div class="w-0.5 h-5 bg-forest/35 mx-auto"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t-2 border-forest/25">
              <div class="bg-[#FAFBF9] rounded-2xl p-4 border border-[#E5E0D5] space-y-2.5">
                <div class="pb-2 border-b border-[#E5E0D5] flex items-center justify-between">
                  <span class="text-xs font-extrabold uppercase text-terracotta-dark">${L(lang, 'Khối Quản lý / Gián tiếp', 'Indirect / Management')}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-terracotta-soft text-terracotta-dark">SG&amp;A · 4–5</span>
                </div>
                ${hr.indirectUnits.map((u) => orgUnitButton(u, selected.id, 'sga', lang)).join('')}
              </div>

              <div class="bg-[#FAFBF9] rounded-2xl p-4 border border-[#CFE3D6] space-y-2.5">
                <div class="pb-2 border-b border-[#CFE3D6] flex items-center justify-between">
                  <span class="text-xs font-extrabold uppercase text-forest">${L(lang, 'Khối Vận hành Xưởng', 'Direct Plant Ops')}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-leaf-pale text-forest">COGS · 09</span>
                </div>
                ${hr.directUnits.map((u) => orgUnitButton(u, selected.id, 'cogs', lang)).join('')}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 bg-cream rounded-2xl p-5 sm:p-6 border-2 border-forest/20 sticky top-28 space-y-4">
            <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E5E0D5]">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-terracotta">${e(pick(selected, selected.accounting ? 'accounting' : 'groupLabel', lang))}</span>
                <h4 class="font-display font-bold text-xl text-forest mt-0.5">${e(pick(selected, 'title', lang))}</h4>
              </div>
              <span class="px-3 py-1 rounded-full bg-forest text-amber-300 text-xs font-extrabold shrink-0">${e(pick(selected, 'headcount', lang))}</span>
            </div>

            <div class="space-y-2.5">
              <div class="text-xs font-bold uppercase tracking-wider text-[#526158]">${L(lang, 'Trách nhiệm & Công việc trong ca:', 'Key Responsibilities:')}</div>
              <ul class="space-y-2.5 text-xs sm:text-sm text-[#303E36] leading-relaxed">
                ${duties.map((d) => `
                  <li class="flex items-start gap-2.5">
                    <i data-lucide="check-circle-2" class="w-4 h-4 text-leaf mt-0.5 shrink-0"></i>
                    <span>${e(d)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function staffingTableSection(ui, hr) {
    const lang = ui.staffLang || 'vi';
    const s = hr.staffingSummary;
    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-xs overflow-hidden">
        <div class="p-6 bg-cream-warm/70 border-b border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-terracotta">${L(lang, 'Mục 4.2 · Định biên & Hạch toán chi phí nhân sự', 'Section 4.2 · Headcount & Accounting Split')}</span>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-forest mt-0.5">${L(lang, 'Bảng Định biên Nhân sự theo Nhóm Hạch toán (COGS & SG&A)', 'Staffing Headcount Table (COGS vs. SG&A)')}</h3>
          </div>
          <div class="px-4 py-2 rounded-xl bg-forest text-white text-xs font-extrabold">
            ${L(lang, 'Tổng định biên:', 'Total Headcount:')} ${e(pick(s, 'grandTotal', lang))}
          </div>
        </div>

        <div class="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="rounded-2xl border border-[#CFE3D6] overflow-hidden flex flex-col justify-between">
            <div>
              <div class="px-5 py-3.5 bg-leaf-pale/80 border-b border-[#CFE3D6] flex items-center justify-between">
                <div>
                  <div class="font-bold text-sm text-forest">${L(lang, '1. Lao động Trực tiếp Sản xuất (COGS)', '1. Direct Production Labor (COGS)')}</div>
                  <div class="text-[11px] text-[#526158]">${L(lang, 'Hạch toán vào Giá vốn hàng bán', 'Booked under Cost of Goods Sold')}</div>
                </div>
                <span class="px-3 py-1 rounded-full bg-forest text-white text-xs font-extrabold">${e(pick(s, 'cogsTotal', lang))}</span>
              </div>
              <table class="w-full text-left text-xs">
                <thead class="bg-cream text-[#526158]">
                  <tr><th class="py-2.5 px-4">${L(lang, 'Bộ phận / Tổ sản xuất', 'Workshop Team')}</th><th class="py-2.5 px-3 text-center">${L(lang, 'Định biên', 'HC')}</th><th class="py-2.5 px-4">${L(lang, 'Phạm vi công việc chính', 'Scope')}</th></tr>
                </thead>
                <tbody class="divide-y divide-[#EFECE4]">
                  ${s.cogsRows.map((r) => `
                    <tr>
                      <td class="py-3 px-4 font-bold text-forest">${e(pick(r, 'pos', lang))}<div class="font-normal text-[11px] text-[#526158]">${e(pick(r, 'shift', lang))}</div></td>
                      <td class="py-3 px-3 text-center font-extrabold text-sm text-forest">${e(r.count)}</td>
                      <td class="py-3 px-4 text-[#43534A] leading-snug">${e(pick(r, 'note', lang))}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="px-5 py-3 bg-[#FAFBF9] border-t border-[#CFE3D6] flex justify-between text-xs font-bold text-forest">
              <span>${L(lang, 'Cộng nhóm trực tiếp xưởng (COGS)', 'Direct Workshop Subtotal (COGS)')}</span>
              <span>${L(lang, '09 nhân sự (1 ca × 8h, 300 ngày/năm)', '09 staff (1 shift × 8h, 300 days/yr)')}</span>
            </div>
          </div>

          <div class="rounded-2xl border border-[#E5E0D5] overflow-hidden flex flex-col justify-between">
            <div>
              <div class="px-5 py-3.5 bg-terracotta-soft/75 border-b border-[#E5E0D5] flex items-center justify-between">
                <div>
                  <div class="font-bold text-sm text-terracotta-dark">${L(lang, '2. Nhóm Quản lý & Gián tiếp (SG&A)', '2. Management & Indirect Staff (SG&A)')}</div>
                  <div class="text-[11px] text-[#526158]">${L(lang, 'Hạch toán vào Chi phí Bán hàng & Quản lý doanh nghiệp', 'Booked under Selling, General & Admin')}</div>
                </div>
                <span class="px-3 py-1 rounded-full bg-terracotta-dark text-white text-xs font-extrabold">${e(pick(s, 'sgaTotal', lang))}</span>
              </div>
              <table class="w-full text-left text-xs">
                <thead class="bg-cream text-[#526158]">
                  <tr><th class="py-2.5 px-4">${L(lang, 'Vị trí công tác', 'Role')}</th><th class="py-2.5 px-3 text-center">${L(lang, 'Định biên', 'HC')}</th><th class="py-2.5 px-4">${L(lang, 'Phạm vi nghiệp vụ', 'Scope')}</th></tr>
                </thead>
                <tbody class="divide-y divide-[#EFECE4]">
                  ${s.sgaRows.map((r) => `
                    <tr>
                      <td class="py-3 px-4 font-bold text-[#1C2520]">${e(pick(r, 'pos', lang))}<div class="font-normal text-[11px] text-[#526158]">${e(pick(r, 'shift', lang))}</div></td>
                      <td class="py-3 px-3 text-center font-extrabold text-sm text-terracotta-dark">${e(r.count)}</td>
                      <td class="py-3 px-4 text-[#43534A] leading-snug">${e(pick(r, 'note', lang))}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="px-5 py-3 bg-[#FAFBF9] border-t border-[#E5E0D5] flex justify-between text-xs font-bold text-terracotta-dark">
              <span>${L(lang, 'Cộng nhóm gián tiếp (SG&A)', 'Indirect Subtotal (SG&A)')}</span>
              <span>${e(pick(s, 'sgaTotal', lang))}</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function recruitmentSection(ui, hr) {
    const lang = ui.staffLang || 'vi';
    return `
      <section class="bg-white rounded-3xl border border-[#DCE3DD] p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-widest text-terracotta">${L(lang, 'Quy trình nhân sự chuẩn hóa', 'Standardized HR Workflow')}</span>
          <h3 class="font-display text-xl sm:text-2xl font-bold text-forest mt-0.5">${L(lang, 'Quy trình Tuyển dụng & Huấn luyện An toàn 4 Bước', '4-Step Recruitment & Fire Safety Onboarding')}</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          ${hr.recruitmentPipeline.map((st, idx) => `
            <div class="relative rounded-2xl p-5 border border-[#CFE3D6] bg-cream flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="w-8 h-8 rounded-xl bg-forest text-amber-300 font-extrabold text-sm flex items-center justify-center">0${st.step}</span>
                  ${idx < 3 ? '<i data-lucide="arrow-right" class="w-4 h-4 text-leaf hidden lg:block"></i>' : '<i data-lucide="shield-check" class="w-4 h-4 text-terracotta"></i>'}
                </div>
                <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-leaf-pale text-forest mb-2">${e(pick(st, 'channel', lang))}</span>
                <h4 class="font-bold text-sm text-forest">${e(pick(st, 'title', lang))}</h4>
                <p class="text-xs text-[#526158] mt-2 leading-relaxed">${e(pick(st, 'desc', lang))}</p>
              </div>
              <div class="mt-4 pt-2.5 border-t border-[#E5E0D5]">
                <div class="w-full h-1.5 rounded-full bg-[#E5E0D5] overflow-hidden">
                  <div class="h-full bg-forest rounded-full" style="width:${st.step * 25}%"></div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  window.MekongViews.staffHr = function (ui) {
    const hr = window.MEKONG_INTERNAL.hrOrganization;
    return `<div class="view-animate space-y-8">${orgChartSection(ui, hr)}${staffingTableSection(ui, hr)}${recruitmentSection(ui, hr)}</div>`;
  };
})();

/**
 * View: Chính sách Chất lượng & Tra cứu Phiếu kiểm định COA — Mekong Coco Chips
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const { escapeHTML: e, L, pick } = window.MekongUI;

  const STANDARDS = [
    { icon: 'badge-check', tone: 'leaf', eyebrow: 'Hệ thống quản lý', eyebrowEn: 'Quality System', title: 'ISO 9001:2015', desc: 'Quản lý mã lô sản xuất và lưu mẫu đối chứng cho từng lô xuất xưởng.', descEn: 'Strict batch lot coding and retained reference samples for every shipment.' },
    { icon: 'leaf', tone: 'leaf', eyebrow: 'Canh tác hữu cơ', eyebrowEn: 'Organic Standard', title: 'OMRI Listed', desc: 'Đáp ứng tiêu chuẩn vật tư đầu vào cho trang trại hữu cơ và thị trường xuất khẩu.', descEn: 'Compliant organic input standard for certified organic farms and EU/US/JP exports.' },
    { icon: 'activity', tone: 'warm', eyebrow: 'Kiểm soát muối hòa tan', eyebrowEn: 'Low Salt Standard', title: 'EC &lt; 0.5 mS/cm', desc: 'Đo kiểm trực tiếp từng lô đảm bảo ngưỡng Low EC an toàn cho cây mẫn cảm.', descEn: 'Every lot tested to verify Low EC safety for sensitive orchid and berry roots.' },
    { icon: 'droplet', tone: 'warm', eyebrow: 'Ẩm độ & Độ nở', eyebrowEn: 'Moisture & Expansion', title: '12%–15% · ~75L', desc: 'Độ ẩm bảo quản chống nấm mốc khi đóng container; khối 5kg ngâm nở ~75 lít.', descEn: 'Mold-safe shipping moisture for sea containers; 5kg block expands to ~75L.' }
  ];

  function standardCards(lang) {
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${STANDARDS.map((s) => `
          <div class="bg-white rounded-2xl p-6 border border-[#E5E0D5]">
            <div class="w-11 h-11 rounded-xl ${s.tone === 'leaf' ? 'bg-leaf-pale text-forest' : 'bg-terracotta-soft text-terracotta-dark'} flex items-center justify-center mb-4">
              <i data-lucide="${s.icon}" class="w-6 h-6"></i>
            </div>
            <div class="text-xs font-bold uppercase tracking-wider text-terracotta">${e(pick(s, 'eyebrow', lang))}</div>
            <h3 class="font-display font-bold text-xl text-forest mt-1">${s.title}</h3>
            <p class="text-xs text-[#526158] mt-2 leading-relaxed">${e(pick(s, 'desc', lang))}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function coaRow(label, limit, value, lang) {
    if (!value) return '';
    const passBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-leaf-pale text-forest text-xs font-bold"><i data-lucide="check" class="w-3.5 h-3.5"></i> ${L(lang, 'ĐẠT', 'PASS')}</span>`;
    return `
      <tr>
        <td class="py-3.5 px-4 font-semibold text-[#1C2520]">${e(label)}</td>
        <td class="py-3.5 px-4 text-[#526158]">${e(limit)}</td>
        <td class="py-3.5 px-4 font-extrabold text-forest">${e(value)}</td>
        <td class="py-3.5 px-4 text-right">${passBadge}</td>
      </tr>
    `;
  }

  function coaCertificate(lot, lang) {
    const t = (k) => window.MekongI18n.t(lang, k);
    return `
      <div id="coa-printable-sheet" class="max-w-4xl mx-auto rounded-2xl border-2 border-forest/20 bg-cream p-6 sm:p-8">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E5E0D5]">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-widest text-terracotta">${e(DATA.brand.englishName)}</div>
            <h3 class="font-display text-2xl font-bold text-forest mt-1">${L(lang, 'PHIẾU KIỂM ĐỊNH CHẤT LƯỢNG LÔ HÀNG (COA)', 'CERTIFICATE OF ANALYSIS (COA)')}</h3>
            <p class="text-xs text-[#526158] mt-1">${e(L(lang, DATA.brand.legalName + ' — Nhà máy Giao Long, Bến Tre', DATA.brand.englishName + ' — Giao Long Plant, Ben Tre'))}</p>
          </div>
          <div class="coa-stamp px-4 py-2 rounded-lg text-xs font-extrabold uppercase text-center self-start bg-leaf-pale/60">${e(pick(lot, 'status', lang))}</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-[#E5E0D5] text-xs">
          ${[
            [L(lang, 'Mã lô (Lot No.)', 'Lot Number'), lot.lotCode, 'font-mono font-extrabold text-base text-forest'],
            [L(lang, 'Ngày xuất xưởng', 'Release Date'), lot.productionDate, 'font-bold text-sm text-[#1C2520]'],
            [L(lang, 'Dòng sản phẩm', 'Product Line'), pick(lot, 'productName', lang), 'font-bold text-sm text-[#1C2520]'],
            [L(lang, 'Cỡ hạt / Quy cách', 'Grade / Spec'), lot.particleSize, 'font-bold text-sm text-terracotta-dark']
          ].map(([label, value, cls]) => `
            <div>
              <div class="text-[#526158]">${label}</div>
              <div class="${cls} mt-0.5">${e(value)}</div>
            </div>
          `).join('')}
        </div>

        <div class="mt-6 overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr class="bg-forest text-white">
                <th class="py-3 px-4 rounded-tl-xl font-semibold">${L(lang, 'Chỉ tiêu kiểm định đầu ra', 'Output Parameter')}</th>
                <th class="py-3 px-4 font-semibold">${L(lang, 'Ngưỡng tiêu chuẩn', 'Specification')}</th>
                <th class="py-3 px-4 font-semibold">${L(lang, 'Kết quả đo thực tế', 'Measured Result')}</th>
                <th class="py-3 px-4 rounded-tr-xl font-semibold text-right">${L(lang, 'Kết luận', 'Result')}</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-[#EFECE4]">
              ${coaRow(L(lang, 'Độ dẫn điện (EC)', 'Electrical Conductivity (EC)'), lot.ecLimit, lot.ecValue, lang)}
              ${coaRow(L(lang, 'Độ ẩm thành phẩm', 'Finished Moisture'), lot.moistureLimit, lot.moisture, lang)}
              ${coaRow(L(lang, 'Độ nở / Thể tích thực', 'Expansion / Actual Volume'), pick(lot, 'expansionLimit', lang), pick(lot, 'expansion', lang), lang)}
              ${lot.ph ? coaRow(L(lang, 'Độ pH giá thể', 'Substrate pH'), '5.8 – 6.5', lot.ph, lang) : ''}
            </tbody>
          </table>
        </div>

        <div class="mt-6 pt-5 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-2">
            ${lot.certifications.map((c) => `
              <span class="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#D8D1C4] text-forest">
                <i data-lucide="shield-check" class="w-3.5 h-3.5 text-terracotta"></i>${e(c)}
              </span>
            `).join('')}
          </div>
          <div class="text-right text-xs">
            <div class="text-[#526158]">${L(lang, 'Phụ trách kiểm định QA/QC', 'Verified by QA/QC')}</div>
            <div class="font-bold text-forest mt-0.5">${e(lot.inspector)}</div>
          </div>
        </div>
        <div class="no-print mt-5 flex justify-end">
          <button type="button" onclick="MekongApp.printCoa()"
            class="px-4 py-2.5 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold transition inline-flex items-center gap-2">
            <i data-lucide="printer" class="w-4 h-4 text-amber-300"></i>
            <span>${t('qual_print_coa')}</span>
          </button>
        </div>
      </div>
    `;
  }

  function notFound(query, lang) {
    return `
      <div class="text-center py-12 max-w-md mx-auto">
        <div class="w-14 h-14 rounded-2xl bg-amber-100 text-terracotta-dark flex items-center justify-center mx-auto mb-4">
          <i data-lucide="file-search" class="w-7 h-7"></i>
        </div>
        <h3 class="font-bold text-lg text-forest">${L(lang, `Không tìm thấy mã lô "${e(query)}"`, `Lot code "${e(query)}" not found`)}</h3>
        <p class="text-xs sm:text-sm text-[#526158] mt-2">${L(lang, `Vui lòng kiểm tra lại ký tự mã lô trên nhãn pallet hoặc liên hệ phòng Kinh doanh (${e(DATA.brand.email)}).`, `Please double-check the lot code printed on your pallet label or contact ${e(DATA.brand.email)}.`)}</p>
      </div>
    `;
  }

  window.MekongViews.quality = function (ui) {
    const lang = ui.customerLang || 'vi';
    const t = (k) => window.MekongI18n.t(lang, k);
    const lots = Store.getState().qcLots;
    const query = (ui.coaQuery || '').trim().toUpperCase();
    const lot = query ? lots.find((l) => l.lotCode.toUpperCase() === query) : null;

    return `
      <div class="view-animate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <div class="bg-botanical rounded-3xl p-8 sm:p-10 text-white">
          <div class="max-w-3xl">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
              <i data-lucide="award" class="w-4 h-4"></i><span>${t('qual_eyebrow')}</span>
            </span>
            <h1 class="font-display text-3xl sm:text-4xl font-bold mt-2">${t('qual_title')}</h1>
            <p class="text-sm sm:text-base text-emerald-100/90 mt-3 leading-relaxed">
              ${t('qual_desc')}
            </p>
          </div>
        </div>

        ${standardCards(lang)}

        <section class="bg-white rounded-3xl border border-[#E5E0D5] shadow-sm overflow-hidden">
          <div id="coa-controls-bar" class="p-6 sm:p-8 bg-cream-warm/70 border-b border-[#E5E0D5]">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 class="font-display text-2xl font-bold text-forest">${t('qual_lookup_title')}</h2>
                <p class="text-xs sm:text-sm text-[#526158] mt-1">${t('qual_lookup_sub')}</p>
              </div>
              <form onsubmit="MekongApp.handleCoaSearch(event)" class="flex gap-2 w-full lg:w-auto">
                <input id="coa-lot-input" type="text" value="${e(ui.coaQuery)}" placeholder="LOT-2026-12A"
                  class="flex-1 lg:w-64 px-4 py-3 rounded-xl border border-[#D8D1C4] bg-white text-sm font-mono font-semibold text-forest uppercase focus:outline-none focus:border-forest" />
                <button type="submit" class="px-5 py-3 rounded-xl bg-forest hover:bg-leaf text-white font-semibold text-sm transition inline-flex items-center gap-2 shrink-0">
                  <i data-lucide="search" class="w-4 h-4"></i><span>${t('qual_search_btn')}</span>
                </button>
              </form>
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-2">
              <span class="text-xs font-medium text-[#526158]">${t('qual_recent')}</span>
              ${lots.map((l) => `
                <button type="button" onclick="MekongApp.lookupLot('${e(l.lotCode)}')"
                  class="px-3 py-1 rounded-full text-xs font-mono font-semibold border transition ${
                    l.lotCode.toUpperCase() === query ? 'bg-forest text-white border-forest' : 'bg-white text-forest border-[#D8D1C4] hover:border-forest'
                  }">${e(l.lotCode)}</button>
              `).join('')}
            </div>
          </div>
          <div class="p-6 sm:p-8">${lot ? coaCertificate(lot, lang) : notFound(ui.coaQuery, lang)}</div>
        </section>
      </div>
    `;
  };
})();

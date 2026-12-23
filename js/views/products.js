/**
 * View: Sản phẩm & Modal chi tiết quy cách — Mekong Coco Chips
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const { escapeHTML: e, formatVND, formatNum, sectionHeading, specRows, L, pick } = window.MekongUI;
  const t = (lang, key) => window.MekongI18n.t(lang, key);

  function qcStrip(lang) {
    const items = [
      [t(lang, 'prod_qc_ec'), '&lt; 0.5 mS/cm', false],
      [t(lang, 'prod_qc_moist'), '12% – 15%', false],
      [t(lang, 'prod_qc_exp'), '~75L / 5kg', true]
    ];
    return `
      <div class="grid grid-cols-3 gap-2.5 bg-white p-3 rounded-2xl border border-[#E5E0D5] shrink-0">
        ${items.map(([label, value, warm]) => `
          <div class="px-3 py-1.5 rounded-xl ${warm ? 'bg-terracotta-soft/80' : 'bg-leaf-pale/70'} text-center">
            <div class="text-[11px] font-semibold ${warm ? 'text-terracotta-dark' : 'text-[#526158]'}">${label}</div>
            <div class="text-sm font-extrabold ${warm ? 'text-terracotta-dark' : 'text-forest'}">${value}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function containerCalculator(ui) {
    const lang = ui.customerLang || 'vi';
    const qty = Math.max(100, parseInt(ui.calcQty || 2000, 10) || 2000);
    const prodId = ui.calcProduct || 'block-lowec';
    const termId = ui.calcIncoterm || 'FOB';
    const basePrice = prodId === 'block-cabuf' ? 49000 : 40000;
    const term = DATA.incoterms.find((i) => i.id === termId) || DATA.incoterms[1];

    const pallets = Math.ceil(qty / 200);
    const cont20Pct = ((qty / 2000) * 100).toFixed(0);
    const cont40Pct = ((qty / 4400) * 100).toFixed(0);
    const expandedL = qty * 75;

    const rawSub = qty * basePrice;
    const discRate = rawSub >= 24000000 ? 0.08 : rawSub >= 5000000 ? 0.05 : 0;
    const surcharge = term.surchargePerBlock === null ? null : qty * term.surchargePerBlock;
    const estTotal = surcharge === null ? null : Math.round(rawSub * (1 - discRate)) + surcharge;

    return `
      <section class="mt-12 bg-white rounded-3xl border border-[#E5E0D5] shadow-sm overflow-hidden">
        <div class="p-6 sm:p-7 bg-botanical text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-amber-300">${t(lang, 'calc_eyebrow')}</span>
            <h2 class="font-display text-2xl font-bold mt-1">${t(lang, 'calc_title')}</h2>
            <p class="text-xs sm:text-sm text-emerald-100/85 mt-1 max-w-2xl">${t(lang, 'calc_desc')}</p>
          </div>
          <div class="flex flex-wrap gap-2 shrink-0">
            <button type="button" onclick="MekongApp.setCalcPreset(600)" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20">3 Pallet (600)</button>
            <button type="button" onclick="MekongApp.setCalcPreset(2000)" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20">Cont 20ft (2.000)</button>
            <button type="button" onclick="MekongApp.setCalcPreset(4400)" class="px-3 py-1.5 rounded-lg bg-terracotta hover:bg-terracotta-dark text-xs font-bold">Cont 40HC (4.400)</button>
          </div>
        </div>

        <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-5 space-y-4">
            <div>
              <label class="block text-xs font-bold text-forest mb-1.5">${t(lang, 'calc_product_label')}</label>
              <select onchange="MekongApp.setCalcField('calcProduct', this.value)"
                class="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D1C4] bg-cream text-sm font-semibold text-forest">
                <option value="block-lowec" ${prodId === 'block-lowec' ? 'selected' : ''}>Khối nén 5kg Washed Low EC (40.000₫)</option>
                <option value="block-cabuf" ${prodId === 'block-cabuf' ? 'selected' : ''}>Khối nén 5kg Ca-Buffered (49.000₫)</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-forest mb-1.5">${t(lang, 'calc_input_label')}</label>
                <input type="number" min="100" max="20000" step="100" value="${qty}"
                  onchange="MekongApp.setCalcField('calcQty', this.value)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D1C4] bg-cream text-sm font-extrabold text-forest" />
              </div>
              <div>
                <label class="block text-xs font-bold text-forest mb-1.5">${t(lang, 'calc_incoterm_label')}</label>
                <select onchange="MekongApp.setCalcField('calcIncoterm', this.value)"
                  class="w-full px-3 py-2.5 rounded-xl border border-[#D8D1C4] bg-cream text-xs sm:text-sm font-semibold text-forest">
                  ${DATA.incoterms.map((i) => `<option value="${i.id}" ${i.id === termId ? 'selected' : ''}>${e(lang === 'en' ? i.labelEn : i.label)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="text-xs text-[#526158] bg-cream-warm/80 rounded-xl p-3 border border-[#E5E0D5]">
              <strong class="text-forest">${e(term.id)}:</strong> ${e(lang === 'en' ? term.noteEn : term.noteVi)}
            </div>
          </div>

          <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="rounded-2xl p-4 bg-leaf-pale/60 border border-[#CFE3D6]">
              <div class="text-[11px] font-semibold text-[#526158]">${t(lang, 'calc_out_pallets')}</div>
              <div class="text-2xl font-extrabold text-forest mt-1">${formatNum(pallets, lang)}</div>
              <div class="text-[11px] text-[#526158] mt-0.5">${formatNum(qty * 5, lang)} ${L(lang, 'kg tịnh', 'kg net')}</div>
            </div>
            <div class="rounded-2xl p-4 bg-leaf-pale/60 border border-[#CFE3D6]">
              <div class="text-[11px] font-semibold text-[#526158]">${t(lang, 'calc_out_cont')}</div>
              <div class="text-lg font-extrabold text-forest mt-1">${cont20Pct}% / 20ft</div>
              <div class="text-[11px] text-[#526158] mt-0.5">${cont40Pct}% / 40HC</div>
            </div>
            <div class="rounded-2xl p-4 bg-cream-warm border border-[#E5E0D5]">
              <div class="text-[11px] font-semibold text-[#526158]">${t(lang, 'calc_out_volume')}</div>
              <div class="text-lg font-extrabold text-forest mt-1">${formatNum(expandedL / 1000, lang)} m³</div>
              <div class="text-[11px] text-[#526158] mt-0.5">${formatNum(expandedL, lang)} L</div>
            </div>
            <div class="rounded-2xl p-4 bg-terracotta-soft border border-amber-300">
              <div class="text-[11px] font-semibold text-terracotta-dark">${t(lang, 'calc_out_price')} (${e(term.id)})</div>
              <div class="text-lg font-extrabold text-terracotta-dark mt-1">${estTotal === null ? (lang === 'en' ? 'Custom Quote' : 'Liên hệ báo giá') : formatVND(estTotal)}</div>
              <div class="text-[11px] text-terracotta-dark/85 mt-0.5">${t(lang, 'calc_tier_applied')}: -${Math.round(discRate * 100)}%</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function categoryFilter(active, lang) {
    return `
      <div class="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#E5E0D5]">
        ${DATA.categories.map((c) => `
          <button type="button" onclick="MekongApp.setProductCategory('${c.id}')"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
              active === c.id
                ? 'bg-forest text-white border-forest shadow-sm'
                : 'bg-white text-[#43534A] border-[#E5E0D5] hover:border-leaf hover:text-forest'
            }">
            <i data-lucide="${c.icon}" class="w-4 h-4"></i>
            <span>${e(pick(c, 'name', lang))}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function stockBadge(stock, lang) {
    if (stock <= 0) return `<span class="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700">${t(lang, 'prod_out')}</span>`;
    const cls = stock > 20 ? 'bg-white/95 text-forest border border-[#E5E0D5]' : 'bg-amber-100 text-amber-900 border border-amber-300';
    return `<span class="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full ${cls}">${t(lang, 'prod_stock')}: ${formatNum(stock, lang)}</span>`;
  }

  function optionPicker(p, selected, lang) {
    const current = p.options.find((o) => o.id === selected) || p.options[0];
    if (p.options.length === 1) {
      return `
        <div class="mt-4 pt-3.5 border-t border-[#F0ECE3]">
          <div class="text-xs font-semibold text-forest mb-2">${e(pick(p, 'optionLabel', lang))}:</div>
          <div class="py-1.5 px-3 rounded-lg border border-forest/25 bg-leaf-pale/50 text-xs font-semibold text-forest text-center">
            ${e(pick(current, 'label', lang))}
          </div>
        </div>
      `;
    }
    return `
      <div class="mt-4 pt-3.5 border-t border-[#F0ECE3]">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-forest">${e(pick(p, 'optionLabel', lang))}:</span>
          <span class="text-[11px] text-[#526158]">${e(pick(current, 'label', lang))}</span>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          ${p.options.map((o) => `
            <button type="button" onclick="MekongApp.selectProductSize('${p.id}', '${o.id}')"
              class="size-pill py-1.5 px-2 rounded-lg border text-xs font-semibold ${
                o.id === current.id ? 'selected' : 'bg-cream text-[#43534A] border-[#E5E0D5] hover:border-leaf'
              }">${e(pick(o, 'label', lang))}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function productCard(p, ui) {
    const lang = ui.customerLang || 'vi';
    const stock = Store.getStock(p.id);
    const out = stock <= 0;
    const selectedOpt = ui.selectedSizes[p.id] || p.defaultOption;
    const unitPrice = (p.priceBySize && p.priceBySize[selectedOpt]) ?? p.price;
    const pName = pick(p, 'name', lang);
    const pUnit = pick(p, 'unit', lang);
    const pHighlight = pick(p, 'highlight', lang);
    return `
      <article class="eco-card bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden flex flex-col">
        <div class="relative bg-white p-4 border-b border-[#F0ECE3]">
          <img src="${p.image}" alt="${e(pName)}" onclick="MekongApp.openProductModal('${p.id}')"
            class="w-full h-52 object-contain rounded-xl cursor-pointer hover:scale-[1.03] transition duration-300" />
          <span class="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-forest text-white">${e(pick(p, 'badge', lang))}</span>
          ${stockBadge(stock, lang)}
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#526158] mb-1">
              <span>${e(pick(p, 'categoryLabel', lang))}</span>
              <span class="font-mono text-[#76857C]">${e(p.sku)}</span>
            </div>
            <h2 onclick="MekongApp.openProductModal('${p.id}')"
              class="font-display font-bold text-xl text-forest hover:text-terracotta cursor-pointer transition">${e(pName)}</h2>
            <p class="text-xs sm:text-sm text-[#526158] mt-2 leading-relaxed">${e(pick(p, 'shortDesc', lang))}</p>

            <div class="flex flex-wrap gap-1.5 mt-3">
              <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-leaf-pale/80 text-forest">EC &lt; 0.5 mS/cm</span>
              <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-cream-warm text-[#43534A]">${L(lang, 'Ẩm 12%–15%', 'Moisture 12%–15%')}</span>
              ${pHighlight ? `<span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-terracotta-soft text-terracotta-dark">${e(pHighlight)}</span>` : ''}
            </div>

            ${optionPicker(p, ui.selectedSizes[p.id], lang)}
          </div>

          <div class="mt-5 pt-4 border-t border-[#F0ECE3]">
            <div class="mb-3.5">
              <span class="text-2xl font-extrabold text-forest">${formatVND(unitPrice, lang)}</span>
              <span class="text-xs font-medium text-[#526158]"> / ${e(pUnit)}</span>
            </div>
            <div class="grid grid-cols-12 gap-2">
              <button type="button" onclick="MekongApp.openProductModal('${p.id}')"
                class="col-span-5 py-2.5 px-3 rounded-xl border border-[#D8D1C4] bg-cream hover:bg-cream-warm text-forest font-semibold text-xs transition inline-flex items-center justify-center gap-1.5">
                <i data-lucide="info" class="w-3.5 h-3.5"></i><span>${t(lang, 'prod_spec_btn')}</span>
              </button>
              <button type="button" ${out ? 'disabled' : ''} onclick="MekongApp.quickAddToCart('${p.id}')"
                class="col-span-7 py-2.5 px-3 rounded-xl ${out ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-forest hover:bg-leaf text-white'} font-semibold text-xs transition inline-flex items-center justify-center gap-1.5">
                <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i><span>${out ? t(lang, 'prod_out') : t(lang, 'prod_add_btn')}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  window.MekongViews.products = function (ui) {
    const lang = ui.customerLang || 'vi';
    const list = ui.productCategory === 'all'
      ? DATA.products
      : DATA.products.filter((p) => p.categories.includes(ui.productCategory));

    return `
      <div class="view-animate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          ${sectionHeading({
            eyebrow: t(lang, 'prod_eyebrow'),
            title: t(lang, 'prod_title'),
            desc: t(lang, 'prod_desc'),
            h1: true
          })}
          ${qcStrip(lang)}
        </div>
        ${categoryFilter(ui.productCategory, lang)}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          ${list.map((p) => productCard(p, ui)).join('')}
        </div>
        ${containerCalculator(ui)}
      </div>
    `;
  };

  window.MekongViews.productModal = function (p, ui) {
    const lang = ui.customerLang || 'vi';
    const stock = Store.getStock(p.id);
    const selected = ui.selectedSizes[p.id] || p.defaultOption;
    const unitPrice = (p.priceBySize && p.priceBySize[selected]) ?? p.price;
    const sp = lang === 'en' && p.specsEn ? p.specsEn : p.specs;
    const guide = lang === 'en' && p.soakingGuideEn ? p.soakingGuideEn : p.soakingGuide;
    const crops = lang === 'en' && p.suitableCropsEn ? p.suitableCropsEn : p.suitableCrops;
    const pName = pick(p, 'name', lang);
    const pUnit = pick(p, 'unit', lang);

    return `
      <div class="sticky top-0 z-10 bg-cream/95 backdrop-blur px-6 py-4 border-b border-[#E5E0D5] flex items-center justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-terracotta">${e(p.sku)} · ${e(pick(p, 'categoryLabel', lang))}</span>
          <h3 class="font-display font-bold text-xl text-forest">${e(pName)}</h3>
        </div>
        <button type="button" onclick="MekongApp.closeProductModal()" class="p-2 rounded-xl hover:bg-cream-warm text-[#526158]">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="p-6 space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div class="md:col-span-5 bg-white rounded-2xl p-4 border border-[#E5E0D5]">
            <div class="bg-white rounded-xl p-3 flex items-center justify-center">
              <img src="${p.image}" alt="${e(pName)}" class="w-full h-56 sm:h-64 object-contain" />
            </div>
            <div class="mt-3 pt-3 border-t border-[#F0ECE3] flex items-center justify-between text-xs">
              <span class="text-[#526158]">${L(lang, 'Tồn kho sẵn có:', 'Available stock:')}</span>
              <strong class="text-forest">${formatNum(stock, lang)} ${e(pUnit)}</strong>
            </div>
          </div>

          <div class="md:col-span-7 space-y-4">
            <div>
              <div class="flex items-baseline gap-2">
                <span class="text-3xl font-extrabold text-forest">${formatVND(unitPrice, lang)}</span>
                <span class="text-sm text-[#526158]">/ ${e(pUnit)}</span>
              </div>
              <div class="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-dark">
                <i data-lucide="badge-percent" class="w-3.5 h-3.5"></i>
                <span>${L(lang, 'Giảm 5% từ 5.000.000₫ · Giảm 8% từ 3 pallet (≥24.000.000₫)', '5% off from 5M VND · 8% off from 3 pallets (≥24M VND)')}</span>
              </div>
            </div>
            <p class="text-sm text-[#43534A] leading-relaxed">${e(pick(p, 'shortDesc', lang))}</p>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-forest mb-2">${L(lang, 'Quy cách đóng gói & xếp tải', 'Packaging & Container Load')}</h4>
              <div class="bg-white rounded-xl border border-[#E5E0D5] divide-y divide-[#F0ECE3] text-xs">
                ${specRows([
                  [pick(p, 'optionLabel', lang), p.options.map((o) => pick(o, 'label', lang)).join(' · ')],
                  [L(lang, 'Kích thước kiện', 'Dimensions'), sp.dimensions],
                  [L(lang, 'Bao bì', 'Packaging'), sp.packaging],
                  [L(lang, 'Đóng Pallet / Container', 'Pallet / Container'), sp.containerLoad]
                ])}
              </div>
            </div>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-forest mb-2">${L(lang, 'Chỉ số kiểm định chất lượng đầu ra', 'Output Quality Specifications')}</h4>
              <div class="bg-white rounded-xl border border-[#E5E0D5] divide-y divide-[#F0ECE3] text-xs">
                ${specRows([
                  [L(lang, 'Độ dẫn điện (EC)', 'Electrical Conductivity (EC)'), sp.ec],
                  [L(lang, 'Độ ẩm xuất xưởng', 'Factory Moisture'), sp.moisture],
                  [L(lang, 'Độ nở / Thể tích', 'Expansion / Volume'), sp.expansion, true]
                ])}
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl p-5 border border-[#E5E0D5]">
            <h4 class="font-bold text-sm text-forest flex items-center gap-2 mb-3">
              <i data-lucide="droplets" class="w-4 h-4 text-leaf"></i><span>${L(lang, 'Hướng dẫn sử dụng', 'Usage Guide')}</span>
            </h4>
            <ul class="space-y-1.5 text-xs text-[#43534A] list-disc list-inside leading-relaxed">
              ${guide.map((line) => `<li>${e(line)}</li>`).join('')}
            </ul>
          </div>

          <div class="bg-leaf-pale/60 rounded-2xl p-5 border border-[#CFE3D6]">
            <h4 class="font-bold text-sm text-forest flex items-center gap-2 mb-3">
              <i data-lucide="sprout" class="w-4 h-4 text-terracotta"></i><span>${L(lang, 'Cây trồng & mục đích phù hợp', 'Suitable Crops & Uses')}</span>
            </h4>
            <div class="flex flex-wrap gap-1.5 mb-3">
              ${crops.map((c) => `<span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-[#CFE3D6] text-forest">${e(c)}</span>`).join('')}
            </div>
            <p class="text-xs font-medium text-[#303E36]">${e(L(lang, DATA.oemNote, DATA.oemNoteEn))}.</p>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-[#E5E0D5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <div>
              <label class="block text-[11px] font-semibold text-[#526158] mb-1">${e(pick(p, 'optionLabel', lang))}</label>
              <select id="modal-size-select" onchange="MekongApp.selectProductSize('${p.id}', this.value, true)" class="px-3 py-2 rounded-xl border border-[#D8D1C4] bg-cream text-xs font-semibold text-forest">
                ${p.options.map((o) => {
                  const optPrice = (p.priceBySize && p.priceBySize[o.id]) ?? p.price;
                  const priceHint = p.priceBySize ? ` — ${formatVND(optPrice, lang)}` : '';
                  return `<option value="${o.id}" ${o.id === selected ? 'selected' : ''}>${e(pick(o, 'label', lang))}${priceHint}</option>`;
                }).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-[#526158] mb-1">${L(lang, 'Số lượng', 'Quantity')} (${e(pUnit)})</label>
              <input id="modal-qty-input" type="number" min="1" max="${Math.max(1, stock)}" value="1"
                class="w-24 px-3 py-2 rounded-xl border border-[#D8D1C4] bg-cream text-xs font-bold text-forest" />
            </div>
          </div>
          <button type="button" onclick="MekongApp.addFromProductModal('${p.id}')" ${stock <= 0 ? 'disabled' : ''}
            class="px-6 py-3 rounded-xl bg-forest hover:bg-leaf text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2">
            <i data-lucide="shopping-bag" class="w-4 h-4"></i><span>${t(lang, 'prod_add_btn')}</span>
          </button>
        </div>
      </div>
    `;
  };
})();

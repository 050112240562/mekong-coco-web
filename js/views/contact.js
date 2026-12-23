/**
 * View: Liên hệ & Nhà máy — Mekong Coco Chips
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const { escapeHTML: e, sectionHeading, inputClass, L, pick } = window.MekongUI;

  function infoList(items, iconCls) {
    return `
      <ul class="space-y-2.5 text-sm">
        ${items.map(([icon, text]) => `
          <li class="flex items-start gap-2.5">
            <i data-lucide="${icon}" class="w-4 h-4 ${iconCls} mt-0.5 shrink-0"></i>
            <span>${e(text)}</span>
          </li>
        `).join('')}
      </ul>
    `;
  }

  function locationCards(lang) {
    const t = (k) => window.MekongI18n.t(lang, k);
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E0D5] flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-2xl bg-leaf-pale text-forest flex items-center justify-center"><i data-lucide="building-2" class="w-6 h-6"></i></div>
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-terracotta">${t('cont_office_tag')}</span>
                <h2 class="font-display font-bold text-xl text-forest">${t('cont_office_title')}</h2>
              </div>
            </div>
            <p class="text-xs font-bold text-forest mb-1">${e(L(lang, DATA.brand.legalName, DATA.brand.englishName))}</p>
            <p class="text-xs text-[#526158] mb-4">${e(L(lang, DATA.brand.englishName, DATA.brand.legalName))}</p>
            <div class="text-[#303E36]">
              ${infoList([
                ['map-pin', pick(DATA.brand, 'officeAddress', lang)],
                ['phone', DATA.brand.hotline],
                ['mail', DATA.brand.email]
              ], 'text-terracotta')}
            </div>
          </div>
          <div class="mt-6 pt-4 border-t border-[#F0ECE3] text-xs text-[#526158]">${L(lang, 'Thời gian làm việc: Thứ 2 – Thứ 7 (08:00 – 17:30)', 'Business hours: Mon – Sat (08:00 – 17:30 GMT+7)')}</div>
        </div>

        <div class="bg-botanical text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-md">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-2xl bg-white/15 text-amber-300 flex items-center justify-center"><i data-lucide="factory" class="w-6 h-6"></i></div>
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-300">${t('cont_factory_tag')}</span>
                <h2 class="font-display font-bold text-xl">${t('cont_factory_title')}</h2>
              </div>
            </div>
            <p class="text-sm text-emerald-100/90 leading-relaxed mb-4">${L(lang, 'Đặt tại Cụm Công nghiệp Giao Long, huyện Châu Thành, Bến Tre — thuận tiện thu mua vỏ dừa nguyên liệu và vận tải container theo Quốc lộ 60 về cảng Cát Lái.', 'Located in Giao Long Industrial Cluster, Chau Thanh, Ben Tre — direct raw husk sourcing and highway trucking straight to Cat Lai Port.')}</p>
            <div class="text-emerald-50">
              ${infoList([
                ['map-pin', pick(DATA.brand, 'factoryAddress', lang)],
                ['package-check', L(lang, 'Dây chuyền cắt sàng 3 cỡ, bể rửa khử muối, máy ép khối 5kg & đóng pallet', '3-grade cutting & screening, desalting wash tanks, 5kg block presses & palletizing')],
                ['ship', L(lang, 'Sân bãi và cầu dẫn đóng trực tiếp Container 20ft / 40HC tại xưởng', 'On-site loading dock for 20ft & 40HC export containers')]
              ], 'text-amber-300')}
            </div>
          </div>
          <div class="mt-6 pt-4 border-t border-white/15 text-xs text-emerald-200">${L(lang, 'Đón khách hàng & đối tác tham quan xưởng theo lịch hẹn trước', 'Factory tours available for partners by appointment')}</div>
        </div>
      </div>
    `;
  }

  function departments(lang) {
    const t = (k) => window.MekongI18n.t(lang, k);
    return `
      <section>
        <div class="mb-6">${sectionHeading({ eyebrow: t('cont_dept_eyebrow'), title: t('cont_dept_title') })}</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${DATA.departments.map((d, i) => `
            <div class="bg-white rounded-2xl p-6 border border-[#E5E0D5] flex flex-col justify-between">
              <div>
                <div class="w-11 h-11 rounded-xl ${i === 1 ? 'bg-terracotta-soft text-terracotta-dark' : 'bg-leaf-pale text-forest'} flex items-center justify-center mb-4">
                  <i data-lucide="${d.icon}" class="w-5 h-5"></i>
                </div>
                <h3 class="font-bold text-base text-forest">${e(pick(d, 'name', lang))}</h3>
                <div class="text-xs font-semibold text-terracotta-dark mt-1">${e(pick(d, 'lead', lang))}</div>
                <p class="text-xs text-[#526158] mt-3 leading-relaxed">${e(pick(d, 'scope', lang))}</p>
              </div>
              <div class="mt-5 pt-4 border-t border-[#F0ECE3] space-y-1.5 text-xs text-[#303E36]">
                <div class="flex items-center gap-2"><i data-lucide="mail" class="w-3.5 h-3.5 text-leaf"></i><span>${e(d.email)}</span></div>
                <div class="flex items-center gap-2"><i data-lucide="phone" class="w-3.5 h-3.5 text-leaf"></i><span>${e(d.phone)}</span></div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function field(label, control, wide = false) {
    return `
      <div class="${wide ? 'sm:col-span-2' : ''}">
        <label class="block text-xs font-semibold text-forest mb-1.5">${label}</label>
        ${control}
      </div>
    `;
  }

  function select(name, options) {
    return `<select name="${name}" class="${inputClass} text-forest font-medium">${options.map((o) => `<option value="${e(o)}">${e(o)}</option>`).join('')}</select>`;
  }

  function sentRequests(list, lang) {
    if (list.length === 0) return '';
    return `
      <div class="pt-2">
        <div class="text-xs font-bold text-forest mb-2">${L(lang, `Yêu cầu báo giá đã tiếp nhận (${list.length})`, `Submitted RFQs (${list.length})`)}</div>
        <div class="space-y-2 max-h-44 overflow-y-auto pr-1">
          ${list.slice(0, 3).map((r) => `
            <div class="p-3 rounded-xl bg-leaf-pale/60 border border-[#CFE3D6] text-xs">
              <div class="flex items-center justify-between font-bold text-forest">
                <span>${e(r.id)}</span><span class="text-[11px] font-normal text-[#526158]">${e(r.createdAt)}</span>
              </div>
              <div class="text-[#303E36] mt-0.5">${e(r.company)} · ${e(r.volume)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function rfqSection(lang) {
    const t = (k) => window.MekongI18n.t(lang, k);
    const rfqs = Store.getState().rfqRequests;
    return `
      <section class="bg-white rounded-3xl border border-[#E5E0D5] p-6 sm:p-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-5 space-y-4">
            ${sectionHeading({
              eyebrow: t('cont_rfq_eyebrow'),
              title: t('cont_rfq_title'),
              desc: L(lang, 'Gửi thông tin sản lượng, dòng sản phẩm (Washed Low EC / Ca-Buffered) và điều kiện giao hàng. Phòng Kinh doanh phản hồi báo giá trong vòng 4 giờ làm việc.', 'Share your volume, grade (Washed Low EC / Ca-Buffered), and Incoterms (EXW / FOB / CIF). Our Sales Desk replies within 4 business hours.')
            })}
            <div class="bg-cream-warm rounded-2xl p-4 border border-[#E5E0D5] space-y-1.5 text-xs">
              <div class="font-bold text-forest flex items-center gap-2"><i data-lucide="file-check-2" class="w-4 h-4 text-leaf"></i><span>${L(lang, 'Bộ chứng từ xuất khẩu đầy đủ', 'Complete Export Documentation')}</span></div>
              <p class="text-[#526158] leading-relaxed">${L(lang, 'Phiếu COA theo mã lô, Chứng nhận xuất xứ (C/O), Kiểm dịch thực vật (Phytosanitary) và chứng thư hun trùng pallet ISPM-15.', 'Batch COA report, Certificate of Origin (C/O), Phytosanitary Certificate, and ISPM-15 pallet treatment certificate.')}</p>
            </div>
            ${sentRequests(rfqs, lang)}
          </div>

          <div class="lg:col-span-7">
            <form onsubmit="MekongApp.handleRfqSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${field(L(lang, 'Tên doanh nghiệp / Trang trại *', 'Company / Farm Name *'), `<input name="company" required type="text" class="${inputClass}" />`)}
              ${field(L(lang, 'Người liên hệ *', 'Contact Person *'), `<input name="contactName" required type="text" class="${inputClass}" />`)}
              ${field(L(lang, 'Số điện thoại / Zalo *', 'Phone / WhatsApp *'), `<input name="phone" required type="tel" class="${inputClass}" />`)}
              ${field(L(lang, 'Email nhận báo giá *', 'Business Email *'), `<input name="email" required type="email" class="${inputClass}" />`)}
              ${field(L(lang, 'Quy mô đơn hàng', 'Order Volume'), select('volume', [
                'Container 40HC (20–22 pallets / ~4,400 blocks)',
                'Container 20ft (~10 pallets / 2,000 blocks)',
                L(lang, 'Đơn sỉ đại lý nội địa (1–5 pallet)', 'Domestic Wholesale (1–5 pallets)'),
                L(lang, 'Đóng bao thương hiệu riêng (OEM)', 'OEM Private Label Packaging')
              ]))}
              ${field(L(lang, 'Dòng sản phẩm quan tâm', 'Product Line'), select('productLine', DATA.products.map((p) => `${pick(p, 'name', lang)} (${p.sku})`)))}
              ${field(L(lang, 'Yêu cầu chi tiết (cỡ hạt, tỷ lệ phối trộn OEM, cảng đích)', 'Details (chip size, OEM specs, destination port)'), `<textarea name="notes" rows="3" class="${inputClass}"></textarea>`, true)}
              <div class="sm:col-span-2 flex items-center justify-between gap-4 pt-1">
                <span class="text-xs text-[#526158]">${L(lang, 'Chuyển trực tiếp về sales@mekongcoco.vn', 'Routed directly to sales@mekongcoco.vn')}</span>
                <button type="submit" class="px-6 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-sm transition inline-flex items-center gap-2 shrink-0">
                  <i data-lucide="send" class="w-4 h-4"></i><span>${t('cont_rfq_send')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  window.MekongViews.contact = function (ui) {
    const lang = (ui && ui.customerLang) || 'vi';
    const t = (k) => window.MekongI18n.t(lang, k);
    return `
      <div class="view-animate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        ${sectionHeading({
          eyebrow: t('cont_eyebrow'),
          title: t('cont_title'),
          desc: `${e(DATA.brand.legalName)} (${e(DATA.brand.englishName)})`,
          h1: true
        })}
        ${locationCards(lang)}
        <section class="bg-cream-warm rounded-3xl border border-[#D8D1C4] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta mb-1">
              <i data-lucide="box" class="w-4 h-4"></i><span>3D Interactive Layout</span>
            </div>
            <h2 class="font-display text-2xl font-bold text-forest">${t('cont_tour_3d_title')}</h2>
            <p class="text-sm text-[#43534A] mt-1.5 leading-relaxed">${t('cont_tour_3d_desc')}</p>
          </div>
          <a href="${DATA.factory3dUrl}" target="_blank" rel="noopener"
            class="px-6 py-3.5 rounded-xl bg-forest hover:bg-leaf text-white font-bold text-sm shadow-md transition inline-flex items-center gap-2 shrink-0">
            <i data-lucide="external-link" class="w-4 h-4 text-amber-300"></i>
            <span>${t('cont_tour_3d_btn')}</span>
          </a>
        </section>
        ${departments(lang)}
        ${rfqSection(lang)}
      </div>
    `;
  };
})();

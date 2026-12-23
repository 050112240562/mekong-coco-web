/**
 * View: Cổng Nội Bộ Mekong Coco ERP — Khung điều hướng 4 Tab, Xuất kho/Hòa vốn & Tiến độ Lô
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const { escapeHTML: e, formatVND, formatNum, langToggle, L, pick } = window.MekongUI;
  const t = (ui, key) => window.MekongI18n.t(ui.staffLang || 'vi', key);

  const selectCls = 'px-3 py-2 rounded-xl border border-[#D8D1C4] bg-cream text-xs font-semibold text-forest';

  function shell(ui, body) {
    const state = Store.getState();
    const pending = state.orders.filter((o) => o.status === 'paid_pending_dispatch').length;
    const activeBatches = (state.batches || []).filter((b) => !b.stocked).length;

    const tab = (id, icon, label, badge = '') => `
      <button type="button" onclick="MekongApp.setStaffTab('${id}')"
        class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition inline-flex items-center gap-2 ${
          ui.staffTab === id ? 'bg-white text-forest shadow-sm' : 'bg-white/10 text-emerald-100 hover:bg-white/20'
        }">
        <i data-lucide="${icon}" class="w-4 h-4"></i><span>${label}</span>${badge}
      </button>
    `;

    return `
      <header class="bg-forest-dark text-white border-b border-white/10 sticky top-0 z-30 shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-display font-bold text-lg">Mekong Coco ERP</span>
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500 text-forest-dark">${t(ui, 'erp_badge')}</span>
              </div>
              <div class="text-[11px] text-emerald-200/80">${e(DATA.brand.legalName)} — Bến Tre</div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${langToggle(ui.staffLang || 'vi', "MekongApp.setStaffLang('{lang}')")}
            <a href="${DATA.factory3dUrl}" target="_blank" rel="noopener"
              class="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-300/30 text-xs font-semibold text-emerald-100 transition inline-flex items-center gap-1.5">
              <i data-lucide="box" class="w-3.5 h-3.5 text-amber-300"></i><span>${t(ui, 'erp_tour_3d')}</span>
            </a>
            <button type="button" onclick="MekongApp.resetData()"
              class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-emerald-100 transition inline-flex items-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i><span>${t(ui, 'erp_reset')}</span>
            </button>
            <button type="button" onclick="MekongApp.exitStaffPortal()"
              class="px-4 py-2 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold transition inline-flex items-center gap-1.5">
              <i data-lucide="log-out" class="w-3.5 h-3.5"></i><span>${t(ui, 'erp_exit')}</span>
            </button>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2 pb-3">
          ${tab('dispatch', 'trending-up', t(ui, 'erp_tab_dispatch'), pending > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] bg-terracotta text-white">${pending}</span>` : '')}
          ${tab('production', 'workflow', `${t(ui, 'erp_tab_production')} (${activeBatches})`)}
          ${tab('tech', 'cpu', t(ui, 'erp_tab_tech'))}
          ${tab('hr', 'users', t(ui, 'erp_tab_hr'))}
        </div>
      </header>
      <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">${body}</div>
    `;
  }

  function kpiCard(label, value, note, valueCls = 'text-white') {
    return `
      <div class="bg-white/10 rounded-2xl p-4 border border-white/15">
        <div class="text-xs text-emerald-200">${label}</div>
        <div class="text-2xl font-extrabold ${valueCls} mt-1">${value}</div>
        <div class="text-[11px] text-emerald-200/80 mt-1">${note}</div>
      </div>
    `;
  }

  function bepPanel(ui, state, pendingCount, dispatchedCount) {
    const lang = ui.staffLang || 'vi';
    const INTERNAL = window.MEKONG_INTERNAL;
    const cfg = INTERNAL.breakEvenConfig;
    const revenue = state.monthlyRevenue || 0;
    const target = cfg.monthlyTargetRevenue;
    const pctText = ((revenue / target) * 100).toFixed(1);
    const reached = revenue >= target;
    const gap = reached ? Math.round((revenue - target) * cfg.contributionMarginRatio) : target - revenue;

    return `
      <div class="p-6 sm:p-8 bg-botanical text-white">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <i data-lucide="bar-chart-3" class="w-4 h-4"></i><span>${L(lang, 'Kiểm soát doanh thu & chi phí cố định tháng', 'Monthly Revenue & Fixed Cost Control')}</span>
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold mt-1">${t(ui, 'erp_bep_title')}</h2>
          </div>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-extrabold ${
            reached ? 'bg-emerald-400 text-forest-dark shadow-lg' : 'bg-amber-400/20 text-amber-200 border border-amber-300/40'
          }">
            <i data-lucide="${reached ? 'trophy' : 'target'}" class="w-4 h-4"></i>
            <span>${reached ? L(lang, 'ĐÃ VƯỢT ĐIỂM HÒA VỐN THÁNG', 'MONTHLY BREAK-EVEN EXCEEDED') : L(lang, `ĐẠT ${pctText}% ĐIỂM HÒA VỐN`, `${pctText}% OF BREAK-EVEN`)}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          ${kpiCard(t(ui, 'erp_bep_rev_cur'), formatVND(revenue), L(lang, 'Cộng dồn tự động khi xuất kho', 'Auto-updated on order dispatch'))}
          ${kpiCard(t(ui, 'erp_bep_target'), formatVND(target), `${L(lang, 'Định phí', 'Fixed Cost')} ${formatVND(cfg.monthlyFixedCost)} ÷ ${(cfg.contributionMarginRatio * 100).toFixed(0)}%`, 'text-amber-300')}
          ${kpiCard(reached ? t(ui, 'erp_bep_gap_over') : t(ui, 'erp_bep_gap_lack'), `${reached ? '+' : ''}${formatVND(gap)}`, reached ? L(lang, 'Tính theo tỷ lệ số dư đảm phí 40%', 'At 40% contribution margin') : L(lang, 'Theo các đơn đã xác nhận xuất kho', 'Based on dispatched revenue'), reached ? 'text-emerald-300' : 'text-white')}
          ${kpiCard(t(ui, 'erp_bep_pending'), `${pendingCount} ${L(lang, 'đơn', 'orders')}`, `${L(lang, 'Đã xuất trong kỳ:', 'Dispatched MTD:')} ${dispatchedCount}`)}
        </div>

        <div class="mt-6">
          <div class="flex items-center justify-between text-xs font-semibold mb-2">
            <span class="text-emerald-100">${L(lang, 'Tiến độ hoàn thành điểm hòa vốn tháng', 'Monthly Break-even Progress')}</span>
            <span class="text-amber-300 font-bold text-sm">${pctText}%</span>
          </div>
          <div class="w-full h-4 rounded-full bg-forest-dark/70 border border-white/15 overflow-hidden p-0.5">
            <div class="bep-bar h-full rounded-full ${reached ? 'bg-gradient-to-r from-emerald-400 to-amber-300' : 'bg-gradient-to-r from-amber-500 to-amber-300'}" style="width:${Math.min(100, (revenue / target) * 100)}%"></div>
          </div>
        </div>
      </div>
    `;
  }

  function inventoryStrip(ui) {
    const lang = ui.staffLang || 'vi';
    return `
      <div class="p-5 sm:p-6 bg-[#FAFBF9]">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-2">
            <i data-lucide="warehouse" class="w-4 h-4 text-terracotta"></i><span>${t(ui, 'erp_inv_title')}</span>
          </h3>
          <button type="button" onclick="MekongApp.setStaffTab('production')" class="text-xs font-semibold text-leaf hover:text-terracotta">${L(lang, '+ Nhập thành phẩm từ dây chuyền', '+ Stock-in from production')}</button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          ${DATA.products.map((p) => {
            const qty = Store.getStock(p.id);
            const low = qty < (p.id === 'pallet-200' ? 5 : 100);
            return `
              <div class="bg-white rounded-xl p-3.5 border ${low ? 'border-amber-300 bg-amber-50/40' : 'border-[#E5E0D5]'}">
                <div class="text-[11px] font-semibold text-[#526158] truncate">${e(pick(p, 'name', lang))}</div>
                <div class="flex items-baseline justify-between mt-1.5">
                  <span class="text-xl font-extrabold ${low ? 'text-terracotta-dark' : 'text-forest'}">${qty.toLocaleString('vi-VN')}</span>
                  <span class="text-[11px] text-[#526158]">${e(pick(p, 'unit', lang))}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function pendingOrderCard(o) {
    return `
      <div class="bg-white rounded-2xl border-2 border-amber-300/80 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div class="space-y-2 flex-1">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="font-mono font-extrabold text-base text-forest">${e(o.id)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">Đã chuyển khoản VietQR · Chờ xuất kho</span>
            <span class="text-xs text-[#526158]">${e(o.paymentConfirmedAt || o.createdAt)}</span>
          </div>
          <div class="text-sm font-bold">${e(o.customerName)} <span class="font-normal text-[#526158]">· ${e(o.phone)}</span></div>
          <div class="text-xs text-[#526158]">${e(o.address)}</div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${o.items.map((it) => `
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-cream-warm border border-[#E5E0D5] text-forest">
                ${it.qty} × ${e(it.name)} <span class="text-[11px] text-[#526158]">(${e(it.sizeLabel || it.size)})</span>
              </span>
            `).join('')}
          </div>
        </div>
        <div class="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EFECE4] shrink-0">
          <div class="lg:text-right">
            <div class="text-[11px] text-[#526158]">Giá trị hạch toán doanh thu</div>
            <div class="text-2xl font-extrabold text-forest">+${formatVND(o.total)}</div>
            <div class="text-[11px] font-medium text-terracotta-dark">${o.paymentMode === 'deposit30' ? `Đã nhận cọc 30% (${formatVND(o.paidAmount)})` : 'Đã nhận đủ 100%'}</div>
          </div>
          <button type="button" onclick="MekongApp.approveOrder('${o.id}')"
            class="px-5 py-3 rounded-xl bg-forest hover:bg-leaf text-white font-bold text-sm shadow-md transition inline-flex items-center gap-2">
            <i data-lucide="package-check" class="w-4 h-4 text-amber-300"></i><span>Duyệt &amp; Xuất kho</span>
          </button>
        </div>
      </div>
    `;
  }

  function historyTable(orders) {
    return `
      <section class="bg-white rounded-2xl border border-[#DCE3DD] overflow-hidden">
        <div class="px-6 py-4 bg-[#FAFBF9] border-b border-[#E5E0D5]">
          <h3 class="font-bold text-sm text-forest">Nhật ký đơn hàng đã xuất kho (${orders.length})</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-cream-warm/70 text-[#526158] text-xs uppercase">
              <tr><th class="py-3 px-5">Mã đơn</th><th class="py-3 px-5">Khách hàng</th><th class="py-3 px-5">Chi tiết hàng xuất</th><th class="py-3 px-5">Thời gian xuất</th><th class="py-3 px-5 text-right">Doanh thu thuần</th></tr>
            </thead>
            <tbody class="divide-y divide-[#EFECE4]">
              ${orders.map((o) => `
                <tr>
                  <td class="py-3.5 px-5 font-mono font-bold text-forest">${e(o.id)}</td>
                  <td class="py-3.5 px-5 font-semibold">${e(o.customerName)}</td>
                  <td class="py-3.5 px-5 text-xs text-[#526158]">${o.items.map((i) => `${i.qty}× ${e(i.name)}`).join(', ')}</td>
                  <td class="py-3.5 px-5 text-xs text-[#526158]">${e(o.dispatchedAt || '-')}</td>
                  <td class="py-3.5 px-5 text-right font-extrabold text-leaf">${formatVND(o.total)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function bepChartAndSensitivity(ui, revenue) {
    const cfg = window.MEKONG_INTERNAL.breakEvenConfig;
    const huskDelta = Number(ui.sensHusk || 0);       // -20 .. +25 (%)
    const yieldPct = Number(ui.sensYield || 68);      // 58 .. 74 (%)
    const fixedDelta = Number(ui.sensFixed || 0);     // -20 .. +25 (%)

    const adjFixed = Math.round(cfg.monthlyFixedCost * (1 + fixedDelta / 100));
    const yieldEffect = (yieldPct - 68) * 0.008;
    const adjCM = Math.max(0.18, Math.min(0.62, cfg.contributionMarginRatio - (huskDelta / 100) * 0.35 + yieldEffect));
    const adjBEP = Math.round(adjFixed / adjCM);

    const maxX = Math.max(200000000, adjBEP * 1.35, revenue * 1.25);
    const W = 540, H = 220, PL = 54, PR = 18, PT = 18, PB = 34;
    const xOf = (val) => PL + (Math.min(val, maxX) / maxX) * (W - PL - PR);
    const yOf = (val) => H - PB - (Math.min(val, maxX) / maxX) * (H - PT - PB);

    const vcAtMax = maxX * (1 - adjCM);
    const tcAtMax = adjFixed + vcAtMax;
    const bepX = xOf(adjBEP), bepY = yOf(adjBEP);
    const curX = xOf(revenue), curY = yOf(revenue);
    const bepDiff = adjBEP - cfg.monthlyTargetRevenue;

    return `
      <div class="p-6 bg-white border-t border-[#E5E0D5] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-7 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-bold text-sm text-forest">${t(ui, 'erp_bep_chart_title')}</h3>
            <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
              <span class="inline-flex items-center gap-1 text-forest"><span class="w-3 h-0.5 bg-forest inline-block"></span>Doanh thu</span>
              <span class="inline-flex items-center gap-1 text-red-700"><span class="w-3 h-0.5 bg-red-600 inline-block"></span>Tổng chi phí</span>
              <span class="inline-flex items-center gap-1 text-slate-500"><span class="w-3 h-0.5 border-t border-dashed border-slate-500 inline-block"></span>Định phí</span>
            </div>
          </div>

          <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto rounded-2xl bg-[#FAFBF9] border border-[#E5E0D5]" xmlns="http://www.w3.org/2000/svg">
            ${[0, 0.25, 0.5, 0.75, 1].map((r) => {
              const y = yOf(maxX * r);
              return `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="#E5E0D5" stroke-width="1"/>
                <text x="${PL - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="#64748B">${Math.round((maxX * r) / 1000000)}tr</text>`;
            }).join('')}
            <line x1="${PL}" y1="${yOf(adjFixed)}" x2="${W - PR}" y2="${yOf(adjFixed)}" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5 4"/>
            <line x1="${PL}" y1="${yOf(adjFixed)}" x2="${xOf(maxX)}" y2="${yOf(tcAtMax)}" stroke="#DC2626" stroke-width="2.5"/>
            <line x1="${PL}" y1="${yOf(0)}" x2="${xOf(maxX)}" y2="${yOf(maxX)}" stroke="#1B4332" stroke-width="2.5"/>
            <line x1="${bepX}" y1="${bepY}" x2="${bepX}" y2="${H - PB}" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle cx="${bepX}" cy="${bepY}" r="5.5" fill="#D97706" stroke="#FFFFFF" stroke-width="2"/>
            <text x="${bepX}" y="${Math.max(PT + 10, bepY - 10)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">BEP: ${Math.round(adjBEP / 1000000)}tr</text>
            <circle cx="${curX}" cy="${curY}" r="5" fill="#10B981" stroke="#FFFFFF" stroke-width="2"/>
            <text x="${curX}" y="${H - PB + 15}" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Hiện tại: ${Math.round(revenue / 1000000)}tr</text>
            <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="9.5" fill="#526158">Doanh thu tháng (triệu ₫)</text>
          </svg>
        </div>

        <div class="lg:col-span-5 bg-cream rounded-2xl p-4 sm:p-5 border border-[#E5E0D5] space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-sm text-forest">${t(ui, 'erp_sens_title')}</h4>
            <button type="button" onclick="MekongApp.resetSensitivity()" class="text-[11px] font-semibold text-terracotta-dark hover:underline">Mặc định</button>
          </div>

          <div class="space-y-3 text-xs">
            <label class="block">
              <div class="flex justify-between mb-1"><span class="font-semibold text-[#43534A]">${t(ui, 'erp_sens_husk')}</span><strong class="${huskDelta > 0 ? 'text-red-600' : 'text-forest'}">${huskDelta >= 0 ? '+' : ''}${huskDelta}%</strong></div>
              <input type="range" min="-20" max="25" step="5" value="${huskDelta}" oninput="MekongApp.setSensitivity('sensHusk', this.value)" class="w-full accent-[#1B4332]" />
            </label>
            <label class="block">
              <div class="flex justify-between mb-1"><span class="font-semibold text-[#43534A]">${t(ui, 'erp_sens_yield')}</span><strong class="${yieldPct < 68 ? 'text-terracotta-dark' : 'text-forest'}">${yieldPct}%</strong></div>
              <input type="range" min="58" max="74" step="1" value="${yieldPct}" oninput="MekongApp.setSensitivity('sensYield', this.value)" class="w-full accent-[#D97706]" />
            </label>
            <label class="block">
              <div class="flex justify-between mb-1"><span class="font-semibold text-[#43534A]">${t(ui, 'erp_sens_fixed')}</span><strong class="${fixedDelta > 0 ? 'text-red-600' : 'text-forest'}">${fixedDelta >= 0 ? '+' : ''}${fixedDelta}%</strong></div>
              <input type="range" min="-20" max="25" step="5" value="${fixedDelta}" oninput="MekongApp.setSensitivity('sensFixed', this.value)" class="w-full accent-[#1B4332]" />
            </label>
          </div>

          <div class="pt-3 border-t border-[#E5E0D5] grid grid-cols-2 gap-2.5 text-xs">
            <div class="bg-white rounded-xl p-2.5 border border-[#E5E0D5]">
              <div class="text-[#526158] text-[10px]">Tỷ lệ CM mô phỏng</div>
              <div class="text-base font-extrabold text-forest">${(adjCM * 100).toFixed(1)}%</div>
            </div>
            <div class="bg-white rounded-xl p-2.5 border border-[#E5E0D5]">
              <div class="text-[#526158] text-[10px]">BEP sau kịch bản</div>
              <div class="text-base font-extrabold ${bepDiff > 0 ? 'text-red-600' : 'text-forest'}">${formatVND(adjBEP)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function dispatchView(ui, state) {
    const lang = ui.staffLang || 'vi';
    const pending = state.orders.filter((o) => o.status === 'paid_pending_dispatch');
    const dispatched = state.orders.filter((o) => o.status === 'dispatched');
    return `
      <div class="view-animate space-y-8">
        <section class="bg-white rounded-3xl border border-[#DCE3DD] shadow-sm overflow-hidden">
          ${bepPanel(ui, state, pending.length, dispatched.length)}
          ${bepChartAndSensitivity(ui, state.monthlyRevenue || 0)}
          ${inventoryStrip(ui)}
        </section>

        <section class="space-y-4">
          <h3 class="font-display text-xl font-bold text-forest">${t(ui, 'erp_pending_title')} (${pending.length})</h3>
          ${pending.length === 0 ? `
            <div class="bg-white rounded-2xl p-8 border border-[#DCE3DD] text-center">
              <div class="w-12 h-12 rounded-2xl bg-leaf-pale text-forest flex items-center justify-center mx-auto mb-3"><i data-lucide="check-check" class="w-6 h-6"></i></div>
              <div class="font-bold text-forest">${L(lang, 'Tất cả đơn đã thanh toán đều đã hoàn tất xuất kho', 'All paid orders have been dispatched')}</div>
            </div>
          ` : `<div class="grid grid-cols-1 gap-4">${pending.map(pendingOrderCard).join('')}</div>`}
        </section>

        ${historyTable(dispatched)}
      </div>
    `;
  }

  function stageLegend(lang) {
    const INTERNAL = window.MEKONG_INTERNAL;
    return `
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        ${INTERNAL.productionStages.map((st) => `
          <div class="bg-white rounded-xl p-3 border border-[#DCE3DD]">
            <div class="flex items-center gap-2 mb-1">
              <span class="w-5 h-5 rounded-full bg-forest text-white text-[11px] font-bold flex items-center justify-center shrink-0">${st.step}</span>
              <span class="text-xs font-bold text-forest leading-tight">${e(pick(st, 'short', lang))}</span>
            </div>
            <p class="text-[11px] text-[#526158] leading-snug">${e(pick(st, 'desc', lang))}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function batchForms() {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onsubmit="MekongApp.handleCreateBatch(event)" class="lg:col-span-8 bg-white rounded-2xl p-5 border border-[#DCE3DD]">
          <h3 class="font-bold text-sm text-forest flex items-center gap-2 mb-3.5"><i data-lucide="plus-circle" class="w-4 h-4 text-terracotta"></i><span>Mở lệnh sản xuất lô mới</span></h3>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <select name="productId" class="sm:col-span-2 ${selectCls}">
              ${DATA.products.map((p) => `<option value="${p.id}">${e(p.name)} (${e(p.unit)})</option>`).join('')}
            </select>
            <select name="particleSize" class="${selectCls}">
              <option value="8-15mm">Cỡ 8–15mm</option>
              <option value="15-25mm" selected>Cỡ 15–25mm</option>
              <option value="20-30mm">Cỡ 20–30mm</option>
            </select>
            <div class="flex gap-2">
              <input name="plannedQty" type="number" min="1" value="200" required class="w-full ${selectCls} font-bold" />
              <button type="submit" class="px-4 py-2 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold shrink-0 transition">Tạo lô</button>
            </div>
          </div>
        </form>

        <form onsubmit="MekongApp.handleManualStock(event)" class="lg:col-span-4 bg-white rounded-2xl p-5 border border-[#DCE3DD]">
          <h3 class="font-bold text-sm text-forest flex items-center gap-2 mb-3.5"><i data-lucide="package-plus" class="w-4 h-4 text-leaf"></i><span>Nhập kho thành phẩm bổ sung</span></h3>
          <div class="flex gap-2">
            <select name="productId" class="flex-1 min-w-0 ${selectCls}">${DATA.products.map((p) => `<option value="${p.id}">${e(p.name)}</option>`).join('')}</select>
            <input name="qty" type="number" min="1" value="50" required class="w-20 ${selectCls} font-bold" />
            <button type="submit" class="px-3.5 py-2 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold shrink-0 transition">+ Nhập</button>
          </div>
        </form>
      </div>
    `;
  }

  function batchAction(b) {
    if (b.stocked) {
      return '<span class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-leaf-pale text-forest text-xs font-bold"><i data-lucide="check-circle-2" class="w-4 h-4"></i>Đã nhập kho sạch</span>';
    }
    if (b.currentStage < 6) {
      return `
        <button type="button" onclick="MekongApp.advanceBatch('${b.id}')"
          class="px-4 py-2.5 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold transition inline-flex items-center gap-2">
          <span>Chuyển công đoạn tiếp</span><i data-lucide="arrow-right" class="w-4 h-4 text-amber-300"></i>
        </button>
      `;
    }
    return `
      <button type="button" onclick="MekongApp.stockBatch('${b.id}')"
        class="px-4 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold transition inline-flex items-center gap-2">
        <i data-lucide="warehouse" class="w-4 h-4"></i><span>Nhập kho (+${b.plannedQty}) &amp; phát hành COA</span>
      </button>
    `;
  }

  function stagePipeline(b) {
    const INTERNAL = window.MEKONG_INTERNAL;
    return `
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        ${INTERNAL.productionStages.map((st) => {
          const done = b.stocked || st.step < b.currentStage;
          const current = !b.stocked && st.step === b.currentStage;
          const cls = done
            ? 'bg-leaf-pale/70 border-[#A3D2B6] text-forest'
            : current ? 'bg-terracotta-soft border-terracotta text-terracotta-dark ring-1 ring-terracotta/30' : 'bg-cream border-[#EFECE4] text-[#8B9890]';
          const icon = done
            ? '<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-forest"></i>'
            : current ? '<i data-lucide="loader" class="w-3.5 h-3.5 text-terracotta"></i>' : '<span class="w-2 h-2 rounded-full bg-[#D8D1C4]"></span>';
          return `
            <div class="rounded-xl px-3 py-2.5 border text-xs ${cls}">
              <div class="flex items-center justify-between mb-1"><span class="font-extrabold">CĐ ${st.step}</span>${icon}</div>
              <div class="font-semibold leading-tight">${e(st.name)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function batchCard(b) {
    const INTERNAL = window.MEKONG_INTERNAL;
    const stage = INTERNAL.productionStages[b.currentStage - 1];
    const ready = b.currentStage === 6 && !b.stocked;
    const pill = b.stocked ? 'bg-leaf-pale text-forest' : ready ? 'bg-amber-100 text-amber-900' : 'bg-blue-50 text-blue-800';
    return `
      <article class="bg-white rounded-2xl border ${b.stocked ? 'border-emerald-200 bg-emerald-50/20' : 'border-[#DCE3DD]'} p-5 sm:p-6 space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono font-extrabold text-base text-forest">${e(b.id)}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${pill}">${b.stocked ? 'Đã nhập kho · Đã cấp COA' : `CĐ ${b.currentStage}/6: ${e(stage.name)}`}</span>
              <span class="text-xs text-[#526158]">${e(b.updatedAt)}</span>
            </div>
            <div class="text-sm font-bold mt-1.5">
              ${e(b.productName)} · <span class="text-terracotta-dark">${e(b.particleSize)}</span> · <strong class="text-forest">${formatNum(b.plannedQty)} ${e(b.unit)}</strong>
            </div>
            <div class="text-xs text-[#526158] mt-0.5">${e(b.supervisor)}</div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">${batchAction(b)}</div>
        </div>
        ${stagePipeline(b)}
      </article>
    `;
  }

  function productionView(ui, state) {
    const lang = ui.staffLang || 'vi';
    const INTERNAL = window.MEKONG_INTERNAL;
    return `
      <div class="view-animate space-y-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-terracotta">${L(lang, 'Điều độ sản xuất xưởng Giao Long', 'Giao Long Plant Production Control')}</span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-forest mt-1">${L(lang, 'Giám sát 6 công đoạn sản xuất theo lô', '6-Stage Batch Production Tracker')}</h2>
          <p class="text-xs sm:text-sm text-[#526158] mt-1">${INTERNAL.productionStages.map((s) => e(pick(s, 'name', lang))).join(' → ')}</p>
        </div>
        ${stageLegend(lang)}
        ${batchForms()}
        <div class="space-y-4">${(state.batches || []).map(batchCard).join('')}</div>
      </div>
    `;
  }

  window.MekongViews.staff = function (ui) {
    const state = Store.getState();
    let body = '';
    if (ui.staffTab === 'dispatch') body = dispatchView(ui, state);
    else if (ui.staffTab === 'production') body = productionView(ui, state);
    else if (ui.staffTab === 'tech' && window.MekongViews.staffTech) body = window.MekongViews.staffTech(ui, state);
    else if (ui.staffTab === 'hr' && window.MekongViews.staffHr) body = window.MekongViews.staffHr(ui);
    return shell(ui, body);
  };
})();

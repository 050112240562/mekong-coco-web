/**
 * View: Tra cứu Đơn hàng — Mekong Coco Chips
 */
(function () {
  const Store = window.MekongStore;
  const { escapeHTML: e, formatVND, formatNum, sectionHeading, L } = window.MekongUI;

  const STATUS = {
    pending_payment: { cls: 'bg-slate-100 text-slate-700', icon: 'qr-code', text: 'Chờ thanh toán VietQR', textEn: 'Awaiting VietQR Payment', step: 1 },
    paid_pending_dispatch: { cls: 'bg-amber-100 text-amber-900', icon: 'clock', text: 'Đã thanh toán · Chờ xuất kho', textEn: 'Paid · Awaiting Dispatch', step: 2 },
    dispatched: { cls: 'bg-leaf-pale text-forest', icon: 'truck', text: 'Đã xuất kho giao hàng', textEn: 'Dispatched', step: 3 }
  };

  function statusBadge(status, lang) {
    const s = STATUS[status] || STATUS.pending_payment;
    return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${s.cls}"><i data-lucide="${s.icon}" class="w-3.5 h-3.5"></i>${L(lang, s.text, s.textEn)}</span>`;
  }

  function progress(order, lang) {
    const step = (STATUS[order.status] || STATUS.pending_payment).step;
    const steps = [
      { n: 1, label: L(lang, 'Tiếp nhận đơn hàng', 'Order Placed'), time: order.createdAt },
      { n: 2, label: L(lang, 'Xác nhận chuyển khoản', 'Transfer Verified'), time: order.paymentConfirmedAt || L(lang, 'Đang chờ chuyển khoản', 'Awaiting transfer') },
      { n: 3, label: L(lang, 'Xuất kho Bến Tre', 'Ben Tre Dispatch'), time: order.dispatchedAt || L(lang, 'Chờ kho xuất hàng', 'Pending dispatch') }
    ];
    return `
      <div class="grid grid-cols-3 gap-2 sm:gap-4">
        ${steps.map((st) => {
          const done = step >= st.n;
          return `
            <div class="p-3 rounded-xl border ${done ? 'bg-leaf-pale/55 border-[#B7D7C2]' : 'bg-cream border-[#EFECE4]'}">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${done ? 'bg-forest text-white' : 'bg-[#DDD8CE] text-[#526158]'}">${done ? '✓' : st.n}</span>
                <span class="text-xs font-bold ${done ? 'text-forest' : 'text-[#76857C]'}">${st.label}</span>
              </div>
              <div class="text-[11px] text-[#526158] mt-1 pl-7 truncate">${e(st.time)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function orderCard(o, lang) {
    const paid = o.status !== 'pending_payment';
    return `
      <article class="bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden">
        <div class="p-5 sm:p-6 bg-cream-warm/60 border-b border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-3">
            <span class="font-mono font-extrabold text-base text-forest">${e(o.id)}</span>
            <span class="text-xs text-[#526158]">${e(o.createdAt)}</span>
            ${o.discount > 0 ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-terracotta-soft text-terracotta-dark">${L(lang, 'Chiết khấu B2B', 'B2B Discount')}</span>` : ''}
          </div>
          ${statusBadge(o.status, lang)}
        </div>

        <div class="p-5 sm:p-6 space-y-5">
          ${progress(o, lang)}
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            <div class="lg:col-span-5 text-xs space-y-1.5 bg-cream rounded-xl p-4 border border-[#EFECE4]">
              <div class="font-bold text-forest text-sm mb-2">${L(lang, 'Thông tin nhận hàng', 'Delivery Details')}</div>
              <div><span class="text-[#526158]">${L(lang, 'Đơn vị nhận:', 'Buyer:')}</span> <strong>${e(o.customerName)}</strong></div>
              <div><span class="text-[#526158]">${L(lang, 'Điện thoại:', 'Phone:')}</span> ${e(o.phone)}</div>
              <div><span class="text-[#526158]">${L(lang, 'Địa chỉ kho:', 'Address:')}</span> ${e(o.address)}</div>
              <div class="pt-1.5 border-t border-[#E5E0D5] flex items-center justify-between">
                <span class="text-[#526158]">${L(lang, 'Phương thức:', 'Payment:')}</span>
                <strong class="text-terracotta-dark">${o.paymentMode === 'deposit30' ? L(lang, 'Đặt cọc 30% qua VietQR', '30% VietQR Deposit') : L(lang, 'Thanh toán 100% qua VietQR', '100% VietQR Transfer')}</strong>
              </div>
            </div>

            <div class="lg:col-span-7 flex flex-col justify-between">
              <div class="divide-y divide-[#F0ECE3] text-xs sm:text-sm">
                ${o.items.map((it) => `
                  <div class="py-2 flex items-center justify-between gap-3">
                    <div>
                      <span class="font-semibold text-forest">${e(it.name)}</span>
                      <span class="ml-1.5 text-[11px] px-2 py-0.5 rounded bg-cream-warm text-[#526158]">${e(it.sizeLabel || it.size)}</span>
                      <div class="text-xs text-[#526158]">${formatNum(it.qty, lang)} × ${formatVND(it.price, lang)}</div>
                    </div>
                    <div class="font-bold">${formatVND(it.price * it.qty)}</div>
                  </div>
                `).join('')}
              </div>

              <div class="mt-4 pt-3 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div class="text-xs space-y-1">
                  <div class="text-[#526158]">${L(lang, 'Tạm tính:', 'Subtotal:')} ${formatVND(o.subtotal)}${o.discount > 0 ? ` · <span class="text-terracotta-dark font-semibold">${L(lang, 'Chiết khấu:', 'Discount:')} -${formatVND(o.discount)}</span>` : ''}</div>
                  <div class="text-sm font-bold text-forest">
                    ${L(lang, 'Giá trị đơn:', 'Order Total:')} <span class="text-lg">${formatVND(o.total)}</span>
                    <span class="text-xs font-medium text-[#526158] ml-1">(${paid ? L(lang, 'Đã chuyển khoản', 'Paid') : L(lang, 'Cần chuyển', 'Due')}: ${formatVND(o.paidAmount)})</span>
                  </div>
                </div>
                ${!paid ? `
                  <button type="button" onclick="MekongApp.openVietQRModal('${o.id}')"
                    class="px-4 py-2 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold transition inline-flex items-center gap-1.5 shrink-0">
                    <i data-lucide="qr-code" class="w-4 h-4"></i><span>${L(lang, 'Mở mã VietQR', 'Open VietQR')}</span>
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  window.MekongViews.orders = function (ui) {
    const lang = ui.customerLang || 'vi';
    const t = (k) => window.MekongI18n.t(lang, k);
    const state = Store.getState();
    const q = (ui.orderSearch || '').trim().toLowerCase();
    const orders = q
      ? state.orders.filter((o) => [o.id, o.customerName, o.phone].some((v) => v.toLowerCase().includes(q)))
      : state.orders;

    return `
      <div class="view-animate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          ${sectionHeading({
            eyebrow: t('ord_eyebrow'),
            title: t('ord_title'),
            desc: t('ord_desc'),
            h1: true
          })}
          <div class="flex flex-wrap items-center gap-3">
            <div class="relative flex-1 sm:flex-none">
              <i data-lucide="search" class="w-4 h-4 text-[#76857C] absolute left-3.5 top-1/2 -translate-y-1/2"></i>
              <input id="order-search-input" type="text" value="${e(ui.orderSearch)}" oninput="MekongApp.setOrderSearch(this.value)"
                placeholder="${t('ord_search_ph')}"
                class="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl border border-[#D8D1C4] bg-white text-sm focus:outline-none focus:border-forest" />
            </div>
            <button type="button" onclick="MekongApp.openCartDrawer()"
              class="px-4 py-2.5 rounded-xl bg-forest hover:bg-leaf text-white font-semibold text-sm transition inline-flex items-center gap-2">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i><span>${t('cart_btn')} (${Store.getCartSummary().itemCount})</span>
            </button>
          </div>
        </div>

        ${orders.length === 0 ? `
          <div class="bg-white rounded-3xl border border-[#E5E0D5] p-12 text-center">
            <div class="w-14 h-14 rounded-2xl bg-cream-warm text-forest flex items-center justify-center mx-auto mb-4"><i data-lucide="package-search" class="w-7 h-7"></i></div>
            <h3 class="font-bold text-lg text-forest">${L(lang, 'Không tìm thấy đơn hàng phù hợp', 'No matching orders found')}</h3>
          </div>
        ` : `<div class="space-y-5">${orders.map((o) => orderCard(o, lang)).join('')}</div>`}
      </div>
    `;
  };
})();

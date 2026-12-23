/**
 * View: Giỏ hàng (Drawer) & Thanh toán VietQR — Mekong Coco Chips
 */
(function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const QR = window.MekongQR;
  const { escapeHTML: e, formatVND, formatNum, inputClass, L } = window.MekongUI;

  function header(summary, lang) {
    return `
      <div class="px-5 py-4 bg-forest text-white flex items-center justify-between shrink-0">
        <div class="flex items-center gap-2.5">
          <i data-lucide="shopping-bag" class="w-5 h-5 text-amber-300"></i>
          <div>
            <h3 class="font-display font-bold text-lg leading-tight">${L(lang, 'Giỏ hàng B2B', 'B2B Cart')}</h3>
            <p class="text-[11px] text-emerald-200">${summary.itemCount} ${L(lang, 'sản phẩm', 'items')}</p>
          </div>
        </div>
        <button type="button" onclick="MekongApp.closeCartDrawer()" class="p-2 rounded-xl hover:bg-white/10 transition">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
    `;
  }

  function discountBar(summary, lang) {
    if (summary.nextTier === null && summary.eligibleDiscount) {
      return `
        <div class="flex items-center gap-2 text-xs font-bold text-forest">
          <i data-lucide="badge-percent" class="w-4 h-4 text-terracotta shrink-0"></i>
          <span>${e(lang === 'en' ? summary.discountTierLabelEn : summary.discountTierLabelVi)} (-${formatVND(summary.discount)})</span>
        </div>
      `;
    }
    const targetAmt = summary.nextTier ? summary.nextTier.minAmount : DATA.discountThreshold;
    const pct = Math.min(100, Math.round((summary.subtotal / targetAmt) * 100));
    const nextPct = summary.nextTier ? Math.round(summary.nextTier.rate * 100) : 5;
    return `
      <div class="space-y-1">
        ${summary.eligibleDiscount ? `<div class="text-[11px] font-bold text-forest">✓ ${e(lang === 'en' ? summary.discountTierLabelEn : summary.discountTierLabelVi)} (-${formatVND(summary.discount)})</div>` : ''}
        <div class="flex items-center justify-between text-xs">
          <span class="text-[#43534A] font-medium">${lang === 'en' ? `Add <strong class="text-terracotta-dark">${formatVND(summary.remainingForDiscount)}</strong> for <strong>${nextPct}% off</strong>` : `Mua thêm <strong class="text-terracotta-dark">${formatVND(summary.remainingForDiscount)}</strong> để giảm <strong>${nextPct}%</strong>`}</span>
          <span class="font-bold text-forest">${pct}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-[#E5E0D5] overflow-hidden">
          <div class="h-full bg-terracotta rounded-full transition-all duration-300" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }

  function emptyCart(lang) {
    return `
      <div class="text-center py-14">
        <div class="w-16 h-16 rounded-2xl bg-cream-warm text-forest/50 flex items-center justify-center mx-auto mb-4">
          <i data-lucide="shopping-cart" class="w-8 h-8"></i>
        </div>
        <p class="font-bold text-forest">${L(lang, 'Chưa có sản phẩm trong giỏ hàng', 'Your cart is currently empty')}</p>
        <button type="button" onclick="MekongApp.closeCartDrawer(); MekongApp.navigate('products');"
          class="mt-5 px-5 py-2.5 rounded-xl bg-forest text-white text-xs font-semibold hover:bg-leaf transition">${L(lang, 'Xem bảng giá sản phẩm', 'Browse B2B Catalog')}</button>
      </div>
    `;
  }

  function cartItem(it) {
    return `
      <div class="bg-white rounded-2xl p-3.5 border border-[#E5E0D5] flex gap-3.5">
        <img src="${it.image}" alt="${e(it.name)}" class="w-16 h-16 rounded-xl bg-cream-warm object-contain p-1 shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-bold text-sm text-forest leading-snug truncate">${e(it.name)}</h4>
            <button type="button" onclick="MekongApp.removeCartItem('${it.productId}', '${it.size}')" class="text-[#8B9890] hover:text-red-600 p-0.5" title="Xóa">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="text-[11px] text-[#526158] mt-0.5"><strong class="text-forest">${e(it.sizeLabel || it.size)}</strong> · ${formatVND(it.price)}</div>
          <div class="mt-2.5 flex items-center justify-between">
            <div class="inline-flex items-center rounded-lg border border-[#D8D1C4] bg-cream overflow-hidden">
              <button type="button" onclick="MekongApp.stepCartQty('${it.productId}', '${it.size}', -1)" class="px-2.5 py-1 text-xs font-bold text-forest hover:bg-cream-warm">−</button>
              <span class="px-3 py-1 text-xs font-bold text-forest bg-white">${it.qty}</span>
              <button type="button" onclick="MekongApp.stepCartQty('${it.productId}', '${it.size}', 1)" class="px-2.5 py-1 text-xs font-bold text-forest hover:bg-cream-warm">+</button>
            </div>
            <span class="font-bold text-sm text-forest">${formatVND(it.price * it.qty)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function paymentOption(mode, ui, title, desc) {
    const active = ui.checkoutPaymentMode === mode;
    return `
      <label class="flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${active ? 'border-forest bg-leaf-pale/50' : 'border-[#E5E0D5]'}">
        <input type="radio" name="paymentMode" value="${mode}" ${active ? 'checked' : ''} onchange="MekongApp.setPaymentMode('${mode}')" class="mt-0.5 accent-[#1B4332]" />
        <div class="text-xs">
          <div class="font-bold text-forest">${title}</div>
          <div class="text-[#526158] mt-0.5">${desc}</div>
        </div>
      </label>
    `;
  }

  function checkoutForm(ui, summary) {
    const d = ui.checkoutDraft;
    const deposit = Math.round(summary.total * DATA.depositRate);
    return `
      <form id="checkout-drawer-form" onsubmit="MekongApp.submitCheckout(event)" class="space-y-4">
        <button type="button" onclick="MekongApp.toggleCheckoutForm(false)" class="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-terracotta">
          <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i><span>Quay lại giỏ hàng</span>
        </button>

        <div class="bg-white rounded-2xl p-4 border border-[#E5E0D5] space-y-3">
          <h4 class="font-bold text-sm text-forest">Thông tin giao hàng</h4>
          <div>
            <label class="block text-xs font-semibold text-[#43534A] mb-1">${L(lang, 'Tên doanh nghiệp / nhà vườn *', 'Company / Farm Name *')}</label>
            <input name="customerName" required value="${e(d.customerName)}" oninput="MekongApp.saveDraft('customerName', this.value)" class="${inputClass}" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-[#43534A] mb-1">${L(lang, 'Số điện thoại liên hệ *', 'Contact Phone *')}</label>
            <input name="phone" required value="${e(d.phone)}" oninput="MekongApp.saveDraft('phone', this.value)" class="${inputClass}" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-[#43534A] mb-1">${L(lang, 'Địa chỉ kho nhận hàng *', 'Delivery Warehouse Address *')}</label>
            <textarea name="address" required rows="2" oninput="MekongApp.saveDraft('address', this.value)" class="${inputClass}">${e(d.address)}</textarea>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-[#E5E0D5] space-y-2.5">
          <h4 class="font-bold text-sm text-forest">${L(lang, 'Phương thức chuyển khoản VietQR', 'VietQR Bank Transfer Option')}</h4>
          ${paymentOption('deposit30', ui, L(lang, `Đặt cọc 30% (${formatVND(deposit, lang)})`, `30% Deposit (${formatVND(deposit, lang)})`), L(lang, 'Thanh toán 70% còn lại khi nhận hàng và biên bản giao nhận.', 'Pay remaining 70% upon delivery and handover note.'))}
          ${paymentOption('full100', ui, L(lang, `Thanh toán 100% (${formatVND(summary.total, lang)})`, `100% Full Payment (${formatVND(summary.total, lang)})`), L(lang, 'Ưu tiên xếp lịch xe xuất kho ngay trong ca.', 'Priority same-shift warehouse dispatch scheduling.'))}
        </div>
      </form>
    `;
  }

  function footer(ui, summary) {
    const lang = ui.customerLang || 'vi';
    const t = (k) => window.MekongI18n.t(lang, k);
    const payNow = ui.checkoutPaymentMode === 'deposit30' ? Math.round(summary.total * DATA.depositRate) : summary.total;
    return `
      <div class="p-5 bg-white border-t border-[#E5E0D5] space-y-3 shrink-0">
        <div class="space-y-1.5 text-xs">
          <div class="flex justify-between text-[#526158]"><span>${t('cart_subtotal')}</span><span class="font-semibold text-[#1C2520]">${formatVND(summary.subtotal)}</span></div>
          <div class="flex justify-between ${summary.discount > 0 ? 'text-terracotta-dark font-semibold' : 'text-[#8B9890]'}">
            <span>${t('cart_discount')} (${Math.round((summary.discountRate || 0) * 100)}%)</span><span>${summary.discount > 0 ? '-' + formatVND(summary.discount, lang) : formatVND(0, lang)}</span>
          </div>
          <div class="flex justify-between text-base font-extrabold text-forest pt-2 border-t border-[#EFECE4]"><span>${t('cart_total')}</span><span>${formatVND(summary.total)}</span></div>
        </div>
        ${ui.checkoutFormVisible ? `
          <button type="submit" form="checkout-drawer-form"
            class="w-full py-3.5 rounded-xl bg-forest hover:bg-leaf text-white font-bold text-sm transition inline-flex items-center justify-center gap-2">
            <i data-lucide="qr-code" class="w-4 h-4 text-amber-300"></i><span>${t('cart_submit_qr')} (${formatVND(payNow)})</span>
          </button>
        ` : `
          <div class="grid grid-cols-12 gap-2">
            <button type="button" onclick="MekongApp.openQuoteModal()"
              class="col-span-5 py-3 px-2.5 rounded-xl border border-[#D8D1C4] bg-cream hover:bg-cream-warm text-forest font-bold text-xs transition inline-flex items-center justify-center gap-1.5">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i><span>${lang === 'en' ? 'PDF Quote' : 'Báo giá PDF'}</span>
            </button>
            <button type="button" onclick="MekongApp.toggleCheckoutForm(true)"
              class="col-span-7 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-1.5">
              <span>${t('cart_checkout')}</span><i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        `}
      </div>
    `;
  }

  window.MekongViews.cartDrawer = function (ui) {
    const lang = ui.customerLang || 'vi';
    const cart = Store.getState().cart;
    const summary = Store.getCartSummary();
    let body;
    if (cart.length === 0) body = emptyCart(lang);
    else if (ui.checkoutFormVisible) body = checkoutForm(ui, summary);
    else body = `<div class="space-y-3">${cart.map(cartItem).join('')}</div>`;

    return `
      ${header(summary, lang)}
      <div class="px-5 py-3 bg-cream-warm border-b border-[#E5E0D5] shrink-0">${discountBar(summary, lang)}</div>
      <div class="flex-1 overflow-y-auto p-5 space-y-4">${body}</div>
      ${cart.length > 0 ? footer(ui, summary) : ''}
    `;
  };

  window.MekongViews.quoteModal = function (ui) {
    const lang = (ui && ui.customerLang) || 'vi';
    const cart = Store.getState().cart;
    const summary = Store.getCartSummary();
    const today = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN');
    return `
      <div class="bg-forest text-white px-6 py-4 flex items-center justify-between no-print">
        <span class="font-bold text-sm">${L(lang, 'Báo giá B2B — Mekong Coco Chips', 'B2B Quotation — Mekong Coco Chips')}</span>
        <button type="button" onclick="MekongApp.closeQuoteModal()" class="p-1.5 rounded-lg hover:bg-white/10"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="p-6 space-y-5">
        <div class="border-b-2 border-forest pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-terracotta">${e(DATA.brand.englishName)}</div>
            <h3 class="font-display font-bold text-2xl text-forest">${L(lang, 'BẢNG BÁO GIÁ B2B', 'B2B PROFORMA QUOTATION')}</h3>
            <p class="text-xs text-[#526158]">${e(DATA.brand.legalName)} · ${e(DATA.brand.factoryAddress)}</p>
          </div>
          <div class="text-xs sm:text-right text-[#526158]">
            <div>${L(lang, 'Ngày lập:', 'Date:')} <strong class="text-forest">${today}</strong></div>
            <div>${L(lang, 'Hiệu lực: 15 ngày · EXW / FOB Cát Lái', 'Validity: 15 days · EXW / FOB Cat Lai')}</div>
          </div>
        </div>
        <table class="w-full text-left text-xs sm:text-sm border-collapse">
          <thead class="bg-forest text-white">
            <tr>
              <th class="py-2.5 px-3">${L(lang, 'Sản phẩm', 'Product')}</th>
              <th class="py-2.5 px-3">${L(lang, 'Quy cách', 'Spec')}</th>
              <th class="py-2.5 px-3 text-right">${L(lang, 'SL', 'Qty')}</th>
              <th class="py-2.5 px-3 text-right">${L(lang, 'Đơn giá', 'Unit Price')}</th>
              <th class="py-2.5 px-3 text-right">${L(lang, 'Thành tiền', 'Amount')}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EFECE4]">
            ${cart.map((it) => `
              <tr>
                <td class="py-2.5 px-3 font-semibold text-forest">${e(it.name)}</td>
                <td class="py-2.5 px-3 text-[#526158]">${e(it.sizeLabel || it.size)}</td>
                <td class="py-2.5 px-3 text-right font-bold">${formatNum(it.qty, lang)}</td>
                <td class="py-2.5 px-3 text-right">${formatVND(it.price, lang)}</td>
                <td class="py-2.5 px-3 text-right font-bold">${formatVND(it.price * it.qty, lang)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="bg-cream-warm rounded-xl p-4 space-y-1.5 text-xs sm:text-sm">
          <div class="flex justify-between"><span>${L(lang, 'Tạm tính:', 'Subtotal:')}</span><strong>${formatVND(summary.subtotal, lang)}</strong></div>
          <div class="flex justify-between text-terracotta-dark"><span>${L(lang, 'Chiết khấu B2B', 'B2B Discount')} (${Math.round((summary.discountRate || 0) * 100)}%):</span><strong>-${formatVND(summary.discount, lang)}</strong></div>
          <div class="flex justify-between text-base font-extrabold text-forest pt-2 border-t border-[#D8D1C4]"><span>${L(lang, 'Tổng cộng (chưa VAT):', 'Total (excl. VAT):')}</span><span>${formatVND(summary.total, lang)}</span></div>
        </div>
        <div class="no-print flex justify-end gap-2.5">
          <button type="button" onclick="MekongApp.closeQuoteModal()" class="px-4 py-2.5 rounded-xl border border-[#D8D1C4] text-xs font-semibold">${L(lang, 'Đóng', 'Close')}</button>
          <button type="button" onclick="MekongApp.printQuote()" class="px-5 py-2.5 rounded-xl bg-forest hover:bg-leaf text-white text-xs font-bold inline-flex items-center gap-2">
            <i data-lucide="printer" class="w-4 h-4 text-amber-300"></i><span>${L(lang, 'In / Lưu PDF', 'Print / Save PDF')}</span>
          </button>
        </div>
      </div>
    `;
  };

  window.MekongViews.vietQR = function (order, ui) {
    const lang = (ui && ui.customerLang) || 'vi';
    const bank = DATA.brand.bankInfo;
    const memo = `${order.id} ${order.paymentMode === 'deposit30' ? 'COC30' : 'TT100'}`;
    const qr = QR.generateSVG(`${bank.bankCode}|${bank.accountNumber}|${order.paidAmount}|${memo}`);
    const rows = [
      [L(lang, 'Ngân hàng thụ hưởng', 'Beneficiary Bank'), bank.bankName, 'text-forest text-right'],
      [L(lang, 'Số tài khoản', 'Account Number'), bank.accountNumber, 'font-mono text-sm text-forest'],
      [L(lang, 'Chủ tài khoản', 'Account Holder'), bank.accountHolder, 'text-[#1C2520] text-right font-bold']
    ];

    return `
      <div class="bg-forest text-white px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="px-2 py-0.5 rounded bg-white text-forest font-extrabold text-xs tracking-tight">VietQR</div>
          <span class="text-xs font-semibold text-emerald-200">${L(lang, 'NAPAS 247 · Chuyển khoản nhanh', 'NAPAS 247 · Instant Transfer')}</span>
        </div>
        <button type="button" onclick="MekongApp.closeVietQRModal()" class="p-1.5 rounded-lg hover:bg-white/10"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>

      <div class="p-6 space-y-5">
        <div class="text-center">
          <div class="text-xs font-semibold text-[#526158]">${order.paymentMode === 'deposit30' ? L(lang, 'Số tiền đặt cọc 30% đơn hàng', '30% Order Deposit Amount') : L(lang, 'Số tiền thanh toán 100% đơn hàng', '100% Full Order Amount')}</div>
          <div class="text-3xl font-extrabold text-forest mt-1">${formatVND(order.paidAmount, lang)}</div>
          <div class="text-xs text-[#526158] mt-1">${L(lang, 'Mã đơn', 'Order')} ${e(order.id)} · ${L(lang, 'Tổng giá trị', 'Total')} ${formatVND(order.total, lang)}${order.discount > 0 ? ` <span class="text-terracotta-dark font-semibold">(${L(lang, 'đã chiết khấu B2B', 'B2B discount applied')})</span>` : ''}</div>
        </div>

        <div class="bg-cream rounded-2xl p-4 border border-[#E5E0D5] text-center">
          ${qr}
          <div class="mt-2.5 text-[11px] font-medium text-[#526158]">${L(lang, 'Quét mã QR bằng ứng dụng Mobile Banking hỗ trợ VietQR 24/7', 'Scan QR with any Mobile Banking app supporting VietQR 24/7')}</div>
        </div>

        <div class="bg-cream-warm/70 rounded-2xl p-4 border border-[#E5E0D5] space-y-2 text-xs">
          ${rows.map(([label, value, cls]) => `
            <div class="flex justify-between gap-3"><span class="text-[#526158] shrink-0">${label}</span><strong class="${cls}">${e(value)}</strong></div>
          `).join('')}
          <div class="flex justify-between gap-2 pt-1.5 border-t border-[#E5E0D5]">
            <span class="text-[#526158]">${L(lang, 'Nội dung chuyển khoản', 'Transfer Reference')}</span><strong class="font-mono text-terracotta-dark">${e(memo)}</strong>
          </div>
        </div>

        <button type="button" onclick="MekongApp.confirmTransfer('${order.id}')"
          class="w-full py-3.5 rounded-xl bg-forest hover:bg-leaf text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2">
          <i data-lucide="check-circle-2" class="w-5 h-5 text-amber-300"></i><span>${L(lang, 'Xác nhận đã chuyển khoản', 'Confirm Bank Transfer Completed')}</span>
        </button>
      </div>
    `;
  };
})();

/**
 * Mekong Coco Chips — Bộ điều phối trung tâm (App Controller)
 * Cổng Khách Hàng (5 Tab + Giỏ hàng & VietQR) & Cổng Nội Bộ (nạp động sau khi mở khóa PIN).
 */

window.MekongApp = (function () {
  const DATA = window.MEKONG_DATA;
  const Store = window.MekongStore;
  const UI = window.MekongUI;
  const Views = window.MekongViews;
  const STAFF_PIN = '1234';

  const savedCustomerLang = (typeof localStorage !== 'undefined' && localStorage.getItem('mekong_customer_lang')) || 'vi';
  const savedStaffLang = (typeof localStorage !== 'undefined' && localStorage.getItem('mekong_staff_lang')) || 'vi';

  const ui = {
    activeTab: 'home',
    customerLang: savedCustomerLang === 'en' ? 'en' : 'vi',
    staffLang: savedStaffLang === 'en' ? 'en' : 'vi',
    productCategory: 'all',
    selectedSizes: {},
    calcQty: 2000,
    calcProduct: 'block-lowec',
    calcIncoterm: 'FOB',
    coaQuery: 'LOT-2026-12A',
    orderSearch: '',
    cartOpen: false,
    checkoutFormVisible: false,
    checkoutPaymentMode: 'deposit30',
    checkoutDraft: { customerName: '', phone: '', address: '' },
    staffOpen: false,
    staffLoaded: false,
    staffTab: 'dispatch',
    sensHusk: 0,
    sensYield: 68,
    sensFixed: 0,
    cctvZone: 'all',
    selectedOrgUnit: 'qc_manager'
  };

  DATA.products.forEach((p) => {
    ui.selectedSizes[p.id] = p.defaultOption;
  });

  function showModal(rootId) {
    const el = document.getElementById(rootId);
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.add('flex');
    UI.refreshIcons();
  }

  function hideModal(rootId) {
    const el = document.getElementById(rootId);
    if (!el) return;
    el.classList.add('hidden');
    el.classList.remove('flex');
  }

  function applyCustomerStaticI18n() {
    const lang = ui.customerLang || 'vi';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = window.MekongI18n.t(lang, key);
    });
    const holder = document.getElementById('customer-lang-toggle');
    if (holder) {
      holder.innerHTML = UI.langToggle(lang, "MekongApp.setCustomerLang('{lang}')");
    }
  }

  function updateHeaderBadges() {
    applyCustomerStaticI18n();
    const state = Store.getState();
    const summary = Store.getCartSummary();

    const cartBadge = document.getElementById('header-cart-badge');
    if (cartBadge) cartBadge.textContent = summary.itemCount;

    const ordersBadge = document.getElementById('nav-orders-count');
    if (ordersBadge) ordersBadge.textContent = state.orders.length;

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === ui.activeTab);
    });

    document.querySelectorAll('.mobile-tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === ui.activeTab;
      btn.classList.toggle('bg-forest', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('text-[#43534A]', !active);
    });
  }

  function renderCurrentView() {
    UI.setActiveLang(ui.customerLang);
    document.documentElement.lang = ui.customerLang || 'vi';
    const main = document.getElementById('app-main');
    if (!main) return;
    const renderFn = Views[ui.activeTab] || Views.home;
    main.innerHTML = renderFn(ui);
    updateHeaderBadges();
    UI.refreshIcons();
  }

  function renderCartDrawer() {
    UI.setActiveLang(ui.customerLang);
    const panel = document.getElementById('cart-panel');
    if (!panel) return;
    panel.innerHTML = Views.cartDrawer(ui);
    UI.refreshIcons();
  }

  function renderStaffPortal() {
    UI.setActiveLang(ui.staffLang);
    document.documentElement.lang = ui.staffLang || 'vi';
    const container = document.getElementById('staff-portal');
    if (!container || !ui.staffOpen || !Views.staff) return;
    container.innerHTML = Views.staff(ui);
    UI.refreshIcons();
  }

  function navigate(tab, opts = {}) {
    ui.activeTab = tab;
    if (tab === 'products' && opts.category) ui.productCategory = opts.category;
    if (tab === 'quality' && opts.lotCode) ui.coaQuery = opts.lotCode;
    document.getElementById('mobile-nav')?.classList.add('hidden');
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openCartDrawer() {
    ui.cartOpen = true;
    renderCartDrawer();
    const root = document.getElementById('cart-drawer-root');
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    if (!root || !backdrop || !panel) return;
    root.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
    });
  }

  function closeCartDrawer() {
    ui.cartOpen = false;
    const root = document.getElementById('cart-drawer-root');
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    if (!root || !backdrop || !panel) return;
    backdrop.classList.add('opacity-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => {
      if (!ui.cartOpen) root.classList.add('hidden');
    }, 280);
  }

  function openProductModal(productId) {
    UI.setActiveLang(ui.customerLang);
    const p = Store.getProduct(productId);
    const content = document.getElementById('product-modal-content');
    if (!p || !content) return;
    content.innerHTML = Views.productModal(p, ui);
    showModal('product-modal-root');
  }

  function openVietQRModal(orderId) {
    UI.setActiveLang(ui.customerLang);
    const order = Store.getState().orders.find((o) => o.id === orderId);
    const content = document.getElementById('vietqr-modal-content');
    if (!order || !content) return;
    content.innerHTML = Views.vietQR(order, ui);
    showModal('vietqr-modal-root');
  }

  async function ensureInternalModules() {
    if (ui.staffLoaded) return;
    await UI.loadScript('js/internal-data.js');
    await UI.loadScript('js/views/staff-ops.js');
    await UI.loadScript('js/views/staff.js');
    Store.attachInternal(window.MEKONG_INTERNAL);
    ui.staffLoaded = true;
  }

  async function enterStaffPortal() {
    try {
      await ensureInternalModules();
      ui.staffOpen = true;
      hideModal('pin-modal-root');
      closeCartDrawer();
      document.getElementById('customer-shell').classList.add('hidden');
      document.getElementById('staff-portal').classList.remove('hidden');
      renderStaffPortal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      UI.showToast('Đã mở khóa Cổng Nội Bộ Mekong Coco ERP.', 'info');
    } catch (err) {
      UI.showToast(err.message || 'Không tải được phân hệ nội bộ.', 'error');
    }
  }

  function exitStaffPortal() {
    ui.staffOpen = false;
    document.getElementById('staff-portal').classList.add('hidden');
    document.getElementById('customer-shell').classList.remove('hidden');
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindEvents() {
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.tab));
    });

    document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
      document.getElementById('mobile-nav')?.classList.toggle('hidden');
    });

    document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCartDrawer);

    ['product-modal-root', 'vietqr-modal-root', 'pallet-qr-modal-root', 'quote-modal-root', 'pin-modal-root'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', (e) => {
        if (e.target.id === id) hideModal(id);
      });
    });

    document.getElementById('open-staff-pin-btn')?.addEventListener('click', () => {
      const input = document.getElementById('staff-pin-input');
      const err = document.getElementById('pin-error-msg');
      if (input) input.value = '';
      if (err) err.classList.add('hidden');
      showModal('pin-modal-root');
      setTimeout(() => input?.focus(), 60);
    });

    document.getElementById('close-pin-modal')?.addEventListener('click', () => hideModal('pin-modal-root'));

    document.getElementById('staff-pin-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('staff-pin-input');
      const err = document.getElementById('pin-error-msg');
      if (input && input.value.trim() === STAFF_PIN) {
        enterStaffPortal();
      } else if (err) {
        err.classList.remove('hidden');
        input?.select();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['product-modal-root', 'vietqr-modal-root', 'pallet-qr-modal-root', 'quote-modal-root', 'pin-modal-root'].forEach(hideModal);
        if (ui.cartOpen) closeCartDrawer();
      }
    });

    Store.subscribe(() => {
      updateHeaderBadges();
      if (ui.cartOpen) renderCartDrawer();
      if (ui.staffOpen) renderStaffPortal();
      else renderCurrentView();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderCurrentView();
  });

  return {
    navigate,
    openCartDrawer,
    closeCartDrawer,
    openProductModal,
    closeProductModal: () => hideModal('product-modal-root'),
    openVietQRModal,
    closeVietQRModal: () => hideModal('vietqr-modal-root'),
    exitStaffPortal,

    setCustomerLang(lang) {
      ui.customerLang = lang === 'en' ? 'en' : 'vi';
      try { localStorage.setItem('mekong_customer_lang', ui.customerLang); } catch (_) {}
      UI.setActiveLang(ui.customerLang);
      renderCurrentView();
      if (ui.cartOpen) renderCartDrawer();
    },

    setStaffLang(lang) {
      ui.staffLang = lang === 'en' ? 'en' : 'vi';
      try { localStorage.setItem('mekong_staff_lang', ui.staffLang); } catch (_) {}
      UI.setActiveLang(ui.staffLang);
      renderStaffPortal();
    },

    setCalcPreset(qty) {
      ui.calcQty = qty;
      renderCurrentView();
    },

    setCalcField(field, value) {
      ui[field] = field === 'calcQty' ? Math.max(100, parseInt(value, 10) || 100) : value;
      renderCurrentView();
    },

    setSensitivity(field, value) {
      ui[field] = Number(value);
      renderStaffPortal();
    },

    resetSensitivity() {
      ui.sensHusk = 0;
      ui.sensYield = 68;
      ui.sensFixed = 0;
      renderStaffPortal();
    },

    openQuoteModal() {
      UI.setActiveLang(ui.customerLang);
      const content = document.getElementById('quote-modal-content');
      if (!content || !Views.quoteModal) return;
      content.innerHTML = Views.quoteModal(ui);
      showModal('quote-modal-root');
    },

    closeQuoteModal: () => hideModal('quote-modal-root'),

    printQuote() {
      UI.printWithMode('printing-quote');
    },

    printCoa() {
      UI.printWithMode('printing-coa');
    },

    setProductCategory(catId) {
      ui.productCategory = catId;
      renderCurrentView();
    },

    selectProductSize(productId, optionId, refreshModal = false) {
      ui.selectedSizes[productId] = optionId;
      renderCurrentView();
      if (refreshModal) {
        const modal = document.getElementById('product-modal-root');
        if (modal && !modal.classList.contains('hidden')) {
          const qtyVal = document.getElementById('modal-qty-input')?.value;
          openProductModal(productId);
          const qtyEl = document.getElementById('modal-qty-input');
          if (qtyEl && qtyVal) qtyEl.value = qtyVal;
        }
      }
    },

    quickAddToCart(productId) {
      const p = Store.getProduct(productId);
      const opt = ui.selectedSizes[productId] || (p && p.defaultOption);
      const res = Store.addToCart(productId, opt, 1);
      UI.showToast(res.message, res.ok ? 'success' : 'error');
    },

    addFromProductModal(productId) {
      const size = document.getElementById('modal-size-select')?.value;
      const qty = Math.max(1, parseInt(document.getElementById('modal-qty-input')?.value || '1', 10) || 1);
      if (size) ui.selectedSizes[productId] = size;
      const res = Store.addToCart(productId, size, qty);
      if (res.ok) {
        hideModal('product-modal-root');
        UI.showToast(res.message, 'success');
        openCartDrawer();
      } else {
        UI.showToast(res.message, 'error');
      }
    },

    stepCartQty(productId, size, delta) {
      const res = Store.updateCartQty(productId, size, delta);
      if (res && !res.ok) UI.showToast(res.message, 'error');
    },

    removeCartItem(productId, size) {
      Store.removeFromCart(productId, size);
      UI.showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'info');
    },

    toggleCheckoutForm(show) {
      ui.checkoutFormVisible = show;
      renderCartDrawer();
    },

    saveDraft(field, value) {
      ui.checkoutDraft[field] = value;
    },

    setPaymentMode(mode) {
      ui.checkoutPaymentMode = mode;
      renderCartDrawer();
    },

    submitCheckout(e) {
      e.preventDefault();
      const form = e.target;
      const res = Store.createOrder({
        customerName: form.customerName.value,
        phone: form.phone.value,
        address: form.address.value,
        paymentMode: ui.checkoutPaymentMode
      });
      if (!res.ok) {
        UI.showToast(res.message, 'error');
        return;
      }
      ui.checkoutFormVisible = false;
      closeCartDrawer();
      openVietQRModal(res.order.id);
    },

    confirmTransfer(orderId) {
      const res = Store.confirmOrderPayment(orderId);
      if (res.ok) {
        hideModal('vietqr-modal-root');
        navigate('orders');
        UI.showToast(`Đã ghi nhận chuyển khoản đơn ${orderId}. Đơn hàng đã chuyển sang kho chờ xuất.`, 'success');
      }
    },

    handleCoaSearch(e) {
      e.preventDefault();
      ui.coaQuery = (document.getElementById('coa-lot-input')?.value || '').trim().toUpperCase();
      renderCurrentView();
    },

    lookupLot(lotCode) {
      ui.coaQuery = lotCode;
      renderCurrentView();
    },

    handleRfqSubmit(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const entry = Store.submitRfq({
        company: fd.get('company'),
        contactName: fd.get('contactName'),
        phone: fd.get('phone'),
        email: fd.get('email'),
        volume: fd.get('volume'),
        productLine: fd.get('productLine'),
        notes: fd.get('notes')
      });
      e.target.reset();
      UI.showToast(`Đã tiếp nhận yêu cầu báo giá ${entry.id}. Phòng Kinh doanh sẽ phản hồi qua email.`, 'success');
    },

    setOrderSearch(val) {
      ui.orderSearch = val;
      renderCurrentView();
      const input = document.getElementById('order-search-input');
      if (input) {
        input.focus();
        input.setSelectionRange(val.length, val.length);
      }
    },

    // ---------- Điều hành Cổng Nội Bộ ----------
    setStaffTab(tab) {
      ui.staffTab = tab;
      renderStaffPortal();
    },

    approveOrder(orderId) {
      const prevRev = Store.getState().monthlyRevenue || 0;
      const target = window.MEKONG_INTERNAL.breakEvenConfig.monthlyTargetRevenue;
      const res = Store.approveAndDispatchOrder(orderId);
      if (!res.ok) {
        UI.showToast(res.message, 'error');
        return;
      }
      if (prevRev < target && res.monthlyRevenue >= target) {
        UI.showToast(`Đã xuất kho đơn ${orderId}. Doanh thu tháng đạt ${UI.formatVND(res.monthlyRevenue)} — Vượt điểm hòa vốn!`, 'success');
      } else {
        UI.showToast(`Đã xuất kho đơn ${orderId}, cộng +${UI.formatVND(res.order.total)} vào doanh thu tháng.`, 'success');
      }
    },

    advanceBatch(batchId) {
      const res = Store.advanceBatchStage(batchId);
      if (res.ok) {
        const stName = window.MEKONG_INTERNAL.productionStages[res.batch.currentStage - 1].name;
        UI.showToast(`Lô ${batchId} đã chuyển sang công đoạn ${res.batch.currentStage}/6: ${stName}.`, 'info');
      } else {
        UI.showToast(res.message, 'warning');
      }
    },

    stockBatch(batchId) {
      const res = Store.stockFinishedBatch(batchId);
      UI.showToast(res.message, res.ok ? 'success' : 'error');
    },

    handleCreateBatch(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.createProductionBatch({
        productId: fd.get('productId'),
        particleSize: fd.get('particleSize'),
        plannedQty: fd.get('plannedQty')
      });
      UI.showToast(res.ok ? `Đã mở lệnh sản xuất lô ${res.batch.id}.` : res.message, res.ok ? 'success' : 'error');
    },

    handleManualStock(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.addManualStock(fd.get('productId'), fd.get('qty'));
      UI.showToast(res.message, res.ok ? 'success' : 'error');
    },

    handleAddHannaLog(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.addHannaLog({
        palletCode: fd.get('palletCode'),
        lotCode: fd.get('lotCode'),
        productLine: fd.get('productLine'),
        ecValue: fd.get('ecValue'),
        phValue: fd.get('phValue'),
        moistureValue: fd.get('moistureValue')
      });
      if (res.ok) {
        UI.showToast(`Đã lưu kết quả đo Hanna cho pallet ${res.entry.palletCode}.`, 'success');
      } else {
        UI.showToast(res.message, 'error');
      }
    },

    openPalletQrModal(logId) {
      const entry = (Store.getState().hannaLogs || []).find((r) => r.id === logId);
      const content = document.getElementById('pallet-qr-modal-content');
      if (!entry || !content || !Views.palletQrModal) return;
      content.innerHTML = Views.palletQrModal(entry);
      showModal('pallet-qr-modal-root');
    },

    closePalletQrModal: () => hideModal('pallet-qr-modal-root'),

    printPalletLabel() {
      UI.printWithMode('printing-label');
    },

    handleAddScaleTicket(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.addScaleTicket({
        shiftName: fd.get('shiftName'),
        rawHuskKg: fd.get('rawHuskKg'),
        erpPlatform: fd.get('erpPlatform')
      });
      if (res.ok) {
        const extra = res.ticket.byproductBales > 0 ? ` và cộng +${res.ticket.byproductBales} bao phụ phẩm vào kho` : '';
        UI.showToast(`Đã đồng bộ phiếu cân ${res.ticket.ticketId} (${res.ticket.rawHuskKg} kg → ${res.ticket.chipsKg} kg Chips)${extra}.`, 'success');
      } else {
        UI.showToast(res.message, 'error');
      }
    },

    setCctvZone(zoneId) {
      ui.cctvZone = zoneId;
      renderStaffPortal();
    },

    selectOrgUnit(unitId) {
      ui.selectedOrgUnit = unitId;
      renderStaffPortal();
    },

    resetData() {
      Store.reset();
      UI.showToast('Đã đặt lại dữ liệu kho, đơn hàng và nhật ký vận hành về trạng thái gốc.', 'info');
    }
  };
})();

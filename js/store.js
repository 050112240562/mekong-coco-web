/**
 * Mekong Coco Chips — Quản lý trạng thái lưu trữ (localStorage)
 * Phần dữ liệu vận hành nội bộ chỉ được gắn vào sau khi mở khóa Cổng Nội Bộ.
 */

window.MekongStore = (function () {
  const STORAGE_KEY = 'mekong_coco_state_v1';
  const LEGACY_KEYS = ['cocoterra_vietnam_state_v1', 'cocoterra_vietnam_state_v2'];
  const DATA = window.MEKONG_DATA;
  const BATCH_LETTERS = 'FGHJKLMNPQRSTUVWXYZ';

  let internal = null;
  const listeners = [];

  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  const pad = (n) => String(n).padStart(2, '0');

  function nowText() {
    const d = new Date();
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function todayText() {
    const d = new Date();
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  function getProduct(productId) {
    return DATA.products.find((p) => p.id === productId);
  }

  function getOption(product, optionId) {
    return product.options.find((o) => o.id === optionId) || product.options[0];
  }

  function buildInitialState() {
    const inventory = {};
    DATA.products.forEach((p) => { inventory[p.id] = p.initialStock; });
    return {
      cart: [],
      inventory,
      orders: clone(DATA.initialOrders),
      qcLots: clone(DATA.initialQcLots),
      rfqRequests: [],
      orderCounter: 893
    };
  }

  function applyInternalDefaults(target) {
    if (!internal) return;
    if (!Array.isArray(target.batches)) {
      target.batches = clone(internal.initialBatches);
      target.batchCounter = 0;
    }
    if (typeof target.monthlyRevenue !== 'number') {
      target.monthlyRevenue = internal.breakEvenConfig.initialMonthRevenue;
    }
    if (!Array.isArray(target.hannaLogs)) {
      target.hannaLogs = clone(internal.techMonitoring.initialHannaLogs);
    }
    if (!Array.isArray(target.scaleLogs)) {
      target.scaleLogs = clone(internal.techMonitoring.initialScaleLogs);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage write error:', e);
    }
  }

  function load() {
    try {
      LEGACY_KEYS.forEach((k) => localStorage.removeItem(k));
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign(buildInitialState(), JSON.parse(raw));
    } catch (e) {
      console.warn('localStorage read error:', e);
    }
    return buildInitialState();
  }

  let state = load();
  save();

  function notify() {
    save();
    listeners.forEach((fn) => fn(state));
  }

  function cartQtyFor(productId, exceptOptionId) {
    return state.cart
      .filter((i) => i.productId === productId && i.size !== exceptOptionId)
      .reduce((sum, i) => sum + i.qty, 0);
  }

  return {
    getState: () => state,
    subscribe: (fn) => listeners.push(fn),
    getProduct,

    attachInternal(internalData) {
      internal = internalData;
      applyInternalDefaults(state);
      save();
    },

    reset() {
      state = buildInitialState();
      applyInternalDefaults(state);
      notify();
    },

    getStock(productId) {
      return state.inventory[productId] ?? 0;
    },

    addToCart(productId, optionId, qty = 1) {
      const product = getProduct(productId);
      if (!product) return { ok: false, message: 'Không tìm thấy sản phẩm.' };

      const option = getOption(product, optionId);
      const available = this.getStock(productId);
      if (cartQtyFor(productId) + qty > available) {
        return { ok: false, message: `Kho hiện còn ${available} ${product.unit}.` };
      }

      const unitPrice = (product.priceBySize && product.priceBySize[option.id]) ?? product.price;
      const existing = state.cart.find((i) => i.productId === productId && i.size === option.id);
      if (existing) {
        existing.price = unitPrice;
        existing.qty += qty;
      } else {
        state.cart.push({
          productId: product.id,
          name: product.name,
          size: option.id,
          sizeLabel: option.label,
          price: unitPrice,
          unit: product.unit,
          image: product.image,
          qty
        });
      }
      notify();
      return { ok: true, message: `Đã thêm ${qty} ${product.unit} ${product.name} (${option.label}) vào giỏ.` };
    },

    updateCartQty(productId, optionId, delta) {
      const idx = state.cart.findIndex((i) => i.productId === productId && i.size === optionId);
      if (idx === -1) return { ok: true };

      const item = state.cart[idx];
      const nextQty = item.qty + delta;
      if (nextQty <= 0) {
        state.cart.splice(idx, 1);
      } else {
        const available = this.getStock(productId);
        if (nextQty + cartQtyFor(productId, optionId) > available) {
          return { ok: false, message: `Kho hiện còn ${available} ${item.unit}.` };
        }
        item.qty = nextQty;
      }
      notify();
      return { ok: true };
    },

    removeFromCart(productId, optionId) {
      state.cart = state.cart.filter((i) => !(i.productId === productId && i.size === optionId));
      notify();
    },

    getCartSummary() {
      const itemCount = state.cart.reduce((s, i) => s + i.qty, 0);
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const tiers = DATA.discountTiers || [
        { minAmount: DATA.discountThreshold, rate: DATA.discountRate, labelVi: 'Từ 5.000.000₫ — Giảm 5%', labelEn: 'From 5M VND — 5% off' },
        { minAmount: 0, rate: 0, labelVi: 'Dưới 5.000.000₫ — Giá niêm yết', labelEn: 'Under 5M VND — List price' }
      ];
      const activeTier = tiers.find((t) => subtotal >= t.minAmount) || tiers[tiers.length - 1];
      const nextTier = [...tiers].reverse().find((t) => t.minAmount > subtotal) || null;
      const eligibleDiscount = activeTier.rate > 0;
      const discount = Math.round(subtotal * activeTier.rate);
      return {
        itemCount,
        subtotal,
        eligibleDiscount,
        discountRate: activeTier.rate,
        discountTierLabelVi: activeTier.labelVi,
        discountTierLabelEn: activeTier.labelEn,
        nextTier,
        discount,
        total: subtotal - discount,
        remainingForDiscount: nextTier ? Math.max(0, nextTier.minAmount - subtotal) : 0
      };
    },

    createOrder({ customerName, phone, address, paymentMode }) {
      if (state.cart.length === 0) return { ok: false, message: 'Giỏ hàng đang trống.' };

      const summary = this.getCartSummary();
      const year = new Date().getFullYear();
      const order = {
        id: `MCC-${year}-${String(state.orderCounter++).padStart(4, '0')}`,
        createdAt: nowText(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: clone(state.cart),
        subtotal: summary.subtotal,
        discount: summary.discount,
        total: summary.total,
        paymentMode,
        paidAmount: paymentMode === 'deposit30' ? Math.round(summary.total * DATA.depositRate) : summary.total,
        status: 'pending_payment',
        paymentConfirmedAt: null,
        dispatchedAt: null
      };

      state.orders.unshift(order);
      state.cart = [];
      notify();
      return { ok: true, order };
    },

    confirmOrderPayment(orderId) {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return { ok: false, message: 'Không tìm thấy đơn hàng.' };
      order.status = 'paid_pending_dispatch';
      order.paymentConfirmedAt = nowText();
      notify();
      return { ok: true, order };
    },

    approveAndDispatchOrder(orderId) {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return { ok: false, message: 'Không tìm thấy đơn hàng.' };
      if (order.status === 'dispatched') return { ok: false, message: 'Đơn hàng đã xuất kho trước đó.' };

      for (const item of order.items) {
        const stock = this.getStock(item.productId);
        if (stock < item.qty) {
          return { ok: false, message: `Không đủ tồn kho "${item.name}" (cần ${item.qty}, còn ${stock}).` };
        }
      }

      order.items.forEach((item) => {
        state.inventory[item.productId] = Math.max(0, (state.inventory[item.productId] || 0) - item.qty);
      });
      order.status = 'dispatched';
      order.dispatchedAt = nowText();
      state.monthlyRevenue = (state.monthlyRevenue || 0) + order.total;

      notify();
      return { ok: true, order, monthlyRevenue: state.monthlyRevenue };
    },

    advanceBatchStage(batchId) {
      const batch = (state.batches || []).find((b) => b.id === batchId);
      if (!batch) return { ok: false, message: 'Không tìm thấy lô sản xuất.' };
      if (batch.currentStage >= 6) return { ok: false, message: 'Lô đã ở công đoạn cuối.' };
      batch.currentStage += 1;
      batch.updatedAt = nowText();
      notify();
      return { ok: true, batch };
    },

    stockFinishedBatch(batchId) {
      const batch = (state.batches || []).find((b) => b.id === batchId);
      if (!batch) return { ok: false, message: 'Không tìm thấy lô sản xuất.' };
      if (batch.currentStage < 6) return { ok: false, message: 'Lô chưa tới công đoạn Đóng gói nhập kho.' };
      if (batch.stocked) return { ok: false, message: 'Lô này đã nhập kho.' };

      state.inventory[batch.productId] = (state.inventory[batch.productId] || 0) + batch.plannedQty;
      batch.stocked = true;
      batch.updatedAt = nowText();

      const product = getProduct(batch.productId);
      const hasCoa = state.qcLots.some((l) => l.lotCode.toUpperCase() === batch.id.toUpperCase());
      if (!hasCoa) {
        state.qcLots.unshift({
          lotCode: batch.id,
          productionDate: todayText(),
          productName: batch.productName,
          particleSize: batch.particleSize,
          ecValue: `${(0.31 + Math.random() * 0.14).toFixed(2)} mS/cm`,
          ecLimit: '< 0.5 mS/cm',
          moisture: `${(12.5 + Math.random() * 1.9).toFixed(1)}%`,
          moistureLimit: '12% – 15%',
          expansion: product && product.qc ? product.qc.expansionValue : null,
          expansionLimit: product && product.qc ? product.qc.expansionLimit : null,
          ph: '6.1',
          certifications: ['ISO 9001:2015', 'OMRI Listed'],
          inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
          status: 'ĐẠT CHUẨN XUẤT XƯỞNG'
        });
      }

      notify();
      return { ok: true, message: `Đã nhập kho +${batch.plannedQty} ${batch.unit} (${batch.productName}), cấp phiếu COA lô ${batch.id}.` };
    },

    createProductionBatch({ productId, particleSize, plannedQty, supervisor }) {
      const product = getProduct(productId);
      if (!product) return { ok: false, message: 'Sản phẩm không hợp lệ.' };
      const qty = parseInt(plannedQty, 10);
      if (!qty || qty <= 0) return { ok: false, message: 'Số lượng phải lớn hơn 0.' };

      const d = new Date();
      const prefix = `LOT-${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
      const usedIds = new Set([...(state.batches || []).map((b) => b.id), ...state.qcLots.map((l) => l.lotCode)]);
      let id;
      do {
        const n = state.batchCounter++;
        const letter = BATCH_LETTERS[n % BATCH_LETTERS.length];
        const round = Math.floor(n / BATCH_LETTERS.length);
        id = `${prefix}${letter}${round > 0 ? round : ''}`;
      } while (usedIds.has(id));

      const option = getOption(product, particleSize);
      const batch = {
        id,
        productId: product.id,
        productName: product.name,
        particleSize: option.label,
        plannedQty: qty,
        unit: product.unit,
        currentStage: 1,
        stocked: false,
        supervisor: supervisor || 'Quản đốc kiêm QC — Phạm Quỳnh Anh',
        updatedAt: nowText()
      };

      state.batches.unshift(batch);
      notify();
      return { ok: true, batch };
    },

    addManualStock(productId, qty) {
      const product = getProduct(productId);
      const amount = parseInt(qty, 10);
      if (!product || !amount || amount <= 0) return { ok: false, message: 'Thông tin nhập kho không hợp lệ.' };
      state.inventory[productId] = (state.inventory[productId] || 0) + amount;
      notify();
      return { ok: true, message: `Đã nhập +${amount} ${product.unit} ${product.name}.` };
    },

    addHannaLog({ palletCode, lotCode, productLine, ecValue, phValue, moistureValue, inspector }) {
      const ec = parseFloat(ecValue);
      const ph = parseFloat(phValue);
      const moist = parseFloat(moistureValue);
      if (Number.isNaN(ec) || Number.isNaN(ph) || Number.isNaN(moist)) {
        return { ok: false, message: 'Vui lòng nhập đầy đủ chỉ số EC, pH và Độ ẩm hợp lệ.' };
      }
      const passed = ec < 0.5 && moist >= 11.5 && moist <= 15.5 && ph >= 5.5 && ph <= 6.8;
      const entry = {
        id: `QC-${Date.now().toString().slice(-5)}`,
        palletCode: (palletCode || '').trim().toUpperCase(),
        lotCode: (lotCode || 'LOT-2026-12A').trim().toUpperCase(),
        productLine: productLine || 'Pallet sỉ 200 khối 5kg Low EC',
        meterModel: 'Hanna HI9813-6 & HI98331',
        ec: `${ec.toFixed(2)} mS/cm`,
        ph: ph.toFixed(1),
        moisture: `${moist.toFixed(1)}%`,
        measuredAt: nowText(),
        inspector: inspector || 'Quản đốc kiêm QC — Phạm Quỳnh Anh',
        passed
      };
      state.hannaLogs = state.hannaLogs || [];
      state.hannaLogs.unshift(entry);
      notify();
      return { ok: true, entry };
    },

    addScaleTicket({ shiftName, rawHuskKg, erpPlatform }) {
      const raw = parseFloat(rawHuskKg);
      if (!raw || raw <= 0) return { ok: false, message: 'Khối lượng vỏ dừa thô phải lớn hơn 0 kg.' };

      const ratios = internal ? internal.techMonitoring.yieldStandard : { chipsPct: 0.68, byproductPct: 0.22, lossPct: 0.10 };
      const chipsKg = Math.round(raw * ratios.chipsPct);
      const byproductKg = Math.round(raw * ratios.byproductPct);
      const lossKg = Math.max(0, Math.round(raw) - chipsKg - byproductKg);

      const byproductBales = Math.floor(byproductKg / 10);
      if (byproductBales > 0 && state.inventory['coir-fiber'] !== undefined) {
        state.inventory['coir-fiber'] += byproductBales;
      }

      const ticket = {
        ticketId: `WGH-2026-${String(210 + (state.scaleLogs ? state.scaleLogs.length : 0) + 1)}`,
        weighedAt: nowText(),
        shiftName: shiftName || 'Ca ngày (07:30 – 16:30)',
        rawHuskKg: Math.round(raw),
        chipsKg,
        byproductKg,
        byproductBales,
        lossKg,
        erpPlatform: erpPlatform || 'Odoo Manufacturing / KiotViet Sản xuất',
        synced: true
      };
      state.scaleLogs = state.scaleLogs || [];
      state.scaleLogs.unshift(ticket);
      notify();
      return { ok: true, ticket };
    },

    submitRfq(payload) {
      const entry = Object.assign({
        id: `RFQ-${new Date().getFullYear()}-${100 + state.rfqRequests.length + 1}`,
        createdAt: nowText()
      }, payload);
      state.rfqRequests.unshift(entry);
      notify();
      return entry;
    }
  };
})();

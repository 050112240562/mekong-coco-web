/**
 * Mekong Coco Chips — Dữ liệu vận hành nội bộ (Song ngữ VI / EN)
 * Chỉ nạp vào trình duyệt sau khi xác thực mã PIN Cổng Nội Bộ.
 */

window.MEKONG_INTERNAL = {
  breakEvenConfig: {
    monthlyFixedCost: 48000000,
    contributionMarginRatio: 0.40,
    monthlyTargetRevenue: 120000000,
    initialMonthRevenue: 109000000
  },

  productionStages: [
    { step: 1, key: 'pre_process', name: 'Tiền xử lý', nameEn: 'Pre-processing', short: 'Tiền xử lý', shortEn: 'Pre-process', desc: 'Tiếp nhận qua trạm cân sàn, phân loại và làm sạch vỏ dừa nguyên liệu.', descEn: 'Weigh raw husks on the 1-ton floor scale, sort, and clean input material.' },
    { step: 2, key: 'bio_compost', name: 'Ủ sinh học', nameEn: 'Bio-stabilization', short: 'Ủ sinh học', shortEn: 'Bio-aging', desc: 'Ổn định nguyên liệu trong khu vực có mái che theo quy trình nội bộ.', descEn: 'Stabilize raw husk stock under covered bays per internal protocol.' },
    { step: 3, key: 'cut_screen', name: 'Gia công & Sàng phân loại', nameEn: 'Cutting & Screening', short: 'Gia công & Sàng', shortEn: 'Cut & Screen', desc: 'Cắt chip định hình 8–15mm, 15–25mm, 20–30mm; thu hồi mụn và sợi xơ.', descEn: 'Cut chips into 8–15mm, 15–25mm, 20–30mm grades and collect coir fiber.' },
    { step: 4, key: 'desalt_wash', name: 'Rửa khử muối', nameEn: 'Desalting Wash', short: 'Rửa khử muối', shortEn: 'Desalt Wash', desc: 'Ngâm xả nước sạch và kiểm soát đầu ra bằng máy đo Hanna đạt Low EC.', descEn: 'Wash out soluble salts and verify Low EC output with Hanna meters.' },
    { step: 5, key: 'press_dry', name: 'Ép & Sấy khô', nameEn: 'Drying & Pressing', short: 'Ép & Sấy khô', shortEn: 'Dry & Press', desc: 'Phơi/sấy hạ ẩm về mức 12%–15% và ép thủy lực thành khối 5kg.', descEn: 'Dry to 12%–15% moisture and hydraulically compress into 5kg blocks.' },
    { step: 6, key: 'pack_stock', name: 'Đóng gói nhập kho', nameEn: 'Packing & Stock-in', short: 'Đóng gói nhập kho', shortEn: 'Pack & Stock', desc: 'Xếp pallet, quấn màng PE, dán tem QR truy xuất COA và nhập kho sạch.', descEn: 'Palletize, PE-wrap, apply COA QR labels, and stock into clean warehouse.' }
  ],

  initialBatches: [
    {
      id: 'LOT-2026-12C',
      productId: 'block-lowec',
      productName: 'Khối nén 5kg Washed Low EC',
      particleSize: '15–25mm',
      plannedQty: 400,
      unit: 'khối 5kg',
      currentStage: 5,
      stocked: false,
      supervisor: 'Quản đốc kiêm QC — Phạm Quỳnh Anh',
      updatedAt: '08/12/2026 16:30'
    },
    {
      id: 'LOT-2026-12D',
      productId: 'pallet-200',
      productName: 'Pallet sỉ 200 khối 5kg Low EC',
      particleSize: '15–25mm',
      plannedQty: 6,
      unit: 'pallet (200 khối)',
      currentStage: 4,
      stocked: false,
      supervisor: 'Quản đốc kiêm QC — Phạm Quỳnh Anh',
      updatedAt: '08/12/2026 15:10'
    },
    {
      id: 'LOT-2026-12E',
      productId: 'block-cabuf',
      productName: 'Khối nén 5kg Ca-Buffered cao cấp',
      particleSize: '8–15mm',
      plannedQty: 300,
      unit: 'khối 5kg',
      currentStage: 2,
      stocked: false,
      supervisor: 'Quản đốc kiêm QC — Phạm Quỳnh Anh',
      updatedAt: '08/12/2026 11:45'
    }
  ],

  techMonitoring: {
    hannaEquipment: {
      ecPhMeter: 'Hanna HI9813-6 & Đầu dò trực tiếp HI98331',
      ecPhMeterEn: 'Hanna HI9813-6 & HI98331 Direct Substrate Probe',
      moistureMeter: 'Thiết bị đo ẩm độ chuyên dụng xơ dừa (12% – 15%)',
      calibrationCycle: 'Hiệu chuẩn dung dịch chuẩn 1.413 µS/cm và pH 7.01 đầu mỗi ca sáng',
      calibrationCycleEn: 'Calibrated with 1,413 µS/cm and pH 7.01 standards at the start of every morning shift'
    },

    initialHannaLogs: [
      {
        id: 'QC-8041',
        palletCode: 'MCC-PLT-12A-01',
        lotCode: 'LOT-2026-12A',
        productLine: 'Pallet sỉ 200 khối 5kg Low EC (15–25mm)',
        meterModel: 'Hanna HI9813-6 & HI98331',
        ec: '0.35 mS/cm',
        ph: '6.1',
        moisture: '13.2%',
        measuredAt: '08/12/2026 14:15',
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        passed: true
      },
      {
        id: 'QC-8040',
        palletCode: 'MCC-PLT-12A-02',
        lotCode: 'LOT-2026-12A',
        productLine: 'Pallet sỉ 200 khối 5kg Low EC (15–25mm)',
        meterModel: 'Hanna HI9813-6 & HI98331',
        ec: '0.38 mS/cm',
        ph: '6.0',
        moisture: '13.6%',
        measuredAt: '08/12/2026 10:40',
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        passed: true
      },
      {
        id: 'QC-8039',
        palletCode: 'MCC-PLT-12B-01',
        lotCode: 'LOT-2026-12B',
        productLine: 'Khối nén 5kg Ca-Buffered cao cấp (8–15mm)',
        meterModel: 'Hanna HI9813-6 & HI98331',
        ec: '0.39 mS/cm',
        ph: '6.2',
        moisture: '12.8%',
        measuredAt: '07/12/2026 16:05',
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        passed: true
      },
      {
        id: 'QC-8038',
        palletCode: 'MCC-PLT-11C-04',
        lotCode: 'LOT-2026-11C',
        productLine: 'Bao dừa chip rời 100L (20–30mm)',
        meterModel: 'Hanna HI9813-6 & HI98331',
        ec: '0.32 mS/cm',
        ph: '6.1',
        moisture: '14.0%',
        measuredAt: '06/12/2026 15:20',
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        passed: true
      }
    ],

    scaleSystem: {
      model: 'Trạm cân sàn điện tử công nghiệp 1.000 kg (Loadcell chuẩn OIML, bước nhảy 0.2 kg)',
      modelEn: '1,000 kg Industrial Floor Scale (OIML Loadcells, 0.2 kg division)',
      erpIntegration: 'Kết nối cổng RS-232 / TCP tự động đẩy phiếu cân vào KiotViet Sản xuất / Odoo ERP',
      erpIntegrationEn: 'RS-232 / TCP integration pushing shift weight tickets to KiotViet Manufacturing / Odoo ERP'
    },

    yieldStandard: {
      chipsPct: 0.68,
      byproductPct: 0.22,
      lossPct: 0.10,
      breakdown: [
        { label: 'Coco Chips thành phẩm', labelEn: 'Finished Coco Chips', pct: 68, color: 'bg-forest', textCls: 'text-forest', desc: 'Hạt chip đúng cỡ 8–15mm / 15–25mm / 20–30mm chuyển sang rửa – ép khối.', descEn: 'Graded 8–15mm / 15–25mm / 20–30mm chips sent to desalting wash and block press.' },
        { label: 'Mụn & Xơ dừa phụ phẩm', labelEn: 'Coir Fiber & Pith By-product', pct: 22, color: 'bg-terracotta', textCls: 'text-terracotta-dark', desc: 'Thu hồi riêng qua lưới sàng dưới và tự động cộng vào kho phụ phẩm 55.000₫/bao.', descEn: 'Collected via lower screens and auto-credited into byproduct bale inventory (55,000 VND/bale).' },
        { label: 'Hao hụt ẩm độ & bụi mịn', labelEn: 'Moisture & Fine Dust Loss', pct: 10, color: 'bg-slate-400', textCls: 'text-slate-600', desc: 'Độ ẩm bay hơi tự nhiên qua khâu sấy/phơi và bụi tạp chất thu gom.', descEn: 'Natural moisture evaporation during drying and collected fine dust.' }
      ]
    },

    initialScaleLogs: [
      {
        ticketId: 'WGH-2026-210',
        weighedAt: '08/12/2026 16:45',
        shiftName: 'Ca ngày 08/12 (07:30 – 16:30)',
        rawHuskKg: 4500,
        chipsKg: 3060,
        byproductKg: 990,
        byproductBales: 99,
        lossKg: 450,
        erpPlatform: 'Odoo Manufacturing',
        synced: true
      },
      {
        ticketId: 'WGH-2026-209',
        weighedAt: '07/12/2026 16:50',
        shiftName: 'Ca ngày 07/12 (07:30 – 16:30)',
        rawHuskKg: 4200,
        chipsKg: 2856,
        byproductKg: 924,
        byproductBales: 92,
        lossKg: 420,
        erpPlatform: 'KiotViet Sản xuất',
        synced: true
      },
      {
        ticketId: 'WGH-2026-208',
        weighedAt: '06/12/2026 16:40',
        shiftName: 'Ca ngày 06/12 (07:30 – 16:30)',
        rawHuskKg: 4000,
        chipsKg: 2720,
        byproductKg: 880,
        byproductBales: 88,
        lossKg: 400,
        erpPlatform: 'Odoo Manufacturing',
        synced: true
      }
    ],

    cctvZones: [
      { id: 'all', name: 'Tất cả 8 Camera', nameEn: 'All 8 Cameras' },
      { id: 'raw_fire', name: 'Cam 1–2: Kho vỏ khô PCCC', nameEn: 'Cam 1–2: Dry Husk & Fire Safety' },
      { id: 'cut_dry', name: 'Cam 3–4: Cắt–Sàng & Lò sấy', nameEn: 'Cam 3–4: Cutting & Drying' },
      { id: 'press_clean', name: 'Cam 5–6: Ép khối & Kho sạch', nameEn: 'Cam 5–6: Press & Clean Store' },
      { id: 'gate_cont', name: 'Cam 7–8: Cổng & Sân Cont 40HC', nameEn: 'Cam 7–8: Gate & 40HC Yard' }
    ],

    cctvCameras: [
      { id: 'CAM-01', zone: 'raw_fire', zoneLabel: 'Kho vỏ khô PCCC', zoneLabelEn: 'Dry Husk Fire Zone', name: 'Kho vỏ dừa khô — Dãy A & B', nameEn: 'Dry Coconut Husk Store — Bays A & B', fps: '1080p · 25fps', fireStatus: 'An toàn PCCC · Đầu báo khói bình thường', fireStatusEn: 'Fire Safe · Smoke sensors normal', detail: 'Khu tập kết vỏ dừa thô thông thoáng, lối đi xe nâng rộng 3.5m.', detailEn: 'Ventilated raw husk bays with 3.5m clear forklift aisle.' },
      { id: 'CAM-02', zone: 'raw_fire', zoneLabel: 'Kho vỏ khô PCCC', zoneLabelEn: 'Dry Husk Fire Zone', name: 'Trạm bơm & Tủ họng nước PCCC vách tường', nameEn: 'Fire Pump & Wall Hydrant Station', fps: '1080p · 25fps', fireStatus: 'An toàn PCCC · Áp lực nước 4.2 bar', fireStatusEn: 'Fire Safe · Hydrant pressure 4.2 bar', detail: 'Bình chữa cháy bột ABC/CO2 và cuộn vòi PCCC niêm phong đầy đủ.', detailEn: 'ABC/CO2 extinguishers and fire hose reels sealed and ready.' },
      { id: 'CAM-03', zone: 'cut_dry', zoneLabel: 'Xưởng cắt–sàng & Lò sấy', zoneLabelEn: 'Cut–Screen & Dryer', name: 'Cụm máy cắt chip & Lồng sàng 3 cỡ', nameEn: 'Chip Cutter & 3-Deck Rotary Screen', fps: '1080p · 25fps', fireStatus: 'An toàn · Hệ thống thu bụi trung tâm BẬT', fireStatusEn: 'Safe · Central dust collector ON', detail: '2 công nhân vận hành đầy đủ bảo hộ khẩu trang và kính chắn bụi.', detailEn: '2 operators wearing full dust-mask and eye protection.' },
      { id: 'CAM-04', zone: 'cut_dry', zoneLabel: 'Xưởng cắt–sàng & Lò sấy', zoneLabelEn: 'Cut–Screen & Dryer', name: 'Buồng sấy hạ ẩm & Băng tải ra liệu', nameEn: 'Drying Chamber & Output Conveyor', fps: '1080p · 25fps', fireStatus: 'An toàn PCCC · Vách ngăn cách nhiệt chuẩn', fireStatusEn: 'Fire Safe · Insulated barrier normal', detail: 'Kiểm soát ẩm độ đầu ra 12%–15% trước khi chuyển sang khu ép.', detailEn: 'Stabilizing output moisture at 12%–15% prior to pressing.' },
      { id: 'CAM-05', zone: 'press_clean', zoneLabel: 'Khu ép khối & Kho sạch', zoneLabelEn: 'Press & Clean Store', name: 'Cụm máy ép thủy lực khối 5kg', nameEn: '5kg Hydraulic Block Press Line', fps: '1080p · 25fps', fireStatus: 'An toàn · Áp suất dầu thủy lực ổn định', fireStatusEn: 'Safe · Hydraulic pressure nominal', detail: 'Ép định hình khối 30×30×12cm và chuyển qua bàn cân kiểm tra.', detailEn: 'Compressing 30×30×12cm blocks and routing to check-weigher.' },
      { id: 'CAM-06', zone: 'press_clean', zoneLabel: 'Khu ép khối & Kho sạch', zoneLabelEn: 'Press & Clean Store', name: 'Kho sạch thành phẩm Pallet chờ xuất', nameEn: 'Finished Goods Pallet Warehouse', fps: '1080p · 25fps', fireStatus: 'An toàn PCCC · Kho khô ráo, không rò ẩm', fireStatusEn: 'Fire Safe · Dry storage verified', detail: 'Pallet xếp trên kệ gỗ ISPM-15, quấn màng PE và dán tem QR COA.', detailEn: 'ISPM-15 pallets PE-wrapped and tagged with COA QR labels.' },
      { id: 'CAM-07', zone: 'gate_cont', zoneLabel: 'Cổng xưởng & Sân đóng Cont 40HC', zoneLabelEn: 'Gate & 40HC Loading', name: 'Cổng chính & Bàn cân sàn điện tử 1 tấn', nameEn: 'Main Gate & 1-Ton Floor Scale', fps: '1080p · 25fps', fireStatus: 'An ninh 24/7 · Trạm cân đồng bộ ERP', fireStatusEn: '24/7 Security · Scale synced to ERP', detail: 'Kiểm soát phương tiện nhập vỏ dừa và ghi nhận chấm công ca.', detailEn: 'Inbound husk truck control and shift attendance logging.' },
      { id: 'CAM-08', zone: 'gate_cont', zoneLabel: 'Cổng xưởng & Sân đóng Cont 40HC', zoneLabelEn: 'Gate & 40HC Loading', name: 'Sân bãi & Cầu dẫn đóng Container 40HC', nameEn: '40HC Container Loading Dock', fps: '1080p · 25fps', fireStatus: 'An toàn xếp dỡ · Lối thoát hiểm thông thoáng', fireStatusEn: 'Safe loading · Clear emergency exit', detail: 'Xe nâng xếp pallet lên container 40HC đi cảng Cát Lái.', detailEn: 'Forklift stuffing pallets into 40HC container bound for Cat Lai.' }
    ]
  },

  hrOrganization: {
    operatingRegime: {
      shiftPattern: '1 ca × 8 giờ/ngày (07:30 – 16:30)',
      shiftPatternEn: '1 shift × 8 hrs/day (07:30 – 16:30)',
      workingDays: '300 ngày/năm (25 ngày/tháng)',
      workingDaysEn: '300 days/year (25 days/month)',
      totalHeadcount: '13 – 14 nhân sự',
      totalHeadcountEn: '13 – 14 staff'
    },

    directorNode: {
      id: 'bod',
      title: 'Ban Giám đốc Điều hành',
      titleEn: 'Executive Management',
      subtitle: 'Công ty TNHH Nông nghiệp Công nghệ cao Mekong Coco',
      subtitleEn: 'Mekong Coco High-Tech Agriculture Co., Ltd',
      groupLabel: 'Điều hành chung',
      groupLabelEn: 'General Management',
      headcount: 'Điều hành trực tiếp',
      headcountEn: 'Direct Oversight',
      duties: [
        'Phê duyệt kế hoạch sản xuất tháng, hợp đồng xuất khẩu FOB/CIF và hạn mức công nợ đại lý B2B.',
        'Kiểm soát chi phí định mức toàn xưởng, an toàn PCCC và chất lượng lô hàng xuất khẩu.',
        'Điều phối trực tiếp giữa Khối Quản lý/Gián tiếp (SG&A) và Khối Vận hành Trực tiếp tại xưởng (COGS).'
      ],
      dutiesEn: [
        'Approve monthly production schedules, FOB/CIF export contracts, and distributor credit limits.',
        'Oversee plant yield norms, fire safety compliance, and export batch quality.',
        'Coordinate directly between Indirect Management (SG&A) and Direct Plant Operations (COGS).'
      ]
    },

    indirectUnits: [
      {
        id: 'qc_manager',
        title: 'Quản đốc Xưởng kiêm QC',
        titleEn: 'Plant Foreman & QC Lead',
        headcount: '01 người',
        headcountEn: '01 staff',
        accounting: 'SG&A (Chi phí Quản lý)',
        accountingEn: 'SG&A (Admin Expense)',
        duties: [
          'Điều hành trực tiếp 9 công nhân sản xuất tại xưởng theo kế hoạch lệnh sản xuất hàng ngày.',
          'Đo kiểm chỉ số EC, pH và Độ ẩm từng lô/pallet bằng thiết bị Hanna; ký phát hành phiếu COA và in tem QR.',
          'Giám sát định mức thu hồi 68% Coco Chips – 22% phụ phẩm trên hệ thống ERP và kiểm tra an toàn PCCC cuối ca.'
        ],
        dutiesEn: [
          'Supervise all 9 direct workshop operators on daily production orders.',
          'Measure EC, pH, and moisture per lot/pallet with Hanna meters; sign COA reports and print QR labels.',
          'Monitor 68% Chips / 22% byproduct ERP yield norms and conduct end-of-shift fire safety checks.'
        ]
      },
      {
        id: 'warehouse_acc',
        title: 'Kế toán Kho & Xuất hóa đơn',
        titleEn: 'Warehouse Accountant & Invoicing',
        headcount: '01 người',
        headcountEn: '01 staff',
        accounting: 'SG&A (Chi phí Quản lý)',
        accountingEn: 'SG&A (Admin Expense)',
        duties: [
          'Đối chiếu số liệu phiếu cân sàn điện tử 1 tấn trên KiotViet Sản xuất / Odoo ERP với thẻ kho thực tế.',
          'Xác nhận thanh toán VietQR, lập phiếu xuất kho, phát hành hóa đơn VAT điện tử và bộ chứng từ giao hàng.',
          'Chấm công ca sản xuất, theo dõi công nợ nhà cung cấp vỏ dừa Bến Tre và đại lý sỉ.'
        ],
        dutiesEn: [
          'Reconcile 1-ton floor scale ERP tickets (KiotViet / Odoo) against physical warehouse ledgers.',
          'Verify VietQR transfers, issue dispatch slips, e-VAT invoices, and delivery paperwork.',
          'Manage shift timesheets, Ben Tre husk supplier payables, and B2B distributor receivables.'
        ]
      },
      {
        id: 'b2b_sales',
        title: 'Kinh doanh B2B & Xuất khẩu',
        titleEn: 'B2B Sales & Export Desk',
        headcount: '01 – 02 người',
        headcountEn: '01 – 02 staff',
        accounting: 'SG&A (Chi phí Bán hàng)',
        accountingEn: 'SG&A (Selling Expense)',
        duties: [
          'Phát triển đại lý vật tư nông nghiệp, trang trại nhà kính Lâm Đồng – Đông Nam Bộ và khách hàng OEM quốc tế.',
          'Xử lý yêu cầu báo giá container 20ft/40HC, phối hợp đơn vị giao nhận làm kiểm dịch thực vật và C/O.',
          'Chăm sóc lịch đặt hàng lặp lại hàng tháng của nhà vườn để giữ nhịp chạy xưởng ổn định quanh năm.'
        ],
        dutiesEn: [
          'Develop agricultural distributors, Lam Dong/Southeast greenhouses, and international OEM buyers.',
          'Prepare 20ft/40HC FOB/CIF quotations and coordinate phytosanitary and C/O export clearance.',
          'Manage recurring monthly farm orders to keep factory utilization steady year-round.'
        ]
      },
      {
        id: 'security_fire',
        title: 'Bảo vệ & Trực An toàn PCCC',
        titleEn: 'Security & Fire Safety Guard',
        headcount: '01 người',
        headcountEn: '01 staff',
        accounting: 'SG&A (Chi phí Quản lý)',
        accountingEn: 'SG&A (Admin Expense)',
        duties: [
          'Kiểm soát xe tải ra vào cổng xưởng, hướng dẫn xe vào trạm cân và bãi đóng container 40HC.',
          'Theo dõi màn hình 8 camera CCTV, tuần tra định kỳ kho vỏ dừa khô và kiểm tra áp lực hệ thống nước PCCC.',
          'Nghiêm cấm mang nguồn lửa/hút thuốc trong khuôn viên kho nguyên liệu và kho thành phẩm.'
        ],
        dutiesEn: [
          'Control inbound/outbound truck access to the floor scale and 40HC container yard.',
          'Monitor all 8 CCTV feeds, patrol dry husk storage, and inspect fire hydrant pressure.',
          'Enforce strict no-smoking and ignition-source controls across raw and clean warehouses.'
        ]
      }
    ],

    directUnits: [
      {
        id: 'team_cut',
        title: 'Tổ Cắt – Sàng phân cỡ',
        titleEn: 'Cutting & Screening Team',
        headcount: '02 người',
        headcountEn: '02 staff',
        accounting: 'COGS (Giá vốn trực tiếp)',
        accountingEn: 'COGS (Direct Labor)',
        duties: [
          'Cấp liệu vỏ dừa vào máy cắt chip và vận hành lồng sàng tách 3 cỡ hạt chuẩn: 8–15mm, 15–25mm, 20–30mm.',
          'Thu gom riêng phần mụn và sợi xơ dừa tách lọc (22% định mức) để chuyển sang khu đóng bao phụ phẩm.',
          'Vệ sinh lưỡi dao cắt, lưới sàng và hệ thống hút bụi cuối mỗi ca 8 giờ.'
        ],
        dutiesEn: [
          'Feed husks into chip cutters and run 3-deck screens for 8–15mm, 15–25mm, and 20–30mm grades.',
          'Collect screened coir fiber/pith byproduct (22% norm) for 10kg bale packing.',
          'Clean cutter blades, screens, and central dust collectors at shift end.'
        ]
      },
      {
        id: 'team_wash',
        title: 'Tổ Bể ngâm – Xử lý nước',
        titleEn: 'Desalting Wash & Water Team',
        headcount: '02 người',
        headcountEn: '02 staff',
        accounting: 'COGS (Giá vốn trực tiếp)',
        accountingEn: 'COGS (Direct Labor)',
        duties: [
          'Vận hành hệ thống bể ngâm rửa khử muối khoáng cho dòng Washed Low EC và dòng Ca-Buffered cao cấp.',
          'Phối hợp với Quản đốc/QC lấy mẫu đo Hanna kiểm tra EC < 0.5 mS/cm trước khi xả bồn chuyển sang khâu sấy.',
          'Vận hành bơm tuần hoàn, song chắn rác xơ mịn và hệ thống lắng lọc nước thải đạt quy định khu công nghiệp.'
        ],
        dutiesEn: [
          'Operate desalting wash tanks for Washed Low EC and premium Ca-Buffered lines.',
          'Coordinate Hanna EC sampling (< 0.5 mS/cm) with QC Lead before draining to drying bays.',
          'Maintain circulation pumps, fiber screens, and industrial-cluster wastewater settling tanks.'
        ]
      },
      {
        id: 'team_dry',
        title: 'Tổ Phơi – Sấy hạ ẩm',
        titleEn: 'Drying & Moisture Control Team',
        headcount: '02 người',
        headcountEn: '02 staff',
        accounting: 'COGS (Giá vốn trực tiếp)',
        accountingEn: 'COGS (Direct Labor)',
        duties: [
          'Trải đảo đều chip ướt trên sân phơi có mái che và vận hành buồng sấy hạ ẩm trong những ngày mưa ẩm.',
          'Đảm bảo độ ẩm hạt chip đồng đều ở ngưỡng chuẩn 12% – 15% trước khi cấp sang phễu máy ép.',
          'Tuân thủ nghiêm quy trình an toàn nhiệt và PCCC tại khu vực buồng sấy.'
        ],
        dutiesEn: [
          'Turn wet chips on covered drying yards and run drying chambers during humid/rainy weather.',
          'Achieve uniform 12%–15% target moisture before feeding hydraulic presses.',
          'Follow strict thermal and fire-safety procedures around the drying chamber.'
        ]
      },
      {
        id: 'team_press',
        title: 'Tổ Máy ép khối – Đóng gói',
        titleEn: 'Block Press & Packing Team',
        headcount: '02 người',
        headcountEn: '02 staff',
        accounting: 'COGS (Giá vốn trực tiếp)',
        accountingEn: 'COGS (Direct Labor)',
        duties: [
          'Cân định lượng và vận hành máy ép thủy lực tạo khối 5kg (30×30×12cm) hoặc đóng bao rời 100L / kiện xơ 10kg.',
          'Bọc màng co PE chống ẩm, dán tem mã lô và tem QR truy xuất COA lên từng kiện hàng.',
          'Kiểm tra độ vuông vức và trọng lượng tịnh từng khối trước khi xếp lên pallet gỗ ISPM-15.'
        ],
        dutiesEn: [
          'Weigh and press 5kg blocks (30×30×12cm) or pack 100L loose bags and 10kg fiber bales.',
          'Apply moisture-barrier PE wrap, lot stickers, and COA traceability QR labels.',
          'Verify block dimensions and net weight before stacking on ISPM-15 pallets.'
        ]
      },
      {
        id: 'team_forklift',
        title: 'Lái xe nâng & Kho xưởng',
        titleEn: 'Forklift & Warehouse Operator',
        headcount: '01 người',
        headcountEn: '01 staff',
        accounting: 'COGS (Giá vốn trực tiếp)',
        accountingEn: 'COGS (Direct Labor)',
        duties: [
          'Điều khiển xe nâng luân chuyển nguyên liệu qua trạm cân sàn 1 tấn và xếp dỡ các pallet 200 khối (1.000 kg/pallet).',
          'Quấn màng PE cố định pallet, nẹp góc bảo vệ và trực tiếp đóng hàng lên container 20ft/40HC tại sân xưởng.',
          'Sắp xếp kho sạch theo nguyên tắc nhập trước – xuất trước (FIFO) và giữ thông thoáng hành lang PCCC.'
        ],
        dutiesEn: [
          'Operate forklift across the 1-ton floor scale and handle 1,000 kg (200-block) pallets.',
          'Stretch-wrap pallets with corner boards and stuff 20ft/40HC containers at the dock.',
          'Maintain FIFO clean warehouse racking and keep fire lanes unobstructed.'
        ]
      }
    ],

    staffingSummary: {
      cogsTotal: '09 người',
      cogsTotalEn: '09 staff',
      sgaTotal: '04 – 05 người',
      sgaTotalEn: '04 – 05 staff',
      grandTotal: '13 – 14 người',
      grandTotalEn: '13 – 14 staff',
      cogsRows: [
        { pos: 'Công nhân Tổ Cắt – Sàng phân loại', posEn: 'Cutting & Screening Operators', count: '02', shift: '1 ca × 8h (300 ngày/năm)', shiftEn: '1 shift × 8h (300 days/yr)', note: 'Vận hành máy cắt chip, lồng sàng 3 cỡ & thu hồi xơ', noteEn: 'Chip cutters, 3-deck screens & fiber recovery' },
        { pos: 'Công nhân Tổ Bể ngâm – Nước', posEn: 'Desalting Wash Operators', count: '02', shift: '1 ca × 8h (300 ngày/năm)', shiftEn: '1 shift × 8h (300 days/yr)', note: 'Ngâm rửa khử muối Low EC, xử lý đệm Ca-Buffered & tuần hoàn nước', noteEn: 'Low EC washing, Ca-Buffered line & water circulation' },
        { pos: 'Công nhân Tổ Phơi – Sấy hạ ẩm', posEn: 'Drying Operators', count: '02', shift: '1 ca × 8h (300 ngày/năm)', shiftEn: '1 shift × 8h (300 days/yr)', note: 'Phơi đảo & vận hành lò sấy đưa ẩm độ về 12%–15%', noteEn: 'Yard drying & oven control to 12%–15% moisture' },
        { pos: 'Công nhân Tổ Máy ép – Đóng gói', posEn: 'Hydraulic Press & Packing', count: '02', shift: '1 ca × 8h (300 ngày/năm)', shiftEn: '1 shift × 8h (300 days/yr)', note: 'Ép thủy lực khối 5kg, đóng bao 100L, quấn màng & dán tem COA', noteEn: '5kg block pressing, 100L bagging & COA labeling' },
        { pos: 'Nhân viên Lái xe nâng & Kho', posEn: 'Forklift & Warehouse', count: '01', shift: '1 ca × 8h (300 ngày/năm)', shiftEn: '1 shift × 8h (300 days/yr)', note: 'Chứng chỉ vận hành xe nâng, cân sàn ERP & đóng container 40HC', noteEn: 'Licensed forklift, ERP floor scale & 40HC loading' }
      ],
      sgaRows: [
        { pos: 'Quản đốc xưởng kiêm Kiểm soát QC', posEn: 'Plant Foreman & QC Lead', count: '01', shift: 'Giờ hành chính / Theo ca xưởng', shiftEn: 'Plant shift hours', note: 'Điều hành xưởng, đo máy Hanna EC/pH/Ẩm & ký duyệt phiếu COA', noteEn: 'Plant supervision, Hanna QC testing & COA sign-off' },
        { pos: 'Kế toán kho & Xuất hóa đơn', posEn: 'Warehouse Accountant', count: '01', shift: 'Giờ hành chính', shiftEn: 'Office hours', note: 'Đồng bộ ERP KiotViet/Odoo, đối soát VietQR, hóa đơn VAT & công nợ', noteEn: 'KiotViet/Odoo ERP sync, VietQR reconciliation & e-VAT' },
        { pos: 'Nhân viên Kinh doanh B2B & Xuất khẩu', posEn: 'B2B & Export Sales', count: '01 – 02', shift: 'Giờ hành chính / Linh hoạt', shiftEn: 'Office / Flexible', note: 'Phát triển đại lý sỉ, nhà kính công nghệ cao & hợp đồng FOB/OEM', noteEn: 'Distributors, high-tech greenhouses & FOB/OEM deals' },
        { pos: 'Nhân viên Bảo vệ & Trực PCCC', posEn: 'Security & Fire Guard', count: '01', shift: 'Trực cổng & tuần tra PCCC', shiftEn: 'Gate & Fire Patrol', note: 'Giám sát 8 camera CCTV, kiểm soát xe ra vào & an toàn kho vỏ khô', noteEn: '8 CCTV monitors, gate log & dry-husk fire patrol' }
      ]
    },

    recruitmentPipeline: [
      {
        step: 1,
        title: 'Nguồn tuyển dụng địa phương & trực tuyến',
        titleEn: 'Local Ben Tre & Online Sourcing',
        channel: 'Bến Tre & Kênh B2B Online',
        channelEn: 'Ben Tre & Online Channels',
        desc: 'Tuyển lao động kỹ thuật xưởng trực tiếp tại Châu Thành, Giồng Trôm và Trung tâm DVVL Bến Tre; tuyển Kinh doanh B2B & Kế toán qua LinkedIn/VietnamWorks.',
        descEn: 'Source plant operators locally in Chau Thanh & Ben Tre Employment Center; hire B2B Sales & Accounting via LinkedIn/VietnamWorks.'
      },
      {
        step: 2,
        title: 'Sàng lọc hồ sơ & Khám sức khỏe',
        titleEn: 'Screening & Health Check',
        channel: 'Hồ sơ & Chứng chỉ nghề',
        channelEn: 'Credentials & Medical',
        desc: 'Kiểm tra chứng chỉ vận hành xe nâng (với vị trí kho), kinh nghiệm cơ khí/điện công nghiệp, bằng cấp chuyên môn QC và giấy khám sức khỏe.',
        descEn: 'Verify forklift licenses, mechanical/electrical background, QC qualifications, and occupational health clearance.'
      },
      {
        step: 3,
        title: 'Phỏng vấn & Kiểm tra tay nghề thực tế',
        titleEn: 'Interview & Practical Skills Test',
        channel: 'Thực hành trực tiếp tại xưởng',
        channelEn: 'Hands-on Plant Test',
        desc: 'Ứng viên vận hành thử thiết bị đo Hanna EC/pH, thao tác cân định lượng khối ép 5kg, lái xe nâng xếp pallet hoặc xử lý báo giá container FOB/CIF.',
        descEn: 'Hands-on testing with Hanna EC/pH meters, 5kg press check-weighing, pallet forklift maneuvering, or FOB/CIF quoting.'
      },
      {
        step: 4,
        title: 'Thử việc & Đào tạo An toàn PCCC',
        titleEn: 'Probation & Fire Safety Training',
        channel: '100% đạt chuẩn trước nhận việc',
        channelEn: '100% Certified Before Sign-off',
        desc: 'Thử việc 1–2 tháng hưởng lương theo quy định; bắt buộc hoàn thành huấn luyện an toàn máy ép thủy lực, chống bụi xơ dừa và diễn tập PCCC kho vỏ khô.',
        descEn: '1–2 month paid probation with mandatory hydraulic press safety, dust PPE, and dry-husk fire-fighting drills before permanent hire.'
      }
    ]
  }
};

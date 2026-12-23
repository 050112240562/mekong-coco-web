/**
 * Bilingual i18n Dictionary & Locale Formatters (VI / EN)
 * Mekong Coco Chips — 3D Architectural Diorama (1,500 m²)
 */

export const UI_STRINGS = {
  vi: {
    pageTitle: 'Sa bàn 3D Nhà máy Mekong Coco Chips 1.500 m² — Châu Thành, Bến Tre',
    brandTag: 'Coco Chips Sạch EC',
    brandSub: 'CÔNG TY TNHH NNCNC MEKONG COCO · Châu Thành, Bến Tre',
    bc1: '1. Toàn cảnh 3.1',
    bc2: '2. Phân xưởng 3.2',
    bc3: '3. Máy móc 3.3',
    btn3d: 'Phối cảnh 3D',
    btn2d: 'Mặt bằng 2D',
    btnReset: 'Reset',
    factoryHoverCta: 'Bấm vào Nhà máy để mở mái khám phá bên trong (Mục 3.2) →',
    drawerFooterLeft: 'Kéo xoay · Cuộn thu phóng · Phím ← →',
    drawerFooterRight: '1.500 m² (50×30m)',
    capTitle: 'Công suất: 1.000 tấn/năm',
    massLabel: 'Cân bằng vật chất:',
    massValues: '68% Chips · 22% Mụn/xơ · 10% Hao hụt',
    dockEnter: 'Mở mái vào Xưởng (3.2) →',
    dockBackToL1: '← Ra Toàn cảnh',
    dockBackToL2: '← Về 7 Phân khu',
    uflowOn: 'Chữ U: BẬT',
    uflowOff: 'Chữ U: TẮT',
    spotOn: 'Đèn chiếu máy: BẬT',
    spotOff: 'Đèn chiếu máy: TẮT',
    reopenL1: 'Chi tiết 3.1',
    reopenL2: 'Danh sách 7 khu',
    reopenL3: 'Danh sách 8 máy',
    hudL1: `
      <span class="font-extrabold text-slate-900">Châu Thành, Bến Tre</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">25 tr/tháng × 6 năm</span>
    `,
    hudL2: `
      <span class="font-extrabold text-slate-900">Mặt bằng 7 Phân khu 5S</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold">9 CN trực tiếp + 1 QC</span>
    `,
    hudL3: `
      <span class="font-extrabold text-slate-900">Máy móc &amp; CAPEX (3.3)</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.710 tr Máy</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">Tổng 2.860 tr</span>
    `,
    l2DefaultBadge: 'Cấp 2 · Mặt bằng 5S:',
    l2DefaultCaption: 'Không gian nhà xưởng rộng rãi theo dòng chảy chữ U (7 phân khu · 9 công nhân trực tiếp) — bấm số 1–7 hoặc phím → để tham quan từng khu.',
    // Left panel L1
    l1StepTag: 'CẤP ĐỘ 1 · MỤC 3.1 ĐỊA ĐIỂM DỰ ÁN',
    l1Title: 'Huyện Châu Thành, tỉnh Bến Tre',
    l1CoordTitle: 'Tọa độ Thực tế & Hạ tầng',
    l1CoordDesc: 'Vùng vệ tinh <strong>KCN Giao Long / xã An Hóa</strong>, Huyện Châu Thành, Bến Tre — giáp nhánh sông vận chuyển ghe dừa và kết nối trực tiếp trục <strong>Quốc lộ 60</strong>.',
    l1RawLabel: 'Vùng vựa dừa',
    l1RawVal: '10 – 18 km',
    l1RawSub: 'Xe tải & ghe sà lan',
    l1PortLabel: 'Đi cảng TP.HCM',
    l1PortVal: '~80 km',
    l1PortSub: 'QL60 – Cầu Rạch Miễu',
    l1LeaseTitle: 'Điều kiện Thuê Mặt bằng',
    l1AreaLabel: 'Diện tích thuê:',
    l1AreaVal: '1.500 m² (50×30m)',
    l1RentLabel: 'Đơn giá & Thời hạn:',
    l1RentVal: '25 tr/tháng × 6 năm',
    l1Y0Label: 'Thuê 6 tháng Năm 0:',
    l1Y0Val: '150 triệu VNĐ',
    l1GotoL2: 'Mở mái vào 7 Phân khu (Mục 3.2)',
    // Left panel L2
    l2StepTag: 'CẤP ĐỘ 2 · MỤC 3.2 & 3.4 MẶT BẰNG 5S',
    l2Title: '7 Phân khu Nhà xưởng (1.500 m²)',
    l2MacroRaw: 'Thô 550m²',
    l2MacroWet: 'Ướt 180m²',
    l2MacroClean: 'Sạch 590m²',
    l2GotoL3: 'Soi cận cảnh 8 Cụm Máy móc (3.3)',
    // Left panel L3
    l3StepTag: 'CẤP ĐỘ 3 · MỤC 3.3 MÁY MÓC & CAPEX',
    l3Title: '8 Cụm Thiết bị & Dự toán Đầu tư',
    l3CapexTitle: 'Tổng hợp Vốn Đầu tư CAPEX',
    l3CapexSummary: 'Máy móc <span class="text-emerald-300">1.710 tr</span> + Xây dựng <span class="text-amber-300">1.150 tr</span> = <span class="text-amber-400 text-sm font-extrabold">2.860 triệu VNĐ</span>',
    // Zone detail card
    zonePrefix: 'Khu',
    zoneBadge: 'PHÂN KHU',
    areaLabel: 'Diện tích',
    shareLabel: 'Tỷ trọng',
    dimsLabel: 'Kích thước',
    rationalePrefix: 'Lý giải quy mô:',
    drillMachineBtn: (code, cost) => `Soi cận cảnh Thiết bị khu này (${code} · ${cost} tr) →`,
    // Machine detail card
    machineBadgePrefix: 'MỤC 3.3 ·',
    capexCostLabel: 'Vốn đầu tư',
    costShort: (c) => `${c} tr`,
    costFull: (c) => `${c} triệu`,
    equipShareLabel: '% Gói Máy',
    capexShareLabel: '% CAPEX',
    capexBarHtml: 'Máy móc <span class="text-emerald-300 font-extrabold">1.710 tr</span> + Xây dựng <span class="text-amber-300 font-extrabold">1.150 tr</span> = <span class="text-amber-400 font-extrabold">2.860 triệu VNĐ</span>',
    overviewBtn: 'Toàn xưởng',
    // Level 1 Tour Stops
    l1TourStops: [
      {
        label: 'Toàn cảnh',
        badge: '1/4 Toàn cảnh:',
        caption: 'Vệ tinh KCN Giao Long (Châu Thành, Bến Tre) — khuôn viên 1.500 m² giáp sông vận chuyển & mặt tiền trục QL60.'
      },
      {
        label: 'Trục QL60',
        badge: '2/4 Giao thông QL60:',
        caption: 'Xe tải gom vỏ dừa thô bán kính 10–18 km; Container 40HC đi thẳng theo QL60 qua cầu Rạch Miễu về cảng TP.HCM (~80 km).'
      },
      {
        label: 'Bến sông',
        badge: '3/4 Bến ghe & Thủy lợi:',
        caption: 'Bến cặp ghe/sà lan chở vỏ dừa trực tiếp phía sau xưởng; vùng thượng nguồn ngọt hóa kết hợp hồ trữ HDPE 150 m³.'
      },
      {
        label: 'Cổng xưởng',
        badge: '4/4 Cổng nhà máy:',
        caption: 'Mặt bằng thuê 1.500 m² (25 tr/tháng × 6 năm, Năm 0 = 150 tr), xe Container 40HC lùi tận cửa — bấm "Mở mái" để vào Cấp 2.'
      }
    ]
  },

  en: {
    pageTitle: 'Mekong Coco Chips 3D Plant Diorama (1,500 m²) — Chau Thanh, Ben Tre',
    brandTag: 'Low-EC Coco Chips',
    brandSub: 'MEKONG COCO HIGH-TECH AGRICULTURE CO., LTD · Chau Thanh, Ben Tre',
    bc1: '1. Overview 3.1',
    bc2: '2. Plant Layout 3.2',
    bc3: '3. Machinery 3.3',
    btn3d: '3D View',
    btn2d: '2D Plan',
    btnReset: 'Reset',
    factoryHoverCta: 'Click the Plant to lift the roof & explore inside (Sec. 3.2) →',
    drawerFooterLeft: 'Drag orbit · Scroll zoom · Keys ← →',
    drawerFooterRight: '1,500 m² (50×30m)',
    capTitle: 'Capacity: 1,000 tons/yr',
    massLabel: 'Mass balance:',
    massValues: '68% Chips · 22% Peat/Fiber · 10% Loss',
    dockEnter: 'Open Roof · Plant (3.2) →',
    dockBackToL1: '← Exterior View',
    dockBackToL2: '← 7 Zones',
    uflowOn: 'U-Flow: ON',
    uflowOff: 'U-Flow: OFF',
    spotOn: 'Spotlight: ON',
    spotOff: 'Spotlight: OFF',
    reopenL1: 'Site Info 3.1',
    reopenL2: '7 Zones List',
    reopenL3: '8 Machines List',
    hudL1: `
      <span class="font-extrabold text-slate-900">Chau Thanh, Ben Tre</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">25M VND/mo × 6 yrs</span>
    `,
    hudL2: `
      <span class="font-extrabold text-slate-900">7-Zone 5S Plant Layout</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold">9 Operators + 1 QC</span>
    `,
    hudL3: `
      <span class="font-extrabold text-slate-900">Machinery &amp; CAPEX (3.3)</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,710M VND Equip.</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">Total 2,860M VND</span>
    `,
    l2DefaultBadge: 'Level 2 · 5S Layout:',
    l2DefaultCaption: 'One-way U-shaped plant flow (7 zones · 9 direct operators) — click pins 1–7 or press → to tour each zone.',
    // Left panel L1
    l1StepTag: 'LEVEL 1 · SEC. 3.1 PROJECT SITE',
    l1Title: 'Chau Thanh District, Ben Tre',
    l1CoordTitle: 'Site Location & Infrastructure',
    l1CoordDesc: '<strong>Giao Long IP Satellite / An Hoa Commune</strong>, Chau Thanh, Ben Tre — bordered by a river barge channel and directly connected to <strong>National Highway 60</strong>.',
    l1RawLabel: 'Coconut Hubs',
    l1RawVal: '10 – 18 km',
    l1RawSub: 'Trucks & river barges',
    l1PortLabel: 'To HCMC Ports',
    l1PortVal: '~80 km',
    l1PortSub: 'NH60 – Rach Mieu Bridge',
    l1LeaseTitle: 'Land Lease Terms',
    l1AreaLabel: 'Leased area:',
    l1AreaVal: '1,500 m² (50×30m)',
    l1RentLabel: 'Rate & Term:',
    l1RentVal: '25M VND/mo × 6 yrs',
    l1Y0Label: 'Year 0 (6-mo build):',
    l1Y0Val: '150M VND',
    l1GotoL2: 'Open Roof · Explore 7 Zones (3.2)',
    // Left panel L2
    l2StepTag: 'LEVEL 2 · SEC. 3.2 & 3.4 5S LAYOUT',
    l2Title: '7 Functional Zones (1,500 m²)',
    l2MacroRaw: 'Raw 550m²',
    l2MacroWet: 'Wet 180m²',
    l2MacroClean: 'Clean 590m²',
    l2GotoL3: 'Inspect 8 Machinery Clusters (3.3)',
    // Left panel L3
    l3StepTag: 'LEVEL 3 · SEC. 3.3 MACHINERY & CAPEX',
    l3Title: '8 Equipment Clusters & CAPEX',
    l3CapexTitle: 'Total Fixed-Asset CAPEX',
    l3CapexSummary: 'Equipment <span class="text-emerald-300">1,710M</span> + Civil Works <span class="text-amber-300">1,150M</span> = <span class="text-amber-400 text-sm font-extrabold">2,860M VND</span>',
    // Zone detail card
    zonePrefix: 'Zone',
    zoneBadge: 'ZONE',
    areaLabel: 'Area',
    shareLabel: 'Share',
    dimsLabel: 'Dimensions',
    rationalePrefix: 'Sizing rationale:',
    drillMachineBtn: (code, cost) => `Inspect Zone Equipment (${code} · ${cost}M VND) →`,
    // Machine detail card
    machineBadgePrefix: 'SEC. 3.3 ·',
    capexCostLabel: 'CAPEX Cost',
    costShort: (c) => `${c}M`,
    costFull: (c) => `${c}M VND`,
    equipShareLabel: '% Equip.',
    capexShareLabel: '% CAPEX',
    capexBarHtml: 'Equipment <span class="text-emerald-300 font-extrabold">1,710M</span> + Civil <span class="text-amber-300 font-extrabold">1,150M</span> = <span class="text-amber-400 font-extrabold">2,860M VND</span>',
    overviewBtn: 'Plant View',
    // Level 1 Tour Stops
    l1TourStops: [
      {
        label: 'Overview',
        badge: '1/4 Overview:',
        caption: 'Giao Long IP Satellite (Chau Thanh, Ben Tre) — 1,500 m² site with riverside barge access and NH60 frontage.'
      },
      {
        label: 'NH60 Access',
        badge: '2/4 NH60 Logistics:',
        caption: 'Raw husk trucks within a 10–18 km radius; 40HC containers head straight via NH60 & Rach Mieu Bridge to HCMC ports (~80 km).'
      },
      {
        label: 'River Pier',
        badge: '3/4 Barge Pier & Water:',
        caption: 'Dedicated rear barge wharf for coconut husk delivery; upstream freshwater zone backed by a 150 m³ HDPE reservoir.'
      },
      {
        label: 'Plant Gate',
        badge: '4/4 Main Gate:',
        caption: '1,500 m² leased site (25M VND/mo × 6 yrs, Year 0 = 150M VND), direct 40HC container docking — click "Open Roof" for Level 2.'
      }
    ]
  }
};

export const MACRO_ZONES_EN = {
  raw: 'Raw & Dust Zone',
  wet: 'Wet Zone (EC Wash)',
  clean: 'Dry & Clean Quarantine',
  aux: 'QC Office & Container Yard'
};

export const ZONES_EN = {
  1: {
    name: 'Raw Coconut Husk Warehouse & Yard',
    fullName: 'Raw Dry Coconut Husk Warehouse & Receiving Yard',
    share: '20.0%',
    dims: '24.0m × 12.5m',
    specs: [
      '4-sided naturally ventilated metal-roof shed with moisture-proof concrete floor storing ~45–50 tons buffer stock (10 production days).',
      'Fully isolated from biomass dryer heat sources via fireproof partition wall and dust-containment PVC strip curtains.',
      'Receives dry husks directly from NH60 trucks and rear riverside coconut barges.'
    ],
    rationale: 'Accounts for 20.0% (300 m²) to buffer bulky, low-density raw husks, guaranteeing uninterrupted supply for 1,000 tons/year capacity.'
  },
  2: {
    name: 'Cutting, Screening & Biomass Drying Hall',
    fullName: 'Chipping, 3-Tier Trommel Screening & Biomass Drying Workshop',
    share: '16.7%',
    dims: '26.0m × 9.62m',
    specs: [
      'Two 500 kg/h husk chippers running in parallel, linked via V-cleat conveyor to a 3-tier rotary trommel screen.',
      'Separates 68% clean Coco Chips and recovers 22% peat/fiber byproducts (90 kg/ton used as internal biomass dryer fuel).',
      'Biomass rotary drum dryer (75–85°C heat sterilization) paired with an industrial Cyclone dust collector.'
    ],
    rationale: 'Enclosed at the end of the Raw–Dust zone (250 m² — 16.7%), strictly blocking fine dust from entering EC washing and clean drying zones.'
  },
  3: {
    name: '4 EC Soaking Tanks (105.6 m³) & 150 m³ HDPE Pond',
    fullName: '4 EC Leaching Tanks (105.6 m³), 150 m³ HDPE Reservoir & Water Treatment',
    share: '12.0%',
    dims: '26.0m × 6.92m',
    specs: [
      'Four waterproof reinforced concrete tanks (4×3×2.2m = 105.6 m³) with steel catwalks and closed-loop recirculation piping.',
      '150 m³ HDPE-lined freshwater/rainwater reservoir for dry-season salinity protection + QCVN 40 bio-filtration tank.',
      'Stainless-steel 304 screw washer & mechanical dewatering press removing 40% free moisture before solar drying.'
    ],
    rationale: 'Wet transition buffer (180 m² — 12.0%) forming the U-turn, lowering EC to < 0.5 mS/cm (and < 0.3 mS/cm for Ca-Buffered lots).'
  },
  4: {
    name: 'PE UV Solar Greenhouse Drying Dome',
    fullName: 'UV-Stabilized PE Film Solar Greenhouse Drying Dome',
    share: '23.3%',
    dims: '26.0m × 13.46m',
    specs: [
      'Galvanized steel hoop arches clad with 200-micron UV PE film and forced gable ventilation fans.',
      '6 raised drying beds (8–10 cm chip layer) on clean concrete floors, fully isolated from soil, pests, weeds, and rain.',
      'Reduces moisture naturally to 22–25% using Ben Tre solar radiation before final 12–15% kiln finishing.'
    ],
    rationale: 'Largest zone in the plant (350 m² — 23.3%) to maximize thin-layer solar drying area and sharply reduce thermal drying energy cost.'
  },
  5: {
    name: '5kg Hydraulic Press & Clean Goods Warehouse',
    fullName: '5kg Hydraulic Block Press, Packaging & Clean Quarantine Warehouse',
    share: '16.0%',
    dims: '24.0m × 10.0m',
    specs: [
      'Industrial clean epoxy floor with 5S pallet bay markings (Bay A–B) and moisture-proof racking.',
      '150-ton dual-mold hydraulic press (5:1 compression into 5 kg blocks), linked to PE stretch-wrapper and 1-ton ERP floor scale.',
      '100% stacked on ISPM 15 heat-treated pallets ready for Phytosanitary export certification.'
    ],
    rationale: 'Located at the clean tail of the U-flow (240 m² — 16.0%), 100% segregated from raw husk dust to protect sea-freight quarantine standards.'
  },
  6: {
    name: 'Plant Office & QC/Lab Room',
    fullName: 'Operations Office, QC/Lab & 8-Camera CCTV Center',
    share: '4.0%',
    dims: '8.0m × 7.5m',
    specs: [
      'QC/Lab equipped with Hanna EC/pH meters, moisture analyzer, COA sample archive, and QR batch label printer.',
      'Panoramic glazed walls overseeing EC tanks, clean finished-goods warehouse, and the 40HC container dock.',
      'Central desk for Plant Supervisor/QC Engineer with 24/7 8-camera CCTV safety & fire monitoring.'
    ],
    rationale: 'Lean 60 m² (4.0%) core at the heart of the U-layout enables instant QC checks across both EC leaching and export loading.'
  },
  7: {
    name: 'Forklift Lane & 40HC Container Dock',
    fullName: 'Internal Electric Forklift Lane & 40HC Container Loading Apron',
    share: '8.0%',
    dims: '16.0m × 7.5m',
    specs: [
      '20 cm heavy-duty M250 concrete apron with lane guides allowing 40HC containers to back straight in from NH60.',
      'Equipped with one brand-new 1.5-ton stand-up electric forklift + two hydraulic hand pallet jacks (zero diesel fumes).',
      'Industrial roll-up door opening directly to Zone 5, 100% separated from Zone 1 raw husk intake.'
    ],
    rationale: 'Sized at 120 m² (8.0% — 16m × 7.5m) to match 40HC container length and safe electric forklift turning clearance.'
  }
};

export const MACHINERY_EN = {
  'eq-1': {
    name: '2 Coconut Husk Chippers (500 kg/h each)',
    zoneName: 'Zone 2 · Cutting – Screening – Drying Hall',
    parts: [
      'Raw Husk Feed Hopper',
      'SKD11 Alloy Blade Chamber',
      '7.5 kW Motor & Pulley',
      'Control Cabinet & E-Stop'
    ],
    specs: [
      'Two parallel chippers (95M VND each, 7.5 kW motor), 1,000 kg/h combined output — built-in redundancy for blade sharpening every 5 hours.',
      'SKD11 alloy steel blades produce uniform Coco Chips (8–15 mm, 15–25 mm, 20–30 mm) with minimal fiber shredding.',
      'Equipped with magnetic starter cabinet, E-Stop button, and enclosed belt guards for operator safety.'
    ]
  },
  'eq-2': {
    name: 'Infeed & Transfer Conveyor System',
    zoneName: 'Zone 1 → Zone 2 · Automated Transfer Line',
    parts: [
      'Anti-Slip V-Cleat Belt',
      'Continuous Chip Stream',
      'Powder-Coated Steel Frame'
    ],
    specs: [
      'Inclined anti-slip V-cleat rubber conveyor with VFD speed control synchronized to both husk chippers.',
      'Automates continuous transfer from chippers up into the 3-tier trommel screen, eliminating manual shoveling.',
      'Side skirt boards prevent chip spillage and fiber dust scatter across the floor.'
    ]
  },
  'eq-3': {
    name: '3-Tier Rotary Trommel Screen',
    zoneName: 'Zone 2 · Cutting – Screening – Drying Hall',
    parts: [
      '3-Tier Perforated Drum',
      'Peat/Fiber Chute (22%)',
      'Clean Coco Chips Out (68%)',
      'Cyclone Suction Hood'
    ],
    specs: [
      '3-tier perforated steel drum accurately separates 68% graded Coco Chips from 22% cocopeat fines & long fibers.',
      'Self-cleaning rotary bristle brush bar prevents mesh clogging during continuous 8-hour shifts.',
      'Recovered byproducts: 90 kg/ton fuels the internal biomass dryer, surplus bagged for extra revenue.'
    ]
  },
  'eq-4': {
    name: 'Screw Washer & Mechanical Dewatering Press',
    zoneName: 'Zone 3 · 4 EC Soaking Tanks (105.6 m³)',
    parts: [
      'SUS 304 Auger Screw',
      'EC Rinse Spray Manifold',
      'Dewatering Press (-40% Moist.)',
      '4 Soaking Tanks & Loop Valves'
    ],
    specs: [
      'Full SUS 304 stainless-steel body & auger resisting salt/tannin corrosion; forced washing drives EC < 0.5 mS/cm.',
      'Mechanical dewatering press removes 40% free water after 36–48h soaking prior to greenhouse solar drying.',
      'Integrated with 4 soaking tanks (105.6 m³), 150 m³ HDPE pond & recirculation pumps saving 65% freshwater.'
    ]
  },
  'eq-5': {
    name: 'Biomass-Fired Rotary Drum Dryer System',
    zoneName: 'Zone 2 · East Fire-Isolated Corner',
    parts: [
      'Biomass Furnace (Coir Fuel)',
      '75–85°C Rotary Drum',
      'Support Ring & Drive Rollers',
      'Moisture Exhaust Stack'
    ],
    specs: [
      'Largest equipment CAPEX item (380M VND — 22.2% of machinery), 550–700 kg/h output at controlled 75–85°C.',
      'Zero external fuel cost by burning 90 kg/ton of internally screened waste coconut fiber.',
      'Finishes moisture to 12–15% & thermally sterilizes nematodes/fungi (mandatory for Phytosanitary certification).'
    ]
  },
  'eq-6': {
    name: '150-Ton Dual-Mold Automatic 5kg Hydraulic Press',
    zoneName: 'Zone 5 · Pressing & Clean Goods Warehouse',
    parts: [
      '150-Ton Hydraulic Cylinder',
      'Dual Automatic 5kg Molds',
      'Hydraulic Oil Power Pack',
      '5kg Brick Roller Conveyor'
    ],
    specs: [
      '150-ton press force, 22 kW motor, 750–900 kg/h output; alternating dual molds form 30×30×15 cm (5.0 kg) bricks.',
      '5:1 compression ratio maximizes 40HC sea-freight payload with ~75L water expansion per brick.',
      'Includes hydraulic power unit with pressure gauges & stainless roller table feeding directly to packaging.'
    ]
  },
  'eq-7': {
    name: '1.5-Ton Stand-Up Electric Forklift (New) + 2 Hand Jacks',
    zoneName: 'Zone 7 · Forklift Lane & 40HC Container Dock',
    parts: [
      'Heli/Hangcha 1.5T Electric Forklift',
      'Safety Strobe Beacon',
      'ISPM 15 Pallet Forks',
      '2 Hydraulic Hand Pallet Jacks'
    ],
    specs: [
      'One 100% new 1.5-ton stand-up electric forklift (Heli/Hangcha, 155M VND) with full VAT invoice & CO/CQ for bank financing.',
      'Tight turning radius drives straight inside 40HC containers; 100% electric with zero exhaust fumes in clean storage.',
      'Includes 2 hydraulic hand pallet jacks (10M VND) for agile 5kg-block pallet movement inside Zone 5.'
    ]
  },
  'eq-8': {
    name: 'Packaging / Cyclone Dust Collector / QC Lab & 8 CCTV',
    zoneName: 'Zone 2 (Cyclone) · Zone 5 (Packaging) · Zone 6 (QC Lab)',
    parts: [
      'Hanna EC/pH & Moisture Lab',
      '8-Camera CCTV Monitor',
      'PE Wrapper & 1T Scale',
      'Cyclone Dust Tower (42M VND)'
    ],
    specs: [
      'Industrial Cyclone dust collector (42M VND) ducted directly to chippers & trommel to prevent coir dust fire hazards.',
      'Packaging line & 1-ton ERP floor scale (60M VND): PE stretch wrapping for 30–45 day ocean transit & shift yield tracking.',
      'QC/Lab Hanna meters + QR COA label printer & 8-camera CCTV system (83M VND) monitoring fire safety & container loading.'
    ]
  }
};

export const SIGN_TEXT_3D = {
  vi: {
    gateTitle: 'MEKONG COCO CHIPS — XƯỞNG BẾN TRE',
    gateSub: 'COCO CHIPS SẠCH EC · QUY MÔ 1.500 M² (50m × 30m) · CHÂU THÀNH, BẾN TRE',
    stepBoards: [
      { title: 'BƯỚC 1 · KHO VỎ DỪA KHÔ', sub: '300 m² · Trữ đệm 45–50 tấn' },
      { title: 'BƯỚC 2 · CẮT – SÀNG – SẤY', sub: '250 m² · 68% Chips · 22% Mụn/xơ' },
      { title: 'BƯỚC 3 · NGÂM XẢ HẠ EC < 0,5', sub: '180 m² · 4 Bể 105,6m³ & Hồ 150m³' },
      { title: 'BƯỚC 4 · PHƠI NHÀ KÍNH PE UV', sub: '350 m² · 6 Giàn cào nắng tự nhiên' },
      { title: 'BƯỚC 5 · ÉP KHỐI 5KG & KHO SẠCH', sub: '240 m² · Ép 150 tấn · ISPM 15' },
      { title: 'BƯỚC 6 · QC LAB & 8 CCTV', sub: '60 m² · Đo EC/pH Hanna & COA' },
      { title: 'BƯỚC 7 · ĐÓNG CONT 40HC XUẤT CẢNG', sub: '120 m² · Xe nâng điện 1,5T · QL60' }
    ],
    bunkerLots: ['LÔ A · VỎ MỚI NHẬP', 'LÔ B · VỎ PHƠI KHÔ', 'LÔ C · CHỜ CẤP CẮT'],
    hygTitle: '48,5°C  |  RH: 32%',
    hygSub: 'HIỆU ỨNG NHÀ KÍNH PE UV · ẨM CHIPS: 22%',
    contTitle: 'MEKONG COCO CHIPS · 40HC EXPORT',
    contSub: 'WASHED LOW EC COCO CHIPS · QL60 → CẢNG TP.HCM (~80 KM)'
  },
  en: {
    gateTitle: 'MEKONG COCO CHIPS — BEN TRE PLANT',
    gateSub: 'WASHED LOW EC COCO CHIPS · 1,500 M² (50m × 30m) · CHAU THANH, BEN TRE',
    stepBoards: [
      { title: 'STEP 1 · RAW HUSK STORAGE', sub: '300 m² · 45–50 Ton Buffer' },
      { title: 'STEP 2 · CUT – SCREEN – DRY', sub: '250 m² · 68% Chips · 22% Peat' },
      { title: 'STEP 3 · EC LEACHING < 0.5', sub: '180 m² · 105.6m³ Tanks & 150m³ Pond' },
      { title: 'STEP 4 · PE UV SOLAR DRYING', sub: '350 m² · 6 Solar Drying Beds' },
      { title: 'STEP 5 · 5KG PRESS & CLEAN STORE', sub: '240 m² · 150T Press · ISPM 15' },
      { title: 'STEP 6 · QC LAB & 8 CCTV', sub: '60 m² · Hanna EC/pH & COA' },
      { title: 'STEP 7 · 40HC EXPORT DOCK', sub: '120 m² · 1.5T Elec. Forklift · NH60' }
    ],
    bunkerLots: ['LOT A · FRESH HUSKS', 'LOT B · SUN-DRIED', 'LOT C · READY TO CUT'],
    hygTitle: '48.5°C  |  RH: 32%',
    hygSub: 'PE UV GREENHOUSE · CHIPS MOISTURE: 22%',
    contTitle: 'MEKONG COCO CHIPS · 40HC EXPORT',
    contSub: 'WASHED LOW EC COCO CHIPS · NH60 → HCMC PORT (~80 KM)'
  }
};

export function formatPct(num, lang) {
  const s = num.toFixed(1);
  return lang === 'vi' ? `${s.replace('.', ',')}%` : `${s}%`;
}

export function getZoneLocalized(zone, lang) {
  if (lang === 'en' && ZONES_EN[zone.id]) {
    return { ...zone, ...ZONES_EN[zone.id] };
  }
  return zone;
}

export function getMacroName(macroKey, macroObj, lang) {
  return lang === 'en' ? (MACRO_ZONES_EN[macroKey] || macroObj.name) : macroObj.name;
}

export function getMachineLocalized(item, lang) {
  if (lang === 'en' && MACHINERY_EN[item.id]) {
    const en = MACHINERY_EN[item.id];
    return {
      ...item,
      name: en.name,
      zoneName: en.zoneName,
      specs: en.specs,
      parts: item.parts ? item.parts.map((p, i) => ({ ...p, label: en.parts[i] || p.label })) : []
    };
  }
  return item;
}

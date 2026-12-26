/**
 * Bilingual i18n Dictionary & Locale Formatters (VI / EN)
 * Mekong Coco Chips — 3D Architectural Diorama (1,500 m²)
 * Synced 100% with Word Section III & Financial Model Excel v4
 */

function fmtCost(c, lang) {
  const num = Number(c) || 0;
  const s = Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, '');
  return lang === 'vi' ? s.replace('.', ',') : s;
}

export const UI_STRINGS = {
  vi: {
    pageTitle: 'Sa bàn 3D Nhà máy Mekong Coco Chips 1.500 m² — Xã Châu Thành, Vĩnh Long',
    brandTag: 'Coco Chips Sạch EC',
    brandSub: 'CÔNG TY TNHH MẢNH DỪA MEKONG · Châu Thành, Vĩnh Long (Bến Tre cũ)',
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
      <span class="font-extrabold text-slate-900">Châu Thành, Vĩnh Long</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">48 tr/tháng × 6 năm</span>
    `,
    hudL2: `
      <span class="font-extrabold text-slate-900">Mặt bằng 7 Phân khu 5S</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold">1.000 tấn/năm</span>
    `,
    hudL3: `
      <span class="font-extrabold text-slate-900">Máy móc &amp; CAPEX (3.3)</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1.387 tr Máy</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">Tổng 2.341 tr</span>
    `,
    l2DefaultBadge: 'Cấp 2 · Mặt bằng 5S:',
    l2DefaultCaption: 'Không gian nhà xưởng 1.500 m² theo dòng chảy chữ U (7 phân khu · 3 vùng cách ly) — bấm số 1–7 hoặc phím → để tham quan từng khu.',
    // Left panel L1
    l1StepTag: 'CẤP ĐỘ 1 · MỤC 3.1 ĐỊA ĐIỂM DỰ ÁN',
    l1Title: 'Xã Châu Thành, tỉnh Vĩnh Long',
    l1CoordTitle: 'Tọa độ Thực tế & Hạ tầng',
    l1CoordDesc: '<strong>Xã Châu Thành, tỉnh Vĩnh Long</strong> (huyện Châu Thành, Bến Tre cũ — vùng vệ tinh KCN Giao Long), thuộc vùng kiểm soát ngọt hóa BEWACO và tiếp giáp trực tiếp trục <strong>Quốc lộ 60</strong>.',
    l1RawLabel: 'Vùng vựa dừa',
    l1RawVal: '10 – 18 km',
    l1RawSub: 'Xe tải & ghe sà lan',
    l1PortLabel: 'Đi cảng TP.HCM',
    l1PortVal: '80 – 85 km',
    l1PortSub: 'QL60 – Cầu Rạch Miễu 1–2',
    l1LeaseTitle: 'Điều kiện Thuê Mặt bằng',
    l1AreaLabel: 'Diện tích thuê:',
    l1AreaVal: '1.500 m² (32.000 đ/m²)',
    l1RentLabel: 'Đơn giá & Thời hạn:',
    l1RentVal: '48 tr/tháng × 6 năm',
    l1Y0Label: 'Thuê 6 tháng Năm 0:',
    l1Y0Val: '288 triệu (+ cọc 48 tr)',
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
    l3CapexTitle: 'Tổng hợp Vốn Đầu tư CAPEX (Bảng 3.4 & 3.5)',
    l3CapexSummary: 'Máy móc <span class="text-emerald-300">1.387 tr</span> + Xây dựng <span class="text-amber-300">954 tr</span> = <span class="text-amber-400 text-sm font-extrabold">2.341 triệu VNĐ</span>',
    // Zone detail card
    zonePrefix: 'Khu',
    zoneBadge: 'PHÂN KHU',
    areaLabel: 'Diện tích',
    shareLabel: 'Tỷ trọng',
    dimsLabel: 'Kích thước',
    rationalePrefix: 'Lý giải quy mô:',
    drillMachineBtn: (code, cost) => `Soi cận cảnh Thiết bị khu này (${code} · ${fmtCost(cost, 'vi')} tr) →`,
    // Machine detail card
    machineBadgePrefix: 'MỤC 3.3 ·',
    capexCostLabel: 'Vốn đầu tư',
    costShort: (c) => `${fmtCost(c, 'vi')} tr`,
    costFull: (c) => `${fmtCost(c, 'vi')} triệu`,
    equipShareLabel: '% Gói Máy',
    capexShareLabel: '% CAPEX',
    capexBarHtml: 'Máy móc <span class="text-emerald-300 font-extrabold">1.387 tr</span> + Xây dựng <span class="text-amber-300 font-extrabold">954 tr</span> = <span class="text-amber-400 font-extrabold">2.341 triệu VNĐ</span>',
    overviewBtn: 'Toàn xưởng',
    // Level 1 Tour Stops
    l1TourStops: [
      {
        label: 'Toàn cảnh',
        badge: '1/4 Toàn cảnh:',
        caption: 'Xã Châu Thành, Vĩnh Long (Châu Thành, Bến Tre cũ — vệ tinh KCN Giao Long): khuôn viên 1.500 m² giáp sông & mặt tiền trục QL60.'
      },
      {
        label: 'Trục QL60',
        badge: '2/4 Giao thông QL60:',
        caption: 'Xe tải gom vỏ dừa thô trong bán kính ngắn; Container 40HC đi thẳng theo QL60 qua cầu Rạch Miễu 1–2 về cụm cảng TP.HCM (80–85 km).'
      },
      {
        label: 'Bến sông',
        badge: '3/4 Bến ghe & Thủy lợi:',
        caption: 'Bến cặp ghe/sà lan chở vỏ dừa phía sau xưởng; vùng kiểm soát ngọt hóa BEWACO kết hợp hồ trữ nước mưa HDPE 150 m³.'
      },
      {
        label: 'Cổng xưởng',
        badge: '4/4 Cổng nhà máy:',
        caption: 'Mặt bằng thuê 1.500 m² (48 tr/tháng × 6 năm, Năm 0 = 288 tr), xe Container 40HC lùi tận cửa — bấm "Mở mái" để vào Cấp 2.'
      }
    ]
  },

  en: {
    pageTitle: 'Mekong Coco Chips 3D Plant Diorama (1,500 m²) — Chau Thanh, Vinh Long',
    brandTag: 'Low-EC Coco Chips',
    brandSub: 'MEKONG COCO CHIPS CO., LTD · Chau Thanh, Vinh Long (formerly Ben Tre)',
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
      <span class="font-extrabold text-slate-900">Chau Thanh, Vinh Long</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">48M VND/mo × 6 yrs</span>
    `,
    hudL2: `
      <span class="font-extrabold text-slate-900">7-Zone 5S Plant Layout</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,500 m²</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold">1,000 tons/yr</span>
    `,
    hudL3: `
      <span class="font-extrabold text-slate-900">Machinery &amp; CAPEX (3.3)</span>
      <span class="text-slate-500 font-bold">·</span>
      <span class="font-extrabold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded-md tabular-nums">1,387M VND Equip.</span>
      <span class="hidden sm:inline text-slate-300">·</span>
      <span class="hidden sm:inline text-forest font-bold tabular-nums">Total 2,341M VND</span>
    `,
    l2DefaultBadge: 'Level 2 · 5S Layout:',
    l2DefaultCaption: 'One-way U-shaped 1,500 m² plant flow (7 zones · 3 segregated zones) — click pins 1–7 or press → to tour each zone.',
    // Left panel L1
    l1StepTag: 'LEVEL 1 · SEC. 3.1 PROJECT SITE',
    l1Title: 'Chau Thanh Commune, Vinh Long',
    l1CoordTitle: 'Site Location & Infrastructure',
    l1CoordDesc: '<strong>Chau Thanh Commune, Vinh Long</strong> (formerly Chau Thanh, Ben Tre — Giao Long IP gateway), served by BEWACO freshwater supply and direct frontage to <strong>National Highway 60</strong>.',
    l1RawLabel: 'Coconut Hubs',
    l1RawVal: '10 – 18 km',
    l1RawSub: 'Trucks & river barges',
    l1PortLabel: 'To HCMC Ports',
    l1PortVal: '80 – 85 km',
    l1PortSub: 'NH60 – Rach Mieu 1–2',
    l1LeaseTitle: 'Land Lease Terms',
    l1AreaLabel: 'Leased area:',
    l1AreaVal: '1,500 m² (32,000 VND/m²)',
    l1RentLabel: 'Rate & Term:',
    l1RentVal: '48M VND/mo × 6 yrs',
    l1Y0Label: 'Year 0 (6-mo build):',
    l1Y0Val: '288M VND (+ 48M deposit)',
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
    l3CapexTitle: 'Total Fixed-Asset CAPEX (Tables 3.4 & 3.5)',
    l3CapexSummary: 'Equipment <span class="text-emerald-300">1,387M</span> + Civil Works <span class="text-amber-300">954M</span> = <span class="text-amber-400 text-sm font-extrabold">2,341M VND</span>',
    // Zone detail card
    zonePrefix: 'Zone',
    zoneBadge: 'ZONE',
    areaLabel: 'Area',
    shareLabel: 'Share',
    dimsLabel: 'Dimensions',
    rationalePrefix: 'Sizing rationale:',
    drillMachineBtn: (code, cost) => `Inspect Zone Equipment (${code} · ${fmtCost(cost, 'en')}M VND) →`,
    // Machine detail card
    machineBadgePrefix: 'SEC. 3.3 ·',
    capexCostLabel: 'CAPEX Cost',
    costShort: (c) => `${fmtCost(c, 'en')}M`,
    costFull: (c) => `${fmtCost(c, 'en')}M VND`,
    equipShareLabel: '% Equip.',
    capexShareLabel: '% CAPEX',
    capexBarHtml: 'Equipment <span class="text-emerald-300 font-extrabold">1,387M</span> + Civil <span class="text-amber-300 font-extrabold">954M</span> = <span class="text-amber-400 font-extrabold">2,341M VND</span>',
    overviewBtn: 'Plant View',
    // Level 1 Tour Stops
    l1TourStops: [
      {
        label: 'Overview',
        badge: '1/4 Overview:',
        caption: 'Chau Thanh Commune, Vinh Long (formerly Ben Tre — Giao Long gateway): 1,500 m² site with riverside barge access and NH60 frontage.'
      },
      {
        label: 'NH60 Access',
        badge: '2/4 NH60 Logistics:',
        caption: 'Raw husk trucks within a short collection radius; 40HC containers head straight via NH60 & Rach Mieu Bridges 1–2 to HCMC ports (80–85 km).'
      },
      {
        label: 'River Pier',
        badge: '3/4 Barge Pier & Water:',
        caption: 'Dedicated rear barge wharf for coconut husk delivery; BEWACO freshwater zone backed by a 150 m³ HDPE rainwater reservoir.'
      },
      {
        label: 'Plant Gate',
        badge: '4/4 Main Gate:',
        caption: '1,500 m² leased site (48M VND/mo × 6 yrs, Year 0 = 288M VND), direct 40HC container docking — click "Open Roof" for Level 2.'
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
      '4-sided naturally ventilated metal-roof shed with concrete floor storing ~45–50 tons buffer stock (~10 production days).',
      'Physically isolated from biomass dryer furnace & spark arrestor by fireproof partition wall and dust-control curtains.',
      'Receives dry husks (1.47 tons raw/ton finished) via NH60 trucks and rear riverside coconut barges.'
    ],
    rationale: 'Accounts for 20.0% (300 m²) to buffer bulky, low-density raw husks, guaranteeing uninterrupted supply for 1,000 tons/year capacity.'
  },
  2: {
    name: 'Cutting, Screening & Biomass Drying Hall',
    fullName: 'Chipping, 3-Tier Trommel Screening & Biomass Drying Workshop',
    share: '16.7%',
    dims: '26.0m × 9.62m',
    specs: [
      'Two Binh Quan B500-VT industrial husk chippers (18.5 kW, integrated discharge screw) linked via B600 conveyors to a 4.0 kW 3-tier trommel screen.',
      'Separates 68% graded Coco Chips (1–2 cm / 2–3 cm) and recovers 22% peat/fiber (40% = 133 t/yr fuels the dryer; 60% = 190 t/yr sold commercially).',
      '500 kg/h SUNSAY biomass rotary drum dryer (75–85°C for 25–30 min, finishing 14–17% MC) paired with a 5.5 kW Cyclone bag dust collector.'
    ],
    rationale: 'Enclosed at the end of the Raw–Dust zone (250 m² — 16.7%), strictly blocking fine dust from entering EC washing and clean drying zones.'
  },
  3: {
    name: '4 EC Soaking Tanks (105.6 m³) & 150 m³ HDPE Pond',
    fullName: '4 EC Leaching Tanks (105.6 m³), 14.4 m³ Settling Tank & 150 m³ HDPE Pond',
    share: '12.0%',
    dims: '26.0m × 6.92m',
    specs: [
      'Four waterproof reinforced concrete tanks (4×3×2.2m = 105.6 m³) + 14.4 m³ biological settling tank (120 m³ total) with recirculation saving 60–65% water.',
      '150 m³ HDPE-lined freshwater/rainwater reservoir (0.75 mm geomembrane) fed from 1,000 m² roof gutters against dry-season salinity.',
      '7.5 kW SUS continuous screw dewatering press removing 35–40% free water after 36–48h leaching before solar drying.'
    ],
    rationale: 'Wet transition buffer (180 m² — 12.0%) forming the U-turn, lowering EC to ≤ 0.5 mS/cm (and ≤ 0.3 mS/cm for Ca-Buffered lots).'
  },
  4: {
    name: 'PE UV Solar Greenhouse Drying Dome',
    fullName: 'UV-Stabilized PE Film Solar Drying Dome (150–200 mic)',
    share: '23.3%',
    dims: '26.0m × 13.46m',
    specs: [
      'Galvanized steel hoop frame clad with 150–200 micron UV PE film over concrete drying floor (203M VND civil works).',
      '6 clean drying beds on concrete slabs, completely isolated from soil, weeds, pests, and sudden rain.',
      'Pre-dries dewatered chips naturally to 22–25% moisture using solar heat before final 14–17% kiln finishing.'
    ],
    rationale: 'Largest zone in the plant (350 m² — 23.3%) to maximize thin-layer solar drying area and cut thermal drying fuel demand.'
  },
  5: {
    name: '5kg Hydraulic Press & Clean Goods Warehouse',
    fullName: '5kg Hydraulic Block Press, Packaging & Clean Quarantine Warehouse',
    share: '16.0%',
    dims: '24.0m × 10.0m',
    specs: [
      'Moisture-proof concrete/epoxy warehouse with 5S pallet bays; 100% stacked on ISPM 15 heat-treated wooden pallets.',
      '100–120 ton PLC semi-auto hydraulic press forming 30×30×15 cm (5.0 kg) blocks (58–65L expansion), paired with BS-4525 shrink tunnel, KZB-I strapper & Newlong NP-7A closer.',
      '1-ton Yaohua XK3190-A12E floor scale (RS232) tracks 1.47 raw-to-finished yield ratio per shift before QR labeling.'
    ],
    rationale: 'Located at the clean tail of the U-flow (240 m² — 16.0%), 100% segregated from raw husk dust to protect export Phytosanitary standards.'
  },
  6: {
    name: 'Plant Office & QC/Lab Room',
    fullName: 'EPS Panel Office, QC/Lab & 8-Camera Hikvision CCTV Center',
    share: '4.0%',
    dims: '8.0m × 7.5m',
    specs: [
      '50 mm insulated EPS panel office & QC lab equipped with Hanna HI98331/HI98304 EC meters, HI98107 pH meter, TK-100W moisture meter & 3 kg/0.1 g lab scale.',
      'Operates Mekong Coco WebApp on 2 Lenovo V15 G4 laptops + Xprinter XP-350B thermal QR printer for batch COA traceability.',
      '8-camera Hikvision 2MP IP CCTV hub monitoring biomass furnace, raw husk fire safety (Honda WB30XT + 12 ABC extinguishers) & export loading 24/7.'
    ],
    rationale: 'Lean 60 m² (4.0%) core at the heart of the U-layout enables quantitative QC checks at 3 control points (post-wash, post-dry, pre-press).'
  },
  7: {
    name: 'Forklift Lane & 40HC Container Dock',
    fullName: 'Internal Electric Forklift Lane & 40HC Container Loading Apron',
    share: '8.0%',
    dims: '16.0m × 7.5m',
    specs: [
      '15 cm heavy-duty M250 concrete apron allowing trucks and 40HC containers to dock straight from NH60.',
      'Equipped with one 1.5-ton stand-up electric forklift (155M VND) + two 2.5-ton Niuli hand pallet jacks (zero diesel fumes).',
      'Direct loading link from Zone 5 clean warehouse, 100% separated from Zone 1 raw husk intake.'
    ],
    rationale: 'Sized at 120 m² (8.0% — 16m × 7.5m) for safe electric forklift turning and direct pallet loading into export containers.'
  }
};

export const MACHINERY_EN = {
  'eq-1': {
    name: '2 Binh Quan B500-VT Industrial Husk Chippers (18.5 kW)',
    zoneName: 'Zone 2 · Cutting – Screening – Drying Hall',
    parts: [
      'Raw Husk Feed Hopper',
      'B500-VT Sizing Blade Chamber',
      '18.5 kW 3-Phase Motor',
      'Integrated Discharge Screw'
    ],
    specs: [
      '02 parallel Binh Quan B500-VT units (71.56M VND each, 18.5 kW 3-phase motor) with built-in discharge screw & sizing screen.',
      'Alternating shift schedule allows routine blade sharpening while producing uniform 1–2 cm & 2–3 cm Coco Chips.',
      'Full VAT invoice & manufacturer specs for 1,000 tons/year capacity (Table 3.5 — 143.12M VND).'
    ]
  },
  'eq-2': {
    name: '2 Industrial Troughed Rubber Conveyors (6 m, B600)',
    zoneName: 'Zone 1 → Zone 2 · Automated Transfer Line',
    parts: [
      'B600 Troughed Rubber Belt',
      'Continuous Chip Stream',
      'Structural Steel Frame & Gear Motor'
    ],
    specs: [
      '02 Truong Tho industrial troughed rubber belt conveyors, B600 width × 6 m length with geared motor (38M VND each).',
      'Automates continuous material transfer between chipping, screening, and washing stages, cutting manual labor.',
      'Troughed belt profile minimizes chip spillage and coir dust scatter across the workshop floor.'
    ]
  },
  'eq-3': {
    name: '3-Tier Industrial Rotary Trommel Screen (4.0 kW)',
    zoneName: 'Zone 2 · Cutting – Screening – Drying Hall',
    parts: [
      '3-Tier Perforated Drum',
      'Coir Peat <3 mm Chute (22%)',
      'Graded Coco Chips Out (68%)',
      'Cyclone Suction Hood'
    ],
    specs: [
      '4.0 kW rotary trommel screen (SUNSAY, 75M VND) separating fine cocopeat (< 3 mm) and loose fibers from graded Coco Chips.',
      'Delivers clean 68% Coco Chips + 22% byproduct (40% = 133 t/yr fuels the biomass dryer; 60% = 190 t/yr bagged for sale).',
      'Reduces fine dust carryover into EC soaking tanks, saving freshwater and preventing clogging.'
    ]
  },
  'eq-4': {
    name: 'Continuous Screw Dewatering Press (7.5 kW, SUS)',
    zoneName: 'Zone 3 · 4 EC Soaking Tanks (105.6 m³)',
    parts: [
      'Tannin-Resistant SUS Screw',
      'Dewatering Screen Cylinder',
      '7.5 kW Drive & Discharge',
      '4 EC Tanks (105.6 m³) & Loop'
    ],
    specs: [
      '7.5 kW industrial continuous screw press (Cong Nghiep Viet An, 165M VND) with corrosion-resistant stainless-steel auger against salt & tannin.',
      'Mechanically extracts 35–40% free water right after 36–48h EC leaching (≤ 0.5 mS/cm; Ca-Buffered ≤ 0.3 mS/cm).',
      'Paired with 4 concrete soaking tanks (105.6 m³), 14.4 m³ settling tank & 150 m³ HDPE pond saving 60–65% freshwater.'
    ]
  },
  'eq-5': {
    name: '500 kg/h Biomass Rotary Drum Dryer System (SUNSAY)',
    zoneName: 'Zone 2 · East Fire-Isolated Corner',
    parts: [
      'Biomass Coir Furnace',
      '75–85°C Rotary Drum (500 kg/h)',
      'Support Ring & Drive Rollers',
      'Cyclone & Spark-Arrestor Stack'
    ],
    specs: [
      'Largest single machine (340M VND — 24.5% of equipment CAPEX): complete rotary drum, biomass furnace, exhaust fan, cyclone & electrical panel.',
      'Burns 133 tons/yr of internal waste coir fiber at 75–85°C for 25–30 min, finishing moisture uniformly at 14–17%.',
      'Thermal sterilization eliminates nematodes & mold for export Phytosanitary compliance; water-curtain spark arrestor meets fire code.'
    ]
  },
  'eq-6': {
    name: '5kg Industrial Hydraulic Block Press (100–120 Ton, PLC)',
    zoneName: 'Zone 5 · Pressing & Clean Goods Warehouse',
    parts: [
      '100–120 Ton Hydraulic Cylinder',
      '30×30×15 cm (5kg) Mold',
      '18.5–22 kW Hydraulic Power Pack',
      'PLC Semi-Auto Control & Rollers'
    ],
    specs: [
      '100–120 ton press force (Thuy Luc Viet, 280M VND), 18.5–22 kW motor, semi-automatic PLC cabinet forming 30×30×15 cm (5.0 kg) bricks.',
      '5:1 compression ratio optimizes 40HC export payloads with 58–62L expansion (Low EC) & 60–65L (Ca-Buffered).',
      'Compressed at controlled 14–17% moisture to prevent mold & brick swelling during long sea transit.'
    ]
  },
  'eq-7': {
    name: '1.5T Stand-Up Electric Forklift + 2 Niuli 2.5T Hand Jacks',
    zoneName: 'Zone 7 · Forklift Lane & 40HC Container Dock',
    parts: [
      '1.5T Stand-Up Electric Forklift',
      'Safety Strobe Beacon',
      'ISPM 15 Pallet Forks',
      '2 Niuli 2.5T Hand Pallet Jacks'
    ],
    specs: [
      '01 brand-new 1.5-ton stand-up electric forklift (155.0M VND) + 02 Niuli 2.5-ton hand pallet jacks (4.2M VND each) = 163.40M VND.',
      'Compact turning radius drives straight into containers; 100% electric with zero diesel fumes inside the clean warehouse.',
      'Full VAT invoices & CO/CQ documentation eligible for bank collateral and 5-year depreciation.'
    ]
  },
  'eq-8': {
    name: 'Cyclone 5.5 kW · Packaging/Scale/Fire · QC Lab & 8 CCTV',
    zoneName: 'Zone 2 (Cyclone) · Zone 5 (Pack/Fire) · Zone 6 (QC/CCTV)',
    parts: [
      'Hanna HI98331/98304/98107 & TK-100W',
      '8 Hikvision 2MP CCTV & 2 Lenovo Laptops',
      'BS-4525 · KZB-I · NP-7A · Yaohua 1T · Honda WB30XT',
      '5.5 kW Cyclone Bag Collector (22M)'
    ],
    specs: [
      '5.5 kW (7.5 HP) Cyclone bag dust collector (22.00M VND) at cutting–screening zone per QCVN 02:2019/BYT.',
      'Packaging, Weighing & Fire Safety (56.96M VND): BS-4525 shrink tunnel (18.5M), KZB-I strapper (8M), Newlong NP-7A closer (7.9M), Yaohua XK3190-A12E 1T scale (7.2M), Honda WB30XT fire pump (12M) & 12 ABC 4kg MFZL4 extinguishers (3.36M).',
      'QC Lab, IT & Security (65.52M VND): Hanna HI98331/HI98304/HI98107 + TK-100W & 3kg lab scale (10.4M), 2 Lenovo V15 G4 laptops + Xprinter XP-350B QR printer (31.23M), 8 Hikvision 2MP CCTV & office furniture (23.89M).'
    ]
  }
};

export const SIGN_TEXT_3D = {
  vi: {
    gateTitle: 'MEKONG COCO CHIPS — XƯỞNG CHÂU THÀNH',
    gateSub: 'CÔNG TY TNHH MẢNH DỪA MEKONG · 1.500 M² (50m × 30m) · CHÂU THÀNH, VĨNH LONG',
    stepBoards: [
      { title: 'BƯỚC 1 · KHO VỎ DỪA KHÔ', sub: '300 m² · Trữ đệm 45–50 tấn' },
      { title: 'BƯỚC 2 · BĂM B500-VT – SÀNG – SẤY', sub: '250 m² · 68% Chips · 22% Mụn/xơ' },
      { title: 'BƯỚC 3 · NGÂM XẢ EC ≤ 0,5', sub: '180 m² · 4 Bể 105,6m³ & Hồ 150m³' },
      { title: 'BƯỚC 4 · NHÀ VÒM PHƠI PE UV', sub: '350 m² · Hạ ẩm 22–25% tự nhiên' },
      { title: 'BƯỚC 5 · ÉP 5KG (100–120T) & KHO', sub: '240 m² · Ẩm 14–17% · ISPM 15' },
      { title: 'BƯỚC 6 · QC HANNA & 8 HIKVISION', sub: '60 m² · Đo EC/pH & Tem QR COA' },
      { title: 'BƯỚC 7 · ĐÓNG CONT 40HC XUẤT CẢNG', sub: '120 m² · Xe nâng 1,5T · QL60 (80–85km)' }
    ],
    bunkerLots: ['LÔ A · VỎ MỚI NHẬP', 'LÔ B · VỎ PHƠI KHÔ', 'LÔ C · CHỜ CẤP B500-VT'],
    hygTitle: '48,5°C  |  RH: 32%',
    hygSub: 'NHÀ VÒM PE UV 150–200 MIC · ẨM CHIPS: 22–25%',
    contTitle: 'MEKONG COCO CHIPS · 40HC EXPORT',
    contSub: 'WASHED LOW EC COCO CHIPS · QL60 → CẢNG TP.HCM (80–85 KM)'
  },
  en: {
    gateTitle: 'MEKONG COCO CHIPS — CHAU THANH PLANT',
    gateSub: 'MEKONG COCO CHIPS CO., LTD · 1,500 M² (50m × 30m) · CHAU THANH, VINH LONG',
    stepBoards: [
      { title: 'STEP 1 · RAW HUSK STORAGE', sub: '300 m² · 45–50 Ton Buffer' },
      { title: 'STEP 2 · B500-VT CUT – SCREEN – DRY', sub: '250 m² · 68% Chips · 22% Peat' },
      { title: 'STEP 3 · EC LEACHING ≤ 0.5', sub: '180 m² · 105.6m³ Tanks & 150m³ Pond' },
      { title: 'STEP 4 · PE UV SOLAR DRYING', sub: '350 m² · Natural Pre-Dry 22–25%' },
      { title: 'STEP 5 · 5KG PRESS (100–120T)', sub: '240 m² · MC 14–17% · ISPM 15' },
      { title: 'STEP 6 · HANNA QC & 8 HIKVISION', sub: '60 m² · EC/pH Lab & QR COA' },
      { title: 'STEP 7 · 40HC EXPORT DOCK', sub: '120 m² · 1.5T Forklift · NH60 (80–85km)' }
    ],
    bunkerLots: ['LOT A · FRESH HUSKS', 'LOT B · SUN-DRIED', 'LOT C · READY FOR B500-VT'],
    hygTitle: '48.5°C  |  RH: 32%',
    hygSub: 'PE UV DOME 150–200 MIC · CHIPS MC: 22–25%',
    contTitle: 'MEKONG COCO CHIPS · 40HC EXPORT',
    contSub: 'WASHED LOW EC COCO CHIPS · NH60 → HCMC PORT (80–85 KM)'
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

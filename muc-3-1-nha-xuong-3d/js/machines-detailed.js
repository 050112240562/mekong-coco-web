import * as THREE from 'three';
import {
  createCocoChipsTexture,
  createConveyorBeltTexture,
  createMonitorScreenTexture,
  createPerforatedScreenTextures,
  createRakedCocoChipsTexture,
  createRawCoconutHuskTexture,
  createStackedBricksTexture,
  createWhiteboardTexture,
  createWovenBagTexture
} from './textures.js';
import { Z_SPLIT_3_4 } from './factory-shell.js';
import { SIGN_TEXT_3D } from './i18n.js';

/**
 * Mekong Coco Chips — Detailed Mechanical Equipment & Live Process Animations (v4)
 * Coordinates tailored for the spacious 72m × 44m architectural interior (1.500 m² real specs).
 * Includes per-machine 3D component callouts for Level 3 showcase & Focus Spotlight mode.
 */

export const MACHINERY_LIST = [
  {
    id: 'eq-1',
    num: 1,
    code: 'M1',
    name: '2 Máy băm – cắt xơ dừa có vít tải Bình Quân B500-VT',
    cost: 143.12,
    zoneId: 2,
    zoneName: 'Khu 2 · Phân xưởng Cắt – Sàng – Sấy',
    target: { x: 4.2, y: 1.8, z: -14.6 },
    camPos: { x: -5.5, y: 8.8, z: -5.2 },
    pinPos: { x: 4.2, y: 4.4, z: -14.6 },
    ringRadius: 4.6,
    parts: [
      { label: 'Phễu nạp vỏ thô', pos: [2.6, 3.3, -17.4] },
      { label: 'Buồng dao B500-VT & mặt sàng', pos: [4.6, 2.3, -11.8] },
      { label: 'Động cơ 3 pha 18,5 kW', pos: [5.6, 1.9, -15.8] },
      { label: 'Vít tải xả liệu tích hợp', pos: [1.4, 2.2, -14.6] }
    ],
    specs: [
      '02 máy Bình Quân B500-VT chạy song song (71,56 triệu/máy, động cơ 3 pha 18,5 kW), tích hợp vít tải xả liệu & mặt sàng định cỡ hạt.',
      'Bố trí vận hành luân phiên để mài sắc lưỡi dao định kỳ, cắt chuẩn cỡ chip 1–2 cm & 2–3 cm cho công suất 1.000 tấn/năm.',
      'Đầu tư mới 100% có hóa đơn VAT & hồ sơ kỹ thuật hợp lệ phục vụ trích khấu hao 5 năm và thẩm định tín dụng.'
    ]
  },
  {
    id: 'eq-2',
    num: 2,
    code: 'M2',
    name: '2 Băng tải cao su lòng máng công nghiệp dài 6 m (B600)',
    cost: 76,
    zoneId: 2,
    zoneName: 'Khu 1 → Khu 2 · Tuyến cấp liệu tự động',
    target: { x: 10.6, y: 2.2, z: -14.6 },
    camPos: { x: 4.2, y: 9.0, z: -4.8 },
    pinPos: { x: 10.6, y: 4.6, z: -14.6 },
    ringRadius: 4.0,
    parts: [
      { label: 'Băng cao su lòng máng B600', pos: [10.4, 2.7, -14.6] },
      { label: 'Dòng chip cấp liên tục', pos: [12.4, 3.2, -14.6] },
      { label: 'Khung thép định hình & giảm tốc', pos: [8.8, 1.6, -13.6] }
    ],
    specs: [
      '02 bộ băng tải cao su lòng máng Trường Thọ khổ băng B600 dài 6 m, khung thép định hình & motor giảm tốc (38 triệu/bộ).',
      'Tự động hóa khâu trung chuyển liên hoàn giữa máy băm B500-VT, sàng lồng quay 3 tầng và cụm ngâm rửa.',
      'Kết cấu lòng máng chống rơi vãi mảnh dừa chip và hạn chế phát tán bụi xơ ra nền phân xưởng.'
    ]
  },
  {
    id: 'eq-3',
    num: 3,
    code: 'M3',
    name: 'Máy sàng lồng quay phân loại 3 tầng công nghiệp (4,0 kW)',
    cost: 75,
    zoneId: 2,
    zoneName: 'Khu 2 · Phân xưởng Cắt – Sàng – Sấy',
    target: { x: 19.2, y: 2.4, z: -14.6 },
    camPos: { x: 12.2, y: 9.5, z: -4.2 },
    pinPos: { x: 19.2, y: 5.2, z: -14.6 },
    ringRadius: 4.6,
    parts: [
      { label: 'Lồng sàng 3 tầng 4,0 kW', pos: [19.2, 3.8, -14.6] },
      { label: 'Máng tách mụn < 3 mm (22%)', pos: [17.8, 1.4, -12.6] },
      { label: 'Đầu xả Coco Chips chuẩn (68%)', pos: [22.8, 1.9, -14.6] },
      { label: 'Chụp hút bụi nối Cyclone', pos: [19.2, 4.7, -16.0] }
    ],
    specs: [
      'Lồng sàng quay 3 tầng công nghiệp SUNSAY (động cơ 4,0 kW, 75 triệu) tách riêng hạt mụn mịn (< 3 mm) và xơ sợi rời khỏi chip tiêu chuẩn.',
      'Thu hồi chuẩn 68% Coco Chips sạch + 22% phụ phẩm (40% = 133 tấn/năm cấp đốt lò sấy; 60% = 190 tấn/năm đóng bao bán thương mại).',
      'Giảm tối đa cặn mịn lơ lửng đi vào bể ngâm xả EC kế tiếp, giúp tiết kiệm nước ngọt và tránh tắc lọc.'
    ]
  },
  {
    id: 'eq-4',
    num: 4,
    code: 'M4',
    name: 'Máy ép vắt tách nước trục vít liên tục công nghiệp (7,5 kW)',
    cost: 165,
    zoneId: 3,
    zoneName: 'Khu 3 · Khu 4 Bể ngâm xả EC (105,6 m³)',
    target: { x: 26.8, y: 1.7, z: -0.6 },
    camPos: { x: 16.0, y: 7.4, z: 2.15 },
    pinPos: { x: 26.8, y: 4.2, z: 0.4 },
    ringRadius: 4.4,
    parts: [
      { label: 'Trục vít Inox chống ăn mòn tannin', pos: [24.8, 2.2, 0.4] },
      { label: 'Buồng lưới ép tách nước', pos: [24.8, 3.0, 0.4] },
      { label: 'Động cơ 7,5 kW (ép 35–40% ẩm)', pos: [29.2, 2.3, 0.4] },
      { label: 'Hệ 4 bể ngâm 105,6m³ & tuần hoàn', pos: [26.8, 2.5, -4.6] }
    ],
    specs: [
      'Máy ép vắt tách nước trục vít liên tục công nghiệp Việt An (động cơ 7,5 kW, 165 triệu), trục vít Inox chống ăn mòn muối & chất chát (tannin).',
      'Ép tách cơ học nhanh 35–40% lượng nước tự do sau ngâm xả 36–48h (đạt EC ≤ 0,5 mS/cm; Ca-Buffered ≤ 0,3 mS/cm) trước khi trải phơi nhà vòm PE.',
      'Kết nối đồng bộ với cụm 4 bể ngâm 105,6 m³, bể lắng 14,4 m³ & hồ HDPE 150 m³ tuần hoàn tiết kiệm 60–65% nước ngọt.'
    ]
  },
  {
    id: 'eq-5',
    num: 5,
    code: 'M5',
    name: 'Hệ thống máy sấy thùng quay đốt sinh khối 500 kg/giờ (SUNSAY)',
    cost: 340,
    zoneId: 2,
    zoneName: 'Khu 2 · Góc Đông tách biệt nguồn cháy',
    target: { x: 30.0, y: 2.5, z: -16.8 },
    camPos: { x: 20.5, y: 10.6, z: -5.4 },
    pinPos: { x: 30.0, y: 5.8, z: -16.8 },
    ringRadius: 5.2,
    parts: [
      { label: 'Lò đốt sinh khối (xơ dừa)', pos: [25.6, 2.8, -16.8] },
      { label: 'Trống quay sấy 500 kg/h (75–85°C)', pos: [31.2, 3.5, -16.8] },
      { label: 'Vành đỡ & Con lăn truyền động', pos: [30.2, 1.3, -15.2] },
      { label: 'Cyclone thu bụi & dập tàn lửa', pos: [34.4, 5.8, -19.2] }
    ],
    specs: [
      'Hạng mục máy giá trị lớn nhất (340 triệu — 24,5% CAPEX máy móc): trọn bộ trống quay, lò đốt sinh khối, quạt hút nhiệt, cyclone & tủ điện.',
      'Tận dụng 133 tấn phụ phẩm mụn/xơ nội bộ làm nhiên liệu đốt, sấy 75–85°C trong 25–30 phút đưa độ ẩm về đồng đều 14–17%.',
      'Tiệt trùng nhiệt diệt bào tử nấm & tuyến trùng chuẩn Phytosanitary; lắp bộ dập tàn lửa màng nước tại ống khói đạt quy định PCCC.'
    ]
  },
  {
    id: 'eq-6',
    num: 6,
    code: 'M6',
    name: 'Máy ép khối thủy lực công nghiệp 5 kg (100–120 tấn, PLC)',
    cost: 280,
    zoneId: 5,
    zoneName: 'Khu 5 · Khu Máy ép & Kho thành phẩm',
    target: { x: -6.2, y: 2.8, z: 14.8 },
    camPos: { x: -16.2, y: 10.0, z: 23.5 },
    pinPos: { x: -6.2, y: 6.8, z: 14.8 },
    ringRadius: 4.5,
    parts: [
      { label: 'Xi-lanh thủy lực 100–120 tấn', pos: [-6.2, 6.2, 14.8] },
      { label: 'Khuôn nén khối 30×30×15 cm (5kg)', pos: [-6.2, 2.5, 14.8] },
      { label: 'Động cơ 18,5–22 kW & trạm dầu', pos: [-3.2, 2.1, 17.2] },
      { label: 'Tủ PLC bán tự động & băng lăn', pos: [-10.4, 1.8, 14.8] }
    ],
    specs: [
      'Lực ép 100–120 tấn (Thủy Lực Việt, 280 triệu), động cơ 18,5–22 kW, tủ PLC bán tự động ép khối quy cách 30×30×15 cm (5,0 kg ± 0,2 kg).',
      'Tỷ lệ nén chặt ~5:1 tối ưu tải trọng container 40HC đi biển; độ nở đạt 58–62L/khối (Low EC) và 60–65L/khối (Ca-Buffered).',
      'Kiểm soát độ ẩm đầu vào 14–17% trước khi ép giúp tránh nấm mốc và trương nở phá vỡ bao bì khi đi biển dài ngày.'
    ]
  },
  {
    id: 'eq-7',
    num: 7,
    code: 'M7',
    name: 'Xe nâng điện đứng lái 1,5 tấn & 02 xe nâng tay 2,5 tấn Niuli',
    cost: 163.4,
    zoneId: 7,
    zoneName: 'Khu 7 · Đường xe nâng & Sân Container 40HC',
    target: { x: -16.2, y: 1.5, z: 3.8 },
    camPos: { x: -23.4, y: 6.2, z: 6.85 },
    pinPos: { x: -16.2, y: 4.6, z: 3.4 },
    ringRadius: 3.6,
    parts: [
      { label: 'Xe nâng điện đứng lái 1,5T (155 tr)', pos: [-16.2, 2.7, 3.4] },
      { label: 'Đèn xoay cảnh báo an toàn', pos: [-16.2, 3.5, 3.4] },
      { label: 'Càng nâng kiện pallet ISPM 15', pos: [-17.8, 1.9, 2.1] },
      { label: '02 Xe nâng tay 2,5T Niuli (8,4 tr)', pos: [-15.8, 1.4, 5.8] }
    ],
    specs: [
      '01 xe nâng điện đứng lái 1,5 tấn mới 100% (155,0 triệu) + 02 xe nâng tay thấp 2,5 tấn Niuli (4,20 triệu/xe) = 163,40 triệu VNĐ.',
      'Bán kính quay nhỏ giúp chui trực tiếp vào thùng Container 40HC; chạy điện 100% không xả khói dầu vào kho thành phẩm sạch.',
      'Đầy đủ hóa đơn VAT & hồ sơ CO/CQ hợp lệ phục vụ trích khấu hao 5 năm và thẩm định tài sản bảo đảm ngân hàng.'
    ]
  },
  {
    id: 'eq-8',
    num: 8,
    code: 'M8',
    name: 'Cyclone 5,5 kW · Đóng gói/Cân/PCCC · Phòng QC Lab & 8 CCTV',
    cost: 144.48,
    zoneId: 6,
    zoneName: 'Khu 2 (Cyclone) · Khu 5 (Đóng gói/PCCC) · Khu 6 (QC/CCTV)',
    target: { x: -7.2, y: 1.8, z: 1.6 },
    camPos: { x: -16.4, y: 8.8, z: 10.4 },
    pinPos: { x: -7.2, y: 5.2, z: 1.8 },
    ringRadius: 4.2,
    extraRings: [
      { x: 13.8, z: -19.6, r: 2.8 },
      { x: -13.6, z: 14.8, r: 2.8 }
    ],
    parts: [
      { label: 'Hanna HI98331/98304/98107 & TK-100W', pos: [-4.6, 2.2, 0.2] },
      { label: '8 Camera Hikvision 2MP & 2 Lenovo V15', pos: [-9.8, 2.8, -1.8] },
      { label: 'BS-4525 · KZB-I · NP-7A · Yaohua 1T · PCCC', pos: [-13.6, 3.2, 14.8] },
      { label: 'Quạt hút bụi Cyclone 5,5 kW (22 tr)', pos: [13.8, 5.4, -19.6] }
    ],
    specs: [
      'Hệ thống quạt hút lọc bụi Cyclone túi vải 5,5 kW / 7,5 HP (22,00 tr) thu hồi bụi tại khu máy băm – sàng đạt QCVN 02:2019/BYT.',
      'Đóng gói, Cân & PCCC (56,96 tr): Máy co màng BS-4525 (18,5 tr), máy đóng đai KZB-I (8 tr), máy may bao Newlong NP-7A (7,9 tr), cân sàn 1T Yaohua XK3190-A12E (7,2 tr), bơm chữa cháy Honda WB30XT (12 tr) & 12 bình ABC 4kg MFZL4 (3,36 tr).',
      'QC/Lab, IT & An ninh (65,52 tr): Bộ đo Hanna HI98331/98304/98107 + ẩm TK-100W & cân Lab (10,4 tr), 2 laptop Lenovo V15 G4 + máy in QR Xprinter XP-350B (31,23 tr), 8 camera Hikvision 2MP & nội thất VP (23,89 tr).'
    ]
  }
];

export function buildDetailedMachinesAndFixtures(factoryRoot, zoneGroups, makeBannerTexture) {
  const machinePickables = [];
  const steelMat    = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.35, envMapIntensity: 0.9 });
  const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x26323F, metalness: 0.58, roughness: 0.42, envMapIntensity: 0.8 });
  const inoxMat     = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, metalness: 0.82, roughness: 0.20, envMapIntensity: 1.25 });
  const safetyYel   = new THREE.MeshStandardMaterial({ color: 0xF59E0B, metalness: 0.28, roughness: 0.40, envMapIntensity: 0.7 });
  const indGreen    = new THREE.MeshStandardMaterial({ color: 0x15803D, metalness: 0.35, roughness: 0.42, envMapIntensity: 0.75 });
  const indOrange   = new THREE.MeshStandardMaterial({ color: 0xEA580C, metalness: 0.28, roughness: 0.44, envMapIntensity: 0.7 });
  const motorBlue   = new THREE.MeshStandardMaterial({ color: 0x0369A1, metalness: 0.45, roughness: 0.35, envMapIntensity: 0.85 });
  const pvcBlueMat  = new THREE.MeshStandardMaterial({ color: 0x0284C7, roughness: 0.32, metalness: 0.1 });
  const valveRedMat = new THREE.MeshStandardMaterial({ color: 0xDC2626, roughness: 0.35, metalness: 0.25 });

  const cocoChipTex = createCocoChipsTexture('#8B4E1B', 4, 2);
  const cocoChipsMat = new THREE.MeshStandardMaterial({
    map: cocoChipTex.map,
    bumpMap: cocoChipTex.bumpMap,
    bumpScale: 0.08,
    roughness: 0.92,
    envMapIntensity: 0.25
  });

  function registerMachineHitbox(machineId, x, y, z, w, h, d) {
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    box.position.set(x, y, z);
    box.userData.machineId = machineId;
    factoryRoot.add(box);
    machinePickables.push(box);
  }

  // Animated handles collected for the 60fps loop
  const anim = {
    pulleys: [],
    beltTex: null,
    beltChips: [],
    beltChipsInst: null,
    beltChipDummy: null,
    trommelGroup: null,
    trommelInnerChips: [],
    screwAuger: null,
    fireLight: null,
    fireCoreMat: null,
    dryerDrum: null,
    steamPuffs: [],
    pressPlaten: null,
    pressPistons: [],
    slidingBricks: [],
    wrapperTurntable: null,
    wrapperCarriage: null,
    forkliftBeaconMat: null,
    cctvLedMats: [],
    tankWaterBubbles: []
  };

  // =========================================================================
  // ZONE 1: REALISTIC RAW COCONUT HUSK STORAGE BAYS (SCULPTED HEAPS + 420 INSTANCED HUSKS + JUMBO BAGS)
  // =========================================================================
  {
    const g1 = zoneGroups.get(1);

    // Deterministic pseudo-random helper for natural organic piles
    let z1Seed = 13122026;
    const z1Rng = () => {
      z1Seed = (z1Seed + 0x6D2B79F5) | 0;
      let t = Math.imul(z1Seed ^ (z1Seed >>> 15), 1 | z1Seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const rawHuskTex = createRawCoconutHuskTexture(3, 2);
    const rawHuskMat = new THREE.MeshStandardMaterial({
      map: rawHuskTex.map,
      bumpMap: rawHuskTex.bumpMap,
      bumpScale: 0.22,
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.18
    });

    const bunkerWallMat = new THREE.MeshStandardMaterial({ color: 0x8A949E, roughness: 0.88 });
    const timberPlankMat = new THREE.MeshStandardMaterial({ color: 0x7A5638, roughness: 0.90 });
    const palletWoodMat = new THREE.MeshStandardMaterial({ color: 0x9E7548, roughness: 0.88 });
    const wovenBagMat = new THREE.MeshStandardMaterial({ map: createWovenBagTexture(), roughness: 0.82 });
    const strapBlueMat = new THREE.MeshStandardMaterial({ color: 0x0369A1, roughness: 0.65 });

    // 1. Concrete & Steel-Post Retaining Bunker Dividers (3 organized raw-material bays: Lô A, Lô B, Lô C)
    const dividerXs = [-27.2, -18.2, -9.2];
    dividerXs.forEach((bx) => {
      // Lower precast concrete retaining wall
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.85, 11.4), bunkerWallMat);
      wall.position.set(bx, 1.08, -16.1);
      wall.castShadow = true;
      wall.receiveShadow = true;
      g1.add(wall);

      // Upper timber retaining planks & steel H-post stanchions
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 11.2), timberPlankMat);
      plank.position.set(bx, 2.22, -16.1);
      g1.add(plank);

      [-21.4, -16.0, -10.6].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.55, 0.22), darkIronMat);
        post.position.set(bx, 1.42, pz);
        post.castShadow = true;
        g1.add(post);
      });
    });

    // Small lot signage boards mounted on front posts of each bay
    const bunkerLotMats = [];
    [-31.5, -22.7, -13.7].forEach((x, idx) => {
      const signTex = makeBannerTexture({
        width: 512, height: 128, bg: '#1E293B', border: '#F59E0B',
        title: SIGN_TEXT_3D.vi.bunkerLots[idx], titleColor: '#FDE68A', titleSize: 38
      });
      const lotMat = new THREE.MeshBasicMaterial({ map: signTex });
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.62, 0.08),
        lotMat
      );
      plate.position.set(x, 2.65, -21.7);
      g1.add(plate);
      bunkerLotMats.push({ mat: lotMat, idx });
    });
    factoryRoot.userData.bunkerLotMats = bunkerLotMats;

    // 2. Organic Sculpted Bulk Coconut Husk Heaps (Natural talus-angle slopes — ZERO round meatballs!)
    function createSculptedHuskHeap({
      cx, cz, width, depth, peakH,
      backBias = 0.35, // taller against north bunker wall, sloping smoothly down toward front aisle
      seedOffset = 0,
      hasTarp = false
    }) {
      const segX = 22;
      const segZ = 22;
      const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;

      const surfacePoints = [];

      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const lz = pos.getZ(i);
        // Normalized coords in [-1, 1]
        const nx = lx / (width * 0.5);
        const nz = lz / (depth * 0.5);

        // Soft rectangular-organic falloff so pile fills the concrete bay naturally up to the side walls
        const edgeX = Math.max(0, 1 - Math.pow(Math.abs(nx), 2.6));
        // Higher at back (nz = -1 -> north wall), sloping down at natural ~35 deg angle toward front (nz = +1)
        const shiftedNz = (nz + backBias) / (1 + backBias);
        const edgeZ = Math.max(0, 1 - Math.pow(Math.max(0, shiftedNz), 1.85)) *
                      Math.max(0, 1 - Math.pow(Math.max(0, -nz - 0.65) / 0.35, 2.0));

        const baseShape = Math.pow(edgeX * edgeZ, 0.62);

        // Multi-frequency organic lumps & scoop valleys (as if scooped by loader/workers)
        const n1 = Math.sin((lx + seedOffset) * 0.68) * Math.cos((lz - seedOffset) * 0.55) * 0.24;
        const n2 = Math.sin((lx * 1.45 - lz * 1.2) + seedOffset * 2) * 0.14;
        const n3 = Math.cos((lx * 2.4 + lz * 2.1) - seedOffset) * 0.08;

        let h = peakH * baseShape * (1 + n1 + n2) + (baseShape > 0.08 ? n3 : 0);
        h = Math.max(0.0, h);
        pos.setY(i, h);

        if (h > 0.18) {
          surfacePoints.push({ x: cx + lx, y: 0.17 + h, z: cz + lz });
        }
      }
      geo.computeVertexNormals();

      const heapMesh = new THREE.Mesh(geo, rawHuskMat);
      heapMesh.position.set(cx, 0.17, cz);
      heapMesh.castShadow = true;
      heapMesh.receiveShadow = true;
      g1.add(heapMesh);

      // Optional weathered blue-gray waterproof PE tarpaulin draped over back-west corner of the heap!
      if (hasTarp) {
        const tGeo = geo.clone();
        const tPos = tGeo.attributes.position;
        for (let i = 0; i < tPos.count; i++) {
          const lx = tPos.getX(i);
          const lz = tPos.getZ(i);
          const y = tPos.getY(i);
          // Only keep tarp over the back half (lz < 0.5)
          if (lz > 0.8) {
            tPos.setY(i, -0.3);
          } else {
            tPos.setY(i, y + 0.09);
          }
        }
        tGeo.computeVertexNormals();
        const tarpMat = new THREE.MeshStandardMaterial({
          color: 0x2B5B84,
          roughness: 0.52,
          metalness: 0.08,
          side: THREE.DoubleSide
        });
        const tarpMesh = new THREE.Mesh(tGeo, tarpMat);
        tarpMesh.position.set(cx, 0.17, cz);
        tarpMesh.castShadow = true;
        g1.add(tarpMesh);
      }

      return surfacePoints;
    }

    // Build 3 distinct realistic bulk bays + 1 smaller active staging pile near Bay 4
    const allHeapPts = [
      ...createSculptedHuskHeap({ cx: -31.5, cz: -16.2, width: 7.8, depth: 10.6, peakH: 2.35, backBias: 0.35, seedOffset: 1.2, hasTarp: true }),
      ...createSculptedHuskHeap({ cx: -22.7, cz: -16.2, width: 8.2, depth: 11.2, peakH: 2.75, backBias: 0.30, seedOffset: 4.7, hasTarp: false }),
      ...createSculptedHuskHeap({ cx: -13.7, cz: -16.4, width: 8.2, depth: 10.8, peakH: 2.45, backBias: 0.42, seedOffset: 8.3, hasTarp: false }),
      ...createSculptedHuskHeap({ cx: -5.4,  cz: -17.4, width: 6.4, depth: 8.2,  peakH: 1.65, backBias: 0.50, seedOffset: 12.1, hasTarp: false })
    ];

    // 3. ~420 Instanced Individual 3D Curved Coconut Husk Pieces (1 Draw Call -> crisp tactile detail!)
    {
      // Boat-shaped dried coconut husk segment geometry
      const huskPieceGeo = new THREE.SphereGeometry(0.28, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.62);
      huskPieceGeo.scale(1.45, 0.65, 0.85);
      const huskPieceMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.94, envMapIntensity: 0.2 });

      const pieceCount = 420;
      const huskInst = new THREE.InstancedMesh(huskPieceGeo, huskPieceMat, pieceCount);
      huskInst.castShadow = false;
      huskInst.receiveShadow = true;

      const dummy = new THREE.Object3D();
      const tmpCol = new THREE.Color();
      const huskColors = [0x7C4A22, 0x945D2E, 0x613818, 0xA8713E, 0x855228, 0xB3814F];

      for (let i = 0; i < pieceCount; i++) {
        if (i < 350 && allHeapPts.length > 0) {
          // Sit directly on the sculpted bulk heap surfaces
          const pt = allHeapPts[Math.floor(z1Rng() * allHeapPts.length)];
          dummy.position.set(
            pt.x + (z1Rng() - 0.5) * 0.6,
            pt.y + 0.04,
            pt.z + (z1Rng() - 0.5) * 0.6
          );
        } else {
          // Loose husks spilled naturally along the front apron edge of the bunkers
          dummy.position.set(
            -34.5 + z1Rng() * 31.0,
            0.22,
            -11.2 + z1Rng() * 2.4
          );
        }
        dummy.rotation.set(z1Rng() * Math.PI, z1Rng() * Math.PI * 2, z1Rng() * Math.PI);
        const sc = 0.75 + z1Rng() * 0.65;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        huskInst.setMatrixAt(i, dummy.matrix);
        tmpCol.setHex(huskColors[i % huskColors.length]);
        huskInst.setColorAt(i, tmpCol);
      }
      huskInst.instanceColor.needsUpdate = true;
      g1.add(huskInst);
    }

    // 4. Realistic FIBC Jumbo Bulk Bags (500kg) on Wooden Pallets with Blue Lifting Loops & Visible Husks Inside
    function addRealisticJumboBag(jx, jz, rotY = 0) {
      const bg = new THREE.Group();
      bg.position.set(jx, 0.17, jz);
      bg.rotation.y = rotY;

      // Wooden Pallet Base
      const pal = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.18, 1.55), palletWoodMat);
      pal.position.y = 0.09;
      pal.castShadow = true;
      bg.add(pal);

      // Slightly bulging woven polypropylene body (octagonal cylinder looks soft & filled, not a sharp dice!)
      const bagBody = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.80, 1.48, 8), wovenBagMat);
      bagBody.rotation.y = Math.PI / 8;
      bagBody.position.y = 0.92;
      bagBody.castShadow = true;
      bagBody.receiveShadow = true;
      bg.add(bagBody);

      // Open top rim with brown dried coconut husks mounded inside
      const huskFill = new THREE.Mesh(new THREE.SphereGeometry(0.62, 8, 5), rawHuskMat);
      huskFill.scale.set(1.0, 0.42, 1.0);
      huskFill.position.y = 1.62;
      bg.add(huskFill);

      // 4 Blue Woven Lifting Loops at corners
      [[-0.52, -0.52], [0.52, -0.52], [-0.52, 0.52], [0.52, 0.52]].forEach(([lx, lz]) => {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 6, 10, Math.PI), strapBlueMat);
        loop.position.set(lx, 1.66, lz);
        loop.rotation.y = Math.atan2(lx, lz);
        bg.add(loop);
      });

      g1.add(bg);
    }

    // Stage 6 realistic Jumbo Bags neatly along the South-East staging bay ready for Zone 2 cutters
    [
      [-3.8, -8.2, 0.08], [-5.9, -8.2, -0.12], [-8.0, -8.2, 0.05],
      [-3.8, -6.2, -0.06], [-5.9, -6.2, 0.14], [-8.0, -6.2, -0.04]
    ].forEach(([jx, jz, r]) => addRealisticJumboBag(jx, jz, r));

    // 5. Small Wheeled Husk Push-Cart & Incoming Receiving Scale near Gate / Feed Doorway
    {
      const cart = new THREE.Group();
      cart.position.set(-14.5, 0.17, -7.2);
      cart.rotation.y = 0.25;
      const bin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.78, 1.05), motorBlue);
      bin.position.y = 0.65;
      bin.castShadow = true;
      cart.add(bin);
      const load = new THREE.Mesh(new THREE.SphereGeometry(0.55, 7, 5), rawHuskMat);
      load.scale.set(1.35, 0.45, 0.85);
      load.position.y = 1.08;
      cart.add(load);
      [[-0.6, -0.52], [0.6, -0.52], [-0.6, 0.52], [0.6, 0.52]].forEach(([wx, wz]) => {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 10), darkIronMat);
        wh.rotation.x = Math.PI / 2;
        wh.position.set(wx, 0.18, wz);
        cart.add(wh);
      });
      g1.add(cart);

      // Incoming Raw Husk Weighing Scale near West Gate
      const inScale = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 2.2), steelMat);
      inScale.position.set(-32.2, 0.22, -7.2);
      g1.add(inScale);
    }
  }

  // =========================================================================
  // ZONE 2: M1 (2 CUTTERS) + M2 (LIVE CONVEYOR) + M3 (3-TIER PERFORATED TROMMEL)
  //         + M5 (BIOMASS ROTARY DRYER WITH GLOWING FIRE & STEAM) + M8 (CYCLONE)
  // =========================================================================
  {
    const g2 = zoneGroups.get(2);

    // --- M1: 2 Industrial Husk Chippers (500 kg/h each) at x = 4.2, z = -17.4 & -11.8 ---
    [-17.4, -11.8].forEach((zPos) => {
      const cutter = new THREE.Group();
      cutter.position.set(4.2, 0.17, zPos);
      g2.add(cutter);

      // Heavy I-beam steel base skid
      const skid = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 2.6), darkIronMat);
      skid.position.y = 0.14;
      skid.castShadow = true;
      cutter.add(skid);

      // Bolted Cast-Iron Rotor Cutter Chamber
      const chamber = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.55, 1.85), indGreen);
      chamber.position.set(0.3, 1.05, 0);
      chamber.castShadow = true;
      cutter.add(chamber);

      // Upper cylindrical rotor housing cover
      const rotorCover = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.88, 16, 1, false, 0, Math.PI), indGreen);
      rotorCover.rotation.x = Math.PI / 2;
      rotorCover.position.set(0.3, 1.82, 0);
      rotorCover.castShadow = true;
      cutter.add(rotorCover);

      // Flared Orange Feed Hopper with visible husks inside
      const hopper = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.62, 1.35, 4), indOrange);
      hopper.rotation.y = Math.PI / 4;
      hopper.position.set(-1.15, 2.35, 0);
      hopper.castShadow = true;
      cutter.add(hopper);

      const hopperFill = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), cocoChipsMat);
      hopperFill.scale.set(1.2, 0.55, 1.2);
      hopperFill.position.set(-1.15, 2.85, 0);
      cutter.add(hopperFill);

      // 7.5 kW Electric Motor with cooling fins + Belt Guard + Rotating Flywheel Pulley
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.15, 16), motorBlue);
      motor.rotation.z = Math.PI / 2;
      motor.position.set(1.25, 0.92, 1.35);
      motor.castShadow = true;
      cutter.add(motor);

      const beltGuard = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.72, 0.24), safetyYel);
      beltGuard.position.set(0.75, 1.05, 1.02);
      cutter.add(beltGuard);

      const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 12), steelMat);
      pulley.rotation.x = Math.PI / 2;
      pulley.position.set(0.3, 1.15, -1.02);
      cutter.add(pulley);
      anim.pulleys.push(pulley);

      // Discharge Chute feeding M2 Conveyor
      const chute = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 0.95), steelMat);
      chute.position.set(2.1, 0.72, 0);
      chute.rotation.z = -0.25;
      cutter.add(chute);
    });

    // Shared Electrical Control Cabinet for M1 Cutters (with glowing green RUN & red E-STOP!)
    {
      const cab = new THREE.Group();
      cab.position.set(1.4, 0.17, -14.6);
      g2.add(cab);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.85, 1.1), new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.45 }));
      box.position.y = 0.95;
      box.castShadow = true;
      cab.add(box);
      const runLight = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22C55E }));
      runLight.position.set(0.34, 1.55, -0.22);
      cab.add(runLight);
      const estop = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 10), valveRedMat);
      estop.rotation.z = Math.PI / 2;
      estop.position.set(0.35, 1.55, 0.22);
      cab.add(estop);
    }
    registerMachineHitbox('eq-1', 4.2, 1.8, -14.6, 6.2, 3.8, 9.2);

    // --- M2: Inclined Chevron Conveyor Belt with Live Moving Coco Chips (x = 7.0 -> 14.5) ---
    {
      const convGroup = new THREE.Group();
      convGroup.position.set(10.6, 0.17, -14.6);
      g2.add(convGroup);

      const beltLen = 8.4;
      const inclineAngle = 0.28; // rises ~2.3m into trommel screen

      // Steel Side Truss Rails
      [-0.82, 0.82].forEach((rz) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(beltLen, 0.34, 0.10), steelMat);
        rail.position.set(0, 1.85, rz);
        rail.rotation.z = inclineAngle;
        rail.castShadow = true;
        convGroup.add(rail);

        const skirt = new THREE.Mesh(new THREE.BoxGeometry(beltLen, 0.22, 0.05), safetyYel);
        skirt.position.set(0, 2.08, rz * 0.9);
        skirt.rotation.z = inclineAngle;
        convGroup.add(skirt);
      });

      // A-Frame Support Legs
      [-3.1, 0.0, 3.1].forEach((lx) => {
        const legH = 1.75 + lx * Math.tan(inclineAngle);
        [-0.78, 0.78].forEach((lz) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, legH, 0.14), darkIronMat);
          leg.position.set(lx, legH / 2, lz);
          leg.castShadow = true;
          convGroup.add(leg);
        });
      });

      // Animated Scrolling Chevron Rubber Belt
      anim.beltTex = createConveyorBeltTexture();
      const beltMesh = new THREE.Mesh(
        new THREE.BoxGeometry(beltLen, 0.14, 1.48),
        new THREE.MeshStandardMaterial({ map: anim.beltTex, roughness: 0.78 })
      );
      beltMesh.position.set(0, 1.92, 0);
      beltMesh.rotation.z = inclineAngle;
      beltMesh.castShadow = true;
      convGroup.add(beltMesh);

      // Head & Tail Drive Rollers + Gearmotor
      [-beltLen / 2, beltLen / 2].forEach((rx) => {
        const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.62, 12), steelMat);
        roller.rotation.x = Math.PI / 2;
        roller.position.set(rx, 1.92 + rx * Math.tan(inclineAngle), 0);
        convGroup.add(roller);
        anim.pulleys.push(roller);
      });

      const driveMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.75, 12), motorBlue);
      driveMotor.position.set(beltLen / 2, 3.1, 1.05);
      driveMotor.rotation.x = Math.PI / 2;
      convGroup.add(driveMotor);

      // Galvanized Steel Y-Collector Hopper & Dual Feed Chutes seamlessly bridging BOTH M1 Cutters -> M2 Belt Tail!
      {
        const tailX = -beltLen / 2 + 0.15;
        const tailY = 1.92 + tailX * Math.tan(inclineAngle);

        // Central receiving boot directly above conveyor tail
        const boot = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 1.85), steelMat);
        boot.position.set(tailX - 0.15, tailY + 0.35, 0);
        boot.castShadow = true;
        convGroup.add(boot);

        // Dual angled galvanized collector arms reaching out to North cutter (z = -2.8) & South cutter (z = +2.8)
        [-1, 1].forEach((side) => {
          const arm = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 2.75), steelMat);
          arm.position.set(tailX - 0.35, tailY + 0.45, side * 1.75);
          arm.rotation.y = side * 0.38;
          arm.rotation.x = side * -0.14;
          arm.castShadow = true;
          convGroup.add(arm);

          // Inner chip stream visible sliding down each collector arm
          const stream = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 2.55), cocoChipsMat);
          stream.position.set(tailX - 0.35, tailY + 0.62, side * 1.75);
          stream.rotation.y = side * 0.38;
          stream.rotation.x = side * -0.14;
          convGroup.add(stream);
        });
      }

      // 72 Natural Clustered Coco-Chip Pieces riding up the V-chevron belt (1 fast InstancedMesh draw call!)
      const chipGeo = new THREE.BoxGeometry(0.16, 0.075, 0.13);
      const chipMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.92, envMapIntensity: 0.22 });
      const chipCount = 72;
      const beltChipsInst = new THREE.InstancedMesh(chipGeo, chipMat, chipCount);
      const chipPalette = [0x8C5120, 0xA6652B, 0x703C14, 0xBE7C3B, 0x995B26];
      const tmpChipCol = new THREE.Color();
      for (let i = 0; i < chipCount; i++) {
        tmpChipCol.setHex(chipPalette[i % chipPalette.length]);
        beltChipsInst.setColorAt(i, tmpChipCol);
        // Cluster chips naturally in realistic scoops rather than robotic equal spacing
        const clusterIdx = Math.floor(i / 6);
        const subIdx = i % 6;
        const baseT = ((clusterIdx / 12) + ((subIdx * 17) % 10) * 0.008) % 1;
        const zOff = (((i * 43) % 100) / 100 - 0.5) * 1.05;
        anim.beltChips.push({
          idx: i,
          t: baseT,
          zOff,
          yJitter: ((i * 19) % 7) * 0.014,
          rotX: ((i * 29) % 10) * 0.12,
          rotY: (i * 1.37) % (Math.PI * 2),
          rotZ: ((i * 31) % 10) * 0.10,
          sx: 0.72 + ((i * 13) % 7) * 0.11,
          sy: 0.75 + ((i * 11) % 5) * 0.12,
          sz: 0.72 + ((i * 23) % 7) * 0.11,
          len: beltLen * 0.90,
          angle: inclineAngle
        });
      }
      beltChipsInst.instanceColor.needsUpdate = true;
      convGroup.add(beltChipsInst);
      anim.beltChipsInst = beltChipsInst;
      anim.beltChipDummy = new THREE.Object3D();
    }
    registerMachineHitbox('eq-2', 10.6, 2.2, -14.6, 7.6, 3.8, 3.2);

    // --- M3: 3-Tier Perforated Rotary Trommel Screen (x = 19.2, z = -14.6) ---
    {
      const tromRoot = new THREE.Group();
      tromRoot.position.set(19.2, 0.17, -14.6);
      g2.add(tromRoot);

      // Heavy Frame & Dual Discharge Hoppers underneath
      const frameBase = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.3, 3.6), darkIronMat);
      frameBase.position.y = 0.15;
      tromRoot.add(frameBase);

      [[-3.6, -1.6], [3.6, -1.6], [-3.6, 1.6], [3.6, 1.6]].forEach(([px, pz]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.2, 0.22), steelMat);
        col.position.set(px, 1.2, pz);
        col.castShadow = true;
        tromRoot.add(col);
      });

      // Underscreen Discharge Hopper (for 22% fine cocopeat dust byproduct)
      const dustHopper = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.45, 4), safetyYel);
      dustHopper.rotation.y = Math.PI / 4;
      dustHopper.rotation.x = Math.PI;
      dustHopper.position.set(-1.1, 1.05, 0);
      tromRoot.add(dustHopper);

      // Realistic Byproduct Cocopeat Fine Bin (22% mụn/xơ) with steel retaining collar & sculpted mound
      const peatBin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 2.0), darkIronMat);
      peatBin.position.set(-1.1, 0.28, 2.25);
      tromRoot.add(peatBin);
      const peatGeo = new THREE.PlaneGeometry(2.4, 1.85, 12, 12);
      peatGeo.rotateX(-Math.PI / 2);
      const pPos = peatGeo.attributes.position;
      for (let i = 0; i < pPos.count; i++) {
        const lx = pPos.getX(i), lz = pPos.getZ(i);
        const r = Math.hypot(lx / 1.15, lz / 0.88);
        const h = Math.max(0, 1 - r * r) * 0.95 * (1 + Math.sin(lx * 3.1) * 0.14);
        pPos.setY(i, 0.22 + h);
      }
      peatGeo.computeVertexNormals();
      const peatPile = new THREE.Mesh(peatGeo, new THREE.MeshStandardMaterial({ color: 0x5A3014, roughness: 0.97 }));
      peatPile.position.set(-1.1, 0.05, 2.25);
      peatPile.castShadow = true;
      tromRoot.add(peatPile);

      // Clean Coco Chips Discharge Chute & Sculpted Receiving Hopper Pile (68%) at East end
      const outChute = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.5), inoxMat);
      outChute.position.set(3.8, 1.4, 0);
      outChute.rotation.z = -0.35;
      tromRoot.add(outChute);

      const chipHeapGeo = new THREE.PlaneGeometry(3.2, 2.8, 14, 14);
      chipHeapGeo.rotateX(-Math.PI / 2);
      const cPos = chipHeapGeo.attributes.position;
      for (let i = 0; i < cPos.count; i++) {
        const lx = cPos.getX(i), lz = cPos.getZ(i);
        const r = Math.hypot(lx / 1.5, lz / 1.3);
        const h = Math.max(0, 1 - Math.pow(r, 1.7)) * 1.15 * (1 + Math.cos(lx * 2.5 - lz * 2.2) * 0.16);
        cPos.setY(i, h);
      }
      chipHeapGeo.computeVertexNormals();
      const chipOutPile = new THREE.Mesh(chipHeapGeo, cocoChipsMat);
      chipOutPile.position.set(4.6, 0.02, 0.1);
      chipOutPile.castShadow = true;
      tromRoot.add(chipOutPile);

      // Steel Maintenance Platform & Yellow Handrail along South side of Trommel
      const maintPlat = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 0.95), steelMat);
      maintPlat.position.set(0.2, 1.45, -2.25);
      tromRoot.add(maintPlat);
      const maintRail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 5.8, 6), safetyYel);
      maintRail.rotation.z = Math.PI / 2;
      maintRail.position.set(0.2, 2.35, -2.68);
      tromRoot.add(maintRail);

      // Rotating 3-Tier Perforated Mesh Drum (see tumbling chips inside!)
      const drumGroup = new THREE.Group();
      drumGroup.position.set(0, 2.75, 0);
      drumGroup.rotation.z = -0.07;
      tromRoot.add(drumGroup);

      const tierSpecs = [
        { x: -2.15, tint: '#94A3B8', spacing: 14 },
        { x:  0.00, tint: '#CBD5E1', spacing: 20 },
        { x:  2.15, tint: '#F59E0B', spacing: 28 }
      ];
      tierSpecs.forEach(({ x, tint, spacing }) => {
        const { map, alphaMap } = createPerforatedScreenTextures(tint, spacing);
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(1.38, 1.38, 2.05, 24, 1, true),
          new THREE.MeshStandardMaterial({
            map,
            alphaMap,
            alphaTest: 0.35,
            metalness: 0.65,
            roughness: 0.32,
            envMapIntensity: 1.0,
            side: THREE.DoubleSide
          })
        );
        cyl.rotation.z = Math.PI / 2;
        cyl.position.x = x;
        cyl.castShadow = true;
        drumGroup.add(cyl);

        // Machined steel flange ring between tiers
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.40, 0.08, 8, 24), steelMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = x + 1.02;
        drumGroup.add(ring);
      });

      // Internal Tumbling Coco Chips visible through the perforated mesh!
      for (let k = 0; k < 14; k++) {
        const tc = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), cocoChipsMat);
        tc.position.set(-2.6 + (k / 13) * 5.2, -0.75 + (k % 3) * 0.25, ((k % 5) - 2) * 0.28);
        drumGroup.add(tc);
        anim.trommelInnerChips.push(tc);
      }

      // Top Cleaning Brush Bar & Overhead Dust Extraction Hood
      const brushBar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 6.4, 10), indOrange);
      brushBar.rotation.z = Math.PI / 2;
      brushBar.position.set(0, 4.3, 0.6);
      tromRoot.add(brushBar);

      const topHood = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.55, 2.2), steelMat);
      topHood.position.set(0, 4.55, -0.6);
      tromRoot.add(topHood);

      anim.trommelGroup = drumGroup;
    }
    registerMachineHitbox('eq-3', 19.2, 2.4, -14.6, 8.2, 4.8, 4.6);

    // --- M8 Part A: Industrial Cyclone Dust Collector + Tangential Ducting (x = 13.8, z = -19.6) ---
    {
      const ductMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, metalness: 0.72, roughness: 0.28, envMapIntensity: 1.05 });
      const cyc = new THREE.Group();
      cyc.position.set(13.8, 0.17, -19.6);
      g2.add(cyc);

      // Steel Support Tripod
      [-1.15, 1.15].forEach((sx) => {
        [-1.15, 1.15].forEach((sz) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.8, 0.16), darkIronMat);
          leg.position.set(sx, 1.9, sz);
          leg.castShadow = true;
          cyc.add(leg);
        });
      });

      const cylUpper = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 2.5, 22), ductMat);
      cylUpper.position.y = 4.6;
      cylUpper.castShadow = true;
      cyc.add(cylUpper);

      const coneLower = new THREE.Mesh(new THREE.ConeGeometry(1.32, 2.4, 22), ductMat);
      coneLower.rotation.x = Math.PI;
      coneLower.position.y = 2.15;
      coneLower.castShadow = true;
      cyc.add(coneLower);

      const topExhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.5, 14), ductMat);
      topExhaust.position.y = 6.4;
      cyc.add(topExhaust);

      const dustDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.72, 1.1, 16), indOrange);
      dustDrum.position.y = 0.58;
      dustDrum.castShadow = true;
      cyc.add(dustDrum);

      // Overhead Galvanized Suction Ducting connecting M1 Cutters & M3 Trommel to Cyclone
      const mainDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 16.5, 12), ductMat);
      mainDuct.rotation.z = Math.PI / 2;
      mainDuct.position.set(-1.5, 5.1, 2.2);
      cyc.add(mainDuct);

      const branchToCyc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.6, 12), ductMat);
      branchToCyc.rotation.x = Math.PI / 2;
      branchToCyc.position.set(0.8, 5.1, 1.0);
      cyc.add(branchToCyc);
    }
    registerMachineHitbox('eq-8', 13.8, 3.4, -19.6, 3.4, 6.6, 3.4);

    // --- M5: Biomass Rotary Dryer (Firebox Glow + Riding Rings + Rising Steam Puffs) at x = 30.0, z = -16.8 ---
    {
      const dryer = new THREE.Group();
      dryer.position.set(30.0, 0.17, -16.8);
      g2.add(dryer);

      // Refractory Brick Biomass Furnace (West end)
      const furnaceBody = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 2.8, 3.0),
        new THREE.MeshStandardMaterial({ color: 0x9A3412, roughness: 0.82 })
      );
      furnaceBody.position.set(-4.4, 1.45, 0);
      furnaceBody.castShadow = true;
      dryer.add(furnaceBody);

      // Side Waste-Coir Fuel Hopper
      const fuelHopper = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 1.5), steelMat);
      fuelHopper.position.set(-4.4, 1.2, 2.0);
      dryer.add(fuelHopper);

      // Glowing Firebox Grate + Flickering Orange Combustion PointLight!
      anim.fireCoreMat = new THREE.MeshBasicMaterial({ color: 0xFF6B00 });
      const fireWindow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.16), anim.fireCoreMat);
      fireWindow.position.set(-4.4, 1.15, 1.52);
      dryer.add(fireWindow);

      const fireLight = new THREE.PointLight(0xFF7B00, 3.5, 9.0);
      fireLight.position.set(-4.4, 1.4, 2.1);
      dryer.add(fireLight);
      anim.fireLight = fireLight;

      // Transition Hot-Air Duct
      const transDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 1.4, 16), darkIronMat);
      transDuct.rotation.z = Math.PI / 2;
      transDuct.position.set(-2.4, 2.1, 0);
      dryer.add(transDuct);

      // Heavy Steel Base & 4 Trunnion Rollers supporting the Rotary Drum
      [-0.6, 3.2].forEach((rx) => {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 3.2), darkIronMat);
        pier.position.set(rx, 0.5, 0);
        pier.castShadow = true;
        dryer.add(pier);
        [-1.05, 1.05].forEach((rz) => {
          const trunnion = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.45, 14), safetyYel);
          trunnion.rotation.z = Math.PI / 2;
          trunnion.position.set(rx, 1.05, rz);
          dryer.add(trunnion);
        });
      });

      // Large Insulated Rotating Steel Drum with 2 Machined Riding Rings & Girth Gear
      const drumGrp = new THREE.Group();
      drumGrp.position.set(1.3, 2.45, 0);
      dryer.add(drumGrp);

      const mainShell = new THREE.Mesh(
        new THREE.CylinderGeometry(1.42, 1.42, 6.2, 24),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.68, roughness: 0.32, envMapIntensity: 1.0 })
      );
      mainShell.rotation.z = Math.PI / 2;
      mainShell.castShadow = true;
      drumGrp.add(mainShell);

      // 2 Machined Steel Riding Rings + Central Girth Gear Teeth
      [-1.9, 1.9].forEach((tx) => {
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.56, 0.32, 24), inoxMat);
        tire.rotation.z = Math.PI / 2;
        tire.position.x = tx;
        drumGrp.add(tire);
      });
      const girthGear = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.38, 18), safetyYel);
      girthGear.rotation.z = Math.PI / 2;
      drumGrp.add(girthGear);
      anim.dryerDrum = drumGrp;

      // Discharge Hood & Tall Exhaust Stack with Rising White Steam Puffs!
      const outBox = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.4, 2.8), steelMat);
      outBox.position.set(4.6, 1.85, 0);
      outBox.castShadow = true;
      dryer.add(outBox);

      const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 7.2, 14), inoxMat);
      chimney.position.set(4.4, 4.8, -2.2);
      chimney.castShadow = true;
      dryer.add(chimney);

      const puffMat = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 1.0, transparent: true, opacity: 0.55 });
      for (let p = 0; p < 10; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 6), puffMat.clone());
        dryer.add(puff);
        anim.steamPuffs.push({ mesh: puff, phase: p / 10, baseX: 4.4, baseY: 8.4, baseZ: -2.2 });
      }
    }
    registerMachineHitbox('eq-5', 30.0, 2.8, -16.8, 11.2, 5.8, 5.0);

    // Biomass Coir-Dust Fuel Bunker & Staged Fuel Sacks beside M5 Furnace (zero external fuel cost!)
    {
      const fuelBin = new THREE.Group();
      fuelBin.position.set(25.8, 0.17, -11.4);
      g2.add(fuelBin);
      const binWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 2.0), new THREE.MeshStandardMaterial({ color: 0x7A5638, roughness: 0.9 }));
      binWall.position.y = 0.5;
      binWall.castShadow = true;
      fuelBin.add(binWall);
      const fuelTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.25, 1.75), new THREE.MeshStandardMaterial({ color: 0x5C3317, roughness: 0.97 }));
      fuelTop.position.y = 1.02;
      fuelBin.add(fuelTop);

      // 4 Filled Coir-Fuel Sacks leaning beside the bunker
      const sackMat = new THREE.MeshStandardMaterial({ color: 0xD6CFC2, roughness: 0.88 });
      [[-2.1, -0.3], [-2.1, 0.5], [-2.8, 0.1], [2.2, 0.0]].forEach(([sx, sz]) => {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.82, 8), sackMat);
        s.position.set(sx, 0.42, sz);
        s.castShadow = true;
        fuelBin.add(s);
      });
    }
  }

  // =========================================================================
  // ZONE 3: 150 m³ HDPE POND + BIO FILTER + 4 EC TANKS (105,6 m³) + CATWALK
  //         + PIPING MANIFOLD + M4 (INOX 304 SCREW WASHER & DEWATERING PRESS)
  // =========================================================================
  {
    const g3 = zoneGroups.get(3);
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.78 });
    const hdpeMat     = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.38, metalness: 0.18, envMapIntensity: 0.7 });
    const cleanWater  = new THREE.MeshStandardMaterial({ color: 0x0284C7, roughness: 0.14, metalness: 0.22, envMapIntensity: 1.2, transparent: true, opacity: 0.86 });
    const soakWater   = new THREE.MeshStandardMaterial({ color: 0x0369A1, roughness: 0.20, metalness: 0.16, envMapIntensity: 1.0, transparent: true, opacity: 0.88 });

    // 150 m³ HDPE Freshwater Reservoir Pond (x = 5.8, z = -2.8) with sloped liner rim, anchor sandbags & pump skid
    const pondOuter = new THREE.Mesh(new THREE.BoxGeometry(11.8, 1.55, 7.8), hdpeMat);
    pondOuter.position.set(5.8, 0.92, -2.8);
    pondOuter.castShadow = true;
    g3.add(pondOuter);

    // White HDPE Anchor Sandbags pinning liner around top berm
    const sandbagMat = new THREE.MeshStandardMaterial({ color: 0xE2E0D5, roughness: 0.9 });
    for (let sx = 0.6; sx <= 11.0; sx += 1.7) {
      [-6.55, 0.95].forEach((sz) => {
        const sb = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.20, 0.36), sandbagMat);
        sb.position.set(sx, 1.78, sz);
        g3.add(sb);
      });
    }

    const pondWater = new THREE.Mesh(new THREE.BoxGeometry(10.7, 1.40, 6.6), cleanWater);
    pondWater.position.set(5.8, 1.14, -2.8);
    g3.add(pondWater);

    // Water-level depth gauge ruler post inside HDPE pond
    const gaugePost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 0.14), new THREE.MeshBasicMaterial({ color: 0xFEF08A }));
    gaugePost.position.set(10.5, 1.3, -5.4);
    g3.add(gaugePost);

    // Centrifugal Recirculation Pump Skid beside HDPE Pond (saves 65% water!)
    {
      const pSkid = new THREE.Group();
      pSkid.position.set(12.2, 0.17, -6.2);
      g3.add(pSkid);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.20, 1.1), darkIronMat);
      base.position.y = 0.10;
      pSkid.add(base);
      const pumpMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.72, 12), motorBlue);
      pumpMotor.rotation.z = Math.PI / 2;
      pumpMotor.position.set(-0.2, 0.48, 0);
      pSkid.add(pumpMotor);
      const volute = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.26, 12), steelMat);
      volute.rotation.x = Math.PI / 2;
      volute.position.set(0.35, 0.48, 0);
      pSkid.add(volute);
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.35, 8), pvcBlueMat);
      riser.position.set(0.35, 1.68, -0.95);
      pSkid.add(riser);
    }

    // 3-Stage Settling & Vetiver Grass Bio-Filter Basin (QCVN 40) at x = 14.6, z = -2.8
    const filterShell = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.5, 7.2), concreteMat);
    filterShell.position.set(14.6, 0.9, -2.8);
    filterShell.castShadow = true;
    g3.add(filterShell);

    const gravelMat = new THREE.MeshStandardMaterial({ color: 0x78716C, roughness: 0.95 });
    [-5.0, -2.8, -0.6].forEach((fz, i) => {
      const cell = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 1.25, 1.85),
        i === 0 ? soakWater : (i === 1 ? gravelMat : cleanWater)
      );
      cell.position.set(14.6, 1.08, fz);
      g3.add(cell);
    });

    // Live Green Vetiver Grass Reed-Bed Tufts in Bio-Filter Cell 2 (QCVN 40 phytoremediation!)
    {
      const bladeGeo = new THREE.ConeGeometry(0.14, 0.85, 5);
      bladeGeo.translate(0, 0.42, 0);
      const vetiverMat = new THREE.MeshStandardMaterial({ color: 0x3F8F29, roughness: 0.8 });
      const vetInst = new THREE.InstancedMesh(bladeGeo, vetiverMat, 36);
      const vDummy = new THREE.Object3D();
      for (let i = 0; i < 36; i++) {
        const vx = 13.3 + (i % 9) * 0.32;
        const vz = -3.45 + Math.floor(i / 9) * 0.42;
        vDummy.position.set(vx, 1.65, vz);
        vDummy.rotation.set(((i * 7) % 5 - 2) * 0.12, i * 0.8, ((i * 11) % 5 - 2) * 0.12);
        vDummy.scale.setScalar(0.75 + (i % 4) * 0.18);
        vDummy.updateMatrix();
        vetInst.setMatrixAt(i, vDummy.matrix);
      }
      g3.add(vetInst);
    }

    // 4 Concrete EC Soaking Tanks (105,6 m³ total) at x = 20.4, 24.4, 28.4, 32.4 | z = -4.6
    [20.4, 24.4, 28.4, 32.4].forEach((tx, idx) => {
      const tankShell = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.75, 5.2), concreteMat);
      tankShell.position.set(tx, 1.02, -4.6);
      tankShell.castShadow = true;
      g3.add(tankShell);

      const waterBlock = new THREE.Mesh(new THREE.BoxGeometry(3.15, 1.48, 4.7), idx < 2 ? soakWater : cleanWater);
      waterBlock.position.set(tx, 1.18, -4.6);
      g3.add(waterBlock);

      // Floating soaking coco chips + aeration bubbles in tanks 1 & 2
      if (idx < 2) {
        const chipsFloat = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.16, 4.1), cocoChipsMat);
        chipsFloat.position.set(tx, 1.94, -4.6);
        g3.add(chipsFloat);
      } else {
        for (let b = 0; b < 4; b++) {
          const bub = new THREE.Mesh(
            new THREE.RingGeometry(0.14, 0.24, 12),
            new THREE.MeshBasicMaterial({ color: 0xE0F2FE, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
          );
          bub.rotation.x = -Math.PI / 2;
          bub.position.set(tx + (b - 1.5) * 0.55, 1.95, -4.6 + ((b % 2) - 0.5) * 1.4);
          g3.add(bub);
          anim.tankWaterBubbles.push({ mesh: bub, phase: idx * 2 + b * 0.8 });
        }
      }

      // Vertical Drop Pipe + Red Wheel Valve feeding each EC tank!
      const dropPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 1.4, 8), pvcBlueMat);
      dropPipe.position.set(tx, 2.35, -7.2);
      g3.add(dropPipe);

      const valveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 8, 12), valveRedMat);
      valveWheel.position.set(tx, 2.55, -6.9);
      g3.add(valveWheel);
    });

    // Main Horizontal PVC Supply Pipe Manifold from HDPE Pond -> All 4 EC Tanks
    const mainPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 24.5, 10), pvcBlueMat);
    mainPipe.rotation.z = Math.PI / 2;
    mainPipe.position.set(20.6, 2.85, -7.2);
    g3.add(mainPipe);

    // Overhead Yellow I-Beam Hoist Monorail spanning all 4 EC Soaking Tanks
    {
      const monorail = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.26, 0.24), safetyYel);
      monorail.position.set(26.4, 4.15, -4.6);
      monorail.castShadow = true;
      g3.add(monorail);
      [18.3, 26.4, 34.5].forEach((mx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.20, 4.0, 0.20), steelMat);
        leg.position.set(mx, 2.15, -7.3);
        g3.add(leg);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 3.0), steelMat);
        arm.position.set(mx, 4.15, -5.9);
        g3.add(arm);
      });
      // Hanging Chain Hoist Trolley positioned over Tank 2
      const hoistBox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.52), motorBlue);
      hoistBox.position.set(24.4, 3.85, -4.6);
      g3.add(hoistBox);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), darkIronMat);
      chain.position.set(24.4, 2.95, -4.6);
      g3.add(chain);
    }

    // Elevated Steel Grating Catwalk + Yellow Safety Handrail in front of the 4 EC Tanks
    const catwalkDeck = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.14, 1.15), steelMat);
    catwalkDeck.position.set(26.4, 1.18, -1.4);
    catwalkDeck.castShadow = true;
    g3.add(catwalkDeck);

    const railTop = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 16.2, 8), safetyYel);
    railTop.rotation.z = Math.PI / 2;
    railTop.position.set(26.4, 2.15, -0.88);
    g3.add(railTop);
    for (let rx = 18.6; rx <= 34.4; rx += 3.1) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 6), safetyYel);
      post.position.set(rx, 1.68, -0.88);
      g3.add(post);
    }

    // --- M4: Inox 304 Screw Washer (visible spinning helical auger!) + Dewatering Screw Press (x = 26.8, z = 0.5) ---
    {
      const m4 = new THREE.Group();
      m4.position.set(26.8, 0.17, 0.5);
      g3.add(m4);

      const skid = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.34, 2.2), steelMat);
      skid.position.y = 0.17;
      skid.castShadow = true;
      m4.add(skid);

      // Open-Top Inox 304 U-Trough Washer Body
      const troughBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 4.4, 16, 1, false, Math.PI, Math.PI), inoxMat);
      troughBottom.rotation.z = Math.PI / 2;
      troughBottom.position.set(-1.6, 1.35, 0);
      troughBottom.castShadow = true;
      m4.add(troughBottom);

      // Visible Spinning Helical Archimedes Screw Auger inside the U-Trough!
      const augerGroup = new THREE.Group();
      augerGroup.position.set(-1.6, 1.45, 0);
      m4.add(augerGroup);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.5, 10), inoxMat);
      shaft.rotation.z = Math.PI / 2;
      augerGroup.add(shaft);

      for (let s = 0; s < 14; s++) {
        const blade = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.07, 6, 12, Math.PI * 1.4), inoxMat);
        blade.rotation.y = Math.PI / 2;
        blade.rotation.x = s * 0.85;
        blade.position.x = -2.0 + s * 0.31;
        augerGroup.add(blade);
      }
      anim.screwAuger = augerGroup;

      // Overhead Spray-Nozzle Rinse Manifold Bar
      const sprayBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 8), pvcBlueMat);
      sprayBar.rotation.z = Math.PI / 2;
      sprayBar.position.set(-1.6, 2.45, 0);
      m4.add(sprayBar);

      // Dewatering Screw Press (East half of skid)
      const pressDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.72, 2.4, 20), inoxMat);
      pressDrum.rotation.z = Math.PI / 2;
      pressDrum.position.set(2.1, 1.55, 0);
      pressDrum.castShadow = true;
      m4.add(pressDrum);

      const pressMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.05, 14), motorBlue);
      pressMotor.rotation.z = Math.PI / 2;
      pressMotor.position.set(3.65, 1.15, 0);
      pressMotor.castShadow = true;
      m4.add(pressMotor);

      const drainPan = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 1.6), inoxMat);
      drainPan.position.set(2.1, 0.55, 0);
      m4.add(drainPan);
    }
    registerMachineHitbox('eq-4', 26.8, 1.8, 0.5, 8.8, 3.4, 3.2);
  }

  // =========================================================================
  // ZONE 4: REALISTIC SOLAR DRYING GREENHOUSE (6 RAKED FURROW BEDS + TROLLEYS + RAKES + HYGROMETER)
  // =========================================================================
  {
    const g4 = zoneGroups.get(4);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.55, roughness: 0.4 });
    const trayEdgeMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, roughness: 0.62 });
    const woodHandleMat = new THREE.MeshStandardMaterial({ color: 0x9E7548, roughness: 0.85 });

    // Wet-to-dry natural sun-drying progression across the 3 rows (darker moist near Zone 3 -> golden dry near Zone 5!)
    const rowMaterials = [
      createRakedCocoChipsTexture('#7D4216', '#A6642D'), // Row 0 (Fresh from EC wash - moist brown)
      createRakedCocoChipsTexture('#965520', '#C4813E'), // Row 1 (Half-dried - warm amber)
      createRakedCocoChipsTexture('#B06F32', '#D89E5B')  // Row 2 (Sun-dried 22% - golden tan)
    ].map((t) => new THREE.MeshStandardMaterial({
      map: t.map, bumpMap: t.bumpMap, bumpScale: 0.14, roughness: 0.94, envMapIntensity: 0.20
    }));

    for (let row = 0; row < 3; row++) {
      const rz = Z_SPLIT_3_4 + 3.8 + row * 5.8;
      for (let col = 0; col < 2; col++) {
        const cx = 8.4 + col * 17.6;

        // Galvanized Steel Raised Drying Bed Frame & Mesh Tray
        const tray = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.20, 4.0), trayEdgeMat);
        tray.position.set(cx, 0.84, rz);
        tray.castShadow = true;
        tray.receiveShadow = true;
        g4.add(tray);

        // Sculpted Wavy/Raked Coco Chips Drying Layer (parallel solar-raking ridges!)
        const bedGeo = new THREE.PlaneGeometry(14.2, 3.6, 20, 10);
        bedGeo.rotateX(-Math.PI / 2);
        const bPos = bedGeo.attributes.position;
        for (let i = 0; i < bPos.count; i++) {
          const lx = bPos.getX(i), lz = bPos.getZ(i);
          const edgeMask = Math.max(0, 1 - Math.pow(Math.abs(lx) / 7.1, 8)) *
                           Math.max(0, 1 - Math.pow(Math.abs(lz) / 1.8, 6));
          const furrow = Math.sin(lz * 5.8 + row) * 0.08 + Math.cos(lx * 1.1 + col * 2) * 0.05;
          bPos.setY(i, Math.max(0.02, (0.24 + furrow) * edgeMask));
        }
        bedGeo.computeVertexNormals();
        const chipsBed = new THREE.Mesh(bedGeo, rowMaterials[row]);
        chipsBed.position.set(cx, 0.94, rz);
        chipsBed.castShadow = true;
        chipsBed.receiveShadow = true;
        g4.add(chipsBed);

        // Galvanized Table Support Legs
        [-6.8, 0, 6.8].forEach((lx) => {
          [-1.75, 1.75].forEach((lz) => {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.12), frameMat);
            leg.position.set(cx + lx, 0.45, rz + lz);
            g4.add(leg);
          });
        });
      }

      // Wooden Chip-Turning Rakes leaning against the West end of each drying row!
      const rakeGrp = new THREE.Group();
      rakeGrp.position.set(0.8, 0.17, rz - 1.5);
      rakeGrp.rotation.z = -0.28;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.9, 6), woodHandleMat);
      handle.position.y = 0.95;
      rakeGrp.add(handle);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.68), steelMat);
      head.position.y = 0.08;
      rakeGrp.add(head);
      g4.add(rakeGrp);
    }

    // 2 Wheeled Chip Transfer Trolleys in the center aisle carrying golden sun-dried chips toward Zone 5!
    [
      { x: 17.2, z: Z_SPLIT_3_4 + 6.6, rot: 0.12 },
      { x: 17.2, z: Z_SPLIT_3_4 + 12.8, rot: -0.08 }
    ].forEach(({ x, z, rot }) => {
      const tr = new THREE.Group();
      tr.position.set(x, 0.17, z);
      tr.rotation.y = rot;
      const tub = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 1.85), indGreen);
      tub.position.y = 0.58;
      tub.castShadow = true;
      tr.add(tub);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(0.56, 8, 5), rowMaterials[2]);
      mound.scale.set(0.92, 0.42, 1.45);
      mound.position.y = 0.96;
      tr.add(mound);
      [[-0.56, -0.65], [0.56, -0.65], [-0.56, 0.65], [0.56, 0.65]].forEach(([wx, wz]) => {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.10, 8), darkIronMat);
        wh.rotation.z = Math.PI / 2;
        wh.position.set(wx, 0.16, wz);
        tr.add(wh);
      });
      g4.add(tr);
    });

    // Digital Greenhouse Temperature & Humidity Display Board (48°C · RH 32%)
    {
      const hygTex = makeBannerTexture({
        width: 512, height: 160, bg: '#0F172A', border: '#10B981',
        title: SIGN_TEXT_3D.vi.hygTitle, subtitle: SIGN_TEXT_3D.vi.hygSub,
        titleColor: '#4ADE80', subColor: '#FDE68A', titleSize: 44, subSize: 20
      });
      const hygMat = new THREE.MeshBasicMaterial({ map: hygTex });
      const hygBoard = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 1.0, 0.12),
        hygMat
      );
      hygBoard.position.set(17.2, 4.4, Z_SPLIT_3_4 + 2.4);
      g4.add(hygBoard);
      factoryRoot.userData.hygMat = hygMat;
    }
  }

  // =========================================================================
  // ZONE 5: M6 (ANIMATED 150-TON HYDRAULIC PRESS + SLIDING 5KG BRICKS)
  //         + M8 Part B (ROTATING PALLET WRAPPER & 1-TON DIGITAL SCALE)
  //         + CLEAN-ROOM PALLET BAYS & HEAVY-DUTY STEEL PALLET RACKING
  // =========================================================================
  {
    const g5 = zoneGroups.get(5);
    const pressGreen  = new THREE.MeshStandardMaterial({ color: 0x1B4332, metalness: 0.45, roughness: 0.36, envMapIntensity: 0.9 });
    const palletBlue  = new THREE.MeshStandardMaterial({ color: 0x1D4ED8, roughness: 0.55 });
    const wrapFilmMat = new THREE.MeshPhysicalMaterial({ color: 0xF8FAFC, roughness: 0.12, transparent: true, opacity: 0.24, depthWrite: false, envMapIntensity: 1.25 });

    // --- M6: 150-Ton Dual-Mold Hydraulic Press (Animated Stroking Platen!) at x = -6.2, z = 14.8 ---
    {
      const press = new THREE.Group();
      press.position.set(-6.2, 0.17, 14.8);
      g5.add(press);

      const base = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.85, 3.6), pressGreen);
      base.position.y = 0.44;
      base.castShadow = true;
      press.add(base);

      // 4 Heavy Chrome Guide Columns
      [[-1.9, -1.3], [1.9, -1.3], [-1.9, 1.3], [1.9, 1.3]].forEach(([px, pz]) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 4.9, 12), inoxMat);
        rod.position.set(px, 3.0, pz);
        rod.castShadow = true;
        press.add(rod);
      });

      // Massive Upper Hydraulic Crown
      const crown = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.05, 3.5), pressGreen);
      crown.position.y = 5.25;
      crown.castShadow = true;
      press.add(crown);

      // Dual Top 150-Ton Hydraulic Cylinders
      [-0.95, 0.95].forEach((mx) => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.65, 16), safetyYel);
        cyl.position.set(mx, 6.45, 0);
        cyl.castShadow = true;
        press.add(cyl);

        // Moving Chrome Piston Rod
        const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.2, 12), inoxMat);
        piston.position.set(mx, 3.9, 0);
        press.add(piston);
        anim.pressPistons.push(piston);

        // Dual Compression Mold Boxes
        const moldBox = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.45), safetyYel);
        moldBox.position.set(mx, 1.55, 0);
        moldBox.castShadow = true;
        press.add(moldBox);
      });

      // Animated Heavy Moving Platen (cycles UP & DOWN smoothly!)
      const platen = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.48, 2.9), darkIronMat);
      platen.position.y = 3.1;
      platen.castShadow = true;
      press.add(platen);
      anim.pressPlaten = platen;

      // Standalone Hydraulic Power Pack Unit (Oil Tank + Pressure Gauge + Motor)
      const hpu = new THREE.Group();
      hpu.position.set(3.2, 0, 2.4);
      press.add(hpu);
      const oilTank = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.35, 1.25), motorBlue);
      oilTank.position.y = 0.72;
      oilTank.castShadow = true;
      hpu.add(oilTank);
      const hpuMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.8, 12), darkIronMat);
      hpuMotor.position.set(-0.35, 1.72, 0);
      hpu.add(hpuMotor);
      const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 12), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
      gauge.rotation.x = Math.PI / 2;
      gauge.position.set(0.45, 1.65, 0.55);
      hpu.add(gauge);

      // Stainless Roller Outfeed Table with Freshly Pressed 5kg Bricks Sliding Out!
      const rollerTable = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 1.45), inoxMat);
      rollerTable.position.set(-4.6, 1.02, 0);
      rollerTable.castShadow = true;
      press.add(rollerTable);

      [-6.5, -4.6, -2.7].forEach((lx) => {
        [-0.6, 0.6].forEach((lz) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.95, 6), steelMat);
          leg.position.set(lx, 0.48, lz);
          press.add(leg);
        });
      });

      for (let b = 0; b < 4; b++) {
        const brick = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.68), cocoChipsMat);
        brick.castShadow = true;
        press.add(brick);
        anim.slidingBricks.push({ mesh: brick, t: b / 4 });
      }
    }
    registerMachineHitbox('eq-6', -6.2, 3.2, 14.8, 6.8, 6.8, 4.8);

    // --- M8 Part B: Animated Rotating Stretch-Wrapper + 1-Ton Digital Floor Scale (x = -13.6, z = 14.8) ---
    {
      const packGrp = new THREE.Group();
      packGrp.position.set(-13.6, 0.17, 14.8);
      g5.add(packGrp);

      // Rotating Turntable holding a Pallet of 5kg Bricks!
      const turntableGrp = new THREE.Group();
      turntableGrp.position.set(0, 0.12, 0);
      packGrp.add(turntableGrp);

      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.50, 0.20, 24), darkIronMat);
      disc.castShadow = true;
      turntableGrp.add(disc);

      const activePal = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 1.55), palletBlue);
      activePal.position.y = 0.22;
      turntableGrp.add(activePal);

      const activeStack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.55, 1.42), cocoChipsMat);
      activeStack.position.y = 1.12;
      activeStack.castShadow = true;
      turntableGrp.add(activeStack);

      const activeWrap = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.58, 1.48), wrapFilmMat);
      activeWrap.position.y = 1.13;
      turntableGrp.add(activeWrap);
      anim.wrapperTurntable = turntableGrp;

      // Yellow Film Mast + Gliding Film Roll Carriage
      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.2, 0.32), safetyYel);
      mast.position.set(0, 1.6, -1.75);
      mast.castShadow = true;
      packGrp.add(mast);

      const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.55), darkIronMat);
      carriage.position.set(0, 1.5, -1.45);
      packGrp.add(carriage);
      anim.wrapperCarriage = carriage;

      // 1-Ton Digital Floor Scale connected to ERP next to wrapper!
      const scalePad = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 1.85), steelMat);
      scalePad.position.set(-2.6, 0.06, 0);
      packGrp.add(scalePad);

      const scalePole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8), inoxMat);
      scalePole.position.set(-2.6, 0.78, -1.05);
      packGrp.add(scalePole);

      const scaleHead = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.38, 0.16),
        new THREE.MeshBasicMaterial({ color: 0x059669 })
      );
      scaleHead.position.set(-2.6, 1.58, -1.05);
      packGrp.add(scaleHead);
    }
    registerMachineHitbox('eq-8', -13.6, 1.8, 14.8, 5.2, 3.6, 3.8);

    // Realistic Stacked 5kg Export Brick Pallet Material (visible brick layers + PET straps + COA barcode!)
    const stackedBricksTex = createStackedBricksTexture();
    const stackedBricksMat = new THREE.MeshStandardMaterial({
      map: stackedBricksTex.map,
      bumpMap: stackedBricksTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.72,
      envMapIntensity: 0.45
    });
    const ispmWoodMat = new THREE.MeshStandardMaterial({ color: 0xB08654, roughness: 0.86 });
    const cornerCardMat = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.65 });

    function addExportBrickPallet(parent, x, y, z, w = 1.42, h = 1.44, isBluePal = false) {
      const pg = new THREE.Group();
      pg.position.set(x, y, z);
      // Slatted ISPM 15 Pallet Base (top deck + 3 bottom runners)
      const deck = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.08, w + 0.12), isBluePal ? palletBlue : ispmWoodMat);
      deck.position.y = 0.14;
      pg.add(deck);
      [-w * 0.42, 0, w * 0.42].forEach((rz) => {
        const runner = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.10, 0.12), isBluePal ? palletBlue : ispmWoodMat);
        runner.position.set(0, 0.05, rz);
        pg.add(runner);
      });
      // Stacked 5kg Compressed Bricks Block
      const blk = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), stackedBricksMat);
      blk.position.y = 0.18 + h / 2;
      blk.castShadow = true;
      blk.receiveShadow = true;
      pg.add(blk);
      // 4 White Cardboard Corner Edge Protectors
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const edge = new THREE.Mesh(new THREE.BoxGeometry(0.10, h + 0.02, 0.10), cornerCardMat);
        edge.position.set(sx * (w / 2 - 0.02), 0.18 + h / 2, sz * (w / 2 - 0.02));
        pg.add(edge);
      });
      // Translucent Export PE Stretch-Wrap Film
      const film = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h + 0.03, w + 0.05), wrapFilmMat);
      film.position.y = 0.18 + h / 2;
      pg.add(film);
      parent.add(pg);
    }

    // Finished Goods Shrink-Wrapped Pallets + Heavy-Duty Industrial Pallet Racking along South Wall
    const rackBlue = new THREE.MeshStandardMaterial({ color: 0x1E40AF, metalness: 0.45, roughness: 0.45 });
    const rackOrange = new THREE.MeshStandardMaterial({ color: 0xEA580C, metalness: 0.35, roughness: 0.45 });

    // 2-Tier Industrial Pallet Racks along South Wall (Z = 19.6)
    for (let rx = -33.2; rx <= -18.0; rx += 3.8) {
      [-1.7, 1.7].forEach((ox) => {
        [-0.9, 0.9].forEach((oz) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.8, 0.14), rackBlue);
          post.position.set(rx + ox, 2.05, 19.6 + oz);
          post.castShadow = true;
          g5.add(post);
        });
      });
      [2.1, 3.7].forEach((by) => {
        [-0.85, 0.85].forEach((bz) => {
          const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.12), rackOrange);
          beam.position.set(rx, by, 19.6 + bz);
          g5.add(beam);
        });
      });
      [0.17, 2.18].forEach((py) => {
        [-0.85, 0.85].forEach((px) => {
          addExportBrickPallet(g5, rx + px, py, 19.6, 1.34, 1.36, false);
        });
      });
    }

    // Floor-staged export pallets in North bay (Z = 10.2) ready for 40HC container loading
    for (let px = -33.0; px <= -18.5; px += 3.4) {
      addExportBrickPallet(g5, px, 0.17, 10.2, 1.44, 1.52, true);
    }

    // Packing & COA Barcode Labeling Bench next to 1-Ton Floor Scale
    {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.92, 1.1), steelMat);
      bench.position.set(-16.2, 0.63, 17.6);
      bench.castShadow = true;
      g5.add(bench);
      const printer = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.45), darkIronMat);
      printer.position.set(-15.6, 1.26, 17.6);
      g5.add(printer);
      const strapRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 14), indGreen);
      strapRoll.rotation.x = Math.PI / 2;
      strapRoll.position.set(-17.1, 1.35, 17.6);
      g5.add(strapRoll);
    }
  }

  // =========================================================================
  // ZONE 6: M8 Part C — GLASS-WALLED QC LAB + HANNA EC/pH + 8-CH CCTV SCREEN
  // =========================================================================
  {
    const g6 = zoneGroups.get(6);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xBAE6FD,
      roughness: 0.08,
      metalness: 0.1,
      envMapIntensity: 1.3,
      transparent: true,
      opacity: 0.32
    });
    const frameAlum = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 });
    const labWhite  = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.45 });

    // Aluminum-framed glass partition box (X: -12.4..-2.1, Z: -3.0..+6.8)
    const glassShell = new THREE.Mesh(new THREE.BoxGeometry(10.2, 3.4, 9.6), glassMat);
    glassShell.position.set(-7.25, 1.88, 1.9);
    g6.add(glassShell);

    const glassOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(10.24, 3.42, 9.64)),
      new THREE.LineBasicMaterial({ color: 0x334155 })
    );
    glassOutline.position.set(-7.25, 1.88, 1.9);
    g6.add(glassOutline);

    // Stainless QC Lab Counter + Hanna Digital EC/pH Screen + Drying Oven + COA Sample Shelf
    const labBench = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.95, 1.4), labWhite);
    labBench.position.set(-4.8, 0.64, 0.0);
    labBench.castShadow = true;
    g6.add(labBench);

    const hannaTex = createMonitorScreenTexture('hanna');
    const hannaScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.65, 0.12),
      new THREE.MeshBasicMaterial({ map: hannaTex })
    );
    hannaScreen.position.set(-4.8, 1.52, -0.35);
    g6.add(hannaScreen);

    // Moisture Test Oven + Sample Jars
    const oven = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.75), inoxMat);
    oven.position.set(-3.2, 1.52, 0.0);
    g6.add(oven);

    const sampleShelf = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 3.6), frameAlum);
    sampleShelf.position.set(-2.6, 1.28, 3.8);
    g6.add(sampleShelf);

    // Operations & CCTV Monitoring Desk with Glowing 8-Channel Live CCTV Wall Screen
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.88, 1.4), new THREE.MeshStandardMaterial({ color: 0x78350F, roughness: 0.6 }));
    desk.position.set(-9.6, 0.60, 4.2);
    desk.castShadow = true;
    g6.add(desk);

    const cctvTex = createMonitorScreenTexture('cctv');
    const cctvWallScreen = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 1.65, 0.12),
      new THREE.MeshBasicMaterial({ map: cctvTex })
    );
    cctvWallScreen.position.set(-9.6, 2.35, -2.2);
    g6.add(cctvWallScreen);

    // Production KPI & Batch COA Whiteboard on East/North Lab Wall
    const wbMat = new THREE.MeshBasicMaterial({ map: createWhiteboardTexture('vi') });
    const wbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 1.35, 0.08),
      wbMat
    );
    wbMesh.position.set(-4.8, 2.35, -2.2);
    g6.add(wbMesh);
    factoryRoot.userData.wbMat = wbMat;

    // Lab Glass Beakers with EC/pH test solutions & Sample Trays on Bench
    const beakerMat = new THREE.MeshPhysicalMaterial({ color: 0x38BDF8, roughness: 0.1, transparent: true, opacity: 0.65 });
    [-6.2, -5.8, -5.4].forEach((bx) => {
      const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.24, 10), beakerMat);
      bk.position.set(bx, 1.24, 0.15);
      g6.add(bk);
    });

    // Colorful COA Archive Binders on Sample Shelf
    const binderCols = [0x1D4ED8, 0x15803D, 0xD97706, 0xDC2626, 0x0F766E];
    for (let b = 0; b < 5; b++) {
      const binder = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.36, 0.12),
        new THREE.MeshStandardMaterial({ color: binderCols[b], roughness: 0.6 })
      );
      binder.position.set(-2.6, 1.85, 2.5 + b * 0.22);
      g6.add(binder);
    }

    // 2 Ergonomic Office Chairs + Indoor Split AC Unit
    [[-9.6, 5.2], [-4.8, 1.2]].forEach(([cx, cz]) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.10, 0.55), darkIronMat);
      seat.position.set(cx, 0.55, cz);
      g6.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.60, 0.10), darkIronMat);
      back.position.set(cx, 0.88, cz + 0.24);
      g6.add(back);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.24, 0.42, 8), steelMat);
      stem.position.set(cx, 0.32, cz);
      g6.add(stem);
    });
    const acIndoor = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.34, 0.28), labWhite);
    acIndoor.position.set(-7.2, 3.1, -2.18);
    g6.add(acIndoor);

    // 8 Physical Wall-Mounted CCTV Dome/Bullet Cameras around the Factory (with blinking red LEDs!)
    const camBodyMat = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.4 });
    [
      [-35.4, -21.2], [-2.2, -21.2],
      [35.4, -21.2],  [35.4, -8.5],
      [35.4, 21.2],   [-2.2, 21.2],
      [-35.4, 21.2],  [-35.4, -2.5]
    ].forEach(([cx, cz]) => {
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.52), camBodyMat);
      cam.position.set(cx, 3.4, cz);
      factoryRoot.add(cam);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0xEF4444 });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), ledMat);
      led.position.set(cx, 3.4, cz + 0.28);
      factoryRoot.add(led);
      anim.cctvLedMats.push(ledMat);
    });
  }
  registerMachineHitbox('eq-8', -7.2, 1.8, 1.8, 10.2, 3.6, 9.6);

  // =========================================================================
  // ZONE 7: 40HC EXPORT CONTAINER TRUCK + M7 (1.5T ELECTRIC FORKLIFT + 2 JACKS)
  // =========================================================================
  {
    const g7 = zoneGroups.get(7);
    const yellowStripeMat = new THREE.MeshBasicMaterial({ color: 0xFACC15 });
    const bayTop = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.03, 0.22), yellowStripeMat);
    bayTop.position.set(-26.8, 0.18, -1.8);
    g7.add(bayTop);
    const bayBot = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.03, 0.22), yellowStripeMat);
    bayBot.position.set(-26.8, 0.18, 2.8);
    g7.add(bayBot);

    const truckGroup = new THREE.Group();
    truckGroup.position.set(-6.5, 0.17, 0.5);
    g7.add(truckGroup);

    const contTex = makeBannerTexture({
      width: 1024,
      height: 256,
      bg: '#1B4332',
      border: '#F59E0B',
      title: SIGN_TEXT_3D.vi.contTitle,
      subtitle: SIGN_TEXT_3D.vi.contSub,
      titleSize: 42,
      subSize: 23
    });

    const contShellMat = new THREE.MeshStandardMaterial({ color: 0x1B4332, roughness: 0.48, metalness: 0.28, envMapIntensity: 0.8 });
    const contSideMat  = new THREE.MeshStandardMaterial({ map: contTex, roughness: 0.48, envMapIntensity: 0.7 });
    factoryRoot.userData.contSideMat = contSideMat;

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.38, 2.55), steelMat);
    chassis.position.set(-21.2, 0.80, 0);
    truckGroup.add(chassis);

    const contBody = new THREE.Mesh(
      new THREE.BoxGeometry(12.6, 2.95, 2.66),
      [
        new THREE.MeshStandardMaterial({ color: 0x0F172A }),
        contShellMat,
        contShellMat,
        contShellMat,
        contSideMat,
        contSideMat
      ]
    );
    contBody.position.set(-21.0, 2.45, 0);
    contBody.castShadow = true;
    truckGroup.add(contBody);

    [-1.35, 1.35].forEach((dz, idx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.85, 1.3), contShellMat);
      door.position.set(-14.2, 2.45, dz * 1.15);
      door.rotation.y = idx === 0 ? 0.45 : -0.45;
      truckGroup.add(door);
    });

    const cabBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 2.65, 2.58),
      new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.30, metalness: 0.15, envMapIntensity: 0.9 })
    );
    cabBody.position.set(-29.2, 1.98, 0);
    cabBody.castShadow = true;
    truckGroup.add(cabBody);

    const wheelGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.36, 14);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.85 });
    [-29.5, -26.8, -17.2, -15.8].forEach((wx) => {
      [-1.22, 1.22].forEach((wz) => {
        const wh = new THREE.Mesh(wheelGeo, wheelMat);
        wh.rotation.x = Math.PI / 2;
        wh.position.set(wx, 0.52, wz);
        truckGroup.add(wh);
      });
    });

    // --- M7: Detailed 1.5T Stand-Up Electric Reach Forklift (Heli/Hangcha) + Flashing Beacon + 2 Hand Jacks ---
    const forkliftGroup = new THREE.Group();
    forkliftGroup.position.set(-16.2, 0.17, 3.4);
    forkliftGroup.rotation.y = 2.45;
    g7.add(forkliftGroup);

    const forkBody = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.25, 1.22), safetyYel);
    forkBody.position.set(0, 0.82, 0);
    forkBody.castShadow = true;
    forkliftGroup.add(forkBody);

    // Electric Battery Pack Compartment
    const battBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.82, 1.1), motorBlue);
    battBox.position.set(-0.35, 1.15, 0);
    forkliftGroup.add(battBox);

    // Overhead Safety Cage + Flashing Amber Strobe Beacon!
    const cageRoof = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 1.16), darkIronMat);
    cageRoof.position.set(-0.15, 2.55, 0);
    forkliftGroup.add(cageRoof);

    anim.forkliftBeaconMat = new THREE.MeshBasicMaterial({ color: 0xF59E0B });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.22, 10), anim.forkliftBeaconMat);
    beacon.position.set(-0.55, 2.72, 0);
    forkliftGroup.add(beacon);

    [[-0.80, -0.52], [-0.80, 0.52], [0.50, -0.52], [0.50, 0.52]].forEach(([cx, cz]) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 8), darkIronMat);
      bar.position.set(cx, 1.98, cz);
      forkliftGroup.add(bar);
    });

    // Dual-Stage Telescopic Mast + Hydraulic Lift Cylinder + Forks holding Wrapped 5kg Pallet
    [-0.42, 0.42].forEach((mz) => {
      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.1, 0.14), darkIronMat);
      mast.position.set(1.12, 1.65, mz);
      forkliftGroup.add(mast);
    });
    const liftCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 10), inoxMat);
    liftCyl.position.set(1.06, 1.45, 0);
    forkliftGroup.add(liftCyl);

    const liftedPallet = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.38, 1.38), cocoChipsMat);
    liftedPallet.position.set(1.92, 1.35, 0);
    liftedPallet.castShadow = true;
    forkliftGroup.add(liftedPallet);

    // 2 Detailed Orange Hydraulic Hand Pallet Jacks parked nearby
    [-15.2, -16.6].forEach((jx) => {
      const forks = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.12, 1.35), indOrange);
      forks.position.set(jx, 0.24, 5.85);
      forks.castShadow = true;
      g7.add(forks);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 8), darkIronMat);
      handle.position.set(jx, 0.80, 5.22);
      g7.add(handle);
    });

    registerMachineHitbox('eq-7', -16.2, 1.7, 3.8, 4.6, 3.4, 4.8);

    // Yellow/Black Steel Mobile Container Loading Ramp bridged right up to the open 40HC rear doors!
    {
      const rampGrp = new THREE.Group();
      rampGrp.position.set(-18.2, 0.17, 0.5);
      g7.add(rampGrp);

      // Sloped steel grating ramp deck leading up to container floor (y = 1.05m)
      const deck = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 2.35), darkIronMat);
      deck.position.set(0, 0.52, 0);
      deck.rotation.z = -0.20;
      deck.castShadow = true;
      rampGrp.add(deck);

      // Yellow safety side curbs along ramp
      [-1.16, 1.16].forEach((rz) => {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.28, 0.10), safetyYel);
        curb.position.set(0, 0.62, rz);
        curb.rotation.z = -0.20;
        rampGrp.add(curb);
      });

      // 4 Export Pallets already half-loaded inside the open rear of the 40HC Container!
      const stackedTex2 = createStackedBricksTexture();
      const loadedPalMat = new THREE.MeshStandardMaterial({ map: stackedTex2.map, roughness: 0.72 });
      [[-22.2, -0.55], [-22.2, 0.55], [-23.6, -0.55], [-23.6, 0.55]].forEach(([px, pz]) => {
        const p = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.45, 1.02), loadedPalMat);
        p.position.set(px, 1.72, 0.5 + pz);
        g7.add(p);
      });

      // 4 Bright Orange Safety Traffic Cones framing the active Container Loading Zone
      const coneMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.45 });
      [[-15.2, -1.6], [-15.2, 2.4], [-34.2, -1.6], [-34.2, 2.4]].forEach(([cx, cz]) => {
        const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), darkIronMat);
        cBase.position.set(cx, 0.20, cz);
        g7.add(cBase);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.58, 8), coneMat);
        cone.position.set(cx, 0.50, cz);
        g7.add(cone);
      });
    }
  }

  // =========================================================================
  // LEVEL 3 MACHINE HIGHLIGHT RINGS + LIVE PROCESS ANIMATION LOOP
  // =========================================================================
  const machineHighlightGroup = new THREE.Group();
  factoryRoot.add(machineHighlightGroup);

  function showMachineHighlightRings(item) {
    while (machineHighlightGroup.children.length > 0) {
      machineHighlightGroup.remove(machineHighlightGroup.children[0]);
    }
    if (!item) return;
    const rings = [{ x: item.target.x, z: item.target.z, r: item.ringRadius || 3.8 }];
    if (item.extraRings) rings.push(...item.extraRings);

    rings.forEach(({ x, z, r }) => {
      const ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(r * 0.80, r, 40),
        new THREE.MeshBasicMaterial({ color: 0xF59E0B, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.set(x, 0.24, z);
      machineHighlightGroup.add(ringMesh);

      const haloCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.94, r * 0.94, 3.8, 32, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xFCD34D,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.16,
          depthWrite: false
        })
      );
      haloCyl.position.set(x, 2.1, z);
      machineHighlightGroup.add(haloCyl);
    });
  }

  function updateMachines(dt, elapsed, currentLevel) {
    // Only animate interior processes when roofs are opening/open (Level 2 or Level 3)
    if (currentLevel < 2) return;

    // 1. M1 Cutters & M2 Conveyor Drive Pulleys
    anim.pulleys.forEach((p) => { p.rotation.z -= dt * 5.0; });

    // 2. M2 Scrolling Chevron Belt & Live Moving Coco Chips riding up into Trommel!
    if (anim.beltTex) anim.beltTex.offset.y -= dt * 0.55;
    if (anim.beltChipsInst && anim.beltChipDummy) {
      const d = anim.beltChipDummy;
      for (let i = 0; i < anim.beltChips.length; i++) {
        const c = anim.beltChips[i];
        c.t = (c.t + dt * 0.16) % 1;
        const lx = -c.len / 2 + c.t * c.len;
        const ly = 2.03 + lx * Math.tan(c.angle) + c.yJitter;
        d.position.set(lx, ly, c.zOff);
        d.rotation.set(c.rotX, c.rotY, c.rotZ + c.angle);
        d.scale.set(c.sx, c.sy, c.sz);
        d.updateMatrix();
        anim.beltChipsInst.setMatrixAt(c.idx, d.matrix);
      }
      anim.beltChipsInst.instanceMatrix.needsUpdate = true;
    }

    // 3. M3 3-Tier Perforated Trommel Screen rotating + tumbling chips inside
    if (anim.trommelGroup) {
      anim.trommelGroup.rotation.x = elapsed * 1.35;
    }

    // 4. M4 Inox 304 Helical Screw Auger rotating + EC Tank aeration bubbles pulsing
    if (anim.screwAuger) {
      anim.screwAuger.rotation.x = elapsed * 3.2;
    }
    anim.tankWaterBubbles.forEach((b) => {
      const sc = 0.6 + ((elapsed * 0.9 + b.phase) % 1) * 1.35;
      b.mesh.scale.set(sc, sc, 1);
      b.mesh.material.opacity = Math.max(0, 0.75 * (1 - ((elapsed * 0.9 + b.phase) % 1)));
    });

    // 5. M5 Biomass Dryer: Flickering Furnace Fire + Rotating Steel Drum + Rising White Steam Puffs!
    if (anim.fireLight && anim.fireCoreMat) {
      const flick = 0.82 + 0.18 * Math.sin(elapsed * 14.0) + 0.10 * Math.cos(elapsed * 23.0);
      anim.fireLight.intensity = 3.2 * flick;
      anim.fireCoreMat.color.setRGB(1.0, 0.42 * flick, 0.05);
    }
    if (anim.dryerDrum) {
      anim.dryerDrum.rotation.x = -elapsed * 0.75;
    }
    anim.steamPuffs.forEach((p) => {
      const age = (elapsed * 0.28 + p.phase) % 1;
      p.mesh.position.set(
        p.baseX + Math.sin(age * 4.0 + p.phase * 6.0) * 0.45,
        p.baseY + age * 4.8,
        p.baseZ + Math.cos(age * 3.0) * 0.35
      );
      const s = 0.65 + age * 2.1;
      p.mesh.scale.setScalar(s);
      p.mesh.material.opacity = (1 - age) * 0.52;
    });

    // 6. M6 150-Ton Hydraulic Press: Cyclical Compression Stroke + Fresh 5kg Bricks Sliding Out!
    if (anim.pressPlaten) {
      // Smooth press cycle: dwells briefly at bottom compression, then rises
      const cycle = (Math.sin(elapsed * 1.45) + 1) * 0.5; // 0..1
      const platenY = 1.95 + cycle * 1.45;
      anim.pressPlaten.position.y = platenY;
      anim.pressPistons.forEach((pis) => { pis.position.y = platenY + 1.15; });
    }
    anim.slidingBricks.forEach((b) => {
      b.t = (b.t + dt * 0.14) % 1;
      b.mesh.position.set(-2.6 - b.t * 4.1, 1.36, 0);
    });

    // 7. M8 Stretch-Wrapper Rotating Turntable + Gliding Film Carriage
    if (anim.wrapperTurntable) {
      anim.wrapperTurntable.rotation.y = elapsed * 1.15;
    }
    if (anim.wrapperCarriage) {
      anim.wrapperCarriage.position.y = 1.45 + Math.sin(elapsed * 1.6) * 0.72;
    }

    // 8. M7 Electric Forklift Safety Strobe Beacon & 8 CCTV Recording LEDs
    if (anim.forkliftBeaconMat) {
      const flash = Math.sin(elapsed * 9.0) > 0;
      anim.forkliftBeaconMat.color.setHex(flash ? 0xFBBF24 : 0x78350F);
    }
    const cctvBlink = Math.sin(elapsed * 3.5) > -0.2;
    anim.cctvLedMats.forEach((m) => m.color.setHex(cctvBlink ? 0xEF4444 : 0x450A0A));

    // 9. Level 3 Focus Highlight Ring Pulse
    if (currentLevel === 3 && machineHighlightGroup.children.length > 0) {
      const s = 1 + 0.06 * Math.sin(elapsed * 4.2);
      machineHighlightGroup.children.forEach((c, idx) => {
        if (idx % 2 === 0) c.scale.set(s, s, 1);
      });
    }
  }

  function setLanguage(lang) {
    const t = SIGN_TEXT_3D[lang] || SIGN_TEXT_3D.vi;
    if (factoryRoot.userData.bunkerLotMats) {
      factoryRoot.userData.bunkerLotMats.forEach(({ mat, idx }) => {
        if (mat.map) mat.map.dispose();
        mat.map = makeBannerTexture({
          width: 512, height: 128, bg: '#1E293B', border: '#F59E0B',
          title: t.bunkerLots[idx], titleColor: '#FDE68A', titleSize: 38
        });
        mat.needsUpdate = true;
      });
    }
    if (factoryRoot.userData.hygMat) {
      const m = factoryRoot.userData.hygMat;
      if (m.map) m.map.dispose();
      m.map = makeBannerTexture({
        width: 512, height: 160, bg: '#0F172A', border: '#10B981',
        title: t.hygTitle, subtitle: t.hygSub,
        titleColor: '#4ADE80', subColor: '#FDE68A', titleSize: 44, subSize: 20
      });
      m.needsUpdate = true;
    }
    if (factoryRoot.userData.wbMat) {
      const m = factoryRoot.userData.wbMat;
      if (m.map) m.map.dispose();
      m.map = createWhiteboardTexture(lang);
      m.needsUpdate = true;
    }
    if (factoryRoot.userData.contSideMat) {
      const m = factoryRoot.userData.contSideMat;
      if (m.map) m.map.dispose();
      m.map = makeBannerTexture({
        width: 1024, height: 256, bg: '#1B4332', border: '#F59E0B',
        title: t.contTitle, subtitle: t.contSub, titleSize: 42, subSize: 23
      });
      m.needsUpdate = true;
    }
  }

  return {
    machinePickables,
    machineHighlightGroup,
    showMachineHighlightRings,
    updateMachines,
    setLanguage
  };
}

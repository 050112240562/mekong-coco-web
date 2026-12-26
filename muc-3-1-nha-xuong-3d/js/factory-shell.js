import * as THREE from 'three';
import {
  createConcreteTextures,
  createCorrugatedMetalTextures,
  createFactoryWallTexture,
  createIndustrialEpoxyFloorTexture
} from './textures.js';
import { SIGN_TEXT_3D } from './i18n.js';

/**
 * Mekong Coco Chips — Expanded Architectural Factory Shell (v4)
 * Visual Space: 72m × 44m (1.45x spacious architectural scale so walkways, machines & workers
 * are crystal-clear in Level 2 & 3, while ALL project specifications remain 100% locked to 1.500 m² / 50m × 30m).
 */

export const X_MID = -1.5;
export const Z_SPLIT_2_3 = -7.9;
export const Z_SPLIT_3_4 = 2.3;
export const Z_SPLIT_1_7 = -3.6;
export const Z_SPLIT_7_5 = 7.4;
export const X_SPLIT_7_6 = -13.0;

export const MACRO_ZONES = {
  raw: {
    name: 'Vùng Thô – Bụi',
    pinBg: 'bg-amber-500 border-white text-slate-950',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    borderColor: 0xD97706
  },
  wet: {
    name: 'Vùng Ướt (Hạ EC)',
    pinBg: 'bg-sky-500 border-white text-white',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
    borderColor: 0x0284C7
  },
  clean: {
    name: 'Vùng Khô – Sạch Kiểm dịch',
    pinBg: 'bg-emerald-600 border-white text-white',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    borderColor: 0x059669
  },
  aux: {
    name: 'Điều hành QC & Bãi Cont',
    pinBg: 'bg-slate-700 border-white text-white',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    borderColor: 0x475569
  }
};

export const ZONES = [
  {
    id: 1,
    name: 'Kho & bãi vỏ dừa khô',
    fullName: 'Kho & bãi tập kết vỏ dừa khô nguyên liệu',
    area: 300,
    share: '20,0%',
    dims: '24,0m × 12,5m',
    macro: 'raw',
    bounds: { x1: -36.0, x2: X_MID, z1: -22.0, z2: Z_SPLIT_1_7 },
    pinPos: { x: -19.5, y: 5.2, z: -13.0 },
    camOffset: { dx: -14, dy: 14, dz: 15 },
    linkedMachineId: 'eq-2',
    floorCfg: { baseHex: '#C5C3BC', borderHex: '#D97706', hazardStripes: false, walkwayEdge: 'south' },
    specs: [
      'Mái tôn thoáng gió tự nhiên 4 phía, nền bê tông chống ẩm chứa đệm ~45–50 tấn vỏ khô (10 ngày sản xuất).',
      'Tách biệt hoàn toàn khỏi nguồn nhiệt lò sấy sinh khối bằng tường ngăn cháy & rèm nhựa PVC ngăn bụi.',
      'Tiếp nhận vỏ dừa khô từ xe tải (QL60) và ghe/sà lan cập bến sông phía sau xưởng.'
    ],
    rationale: 'Chiếm 20,0% (300 m²) để đủ sức chứa đệm cho vỏ dừa khô cồng kềnh, bảo đảm nguyên liệu liên tục cho công suất 1.000 tấn/năm.'
  },
  {
    id: 2,
    name: 'Phân xưởng Cắt – Sàng – Sấy',
    fullName: 'Phân xưởng Cắt định hình, Sàng lồng & Sấy sinh khối',
    area: 250,
    share: '16,7%',
    dims: '26,0m × 9,62m',
    macro: 'raw',
    bounds: { x1: X_MID, x2: 36.0, z1: -22.0, z2: Z_SPLIT_2_3 },
    pinPos: { x: 16.5, y: 5.5, z: -15.0 },
    camOffset: { dx: 11, dy: 13.5, dz: 14.5 },
    linkedMachineId: 'eq-1',
    floorCfg: { baseHex: '#C4C8CC', borderHex: '#F59E0B', hazardStripes: true, walkwayEdge: 'south' },
    specs: [
      '02 máy băm – cắt xơ dừa công nghiệp Bình Quân B500-VT (18,5 kW, tích hợp vít tải xả liệu) nối băng tải B600 lên sàng lồng 3 tầng 4,0 kW.',
      'Tách chuẩn 68% Coco Chips (cỡ 1–2 cm & 2–3 cm), thu hồi 22% mụn/xơ (40% = 133 tấn/năm đốt lò sấy; 60% = 190 tấn/năm bán thương mại).',
      'Hệ thống máy sấy thùng quay đốt sinh khối SUNSAY 500 kg/giờ (75–85°C trong 25–30 phút, độ ẩm 14–17%) & quạt hút bụi Cyclone túi vải 5,5 kW.'
    ],
    rationale: 'Đặt khép kín ở cuối Vùng Thô–Bụi (250 m² — 16,7%), ngăn tuyệt đối bụi mịn phát tán sang khu ngâm xả EC và nhà vòm phơi sạch.'
  },
  {
    id: 3,
    name: 'Khu 4 Bể ngâm xả EC 105,6 m³ & Hồ HDPE 150 m³',
    fullName: 'Khu 4 Bể ngâm xả EC (105,6 m³), Hồ HDPE 150 m³ & Xử lý nước',
    area: 180,
    share: '12,0%',
    dims: '26,0m × 6,92m',
    macro: 'wet',
    bounds: { x1: X_MID, x2: 36.0, z1: Z_SPLIT_2_3, z2: Z_SPLIT_3_4 },
    pinPos: { x: 17.5, y: 4.5, z: -2.8 },
    camOffset: { dx: 12, dy: 12.5, dz: 14 },
    linkedMachineId: 'eq-4',
    floorCfg: { baseHex: '#BCCBD6', borderHex: '#0284C7', wetDrain: true },
    specs: [
      '04 bể bê tông cốt thép chống thấm (4×3×2,2m = 105,6 m³) + bể lắng lọc sinh học 14,4 m³ (tổng 120 m³), bơm tuần hoàn tiết kiệm 60–65% nước.',
      'Hồ lót bạt HDPE dày 0,75 mm trữ 150 m³ nước ngọt/nước mưa từ 1.000 m² mái tôn đối phó hạn mặn + nước thải đạt QCVN 40:2025/BTNMT.',
      'Máy ép vắt tách nước trục vít liên tục 7,5 kW (Inox chống ăn mòn tannin) ép tách 35–40% nước tự do sau ngâm 36–48h.'
    ],
    rationale: 'Vùng đệm Ướt 180 m² (12,0%) tạo khúc cua chữ U, hạ triệt để EC xuống ≤ 0,5 mS/cm (và ≤ 0,3 mS/cm cho lô Ca-Buffered).'
  },
  {
    id: 4,
    name: 'Nhà vòm phơi hiệu ứng nhà kính PE UV',
    fullName: 'Nhà vòm phơi hiệu ứng nhà kính màng PE chống UV',
    area: 350,
    share: '23,3%',
    dims: '26,0m × 13,46m',
    macro: 'clean',
    bounds: { x1: X_MID, x2: 36.0, z1: Z_SPLIT_3_4, z2: 22.0 },
    pinPos: { x: 18.0, y: 5.8, z: 12.2 },
    camOffset: { dx: 12, dy: 13.5, dz: 15.5 },
    linkedMachineId: 'eq-5',
    floorCfg: { baseHex: '#D8E0DC', borderHex: '#10B981', walkwayEdge: 'north' },
    specs: [
      'Khung vòm thép mạ kẽm lợp màng PE chống UV dày 150–200 mic có nền sân bê tông phơi sạch (hạng mục 203 triệu VNĐ).',
      '6 giàn/luống trải phơi chip trên sàn bê tông cách ly hoàn toàn đất cát, hạt cỏ dại, côn trùng & mưa tạt.',
      'Hạ ẩm sơ bộ bằng bức xạ mặt trời xuống 22–25% trước khi đưa vào máy sấy thùng quay chốt ẩm 14–17%.'
    ],
    rationale: 'Phân khu rộng nhất nhà máy (350 m² — 23,3%) tận dụng tối đa bức xạ mặt trời, giảm sâu chi phí năng lượng sấy.'
  },
  {
    id: 5,
    name: 'Khu Máy ép khối 5kg & Kho thành phẩm',
    fullName: 'Khu Máy ép khối 5kg, Đóng kiện & Kho thành phẩm sạch',
    area: 240,
    share: '16,0%',
    dims: '24,0m × 10,0m',
    macro: 'clean',
    bounds: { x1: -36.0, x2: X_MID, z1: Z_SPLIT_7_5, z2: 22.0 },
    pinPos: { x: -18.5, y: 5.2, z: 14.8 },
    camOffset: { dx: -13, dy: 13.5, dz: 14.5 },
    linkedMachineId: 'eq-6',
    floorCfg: { baseHex: '#C7D8D0', borderHex: '#059669', bayGrid: true },
    specs: [
      'Kho kín nền chống thấm, vạch kẻ 5S chia ô pallet (Bay A–B); 100% kiện hàng kê trên pallet gỗ hun trùng ISPM 15.',
      'Máy ép khối thủy lực 100–120 tấn (tủ PLC bán tự động, khối 30×30×15 cm — 5 kg, nở 58–65L) nối máy co màng BS-4525, máy đóng đai KZB-I & máy may bao Newlong NP-7A.',
      'Cân sàn điện tử 1 tấn Yaohua XK3190-A12E (cổng RS232) kiểm soát định mức 1,47 tấn vỏ/tấn TP trước khi dán tem mã vạch QR.'
    ],
    rationale: 'Nằm ở nhánh cuối dòng chảy 1 chiều chữ U (240 m² — 16,0%), cách ly 100% khỏi bụi vỏ thô để đạt chuẩn xuất khẩu đường biển.'
  },
  {
    id: 6,
    name: 'Văn phòng xưởng & Phòng QC/Lab',
    fullName: 'Văn phòng điều hành, Phòng QC/Lab & Giám sát CCTV',
    area: 60,
    share: '4,0%',
    dims: '8,0m × 7,5m',
    macro: 'aux',
    bounds: { x1: X_SPLIT_7_6, x2: X_MID, z1: Z_SPLIT_1_7, z2: Z_SPLIT_7_5 },
    pinPos: { x: -7.2, y: 5.0, z: 2.0 },
    camOffset: { dx: -9.5, dy: 10.5, dz: 10.5 },
    linkedMachineId: 'eq-8',
    floorCfg: { baseHex: '#DDE3E8', borderHex: '#475569' },
    specs: [
      'Vách & trần Panel EPS cách nhiệt dày 50 mm; bộ thiết bị QC Hanna HI98331, HI98304 (EC), HI98107 (pH), máy đo ẩm TK-100W & cân Lab 3 kg/0,1 g.',
      'Vận hành Mekong Coco WebApp trên 02 laptop Lenovo V15 G4 & máy in tem nhiệt QR Xprinter XP-350B truy xuất COA từng lô.',
      'Hệ 08 camera IP Hikvision 2MP giám sát 24/7 khu lò sấy, kho vỏ khô (PCCC bơm Honda WB30XT + 12 bình ABC MFZL4) & cổng xuất hàng.'
    ],
    rationale: 'Đặt tinh gọn 60 m² (4,0%) ngay lõi trung tâm chữ U giúp kỹ sư QC kiểm soát đồng thời cả đầu vào xả EC lẫn đầu ra xuất hàng.'
  },
  {
    id: 7,
    name: 'Đường xe nâng & Sân đóng Container 40HC',
    fullName: 'Đường nội bộ xe nâng & Sân bãi đóng hàng Container 40HC',
    area: 120,
    share: '8,0%',
    dims: '16,0m × 7,5m',
    macro: 'aux',
    bounds: { x1: -36.0, x2: X_SPLIT_7_6, z1: Z_SPLIT_1_7, z2: Z_SPLIT_7_5 },
    pinPos: { x: -24.5, y: 5.0, z: 1.6 },
    camOffset: { dx: -13, dy: 11.5, dz: 13 },
    linkedMachineId: 'eq-7',
    specs: [
      'Nền bê tông mác 250 dày 15 cm đảm bảo tải trọng cho xe nâng điện đưa pallet hàng lên xe tải/Container 40HC từ trục QL60.',
      'Trang bị 01 xe nâng điện đứng lái 1,5 tấn mới 100% (155 tr) + 02 xe nâng tay thấp 2,5 tấn Niuli không phát thải khói dầu.',
      'Cửa cuốn công nghiệp kết nối trực tiếp Khu 5, tách biệt 100% khỏi lối nhập vỏ thô Khu 1.'
    ],
    rationale: 'Quy mô 120 m² (8,0% — 16m × 7,5m) khớp chuẩn chiều dài thùng Container 40HC và bán kính quay xe nâng điện.'
  }
];

/**
 * Stylized 1.72m Industrial Worker Figure (for immediate human scale inside Level 2/3!)
 */
function createWorkerFigure({
  isQC = false,
  helmetHex = 0xFACC15,
  yaw = 0
} = {}) {
  const g = new THREE.Group();
  const pantsMat = new THREE.MeshStandardMaterial({ color: isQC ? 0x334155 : 0x1E3A5F, roughness: 0.85 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: isQC ? 0xF8FAFC : 0x2563EB, roughness: 0.72 });
  const vestMat  = new THREE.MeshStandardMaterial({ color: 0x84CC16, roughness: 0.6, emissive: 0x365314, emissiveIntensity: 0.25 });
  const skinMat  = new THREE.MeshStandardMaterial({ color: 0xE8BE9E, roughness: 0.75 });
  const hatMat   = new THREE.MeshStandardMaterial({ color: helmetHex, roughness: 0.35, metalness: 0.1 });

  // Legs
  [-0.13, 0.13].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.78, 8), pantsMat);
    leg.position.set(lx, 0.42, 0);
    leg.castShadow = true;
    g.add(leg);
  });

  // Torso (Lab coat for QC Supervisor, blue uniform + hi-vis vest for factory workers)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.64, 0.26), shirtMat);
  torso.position.y = 1.12;
  torso.castShadow = true;
  g.add(torso);

  if (!isQC) {
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.46, 0.28), vestMat);
    vest.position.y = 1.13;
    g.add(vest);
  }

  // Arms
  [-0.29, 0.29].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.56, 7), shirtMat);
    arm.position.set(ax, 1.12, 0.04);
    arm.rotation.x = -0.18;
    g.add(arm);
  });

  // Head & Hard Hat
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skinMat);
  head.position.y = 1.58;
  head.castShadow = true;
  g.add(head);

  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.175, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), hatMat);
  hat.position.y = 1.63;
  hat.castShadow = true;
  g.add(hat);

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.025, 10), hatMat);
  brim.position.set(0, 1.62, 0.03);
  g.add(brim);

  g.rotation.y = yaw;
  return g;
}

export function buildFactoryShell(scene, makeBannerTexture) {
  const factoryRoot = new THREE.Group();
  scene.add(factoryRoot);

  // Base Concrete Plinth (73.0m × 45.0m expanded visual space)
  const plinthTex = createConcreteTextures('#9EA8B3', 10, 6);
  const factoryPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(73.2, 0.30, 45.2),
    new THREE.MeshStandardMaterial({
      map: plinthTex.map,
      bumpMap: plinthTex.bumpMap,
      bumpScale: 0.04,
      roughness: 0.84,
      envMapIntensity: 0.45
    })
  );
  factoryPlinth.position.set(0, -0.08, 0);
  factoryPlinth.receiveShadow = true;
  factoryRoot.add(factoryPlinth);

  // Level 1 Whole-Factory Hover Hitbox & Glow Shell
  const level1FactoryHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(74.0, 10.0, 46.0),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  level1FactoryHitbox.position.set(0, 5.0, 0);
  factoryRoot.add(level1FactoryHitbox);

  const factoryHoverShell = new THREE.Mesh(
    new THREE.BoxGeometry(73.8, 8.8, 45.8),
    new THREE.MeshBasicMaterial({
      color: 0xF59E0B,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    })
  );
  factoryHoverShell.position.set(0, 4.4, 0);
  factoryRoot.add(factoryHoverShell);

  // 7 Zone PBR Industrial 5S Epoxy/Concrete Floors & Hitboxes
  const zoneGroups = new Map();
  const zonePickables = [];
  const zoneFloorMeshes = new Map();
  const zoneOutlineMeshes = new Map();

  ZONES.forEach((zone) => {
    const grp = new THREE.Group();
    factoryRoot.add(grp);
    zoneGroups.set(zone.id, grp);

    const { x1, x2, z1, z2 } = zone.bounds;
    const w = x2 - x1;
    const d = z2 - z1;
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    const floorTex = createIndustrialEpoxyFloorTexture(zone.floorCfg);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: zone.id === 5 || zone.id === 6 ? 0.36 : 0.72,
      metalness: zone.id === 5 ? 0.08 : 0.02,
      envMapIntensity: zone.id === 5 ? 0.65 : 0.38
    });

    const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, 0.14, d - 0.16), floorMat);
    floorMesh.position.set(cx, 0.10, cz);
    floorMesh.receiveShadow = true;
    floorMesh.userData.zoneId = zone.id;
    grp.add(floorMesh);
    zonePickables.push(floorMesh);
    zoneFloorMeshes.set(zone.id, floorMesh);

    const glowRing = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.06, 0.24, d - 0.06),
      new THREE.MeshBasicMaterial({ color: 0xF59E0B, transparent: true, opacity: 0.0 })
    );
    glowRing.position.set(cx, 0.15, cz);
    grp.add(glowRing);
    zoneOutlineMeshes.set(zone.id, glowRing);

    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.4, 4.8, d - 0.4),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.set(cx, 2.4, cz);
    hitBox.userData.zoneId = zone.id;
    grp.add(hitBox);
    zonePickables.push(hitBox);
  });

  // =========================================================================
  // EXTERIOR WALLS, PRE-ENGINEERED H-COLUMNS, ISOLATION PARTITIONS & PVC CURTAINS
  // =========================================================================
  const factoryWallTex = createFactoryWallTexture();
  const exteriorWallMat = new THREE.MeshStandardMaterial({
    map: factoryWallTex,
    roughness: 0.64,
    metalness: 0.12,
    envMapIntensity: 0.6,
    transparent: true,
    opacity: 1.0
  });
  const partitionMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.68, envMapIntensity: 0.45 });
  const steelColMat  = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.62, roughness: 0.38, envMapIntensity: 0.85 });
  const bollardMat   = new THREE.MeshStandardMaterial({ color: 0xFACC15, roughness: 0.42, metalness: 0.2 });
  const fireRedMat   = new THREE.MeshStandardMaterial({ color: 0xDC2626, roughness: 0.35, metalness: 0.25 });

  const tallExteriorWalls = [];
  function addWall(x1, z1, x2, z2, height = 3.2, thickness = 0.28, mat = exteriorWallMat, isExterior = false) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), mat);
    mesh.position.set((x1 + x2) / 2, 0.16 + height / 2, (z1 + z2) / 2);
    mesh.rotation.y = -Math.atan2(dz, dx);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    factoryRoot.add(mesh);
    if (isExterior) tallExteriorWalls.push({ mesh, fullH: height });
    return mesh;
  }

  // Exterior Perimeter Walls (6.2m tall closed in Level 1 -> lowers smoothly to 2.2m cutaway in Level 2/3)
  addWall(-36, -22, 36, -22, 6.2, 0.30, exteriorWallMat, true);
  addWall(36, -22, 36, Z_SPLIT_3_4, 6.2, 0.30, exteriorWallMat, true);
  addWall(36, Z_SPLIT_3_4, 36, 22, 1.6, 0.26, exteriorWallMat, false);
  addWall(-36, 22, X_MID, 22, 6.2, 0.30, exteriorWallMat, true);
  addWall(X_MID, 22, 36, 22, 1.6, 0.26, exteriorWallMat, false);
  addWall(-36, -22, -36, -17.5, 6.2, 0.30, exteriorWallMat, true);
  addWall(-36, -6.5, -36, -3.4, 6.2, 0.30, exteriorWallMat, true);
  addWall(-36, 7.2, -36, 22, 6.2, 0.30, exteriorWallMat, true);

  // Interior Hygiene Isolation Partitions (with clean openings + translucent PVC strip curtains!)
  function addPvcStripCurtain(x, z, width, rotY = 0, hex = 0xF59E0B) {
    const g = new THREE.Group();
    g.position.set(x, 0.16, z);
    g.rotation.y = rotY;
    const header = new THREE.Mesh(new THREE.BoxGeometry(width + 0.3, 0.22, 0.26), steelColMat);
    header.position.y = 3.25;
    g.add(header);
    const stripMat = new THREE.MeshPhysicalMaterial({
      color: hex,
      roughness: 0.18,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide
    });
    const strips = Math.max(5, Math.floor(width / 0.55));
    const sw = width / strips;
    for (let i = 0; i < strips; i++) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(sw * 0.88, 3.05), stripMat);
      strip.position.set(-width / 2 + sw * (i + 0.5), 1.65, 0);
      g.add(strip);
    }
    factoryRoot.add(g);
  }

  // Raw-Dust Wall between Zone 1 and Zone 2 (opening for conveyor/forklift)
  addWall(X_MID, -22, X_MID, -16.5, 3.4, 0.26, partitionMat);
  addWall(X_MID, -11.0, X_MID, Z_SPLIT_1_7, 3.4, 0.26, partitionMat);
  addPvcStripCurtain(X_MID, -13.75, 5.4, Math.PI / 2, 0xF59E0B);

  // Wall separating Zone 1 (Dust) from Zone 7/6 (Dock & QC)
  addWall(-36, Z_SPLIT_1_7, X_MID, Z_SPLIT_1_7, 3.4, 0.26, partitionMat);

  // Wall separating Zone 2 (Dust) from Zone 3 (Wet EC Tanks)
  addWall(X_MID, Z_SPLIT_2_3, 18.0, Z_SPLIT_2_3, 3.2, 0.26, partitionMat);
  addWall(25.5, Z_SPLIT_2_3, 36, Z_SPLIT_2_3, 3.2, 0.26, partitionMat);
  addPvcStripCurtain(21.75, Z_SPLIT_2_3, 7.4, 0, 0x38BDF8);

  // Wall separating Zone 3 (Wet) from Zone 4 (Clean Solar Drying Dome)
  addWall(X_MID, Z_SPLIT_3_4, 19.5, Z_SPLIT_3_4, 3.0, 0.26, partitionMat);
  addWall(28.5, Z_SPLIT_3_4, 36, Z_SPLIT_3_4, 3.0, 0.26, partitionMat);
  addPvcStripCurtain(24.0, Z_SPLIT_3_4, 8.8, 0, 0x10B981);

  // Clean-Room Wall separating Zone 5 (Press & Finished Goods) from Zone 7 (Container Dock) + Industrial Roller Shutter Door
  addWall(-36, Z_SPLIT_7_5, -26.5, Z_SPLIT_7_5, 3.4, 0.26, partitionMat);
  addWall(-18.5, Z_SPLIT_7_5, X_SPLIT_7_6, Z_SPLIT_7_5, 3.4, 0.26, partitionMat);
  // Industrial Rolled-Up Shutter Door Box above the Zone 5 <-> Zone 7 Dock Opening
  {
    const shutterHood = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.65, 0.55), steelColMat);
    shutterHood.position.set(-22.5, 3.4, Z_SPLIT_7_5);
    shutterHood.castShadow = true;
    factoryRoot.add(shutterHood);
    addPvcStripCurtain(-22.5, Z_SPLIT_7_5, 7.8, 0, 0x34D399);
  }

  // Pre-Engineered H-Columns along Factory Perimeter + Interior Safety Bollards + TCVN 3890:2023 Fire Cabinets
  {
    const colPositions = [
      [-36, -22], [-24, -22], [-12, -22], [X_MID, -22], [11, -22], [23.5, -22], [36, -22],
      [36, Z_SPLIT_2_3], [36, Z_SPLIT_3_4],
      [-36, 22], [-24, 22], [-12, 22], [X_MID, 22],
      [-36, Z_SPLIT_7_5], [-36, 14.5]
    ];
    colPositions.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.48, 6.3, 0.48), steelColMat);
      col.position.set(cx, 3.31, cz);
      col.castShadow = true;
      factoryRoot.add(col);
      tallExteriorWalls.push({ mesh: col, fullH: 6.3 });
    });

    // Yellow Safety Bollards protecting doorways & corners
    [
      [-26.3, Z_SPLIT_7_5 - 0.5], [-18.7, Z_SPLIT_7_5 - 0.5],
      [X_MID - 0.6, -16.2], [X_MID - 0.6, -11.3],
      [-13.4, Z_SPLIT_1_7 + 0.5], [-13.4, Z_SPLIT_7_5 - 0.5]
    ].forEach(([bx, bz]) => {
      const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 1.05, 8), bollardMat);
      bol.position.set(bx, 0.68, bz);
      bol.castShadow = true;
      factoryRoot.add(bol);
    });

    // Red Fire Hose Reel Cabinets & ABC Extinguishers (TCVN 3890:2023)
    [
      [-28.0, -21.7, 0],
      [8.0, -21.7, 0],
      [35.7, -14.0, Math.PI / 2],
      [-30.0, 21.7, 0],
      [-12.6, 6.8, Math.PI / 2]
    ].forEach(([fx, fz, rot]) => {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.15, 0.28), fireRedMat);
      cab.position.set(fx, 1.45, fz);
      cab.rotation.y = rot;
      cab.castShadow = true;
      factoryRoot.add(cab);
    });
  }

  // Main Gate Portal & Signboard: "MEKONG COCO CHIPS — XƯỞNG BẾN TRE"
  {
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1B4332, roughness: 0.48, envMapIntensity: 0.6 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.4 });
    [-17.6, -6.5, 7.2].forEach((zPos) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 7.4, 1.1), pillarMat);
      pillar.position.set(-36.2, 3.7, zPos);
      pillar.castShadow = true;
      factoryRoot.add(pillar);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.34, 1.38), capMat);
      cap.position.set(-36.2, 7.55, zPos);
      factoryRoot.add(cap);
    });

    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 26.2), pillarMat);
    beam.position.set(-36.2, 7.0, -5.2);
    factoryRoot.add(beam);

    const gateTex = makeBannerTexture({
      width: 1600,
      height: 280,
      bg: '#122E22',
      border: '#F59E0B',
      title: SIGN_TEXT_3D.vi.gateTitle,
      subtitle: SIGN_TEXT_3D.vi.gateSub,
      titleSize: 58,
      subSize: 27
    });
    const gateFaceMat = new THREE.MeshBasicMaterial({ map: gateTex });

    const signBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 2.75, 25.4),
      [
        gateFaceMat,
        gateFaceMat,
        new THREE.MeshStandardMaterial({ color: 0xD97706 }),
        new THREE.MeshStandardMaterial({ color: 0xD97706 }),
        new THREE.MeshStandardMaterial({ color: 0xD97706 }),
        new THREE.MeshStandardMaterial({ color: 0xD97706 })
      ]
    );
    signBox.position.set(-36.2, 8.55, -5.2);
    signBox.castShadow = true;
    factoryRoot.add(signBox);
    factoryRoot.userData.gateFaceMat = gateFaceMat;
  }

  // =========================================================================
  // CLOSABLE PBR CORRUGATED ROOFS + 4 SPINNING TURBINE EXHAUSTS
  // =========================================================================
  const liftingRoofGroup = new THREE.Group();
  factoryRoot.add(liftingRoofGroup);

  const solidRoofMaterials = [];
  const roofTurbines = [];

  function makeCorrugatedRoofMat(hexStr, repX = 10, repY = 4, metalness = 0.36, roughness = 0.45) {
    const { map, bumpMap } = createCorrugatedMetalTextures(hexStr, repX, repY);
    const m = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.08,
      roughness,
      metalness,
      envMapIntensity: 0.88,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide
    });
    solidRoofMaterials.push(m);
    return m;
  }

  function makeSolidTrimMat(hexColor) {
    const m = new THREE.MeshStandardMaterial({
      color: hexColor,
      roughness: 0.45,
      metalness: 0.42,
      envMapIntensity: 0.85,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide
    });
    solidRoofMaterials.push(m);
    return m;
  }

  const gutterMat = makeSolidTrimMat(0x334155);
  const turbineMat = makeSolidTrimMat(0xCBD5E1);

  // Roof 1: Raw Husk Ventilated Metal Roof (X: -36..-1.5, Z: -22..-3.6)
  {
    const rMat1 = makeCorrugatedRoofMat('#64748B', 12, 4, 0.42, 0.42);
    const r1A = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.24, 9.8), rMat1);
    r1A.position.set(-18.75, 6.75, -17.4);
    r1A.rotation.x = -0.15;
    r1A.castShadow = true;
    liftingRoofGroup.add(r1A);

    const r1B = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.24, 9.8), rMat1);
    r1B.position.set(-18.75, 6.75, -8.2);
    r1B.rotation.x = 0.15;
    r1B.castShadow = true;
    liftingRoofGroup.add(r1B);

    const r1Vent = new THREE.Mesh(new THREE.BoxGeometry(32.5, 0.22, 2.8), makeCorrugatedRoofMat('#475569', 10, 1));
    r1Vent.position.set(-18.75, 7.68, -12.8);
    r1Vent.castShadow = true;
    liftingRoofGroup.add(r1Vent);

    const g1N = new THREE.Mesh(new THREE.BoxGeometry(35.2, 0.20, 0.26), gutterMat);
    g1N.position.set(-18.75, 6.08, -22.25);
    liftingRoofGroup.add(g1N);
  }

  // Roof 2 & 3: Main Processing Hall Roof (X: -1.5..+36, Z: -22..+2.3) + 4 Whirlybird Turbines
  {
    const rMat23 = makeCorrugatedRoofMat('#275A44', 13, 5, 0.34, 0.45);
    const r23A = new THREE.Mesh(new THREE.BoxGeometry(38.0, 0.26, 12.8), rMat23);
    r23A.position.set(17.25, 7.05, -15.9);
    r23A.rotation.x = -0.14;
    r23A.castShadow = true;
    liftingRoofGroup.add(r23A);

    const r23B = new THREE.Mesh(new THREE.BoxGeometry(38.0, 0.26, 12.8), rMat23);
    r23B.position.set(17.25, 7.05, -3.8);
    r23B.rotation.x = 0.14;
    r23B.castShadow = true;
    liftingRoofGroup.add(r23B);

    const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(38.2, 0.24, 1.6), makeSolidTrimMat(0xB45309));
    ridgeCap.position.set(17.25, 7.98, -9.85);
    ridgeCap.castShadow = true;
    liftingRoofGroup.add(ridgeCap);

    [4.5, 13.0, 21.5, 30.0].forEach((tx) => {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.5, 10), turbineMat);
      base.position.set(tx, 8.22, -9.85);
      liftingRoofGroup.add(base);
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.52, 10), turbineMat);
      dome.position.set(tx, 8.65, -9.85);
      dome.castShadow = true;
      liftingRoofGroup.add(dome);
      roofTurbines.push(dome);
    });

    const g2N = new THREE.Mesh(new THREE.BoxGeometry(38.2, 0.20, 0.26), gutterMat);
    g2N.position.set(17.25, 6.20, -22.25);
    liftingRoofGroup.add(g2N);
  }

  // Roof 5: Finished Goods & Press Hall Roof (X: -36..-1.5, Z: +7.4..+22)
  {
    const rMat5 = makeCorrugatedRoofMat('#1B4332', 12, 4, 0.34, 0.45);
    const r5A = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.24, 7.8), rMat5);
    r5A.position.set(-18.75, 6.75, 11.0);
    r5A.rotation.x = -0.14;
    r5A.castShadow = true;
    liftingRoofGroup.add(r5A);

    const r5B = new THREE.Mesh(new THREE.BoxGeometry(35.0, 0.24, 7.8), rMat5);
    r5B.position.set(-18.75, 6.75, 18.4);
    r5B.rotation.x = 0.14;
    r5B.castShadow = true;
    liftingRoofGroup.add(r5B);

    const r5Cap = new THREE.Mesh(new THREE.BoxGeometry(35.2, 0.22, 1.1), makeSolidTrimMat(0xB45309));
    r5Cap.position.set(-18.75, 7.38, 14.7);
    liftingRoofGroup.add(r5Cap);
  }

  // Roof 6 & Canopy 7: Office/QC Parapet Roof + Dock Canopy
  {
    const r6 = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.30, 11.2), makeSolidTrimMat(0xCBD5E1));
    r6.position.set(-7.25, 5.95, 1.9);
    r6.castShadow = true;
    liftingRoofGroup.add(r6);

    const acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.65), makeSolidTrimMat(0xE2E8F0));
    acUnit.position.set(-4.2, 6.55, -1.6);
    acUnit.castShadow = true;
    liftingRoofGroup.add(acUnit);

    const dockCanopy = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.20, 11.2), makeCorrugatedRoofMat('#7D8B98', 8, 4, 0.42, 0.42));
    dockCanopy.position.set(-24.5, 6.35, 1.9);
    dockCanopy.castShadow = true;
    liftingRoofGroup.add(dockCanopy);
  }

  // =========================================================================
  // ZONE 4 ARCHED PE UV SOLAR DRYING DOME (Fades from 0.94 -> 0.22 in Level 2/3)
  // =========================================================================
  let peDomeFilmMat = null;
  const domeFans = [];
  {
    const g4 = zoneGroups.get(4);
    const centerZ4 = (Z_SPLIT_3_4 + 22.0) / 2; // 12.15
    const spanZ4 = 22.0 - Z_SPLIT_3_4 - 1.2;   // 18.5
    const radiusArch = spanZ4 / 2;             // 9.25

    const archFrameMat = new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.72, roughness: 0.28, envMapIntensity: 0.9 });
    for (let x = 0.0; x <= 35.0; x += 4.35) {
      const torusRib = new THREE.Mesh(new THREE.TorusGeometry(radiusArch, 0.11, 10, 32, Math.PI), archFrameMat);
      torusRib.rotation.y = Math.PI / 2;
      torusRib.scale.set(1, 0.66, 1);
      torusRib.position.set(x, 1.55, centerZ4);
      g4.add(torusRib);
    }

    // Longitudinal purlins
    [0.45, 1.0, Math.PI / 2, Math.PI - 1.0, Math.PI - 0.45].forEach((ang) => {
      const py = 1.55 + Math.sin(ang) * radiusArch * 0.66;
      const pz = centerZ4 + Math.cos(ang) * radiusArch;
      const purlin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 35.2, 6), archFrameMat);
      purlin.rotation.z = Math.PI / 2;
      purlin.position.set(17.5, py, pz);
      g4.add(purlin);
    });

    // 2 Industrial Greenhouse Exhaust Fans on East gable end
    const fanHousingMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 });
    const fanBladeMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, metalness: 0.75, roughness: 0.25 });
    [centerZ4 - 3.6, centerZ4 + 3.6].forEach((fz) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.45, 1.45), fanHousingMat);
      box.position.set(35.3, 2.55, fz);
      g4.add(box);
      const bladeGrp = new THREE.Group();
      bladeGrp.position.set(35.05, 2.55, fz);
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.22), fanBladeMat);
        blade.rotation.x = (b * Math.PI) / 4;
        bladeGrp.add(blade);
      }
      g4.add(bladeGrp);
      domeFans.push(bladeGrp);
    });

    peDomeFilmMat = new THREE.MeshPhysicalMaterial({
      color: 0xE6F4FA,
      roughness: 0.20,
      metalness: 0.02,
      envMapIntensity: 0.9,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide
    });

    const domeWrapper = new THREE.Group();
    domeWrapper.position.set(17.5, 1.55, centerZ4);
    const halfCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusArch, radiusArch, 35.4, 32, 1, false, 0, Math.PI),
      peDomeFilmMat
    );
    halfCyl.rotation.z = Math.PI / 2;
    domeWrapper.add(halfCyl);
    domeWrapper.scale.set(1, 0.66, 1);
    g4.add(domeWrapper);
  }


  // =========================================================================
  // 7 SLEEK, NON-OVERLAPPING 3D PROCESS STEP BOARDS (VISIBLE IN LEVEL 2 ONLY!)
  // =========================================================================
  const stepBoardsGroup = new THREE.Group();
  stepBoardsGroup.visible = false;
  factoryRoot.add(stepBoardsGroup);
  const stepBoardEntries = [];
  {
    const stepBoardSpecs = [
      { id: 1, bg: '#78350F', border: '#F59E0B', pos: [-18.2, 3.35, -21.5], rotY: 0 },
      { id: 2, bg: '#78350F', border: '#F59E0B', pos: [16.5, 3.45, -21.5], rotY: 0 },
      { id: 3, bg: '#0C4A6E', border: '#38BDF8', pos: [11.2, 3.15, -7.85], rotY: 0 },
      { id: 4, bg: '#064E3B', border: '#34D399', pos: [17.5, 3.15, 21.7], rotY: Math.PI },
      { id: 5, bg: '#064E3B', border: '#34D399', pos: [-18.5, 3.35, 21.5], rotY: Math.PI },
      { id: 6, bg: '#1E293B', border: '#94A3B8', pos: [-7.25, 3.85, 6.82], rotY: 0 },
      { id: 7, bg: '#1E293B', border: '#FACC15', pos: [-24.5, 3.35, -3.52], rotY: 0 }
    ];

    stepBoardSpecs.forEach((b, idx) => {
      const copy = SIGN_TEXT_3D.vi.stepBoards[idx];
      const tex = makeBannerTexture({
        width: 768, height: 168, bg: b.bg, border: b.border,
        title: copy.title, subtitle: copy.sub, titleSize: 38, subSize: 23
      });
      const matFace = new THREE.MeshBasicMaterial({ map: tex });
      const matSide = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.5 });
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(5.0, 1.12, 0.12),
        [matSide, matSide, matSide, matSide, matFace, matFace]
      );
      board.position.set(b.pos[0], b.pos[1], b.pos[2]);
      board.rotation.y = b.rotY;
      board.castShadow = false;
      stepBoardsGroup.add(board);
      stepBoardEntries.push({ matFace, bg: b.bg, border: b.border, idx });
    });
  }

  // =========================================================================
  // 10 HUMAN-SCALE WORKERS (9 DIRECT IN 5 TEAMS + 1 QC LAB SUPERVISOR!)
  // =========================================================================
  {
    const workerSpecs = [
      // Team 1: Cắt – Sàng (2 direct workers)
      { x: 1.0,  z: -13.5, yaw: 1.4,  isQC: false, helmetHex: 0xFACC15 },
      { x: 17.5, z: -10.8, yaw: -2.8, isQC: false, helmetHex: 0xFACC15 },
      // Team 2: Bể ngâm – Nước (2 direct workers)
      { x: 21.8, z: -0.9,  yaw: 3.0,  isQC: false, helmetHex: 0x38BDF8 },
      { x: 29.8, z: -0.9,  yaw: -2.6, isQC: false, helmetHex: 0x38BDF8 },
      // Team 3: Phơi – Sấy (2 direct workers)
      { x: 26.5, z: -12.0, yaw: 1.2,  isQC: false, helmetHex: 0xFB923C },
      { x: 12.5, z: 12.2,  yaw: 0.4,  isQC: false, helmetHex: 0x4ADE80 },
      // Team 4: Máy ép – Đóng gói (2 direct workers)
      { x: -7.8, z: 12.2,  yaw: 1.1,  isQC: false, helmetHex: 0x4ADE80 },
      { x: -13.8, z: 17.5, yaw: -0.6, isQC: false, helmetHex: 0x4ADE80 },
      // Team 5: Xe nâng – Kho (1 direct worker near dock)
      { x: -17.5, z: 4.8,  yaw: -1.4, isQC: false, helmetHex: 0xFACC15 },
      // Indirect QC Supervisor in Lab (White coat & white helmet)
      { x: -5.2, z: 1.8,   yaw: 0.2,  isQC: true,  helmetHex: 0xFFFFFF }
    ];

    workerSpecs.forEach((w) => {
      const fig = createWorkerFigure(w);
      fig.position.set(w.x, 0.17, w.z);
      factoryRoot.add(fig);
    });
  }

  // =========================================================================
  // GLOWING U-SHAPE ONE-WAY FLOW RIBBON (MATCHING EXPANDED 72×44m LAYOUT)
  // =========================================================================
  const uFlowGroup = new THREE.Group();
  uFlowGroup.visible = false;
  factoryRoot.add(uFlowGroup);

  const uCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-39.5, 3.2, -13.0),
    new THREE.Vector3(-19.0, 3.2, -13.0),
    new THREE.Vector3(-1.5,  3.4, -14.2),
    new THREE.Vector3(21.0,  3.5, -14.5),
    new THREE.Vector3(26.5,  3.4, -2.5),
    new THREE.Vector3(24.0,  3.4, 12.5),
    new THREE.Vector3(-1.5,  3.4, 14.8),
    new THREE.Vector3(-22.0, 3.3, 14.8),
    new THREE.Vector3(-22.5, 3.0,  4.2),
    new THREE.Vector3(-39.8, 3.0,  0.6)
  ], false, 'catmullrom', 0.35);

  const haloTube = new THREE.Mesh(
    new THREE.TubeGeometry(uCurve, 140, 0.48, 12, false),
    new THREE.MeshBasicMaterial({ color: 0x10B981, transparent: true, opacity: 0.28, depthWrite: false })
  );
  uFlowGroup.add(haloTube);

  const coreTube = new THREE.Mesh(
    new THREE.TubeGeometry(uCurve, 140, 0.20, 10, false),
    new THREE.MeshBasicMaterial({ color: 0x34D399 })
  );
  uFlowGroup.add(coreTube);

  const flowArrows = [];
  const arrowConeGeo = new THREE.ConeGeometry(0.68, 1.6, 12);
  arrowConeGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 20; i++) {
    const cone = new THREE.Mesh(
      arrowConeGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xFCD34D : 0x6EE7B7 })
    );
    uFlowGroup.add(cone);
    flowArrows.push({ mesh: cone, baseT: i / 20 });
  }

  function updateShell(dt, elapsed, roofOpenProgress, uFlowEnabled, currentLevel) {
    // Roof lift + fade
    liftingRoofGroup.position.y = roofOpenProgress * 8.5;
    const solidOpacity = Math.max(0, 1 - roofOpenProgress * 1.15);
    liftingRoofGroup.visible = solidOpacity > 0.015;
    solidRoofMaterials.forEach((m) => { m.opacity = solidOpacity; });

    // Spin whirlybird exhaust turbines when roofs visible
    if (liftingRoofGroup.visible) {
      roofTurbines.forEach((t, idx) => { t.rotation.y += dt * (2.2 + idx * 0.3); });
    }

    // Greenhouse PE UV Dome translucent transition
    if (peDomeFilmMat) {
      peDomeFilmMat.opacity = THREE.MathUtils.lerp(0.95, 0.20, roofOpenProgress);
      peDomeFilmMat.depthWrite = roofOpenProgress < 0.35;
    }

    // Spin greenhouse exhaust fans
    domeFans.forEach((f) => { f.rotation.x += dt * 7.5; });

    // Lower exterior walls & H-columns smoothly for open cutaway view in Level 2/3
    const wallScaleY = THREE.MathUtils.lerp(1.0, 0.36, roofOpenProgress);
    tallExteriorWalls.forEach(({ mesh, fullH }) => {
      mesh.scale.y = wallScaleY;
      mesh.position.y = 0.16 + (fullH * wallScaleY) / 2;
    });
    exteriorWallMat.opacity = THREE.MathUtils.lerp(1.0, 0.78, roofOpenProgress);

    // Step Boards visible strictly in Level 2 overview (never cluttering Level 1 roofs or Level 3 machine close-ups!)
    stepBoardsGroup.visible = (currentLevel === 2 && roofOpenProgress > 0.45);

    // U-Flow arrows
    if (currentLevel >= 2 && uFlowEnabled) {
      flowArrows.forEach((item) => {
        const t = (item.baseT + elapsed * 0.07) % 1;
        const p = uCurve.getPointAt(t);
        const np = uCurve.getPointAt(Math.min(1, t + 0.015));
        item.mesh.position.copy(p);
        item.mesh.lookAt(np);
      });
      haloTube.material.opacity = 0.20 + 0.10 * Math.sin(elapsed * 3.0);
    }
  }

  function setLanguage(lang) {
    const t = SIGN_TEXT_3D[lang] || SIGN_TEXT_3D.vi;
    const gateMat = factoryRoot.userData.gateFaceMat;
    if (gateMat) {
      if (gateMat.map) gateMat.map.dispose();
      gateMat.map = makeBannerTexture({
        width: 1600, height: 280, bg: '#122E22', border: '#F59E0B',
        title: t.gateTitle, subtitle: t.gateSub, titleSize: 58, subSize: 27
      });
      gateMat.needsUpdate = true;
    }
    stepBoardEntries.forEach(({ matFace, bg, border, idx }) => {
      const copy = t.stepBoards[idx];
      if (matFace.map) matFace.map.dispose();
      matFace.map = makeBannerTexture({
        width: 768, height: 168, bg, border,
        title: copy.title, subtitle: copy.sub, titleSize: 38, subSize: 23
      });
      matFace.needsUpdate = true;
    });
  }

  return {
    factoryRoot,
    level1FactoryHitbox,
    factoryHoverShell,
    zoneGroups,
    zonePickables,
    zoneFloorMeshes,
    zoneOutlineMeshes,
    uFlowGroup,
    updateShell,
    setLanguage
  };
}

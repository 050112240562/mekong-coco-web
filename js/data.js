/**
 * Mekong Coco Chips — Dữ liệu thương mại công khai (Song ngữ VI / EN)
 * Đường dẫn hình ảnh quản lý tập trung tại ASSETS để thuận tiện thay ảnh thực tế (.jpg/.png).
 */

(function () {
  const ASSETS = {
    hero: 'assets/hero-cocochips.webp',
    block5kg: 'assets/prod-block-5kg.png',
    blockBuffered: 'assets/prod-block-cabuf.png',
    bag100l: 'assets/prod-bag-100l.png',
    pallet: 'assets/prod-pallet.png',
    fiber: 'assets/prod-fiber.png'
  };

  const CHIP_SIZES = [
    { id: '8-15mm', label: '8–15mm', labelEn: '8–15mm' },
    { id: '15-25mm', label: '15–25mm', labelEn: '15–25mm' },
    { id: '20-30mm', label: '20–30mm', labelEn: '20–30mm' }
  ];

  const FIBER_PACK = [
    { id: 'fiber-bale-10kg', label: 'Kiện sợi 10kg (đã tách bụi)', labelEn: '10kg Dedusted Fiber Bale' }
  ];

  window.MEKONG_DATA = {
    assets: ASSETS,

    brand: {
      name: 'Mekong Coco Chips',
      tagline: 'Coco Chips Sạch EC',
      taglineEn: 'Low EC Coco Husk Chips',
      legalName: 'CÔNG TY TNHH MẢNH DỪA MEKONG',
      englishName: 'MEKONG COCO CHIPS CO., LTD',
      hotline: '1900 6842 · (+84) 28 3899 4568',
      email: 'export@mekongcoco.vn',
      officeAddress: 'Tầng 12, Tòa nhà EcoTrade, 45 Nguyễn Cơ Thạch, TP. Thủ Đức, TP. Hồ Chí Minh',
      officeAddressEn: '12F, EcoTrade Tower, 45 Nguyen Co Thach St., Thu Duc City, Ho Chi Minh City',
      factoryAddress: 'Xã Châu Thành, Tỉnh Vĩnh Long (Huyện Châu Thành, Bến Tre cũ — vệ tinh CCN Giao Long)',
      factoryAddressEn: 'Chau Thanh Commune, Vinh Long Province (formerly Chau Thanh, Ben Tre — Giao Long IP gateway)',
      bankInfo: {
        bankName: 'Vietcombank (VCB) — CN TP. Hồ Chí Minh',
        bankNameEn: 'Vietcombank (VCB) — Ho Chi Minh City Branch',
        bankCode: 'VCB',
        accountNumber: '0071008866999',
        accountHolder: 'CONG TY TNHH NONG NGHIEP CONG NGHE CAO MEKONG COCO'
      }
    },

    discountThreshold: 5000000,
    discountRate: 0.05,
    discountTiers: [
      { minAmount: 24000000, rate: 0.08, labelVi: 'Từ 3 pallet (≥24.000.000₫) — Giảm 8%', labelEn: '3+ pallets (≥24M VND) — 8% off' },
      { minAmount: 5000000, rate: 0.05, labelVi: 'Từ 5.000.000₫ — Giảm 5%', labelEn: 'From 5M VND — 5% off' },
      { minAmount: 0, rate: 0, labelVi: 'Dưới 5.000.000₫ — Giá niêm yết', labelEn: 'Under 5M VND — List price' }
    ],
    factory3dUrl: 'muc-3-1-nha-xuong-3d/index.html',
    incoterms: [
      {
        id: 'EXW',
        label: 'EXW Giao Long (Tại xưởng)',
        labelEn: 'EXW Giao Long (Ex Works)',
        surchargePerBlock: 0,
        noteVi: 'Khách tự điều xe nhận hàng tại CCN Giao Long, Bến Tre.',
        noteEn: 'Buyer arranges pickup directly at Giao Long plant, Ben Tre.'
      },
      {
        id: 'FOB',
        label: 'FOB Cát Lái (Xuất khẩu)',
        labelEn: 'FOB Cat Lai (Export)',
        surchargePerBlock: 3200,
        noteVi: 'Gồm kéo container Bến Tre → Cát Lái, hải quan xuất, kiểm dịch & hun trùng pallet ISPM-15.',
        noteEn: 'Includes Ben Tre → Cat Lai trucking, export customs, phytosanitary & ISPM-15 pallets.'
      },
      {
        id: 'CIF',
        label: 'CIF (Báo giá theo cảng đích)',
        labelEn: 'CIF (Custom port quote)',
        surchargePerBlock: null,
        noteVi: 'Liên hệ sales@mekongcoco.vn để nhận cước biển & bảo hiểm tới cảng nhập.',
        noteEn: 'Contact sales@mekongcoco.vn for ocean freight & insurance quote to destination port.'
      }
    ],
    depositRate: 0.3,

    oemNote: 'Nhận phối trộn tỷ lệ và đóng gói OEM theo đơn đặt hàng',
    oemNoteEn: 'Custom blending ratios and OEM private-label packaging available on order',

    categories: [
      { id: 'all', name: 'Tất cả sản phẩm', nameEn: 'All Products', icon: 'layout-grid' },
      { id: 'greenhouse', name: 'Nhà kính & Thủy canh', nameEn: 'Greenhouse & Hydroponics', icon: 'sprout' },
      { id: 'orchid', name: 'Vườn lan & Cây cảnh', nameEn: 'Orchids & Ornamentals', icon: 'flower-2' },
      { id: 'wholesale', name: 'Đại lý Sỉ / Pallet', nameEn: 'Wholesale / Pallets', icon: 'package-check' },
      { id: 'byproduct', name: 'Phụ phẩm Mụn & Xơ', nameEn: 'Coir Fiber & Pith', icon: 'layers' }
    ],

    coreValues: [
      {
        icon: 'droplets',
        title: 'Thoát nước nhanh, không úng rễ',
        titleEn: 'Fast drainage, zero root rot',
        desc: 'Miếng chip cắt vuông tạo độ thoáng tự nhiên trong chậu và túi trồng, nước tưới thừa thoát ngay, hạn chế thối rễ mùa mưa.',
        descEn: 'Square-cut husk chunks keep air pockets open in pots and grow bags so excess irrigation drains fast even in rainy seasons.'
      },
      {
        icon: 'filter',
        title: 'Hạt cắt đều, tách sạch bụi vụn',
        titleEn: 'Uniform cut, low dust screening',
        desc: 'Phân cỡ rõ 8–15mm, 15–25mm và 20–30mm qua lồng sàng; tách riêng mụn mịn nên không làm bít đầu nhỏ giọt.',
        descEn: 'Screened cleanly into 8–15mm, 15–25mm, and 20–30mm grades with fine dust removed to prevent drip emitter clogging.'
      },
      {
        icon: 'calendar-check',
        title: 'Nguồn hàng Bến Tre ổn định quanh năm',
        titleEn: 'Year-round Ben Tre supply',
        desc: 'Xưởng đặt ngay vùng nguyên liệu dừa Châu Thành – Bến Tre, đáp ứng đều các hợp đồng giao hàng định kỳ hàng tháng.',
        descEn: 'Located directly in Chau Thanh, Ben Tre coconut heartland, supporting steady monthly supply contracts all year.'
      },
      {
        icon: 'truck',
        title: 'Ép khối gọn kho, tối ưu cước xe',
        titleEn: 'Compressed blocks, lower freight cost',
        desc: 'Khối nén 5kg xếp pallet vuông vức giúp giảm diện tích lưu kho và xếp tối đa tải trọng xe tải, container 20ft/40HC.',
        descEn: 'Tightly compressed 5kg blocks stack cleanly on export pallets to save warehouse space and maximize 20ft/40HC container loads.'
      }
    ],

    applicationGroups: [
      {
        id: 'greenhouse',
        title: 'Nhà kính & Thủy canh',
        titleEn: 'Greenhouse & Hydroponics',
        subtitle: 'Dưa lưới, dâu tây, cà chua, ớt chuông',
        subtitleEn: 'Melons, strawberries, tomatoes, bell peppers',
        desc: 'Dùng cho chậu và máng tưới nhỏ giọt nhà màng. Đã rửa sạch muối khoáng (EC < 0.5 mS/cm), có dòng xử lý đệm Canxi riêng cho cây ăn quả.',
        descEn: 'Built for drip-irrigated greenhouse troughs and slabs. Washed Low EC (< 0.5 mS/cm), with Ca-Buffered grade available for fruiting crops.',
        badge: 'Nhà kính',
        badgeEn: 'Greenhouse',
        icon: 'sprout',
        image: ASSETS.blockBuffered
      },
      {
        id: 'orchid',
        title: 'Vườn lan & Cây cảnh',
        titleEn: 'Orchids & Ornamentals',
        subtitle: 'Lan Hồ Điệp, Dendro, Monstera, Anthurium',
        subtitleEn: 'Phalaenopsis, Dendrobium, Monstera, Anthurium',
        desc: 'Vỏ dừa chip dày, lâu mục, bám rễ chắc và thoáng gốc. Thay thế hiệu quả vỏ thông nhập khẩu với chi phí đầu tư thấp hơn.',
        descEn: 'Thick, slow-degrading husk chunks that anchor roots firmly with high aeration—a cost-effective alternative to imported pine bark.',
        badge: 'Vườn lan',
        badgeEn: 'Orchid Farms',
        icon: 'flower-2',
        image: ASSETS.bag100l
      },
      {
        id: 'wholesale',
        title: 'Đại lý Sỉ / Pallet',
        titleEn: 'Wholesale / Export Pallets',
        subtitle: 'Đại lý vật tư nông nghiệp & Đơn hàng xuất khẩu',
        subtitleEn: 'Agricultural distributors & Export containers',
        desc: 'Đóng sẵn pallet 200 khối 5kg quấn màng PE, kèm phiếu kiểm định COA theo lô. Nhận đóng nhãn riêng OEM cho nhà phân phối.',
        descEn: 'Pre-stacked 200-block pallets wrapped in PE film with batch COA documentation. Private-label OEM packaging available.',
        badge: 'Giá sỉ B2B',
        badgeEn: 'B2B Wholesale',
        icon: 'boxes',
        image: ASSETS.pallet
      },
      {
        id: 'byproduct',
        title: 'Phụ phẩm Mụn & Xơ dừa',
        titleEn: 'Coir Fiber & Pith By-products',
        subtitle: 'Phủ gốc giữ ẩm, lót chậu, quấn trụ leo',
        subtitleEn: 'Surface mulching, basket liners, moss poles',
        desc: 'Mụn và sợi xơ dừa thu hồi từ khâu sàng lọc, đóng kiện gọn sạch. Dùng phủ gốc cây ăn trái, làm giá thể ươm hoặc lót giỏ cây.',
        descEn: 'Cleanly screened coir fiber packed into compact 10kg bales for orchard mulching, hanging basket liners, and climbing poles.',
        badge: 'Phụ phẩm',
        badgeEn: 'By-products',
        icon: 'layers',
        image: ASSETS.fiber
      }
    ],

    testimonials: [
      {
        quote: 'Chip cắt đều, ít bụi nên hệ thống béc nhỏ giọt chạy ổn định suốt vụ dưa. Lịch giao hàng lên Lâm Đồng luôn đúng hẹn.',
        quoteEn: 'Uniform chip size and very low dust keep our drip lines clog-free all season. Deliveries up to Lam Dong are always on schedule.',
        author: 'Anh Trần Minh Khang',
        authorEn: 'Mr. Tran Minh Khang',
        role: 'Trại dưa lưới nhà màng — Đức Trọng, Lâm Đồng',
        roleEn: 'Greenhouse Melon Farm — Duc Trong, Lam Dong',
        segment: 'Nhà kính',
        segmentEn: 'Greenhouse'
      },
      {
        quote: 'Nhập sỉ nguyên pallet 200 khối gọn kho, lô nào về cũng kèm sẵn phiếu đo EC rõ ràng nên xuất cho các vườn rất dễ.',
        quoteEn: '200-block pallets store neatly in our warehouse, and every lot arrives with a clear EC report that makes reselling to growers effortless.',
        author: 'Chị Nguyễn Thảo Vy',
        authorEn: 'Ms. Nguyen Thao Vy',
        role: 'Đại lý Vật tư Nông nghiệp Phương Nam — Cần Thơ',
        roleEn: 'Phuong Nam Agri-Supply Distributor — Can Tho',
        segment: 'Đại lý sỉ',
        segmentEn: 'Distributor'
      },
      {
        quote: 'Vườn tôi dùng chip cỡ 20–30mm trồng Hồ Điệp và Dendro, hạt chắc, qua mùa mưa bộ rễ vẫn trắng khỏe.',
        quoteEn: 'We use the 20–30mm grade for Phalaenopsis and Dendrobium. Chunks stay firm and roots remain white and healthy through the rainy season.',
        author: 'Anh Lê Hoàng Nam',
        authorEn: 'Mr. Le Hoang Nam',
        role: 'Vườn lan Nam Phát — Bình Dương',
        roleEn: 'Nam Phat Orchid Nursery — Binh Duong',
        segment: 'Vườn lan',
        segmentEn: 'Orchid Nursery'
      }
    ],

    products: [
      {
        id: 'block-lowec',
        sku: 'MCC-BLK-LOWEC',
        name: 'Khối nén 5kg Washed Low EC',
        nameEn: '5kg Washed Low EC Coco Chip Block',
        shortDesc: 'Khối dừa chip rửa sạch muối đạt EC < 0.5 mS/cm, ép nén gọn nhẹ, ngâm nước nở đạt ~75 lít giá thể.',
        shortDescEn: 'Salt-washed coco husk chip block (EC < 0.5 mS/cm), tightly compressed and expands to ~75L when hydrated.',
        price: 40000,
        priceBySize: { '8-15mm': 42000, '15-25mm': 40000, '20-30mm': 38000 },
        unit: 'khối 5kg',
        unitEn: '5kg block',
        categories: ['greenhouse', 'orchid'],
        categoryLabel: 'Nhà kính & Vườn lan',
        categoryLabelEn: 'Greenhouse & Orchids',
        badge: 'Chủ lực B2B',
        badgeEn: 'B2B Core',
        image: ASSETS.block5kg,
        optionLabel: 'Cỡ hạt',
        optionLabelEn: 'Chip size',
        options: CHIP_SIZES,
        defaultOption: '15-25mm',
        highlight: 'Nở ~75L/khối',
        highlightEn: '~75L yield',
        initialStock: 1200,
        specs: {
          dimensions: '30 × 30 × 12 cm (±1 cm)',
          packaging: 'Bọc màng co PE hoặc xếp trần trên pallet, dán tem mã lô',
          containerLoad: '200 khối / pallet · ~4.400 khối / cont 40HC',
          ec: '< 0.5 mS/cm (Washed Low EC)',
          moisture: '12% – 15%',
          expansion: '~75 lít / khối 5kg'
        },
        specsEn: {
          dimensions: '30 × 30 × 12 cm (±1 cm)',
          packaging: 'PE shrink wrap or naked palletized blocks with lot label',
          containerLoad: '200 blocks / pallet · ~4,400 blocks / 40HC',
          ec: '< 0.5 mS/cm (Washed Low EC)',
          moisture: '12% – 15%',
          expansion: '~75 Liters / 5kg block'
        },
        qc: { expansionLimit: '~75 lít / khối 5kg', expansionValue: '76 lít / khối 5kg' },
        soakingGuide: [
          'Đặt khối 5kg vào bồn/thùng và cấp 22–25 lít nước sạch cho khối nở tơi hoàn toàn.',
          'Xả ráo lượng nước dư trước khi cho vào chậu hoặc túi trồng.'
        ],
        soakingGuideEn: [
          'Place the 5kg block in a 100L tub and add 22–25L of clean water until fully expanded.',
          'Drain excess water before filling pots or grow beds.'
        ],
        suitableCrops: ['Lan Dendro', 'Dưa lưới', 'Cà chua', 'Ớt chuông', 'Kiểng lá'],
        suitableCropsEn: ['Dendrobium', 'Melons', 'Tomatoes', 'Bell Peppers', 'Foliage Plants']
      },
      {
        id: 'block-cabuf',
        sku: 'MCC-BLK-CABUF',
        name: 'Khối nén 5kg Ca-Buffered cao cấp',
        nameEn: '5kg Premium Ca-Buffered Coco Chip Block',
        shortDesc: 'Dòng dừa chip cao cấp đã xử lý đệm Canxi (EC ≤ 0,3 mS/cm) ổn định dinh dưỡng rễ cho nhà kính công nghệ cao và xuất khẩu.',
        shortDescEn: 'Premium calcium-buffered coco husk chip block (EC ≤ 0.3 mS/cm) for stable root-zone nutrition in high-tech greenhouses and export.',
        price: 47500,
        priceBySize: { '8-15mm': 49000, '15-25mm': 47500, '20-30mm': 46000 },
        unit: 'khối 5kg',
        unitEn: '5kg block',
        categories: ['greenhouse'],
        categoryLabel: 'Nhà kính Công nghệ cao',
        categoryLabelEn: 'High-Tech Greenhouse',
        badge: 'Ca-Buffered',
        badgeEn: 'Ca-Buffered',
        image: ASSETS.blockBuffered,
        optionLabel: 'Cỡ hạt',
        optionLabelEn: 'Chip size',
        options: CHIP_SIZES,
        defaultOption: '15-25mm',
        highlight: 'Ca-Buffered · 60–65L',
        highlightEn: 'Ca-Buffered · 60–65L',
        initialStock: 850,
        specs: {
          dimensions: '30 × 30 × 12 cm (±1 cm)',
          packaging: 'Bọc màng PE chống ẩm riêng từng khối, dán nhãn lô COA',
          containerLoad: '200 khối / pallet · ~4.400 khối / cont 40HC',
          ec: '< 0.5 mS/cm (Đã xử lý Ca-Buffered)',
          moisture: '12% – 15%',
          expansion: '~75 lít / khối 5kg'
        },
        specsEn: {
          dimensions: '30 × 30 × 12 cm (±1 cm)',
          packaging: 'Individual moisture-barrier PE wrap with COA lot label',
          containerLoad: '200 blocks / pallet · ~4,400 blocks / 40HC',
          ec: '< 0.5 mS/cm (Ca-Buffered)',
          moisture: '12% – 15%',
          expansion: '~75 Liters / 5kg block'
        },
        qc: { expansionLimit: '~75 lít / khối 5kg', expansionValue: '76 lít / khối 5kg' },
        soakingGuide: [
          'Ngâm với 22–25 lít nước sạch để khối bung tơi đạt ~75 lít giá thể.',
          'Đưa trực tiếp vào hệ thống chậu/máng tưới phân nhỏ giọt mà không cần xả rửa lại.'
        ],
        soakingGuideEn: [
          'Hydrate with 22–25L of clean water to expand into ~75L of growing medium.',
          'Load directly into drip-fertigated troughs or pots with no extra rinsing.'
        ],
        suitableCrops: ['Dâu tây công nghệ cao', 'Dưa lưới xuất khẩu', 'Ớt chuông', 'Cà chua cherry', 'Việt quất'],
        suitableCropsEn: ['Hydroponic Strawberries', 'Export Melons', 'Bell Peppers', 'Cherry Tomatoes', 'Blueberries']
      },
      {
        id: 'bag-100l',
        sku: 'MCC-BAG-100L',
        name: 'Bao dừa chip rời 100L',
        nameEn: '100L Loose Coco Husk Chip Bag',
        shortDesc: 'Dừa chip dạng rời đã rửa sạch và hạ ẩm chuẩn, mở bao sử dụng ngay cho vườn lan và trại cây giống.',
        shortDescEn: 'Ready-to-use washed loose coco husk chips in 100L woven bags—open and pot immediately with no soaking.',
        price: 85000,
        priceBySize: { '8-15mm': 90000, '15-25mm': 85000, '20-30mm': 82000 },
        unit: 'bao 100L',
        unitEn: '100L bag',
        categories: ['orchid', 'greenhouse'],
        categoryLabel: 'Vườn lan & Cây cảnh',
        categoryLabelEn: 'Orchids & Ornamentals',
        badge: 'Dùng ngay',
        badgeEn: 'Ready to Use',
        image: ASSETS.bag100l,
        optionLabel: 'Cỡ hạt',
        optionLabelEn: 'Chip size',
        options: CHIP_SIZES,
        defaultOption: '20-30mm',
        highlight: '100 Lít/bao',
        highlightEn: '100L / bag',
        initialStock: 540,
        specs: {
          dimensions: '85 × 52 × 24 cm',
          packaging: 'Bao dệt PP tráng màng chống ẩm, may miệng kèm nhãn lô',
          containerLoad: '35 bao / pallet · ~700 bao / cont 40HC',
          ec: '< 0.5 mS/cm',
          moisture: '12% – 15%',
          expansion: 'Thể tích thực: 100 Lít / bao'
        },
        specsEn: {
          dimensions: '85 × 52 × 24 cm',
          packaging: 'Moisture-lined woven PP sack, stitched top with lot tag',
          containerLoad: '35 bags / pallet · ~700 bags / 40HC',
          ec: '< 0.5 mS/cm',
          moisture: '12% – 15%',
          expansion: 'Actual volume: 100 Liters / bag'
        },
        qc: { expansionLimit: '100 Lít / bao', expansionValue: 'Thể tích thực: 100 Lít / bao' },
        soakingGuide: [
          'Hạt rời mở bao trồng ngay, không cần ngâm nở.',
          'Với lan ghép chậu mới, tưới phun sương làm ẩm hạt sau khi cố định gốc.'
        ],
        soakingGuideEn: [
          'Open the bag and use directly—no rehydration needed.',
          'For newly potted orchids, mist lightly after securing the root crown.'
        ],
        suitableCrops: ['Lan Hồ Điệp', 'Lan Cattleya', 'Lan Dendro', 'Monstera', 'Anthurium'],
        suitableCropsEn: ['Phalaenopsis', 'Cattleya', 'Dendrobium', 'Monstera', 'Anthurium']
      },
      {
        id: 'pallet-200',
        sku: 'MCC-PLT-200',
        name: 'Pallet sỉ 200 khối 5kg Low EC',
        nameEn: 'Wholesale Pallet — 200 × 5kg Low EC Blocks',
        shortDesc: 'Nguyên kiện 200 khối nén 5kg Washed Low EC trên pallet xuất khẩu (~15.000 lít giá thể sau nở) cho đại lý và trang trại lớn.',
        shortDescEn: 'Full export pallet of 200 × 5kg Washed Low EC blocks (~15,000L expanded volume) for distributors and commercial farms.',
        price: 8000000,
        priceBySize: { '8-15mm': 8400000, '15-25mm': 8000000, '20-30mm': 7600000 },
        unit: 'pallet (200 khối)',
        unitEn: 'pallet (200 blocks)',
        categories: ['wholesale'],
        categoryLabel: 'Đại lý Sỉ / Pallet',
        categoryLabelEn: 'Wholesale / Pallets',
        badge: 'Giá sỉ · Giảm 5%–8%',
        badgeEn: 'Wholesale · 5%–8% Off',
        image: ASSETS.pallet,
        optionLabel: 'Cỡ hạt',
        optionLabelEn: 'Chip size',
        options: CHIP_SIZES,
        defaultOption: '15-25mm',
        highlight: '1.000 kg / pallet',
        highlightEn: '1,000 kg / pallet',
        initialStock: 28,
        specs: {
          dimensions: '110 × 110 × 145 cm · Khối lượng tịnh 1.000 kg',
          packaging: 'Pallet gỗ hun trùng ISPM-15, nẹp góc giấy cứng, quấn màng PE kèm hồ sơ COA',
          containerLoad: '20 – 22 pallet / container 40HC',
          ec: '< 0.5 mS/cm (Washed Low EC)',
          moisture: '12% – 15%',
          expansion: '~75 lít / khối (~15.000 lít / pallet)'
        },
        specsEn: {
          dimensions: '110 × 110 × 145 cm · Net weight 1,000 kg',
          packaging: 'ISPM-15 heat-treated pallet, corner boards, PE stretch wrap & COA',
          containerLoad: '20 – 22 pallets / 40HC container',
          ec: '< 0.5 mS/cm (Washed Low EC)',
          moisture: '12% – 15%',
          expansion: '~75L / block (~15,000L / pallet)'
        },
        qc: { expansionLimit: '~75 lít / khối 5kg', expansionValue: '76 lít / khối 5kg' },
        soakingGuide: [
          'Lưu kho trên nền khô thoáng, có mái che; tháo từng lớp khối nén từ trên xuống khi đưa vào bồn ngâm.'
        ],
        soakingGuideEn: [
          'Store on dry, covered flooring; unload blocks layer by layer from the top before hydrating.'
        ],
        suitableCrops: ['Trang trại nhà màng quy mô lớn', 'Đại lý vật tư nông nghiệp', 'Đơn hàng đóng container FOB/CIF'],
        suitableCropsEn: ['Large Greenhouse Farms', 'Agri-Supply Distributors', 'FOB / CIF Container Exports']
      },
      {
        id: 'coir-fiber',
        sku: 'MCC-FBR-10KG',
        name: 'Phụ phẩm Mụn/Xơ dừa tách lọc',
        nameEn: 'Screened Coir Fiber & Pith By-product',
        shortDesc: 'Sợi xơ dừa đã tách lọc sạch từ dây chuyền sàng chip, đóng kiện 10kg dùng phủ gốc giữ ẩm, lót chậu và làm trụ leo.',
        shortDescEn: 'Cleanly screened coir fiber packed in 10kg dedusted bales for mulching, hanging basket liners, and climbing poles.',
        price: 55000,
        unit: 'bao',
        unitEn: 'bale',
        categories: ['byproduct'],
        categoryLabel: 'Phụ phẩm Mụn & Xơ',
        categoryLabelEn: 'Coir Fiber & Pith',
        badge: 'Đã tách bụi',
        badgeEn: 'Dedusted',
        image: ASSETS.fiber,
        optionLabel: 'Quy cách',
        optionLabelEn: 'Packing Spec',
        options: FIBER_PACK,
        defaultOption: 'fiber-bale-10kg',
        highlight: 'Kiện 10kg',
        highlightEn: '10kg Bale',
        initialStock: 420,
        specs: {
          dimensions: '60 × 45 × 30 cm',
          packaging: 'Kiện sợi 10kg (đã tách bụi), siết đai PP gọn gàng',
          containerLoad: '80 kiện / pallet',
          ec: '< 0.5 mS/cm',
          moisture: '12% – 15%',
          expansion: 'Kiện nén 10kg sợi tơi'
        },
        specsEn: {
          dimensions: '60 × 45 × 30 cm',
          packaging: '10kg dedusted fiber bale with PP strapping',
          containerLoad: '80 bales / pallet',
          ec: '< 0.5 mS/cm',
          moisture: '12% – 15%',
          expansion: '10kg compressed loose-fiber bale'
        },
        qc: { expansionLimit: 'Kiện 10kg (±0.3kg)', expansionValue: '10.1 kg / kiện' },
        soakingGuide: [
          'Cắt đai kiện và giũ tơi sợi bằng tay trước khi trải phủ mặt luống, lót đáy chậu hoặc bó trụ cây leo.'
        ],
        soakingGuideEn: [
          'Cut PP straps and fluff fibers by hand before mulching beds, lining baskets, or wrapping plant poles.'
        ],
        suitableCrops: ['Phủ gốc cây ăn trái', 'Lót giỏ lan treo', 'Quấn trụ leo Monstera, Trầu bà', 'Cảnh quan sân vườn'],
        suitableCropsEn: ['Fruit Tree Mulching', 'Orchid Basket Liners', 'Climbing Plant Poles', 'Landscaping']
      }
    ],

    initialQcLots: [
      {
        lotCode: 'LOT-2026-12A',
        productionDate: '02/12/2026',
        productName: 'Khối nén 5kg Washed Low EC / Pallet sỉ 200 khối',
        productNameEn: '5kg Washed Low EC Block / 200-Block Pallet',
        particleSize: '15–25mm',
        ecValue: '0.36 mS/cm',
        ecLimit: '< 0.5 mS/cm',
        moisture: '13.4%',
        moistureLimit: '12% – 15%',
        expansion: '76 lít / khối 5kg',
        expansionEn: '76 Liters / 5kg block',
        expansionLimit: '~75 lít / khối 5kg',
        expansionLimitEn: '~75 Liters / 5kg block',
        ph: '6.1',
        certifications: ['ISO 9001:2015', 'OMRI Listed'],
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        status: 'ĐẠT CHUẨN XUẤT XƯỞNG',
        statusEn: 'PASSED — RELEASED'
      },
      {
        lotCode: 'LOT-2026-12B',
        productionDate: '05/12/2026',
        productName: 'Khối nén 5kg Ca-Buffered cao cấp',
        productNameEn: '5kg Premium Ca-Buffered Coco Chip Block',
        particleSize: '8–15mm',
        ecValue: '0.39 mS/cm',
        ecLimit: '< 0.5 mS/cm',
        moisture: '12.8%',
        moistureLimit: '12% – 15%',
        expansion: '76 lít / khối 5kg',
        expansionEn: '76 Liters / 5kg block',
        expansionLimit: '~75 lít / khối 5kg',
        expansionLimitEn: '~75 Liters / 5kg block',
        ph: '6.2',
        certifications: ['ISO 9001:2015', 'OMRI Listed'],
        inspector: 'KS. Nguyễn Đức Thịnh (QC)',
        status: 'ĐẠT CHUẨN XUẤT XƯỞNG',
        statusEn: 'PASSED — RELEASED'
      },
      {
        lotCode: 'LOT-2026-11C',
        productionDate: '26/11/2026',
        productName: 'Bao dừa chip rời 100L',
        productNameEn: '100L Loose Coco Husk Chip Bag',
        particleSize: '20–30mm',
        ecValue: '0.32 mS/cm',
        ecLimit: '< 0.5 mS/cm',
        moisture: '14.1%',
        moistureLimit: '12% – 15%',
        expansion: 'Thể tích thực: 100 Lít / bao',
        expansionEn: 'Actual volume: 100 Liters / bag',
        expansionLimit: '100 Lít / bao',
        expansionLimitEn: '100 Liters / bag',
        ph: '6.1',
        certifications: ['ISO 9001:2015', 'OMRI Listed'],
        inspector: 'KS. Phạm Quỳnh Anh (QA/QC)',
        status: 'ĐẠT CHUẨN XUẤT XƯỞNG',
        statusEn: 'PASSED — RELEASED'
      }
    ],

    initialOrders: [
      {
        id: 'MCC-2026-0892',
        createdAt: '07/12/2026 14:20',
        customerName: 'Vườn Lan Nam Phát Bình Dương',
        phone: '0918 452 789',
        address: 'Khu Nông nghiệp Công nghệ cao, Bàu Bàng, Bình Dương',
        items: [
          {
            productId: 'block-lowec',
            name: 'Khối nén 5kg Washed Low EC',
            size: '20-30mm',
            sizeLabel: '20–30mm',
            price: 40000,
            qty: 150,
            unit: 'khối 5kg'
          }
        ],
        subtotal: 6000000,
        discount: 300000,
        total: 5700000,
        paymentMode: 'deposit30',
        paidAmount: 1710000,
        status: 'paid_pending_dispatch',
        paymentConfirmedAt: '07/12/2026 14:25',
        dispatchedAt: null
      },
      {
        id: 'MCC-2026-0891',
        createdAt: '05/12/2026 09:15',
        customerName: 'Nông Trại Nhà Kính Đà Lạt Xanh',
        phone: '0903 778 214',
        address: 'Xã Xuân Thọ, TP. Đà Lạt, Tỉnh Lâm Đồng',
        items: [
          {
            productId: 'pallet-200',
            name: 'Pallet sỉ 200 khối 5kg Low EC',
            size: '15-25mm',
            sizeLabel: '15–25mm',
            price: 8000000,
            qty: 2,
            unit: 'pallet (200 khối)'
          },
          {
            productId: 'block-cabuf',
            name: 'Khối nén 5kg Ca-Buffered cao cấp',
            size: '8-15mm',
            sizeLabel: '8–15mm',
            price: 49000,
            qty: 200,
            unit: 'khối 5kg'
          }
        ],
        subtotal: 25800000,
        discount: 1290000,
        total: 24510000,
        paymentMode: 'full100',
        paidAmount: 24510000,
        status: 'dispatched',
        paymentConfirmedAt: '05/12/2026 09:20',
        dispatchedAt: '05/12/2026 11:05'
      }
    ],

    departments: [
      {
        icon: 'briefcase',
        name: 'Phòng Kinh doanh & Xuất khẩu',
        nameEn: 'Sales & Export Department',
        lead: 'Bà Võ Minh Thư — Trưởng phòng Kinh doanh',
        leadEn: 'Ms. Vo Minh Thu — Sales Manager',
        email: 'sales@mekongcoco.vn',
        phone: '(+84) 908 661 204',
        scope: 'Báo giá đơn sỉ đại lý, hợp đồng cung ứng trang trại định kỳ, đơn xuất khẩu container 20ft/40HC (FOB/CIF) và gia công bao bì OEM.',
        scopeEn: 'Wholesale quotations, recurring greenhouse supply contracts, 20ft/40HC FOB/CIF container exports, and private-label OEM packaging.'
      },
      {
        icon: 'receipt',
        name: 'Bộ phận Kế toán & Xuất hóa đơn',
        nameEn: 'Accounting & Invoicing Desk',
        lead: 'Ông Đặng Quốc Huy — Kế toán trưởng',
        leadEn: 'Mr. Dang Quoc Huy — Chief Accountant',
        email: 'accounting@mekongcoco.vn',
        phone: '(+84) 909 542 118',
        scope: 'Đối soát thanh toán chuyển khoản VietQR và chứng từ xuất khẩu, phát hành hóa đơn VAT điện tử, theo dõi công nợ khách hàng B2B.',
        scopeEn: 'VietQR & export payment reconciliation, e-VAT invoicing, and B2B distributor accounts receivable.'
      },
      {
        icon: 'truck',
        name: 'Phòng Thu mua & Logistics',
        nameEn: 'Procurement & Logistics',
        lead: 'Ông Huỳnh Tấn Phát — Trưởng phòng Chuỗi cung ứng',
        leadEn: 'Mr. Huynh Tan Phat — Supply Chain Manager',
        email: 'logistics@mekongcoco.vn',
        phone: '(+84) 913 884 520',
        scope: 'Thu mua vỏ dừa nguyên liệu tại Bến Tre, điều phối xuất nhập kho Giao Long, thủ tục kiểm dịch thực vật và kéo container về cảng Cát Lái.',
        scopeEn: 'Ben Tre raw husk sourcing, Giao Long warehouse dispatch, phytosanitary clearance, and container trucking to Cat Lai Port.'
      }
    ]
  };
})();

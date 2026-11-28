/* ==========================================================================
   SHOP. LETS GAME NOW — Authentic Website Data
   Categories, Products & Bundles aligned directly with shop.letsgamenow.com
   ========================================================================== */

// Real categories directly from shop.letsgamenow.com
export const CATEGORIES = [
  {
    id: 'gpus',
    name: 'Graphics Cards',
    shortName: 'GPUs',
    count: 111,
    tagline: 'RTX 50 Series, 30 Series & High-FPS GPUs',
    accent: 'cyan',
    featured: true,
    span: 'wide',
    image: 'https://shop.letsgamenow.com/cdn/shop/files/product_1737081391df0edd81daeead5bd52c24e71abeae13.webp?v=1786949368&width=600'
  },
  {
    id: 'processors',
    name: 'Processors',
    shortName: 'Processors',
    count: 37,
    tagline: 'Intel Core 12th/14th Gen & AMD Ryzen AM5',
    accent: 'cyan',
    featured: true,
    span: 'wide',
    image: './public/images/cpu-ryzen5.jpg'
  },
  {
    id: 'rams',
    name: 'RAMs',
    shortName: 'RAMs',
    count: 75,
    tagline: 'Corsair, Kingston FURY & G.Skill DDR4/DDR5',
    accent: 'cyan',
    featured: true,
    span: 'compact',
    image: './public/images/ram-ddr5.jpg'
  },
  {
    id: 'ssds',
    name: 'SSDs',
    shortName: 'SSDs',
    count: 36,
    tagline: 'PCIe Gen 4.0 NVMe & PS5-Ready Storage',
    accent: 'cyan',
    featured: true,
    span: 'compact',
    image: 'https://shop.letsgamenow.com/cdn/shop/files/sandisk-optimus-gx-pro-ps5-ssd.jpg?v=1794820291&width=600'
  },
  {
    id: 'monitors',
    name: 'Monitors',
    shortName: 'Monitors',
    count: 56,
    tagline: 'LG UltraGear & AOC Fast IPS Displays',
    accent: 'cyan',
    featured: true,
    span: 'compact',
    image: './public/images/monitor-ultragear.jpg'
  },
  {
    id: 'laptops',
    name: 'Laptops',
    shortName: 'Laptops',
    count: 54,
    tagline: 'Gaming & Pro DDR5 Laptops',
    accent: 'red',
    featured: true,
    span: 'compact',
    image: './public/images/laptop-pro.jpg'
  },
  {
    id: 'motherboards',
    name: 'Motherboards',
    shortName: 'Motherboards',
    count: 68,
    tagline: 'MSI AM4 & AM5 DDR5 WiFi Motherboards',
    accent: 'cyan',
    featured: false,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600'
  },
  {
    id: 'keyboards',
    name: 'Keyboards',
    shortName: 'Keyboards',
    count: 21,
    tagline: 'AULA F75 & Logitech LIGHTSPEED Mechanical',
    accent: 'cyan',
    featured: false,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/LLL.webp?v=1787211637&width=600'
  },
  {
    id: 'smps',
    name: 'SMPS',
    shortName: 'SMPS',
    count: 44,
    tagline: 'ATX 3.1 80+ Bronze & Gold Power Supplies',
    accent: 'cyan',
    featured: false,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600'
  },
  {
    id: 'consoles',
    name: 'Consoles',
    shortName: 'Consoles',
    count: 2,
    tagline: 'Sony PlayStation 5 Digital & Disc Editions',
    accent: 'red',
    featured: false,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/ps5-digital-edition-box-black-background.webp?v=1794820658&width=600'
  },
  {
    id: 'gaming-chairs',
    name: 'Gaming Chairs',
    shortName: 'Gaming Chairs',
    count: 1,
    tagline: 'CellBell ISGL Transformer Series Ergonomic Seating',
    accent: 'red',
    featured: false,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.17PM.jpg?v=1790797454&width=600'
  }
];

export const MEGA_MENU_GROUPS = [
  {
    title: 'Core PC Components',
    items: [
      { label: 'Graphics Cards (GPUs)', count: 111, category: 'gpus', badge: 'RTX 50' },
      { label: 'Processors', count: 37, category: 'processors' },
      { label: 'Motherboards', count: 68, category: 'motherboards' },
      { label: 'SMPS (Power Supplies)', count: 44, category: 'smps' }
    ]
  },
  {
    title: 'Memory, Storage & Displays',
    items: [
      { label: 'RAMs (DDR4 & DDR5)', count: 75, category: 'rams' },
      { label: 'SSDs (NVMe PCIe 4.0)', count: 36, category: 'ssds' },
      { label: 'Monitors', count: 56, category: 'monitors', badge: 'Fast IPS' },
      { label: 'Laptops', count: 54, category: 'laptops' }
    ]
  },
  {
    title: 'Consoles & Peripherals',
    items: [
      { label: 'Consoles (PS5)', count: 2, category: 'consoles', badge: 'Bundle' },
      { label: 'ISGL Gaming Chair', count: null, href: './chair.html', badge: 'ISGL' },
      { label: 'Keyboards', count: 21, category: 'keyboards' },
      { label: 'Browse Full Catalog', count: null, href: './catalog.html', badge: 'All' },
      { label: 'Shop Refurbished (Re-Buy) ↗', count: null, external: 'https://re-buy.in/' }
    ]
  }
];

export const PRODUCTS = [
  {
    id: 'msi-rtx-5090',
    name: 'MSI RTX 5090 Gaming Trio OC 32GB GDDR7 Graphics Card',
    brand: 'MSI',
    category: 'gpus',
    categoryLabel: 'Graphics Cards',
    price: 965500,
    mrp: 999990,
    inStock: true,
    badge: 'Flagship',
    badgeType: 'cyan',
    tags: ['featured', 'new'],
    specs: ['32GB GDDR7', 'DLSS 4', 'Tri Frozr 4'],
    warranty: '3 Years Official MSI India Warranty',
    rating: 5.0,
    reviews: 9,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/product_1737081391df0edd81daeead5bd52c24e71abeae13.webp?v=1786949368&width=600',
    summary: 'Uncompromised 4K/8K ray-tracing powerhouse built with MSI Tri Frozr 4 thermal architecture and 32GB next-gen GDDR7 memory.'
  },
  {
    id: 'zotac-rtx-5060-white',
    name: 'ZOTAC Gaming GeForce RTX 5060 8GB Twin Edge OC White',
    brand: 'ZOTAC',
    category: 'gpus',
    categoryLabel: 'Graphics Cards',
    price: 63500,
    mrp: 68990,
    inStock: true,
    badge: 'Hot Drop',
    badgeType: 'red',
    tags: ['featured', 'popular', 'new'],
    specs: ['8GB GDDR7', 'IceStorm 2.0', 'White Edition'],
    warranty: '3+2 Years ZOTAC India Extended Warranty',
    rating: 4.9,
    reviews: 24,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/ZT-B50600Q-10M_-image01_0.jpg?v=1794299663&width=600',
    summary: 'Compact dual-fan factory-overclocked white GPU engineered for high-FPS 1080p & 1440p competitive setups.'
  },
  {
    id: 'ps5-digital-1tb',
    name: 'Sony PlayStation 5 Console – 1TB Digital Edition',
    brand: 'Sony',
    category: 'consoles',
    categoryLabel: 'Consoles',
    price: 64999,
    mrp: 69990,
    inStock: true,
    badge: 'GTA VI Ready',
    badgeType: 'red',
    tags: ['featured', 'best-offer', 'best-seller'],
    specs: ['1TB Ultra SSD', '4K 120Hz', 'DualSense Included'],
    warranty: '1 Year Official Sony India Warranty',
    rating: 4.9,
    reviews: 63,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/ps5-digital-edition-box-black-background.webp?v=1794820658&width=600',
    summary: 'Lightning-fast loading with an ultra-high-speed 1TB SSD, haptic feedback, adaptive triggers, and 3D Audio.'
  },
  {
    id: 'sandisk-optimus-gx-pro',
    name: 'SanDisk Optimus GX PRO 850P NVMe SSD PCIe Gen 4.0 (PS5 Ready)',
    brand: 'SanDisk',
    category: 'ssds',
    categoryLabel: 'SSDs',
    price: 38200,
    mrp: 42500,
    inStock: true,
    badge: 'PS5 Certified',
    badgeType: 'cyan',
    tags: ['featured', 'best-seller'],
    specs: ['PCIe Gen 4.0', 'Integrated Heatsink', 'Up to 7300MB/s'],
    warranty: '5 Years Official SanDisk Warranty',
    rating: 4.8,
    reviews: 18,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/sandisk-optimus-gx-pro-ps5-ssd.jpg?v=1794820291&width=600',
    summary: 'Officially licensed high-speed NVMe expansion SSD with custom heatsink for zero-throttle PC and PS5 gaming.'
  },
  {
    id: 'aula-f75-keyboard',
    name: 'AULA F75 75% Side-Engraved Tri-Mode Wireless Mechanical Keyboard',
    brand: 'AULA',
    category: 'keyboards',
    categoryLabel: 'Keyboards',
    price: 6999,
    mrp: 8499,
    inStock: true,
    badge: 'Fan Favorite',
    badgeType: 'cyan',
    tags: ['featured', 'popular', 'best-seller'],
    specs: ['75% Gasket Mount', 'Tri-Mode 2.4G/BT/USB', 'Hot-Swappable'],
    warranty: '1 Year Official Brand Warranty',
    rating: 4.9,
    reviews: 47,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/LLL.webp?v=1787211637&width=600',
    summary: 'Thocky gasket-mounted 80-key mechanical keyboard with rotary media knob, side-printed shine-through PBT keycaps, and ultra-low latency.'
  },
  {
    id: 'logitech-g515-tkl',
    name: 'Logitech G515 LIGHTSPEED TKL Wireless Low-Profile Keyboard',
    brand: 'Logitech',
    category: 'keyboards',
    categoryLabel: 'Keyboards',
    price: 8912,
    mrp: 11995,
    inStock: true,
    badge: '26% Off',
    badgeType: 'red',
    tags: ['featured', 'best-offer'],
    specs: ['LIGHTSPEED Wireless', 'Low-Profile GL', 'Double-Shot PBT'],
    warranty: '2 Years Official Logitech India Warranty',
    rating: 4.8,
    reviews: 31,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/g515.webp?v=1787118425&width=600',
    summary: 'Ultra-slim 22mm tournament TKL frame with pro-grade LIGHTSPEED wireless and acoustic dampening foam.'
  },
  {
    id: 'intel-i5-12400f',
    name: 'Intel Core i5-12400F 12th Gen 6-Core Desktop Processor (Up to 4.4GHz)',
    brand: 'Intel',
    category: 'processors',
    categoryLabel: 'Processors',
    price: 15200,
    mrp: 17990,
    inStock: true,
    badge: 'Value King',
    badgeType: 'cyan',
    tags: ['featured', 'popular', 'best-seller'],
    specs: ['6 Cores / 12 Threads', 'LGA1700', '18MB L3 Cache'],
    warranty: '3 Years Official Intel India Warranty',
    rating: 4.9,
    reviews: 54,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/51D_aC--oXL._SX679__1_1920x_f3c5a9b7-78c7-4d7a-9fbe-f3f7db03b173.webp?v=1787564877&width=600',
    summary: 'The go-to mid-range esports gaming processor delivering high single-core frame rates with cool 65W TDP efficiency.'
  },
  {
    id: 'corsair-vengeance-16gb',
    name: 'Corsair Vengeance LPX 16GB (1×16GB) 3200MHz CL16 DDR4 RAM',
    brand: 'Corsair',
    category: 'rams',
    categoryLabel: 'RAMs',
    price: 13999,
    mrp: 15800,
    inStock: true,
    badge: 'In Stock',
    badgeType: 'cyan',
    tags: ['popular'],
    specs: ['16GB DDR4', '3200MHz CL16', 'Aluminum Spreader'],
    warranty: 'Limited Lifetime Corsair Warranty',
    rating: 4.8,
    reviews: 39,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/vengeance-lpx-16gb-ddr4-ram-image-1_fc5a006f-0aa7-4a0a-a65f-beb616f88307.webp?v=1794299566&width=600',
    summary: 'Low-profile hand-sorted memory chips built for reliable XMP 2.0 overclocking and tight clearance builds.'
  },
  {
    id: 'msi-b550m-pro-vdh',
    name: 'MSI B550M PRO-VDH WiFi AMD AM4 Micro-ATX Motherboard',
    brand: 'MSI',
    category: 'motherboards',
    categoryLabel: 'Motherboards',
    price: 10850,
    mrp: 12990,
    inStock: true,
    badge: 'Best Seller',
    badgeType: 'cyan',
    tags: ['featured', 'popular', 'best-seller'],
    specs: ['AM4 Socket', 'Built-in Wi-Fi', 'PCIe 4.0 M.2'],
    warranty: '3 Years Official MSI India Warranty',
    rating: 4.8,
    reviews: 41,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600',
    summary: 'Rock-solid VRMs, Core Boost, M.2 Shield Frozr, and integrated Wi-Fi for clean compact Ryzen gaming builds.'
  },
  {
    id: 'cellbell-transformer-chair',
    name: 'CELL BELL ISGL Transformer Series Ergonomic Gaming Chair',
    brand: 'CellBell',
    category: 'gaming-chairs',
    categoryLabel: 'Gaming Chairs',
    price: 11999,
    mrp: 15999,
    inStock: true,
    badge: 'Free w/ PS5',
    badgeType: 'red',
    tags: ['featured', 'new', 'best-offer'],
    specs: ['180° Recline', 'Lumbar & Neck Pillows', 'Heavy-Duty Base'],
    warranty: '1 Year Official Brand Warranty',
    rating: 4.7,
    reviews: 28,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.17PM.jpg?v=1790797454&width=600',
    summary: 'Tournament-grade posture support with adjustable armrests and high-density molded foam for marathon sessions.'
  },
  {
    id: 'amd-ryzen-5-7600x',
    name: 'AMD Ryzen 5 7600X 6-Core Up to 5.3GHz AM5 Desktop Processor',
    brand: 'AMD',
    category: 'processors',
    categoryLabel: 'Processors',
    price: 17500,
    mrp: 21490,
    inStock: true,
    badge: 'AM5 Leader',
    badgeType: 'cyan',
    tags: ['featured', 'popular', 'best-seller', 'best-offer'],
    specs: ['6 Cores / 12 Threads', '5.3GHz Boost', 'Zen 4 AM5'],
    warranty: '3 Years Official AMD India Warranty',
    rating: 4.9,
    reviews: 52,
    image: './public/images/cpu-ryzen5.jpg',
    summary: 'Next-gen Zen 4 architecture delivering blistering esports frame rates on the future-ready DDR5 AM5 platform.'
  },
  {
    id: 'corsair-vengeance-32gb-ddr5',
    name: 'Corsair Vengeance 32GB (1×32GB) DDR5 5600MHz Desktop Memory',
    brand: 'Corsair',
    category: 'rams',
    categoryLabel: 'RAMs',
    price: 54425,
    mrp: 58990,
    inStock: true,
    badge: 'AM5 Ready',
    badgeType: 'cyan',
    tags: ['featured', 'new', 'popular'],
    specs: ['32GB DDR5', '5600MHz', 'Onboard Voltage Reg'],
    warranty: 'Limited Lifetime Corsair Warranty',
    rating: 4.9,
    reviews: 19,
    image: './public/images/ram-ddr5.jpg',
    summary: 'High-bandwidth DDR5 memory engineered for AMD AM5 & Intel 14th Gen platforms with solid aluminum heatspreaders.'
  },
  {
    id: 'lg-ultragear-24',
    name: 'LG UltraGear 24G411A-B 24-Inch Full HD Fast IPS Gaming Monitor',
    brand: 'LG',
    category: 'monitors',
    categoryLabel: 'Monitors',
    price: 8550,
    mrp: 11999,
    inStock: true,
    badge: '29% Off',
    badgeType: 'red',
    tags: ['featured', 'best-seller', 'best-offer'],
    specs: ['24" IPS FHD', '1ms MBR', 'FreeSync Ready'],
    warranty: '3 Years Official LG India Warranty',
    rating: 4.8,
    reviews: 36,
    image: './public/images/monitor-ultragear.jpg',
    summary: 'Ultra-responsive 24-inch tournament-size display with vivid sRGB color accuracy and virtually borderless framing.'
  },
  {
    id: 'msi-b650m-gaming-wifi',
    name: 'MSI B650M Gaming WiFi AMD AM5 DDR5 Micro-ATX Motherboard',
    brand: 'MSI',
    category: 'motherboards',
    categoryLabel: 'Motherboards',
    price: 11450,
    mrp: 14200,
    inStock: true,
    badge: 'AM5 DDR5',
    badgeType: 'cyan',
    tags: ['popular', 'new'],
    specs: ['AM5 Socket', 'DDR5 Support', 'Wi-Fi 6E + 2.5G LAN'],
    warranty: '3 Years Official MSI India Warranty',
    rating: 4.9,
    reviews: 27,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600',
    summary: 'Modern AM5 motherboard built for Ryzen 7000/9000 CPUs with DDR5 boost, extended heatsinks, and Wi-Fi 6E.'
  },
  {
    id: 'intel-i5-14400f',
    name: 'Intel Core i5-14400F 14th Gen 10-Core Up to 4.7GHz Processor',
    brand: 'Intel',
    category: 'processors',
    categoryLabel: 'Processors',
    price: 17050,
    mrp: 20499,
    inStock: true,
    badge: '14th Gen',
    badgeType: 'cyan',
    tags: ['popular', 'best-seller'],
    specs: ['10 Cores / 16 Threads', '4.7GHz Turbo', 'LGA1700'],
    warranty: '3 Years Official Intel India Warranty',
    rating: 4.8,
    reviews: 33,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/51D_aC--oXL._SX679__1_1920x_f3c5a9b7-78c7-4d7a-9fbe-f3f7db03b173.webp?v=1787564877&width=600',
    summary: 'Hybrid 10-core performance architecture combining 6 P-cores and 4 E-cores for smooth gaming and background streaming.'
  },
  {
    id: 'intel-i7-14700k',
    name: 'Intel Core i7-14700K 14th Gen 20-Core Unlocked Desktop Processor',
    brand: 'Intel',
    category: 'processors',
    categoryLabel: 'Processors',
    price: 45600,
    mrp: 51990,
    inStock: true,
    badge: '20-Core Beast',
    badgeType: 'cyan',
    tags: ['popular'],
    specs: ['20 Cores / 28 Threads', '5.6GHz Boost', 'Unlocked K-Series'],
    warranty: '3 Years Official Intel India Warranty',
    rating: 4.9,
    reviews: 21,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/51D_aC--oXL._SX679__1_1920x_f3c5a9b7-78c7-4d7a-9fbe-f3f7db03b173.webp?v=1787564877&width=600',
    summary: 'Creator and pro-gamer flagship CPU with 20 cores for heavy streaming, 4K editing, and unlocked overclocking.'
  },
  {
    id: 'colorful-rtx-3060-12gb',
    name: 'Colorful GeForce RTX 3060 NB Duo 12GB GDDR6 V2-V Graphics Card',
    brand: 'Colorful',
    category: 'gpus',
    categoryLabel: 'Graphics Cards',
    price: 59999,
    mrp: 64990,
    inStock: true,
    badge: '12GB VRAM',
    badgeType: 'cyan',
    tags: ['new'],
    specs: ['12GB GDDR6', 'Dual Fan Battle AX', 'Ray Tracing'],
    warranty: '3 Years Official Brand Warranty',
    rating: 4.7,
    reviews: 16,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/product_1737081391df0edd81daeead5bd52c24e71abeae13.webp?v=1786949368&width=600',
    summary: 'Generous 12GB GDDR6 frame buffer for texture-heavy modern AAA gaming and local AI/3D rendering workflows.'
  },
  {
    id: 'inno3d-rtx-3050-8gb',
    name: 'INNO3D GeForce RTX 3050 8GB Twin X2 Graphics Card',
    brand: 'INNO3D',
    category: 'gpus',
    categoryLabel: 'Graphics Cards',
    price: 40000,
    mrp: 44500,
    inStock: true,
    badge: '1080p Ready',
    badgeType: 'cyan',
    tags: ['popular'],
    specs: ['8GB GDDR6', 'Twin X2 Cooling', 'DLSS'],
    warranty: '3 Years Official INNO3D India Warranty',
    rating: 4.6,
    reviews: 19,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/ZT-B50600Q-10M_-image01_0.jpg?v=1794299663&width=600',
    summary: 'Accessible GeForce RTX entry card delivering DLSS upscaling and crisp 1080p performance in compact cases.'
  },
  {
    id: 'kingston-fury-32gb-ddr5',
    name: 'Kingston FURY Beast 32GB (1×32GB) DDR5 5200MHz Desktop RAM',
    brand: 'Kingston',
    category: 'rams',
    categoryLabel: 'RAMs',
    price: 60560,
    mrp: 65990,
    inStock: true,
    badge: 'XMP 3.0',
    badgeType: 'cyan',
    tags: ['new'],
    specs: ['32GB DDR5', '5200MHz', 'Intel XMP 3.0'],
    warranty: 'Limited Lifetime Kingston India Warranty',
    rating: 4.8,
    reviews: 14,
    image: './public/images/ram-ddr5.jpg',
    summary: 'On-die ECC stability and plug-and-play DDR5 speed engineered for next-generation gaming rigs.'
  },
  {
    id: 'wd-black-sn7100-1tb',
    name: 'Western Digital WD_BLACK SN7100 1TB NVMe PCIe Gen 4.0 SSD',
    brand: 'Western Digital',
    category: 'ssds',
    categoryLabel: 'SSDs',
    price: 18260,
    mrp: 21500,
    inStock: true,
    badge: '7250 MB/s',
    badgeType: 'cyan',
    tags: ['popular', 'best-seller'],
    specs: ['1TB NVMe M.2', 'PCIe Gen 4.0', 'Up to 7250MB/s'],
    warranty: '5 Years Official WD India Warranty',
    rating: 4.9,
    reviews: 44,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/sandisk-optimus-gx-pro-ps5-ssd.jpg?v=1794820291&width=600',
    summary: 'Built for laptops and gaming desktops demanding ultra-fast level loads and power-efficient TLC NAND endurance.'
  },
  {
    id: 'aoc-25g42e-monitor',
    name: 'AOC 25G42E 24.5-Inch Full HD Fast IPS Esports Gaming Monitor',
    brand: 'AOC',
    category: 'monitors',
    categoryLabel: 'Monitors',
    price: 9850,
    mrp: 13490,
    inStock: true,
    badge: '27% Off',
    badgeType: 'red',
    tags: ['best-offer'],
    specs: ['24.5" Fast IPS', '180Hz Refresh', '0.5ms MPRT'],
    warranty: '3 Years Official AOC India Warranty',
    rating: 4.8,
    reviews: 22,
    image: './public/images/monitor-ultragear.jpg',
    summary: 'Tournament-standard 24.5-inch fast IPS screen delivering razor-sharp 180Hz motion clarity for tactical FPS titles.'
  },
  {
    id: 'dell-pro-15-laptop',
    name: 'Dell Pro 15 (2026) 15.6-Inch DDR5 5600MHz Laptop (14th Gen)',
    brand: 'Dell',
    category: 'laptops',
    categoryLabel: 'Laptops',
    price: 65990,
    mrp: 74990,
    inStock: true,
    badge: '12% Off',
    badgeType: 'red',
    tags: ['best-offer', 'new'],
    specs: ['15.6" FHD', 'DDR5 5600MHz', '512GB NVMe'],
    warranty: '1 Year Official Dell India Onsite Warranty',
    rating: 4.7,
    reviews: 15,
    image: './public/images/laptop-pro.jpg',
    summary: 'Portable everyday work-and-play laptop powered by 14th Gen architecture and speedy DDR5 memory.'
  },
  {
    id: 'cooler-master-mwe-650',
    name: 'Cooler Master MWE Bronze 650 V3 ATX 3.1 80 Plus Bronze SMPS',
    brand: 'Cooler Master',
    category: 'smps',
    categoryLabel: 'SMPS',
    price: 5300,
    mrp: 6499,
    inStock: true,
    badge: 'ATX 3.1',
    badgeType: 'cyan',
    tags: ['best-seller'],
    specs: ['650W 80+ Bronze', 'ATX 3.1 Ready', '120mm HDB Fan'],
    warranty: '5 Years Official Cooler Master Warranty',
    rating: 4.8,
    reviews: 38,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600',
    summary: 'Reliable DC-to-DC power delivery with ATX 3.1 transient spike handling and quiet hydro-dynamic fan cooling.'
  },
  {
    id: 'ps5-disc-1tb',
    name: 'Sony PlayStation 5 Console – 1TB Disc Edition',
    brand: 'Sony',
    category: 'consoles',
    categoryLabel: 'Consoles',
    price: 69999,
    mrp: 74990,
    inStock: false,
    badge: 'Restocking Soon',
    badgeType: 'muted',
    tags: ['best-offer'],
    specs: ['1TB SSD', '4K UHD Blu-ray', 'DualSense'],
    warranty: '1 Year Official Sony India Warranty',
    rating: 4.9,
    reviews: 82,
    image: 'https://shop.letsgamenow.com/cdn/shop/files/sony-playstation-5-1tb-retail-box.webp?v=1794820596&width=600',
    summary: 'Full disc-drive PS5 console with backward compatibility for physical PS4 & PS5 titles. Sign up for restock alert.'
  }
];

export const RIG_TIERS = [
  {
    id: 'esports-1080p',
    label: '1080p Esports Core',
    fpsBadge: '240+ FPS · Valorant / CS2',
    subtitle: 'High-value competitive rig engineered for crisp 1080p tournament play without overspending.',
    productIds: ['intel-i5-12400f', 'msi-b550m-pro-vdh', 'corsair-vengeance-16gb', 'aula-f75-keyboard', 'lg-ultragear-24'],
    highlights: ['Sub-1ms display & tri-mode mechanical input', 'Auto-qualifies for ₹500 instant checkout off']
  },
  {
    id: 'quadhd-1440p',
    label: '1440p Ultra RTX',
    fpsBadge: '165+ FPS · AAA & Ray Tracing',
    subtitle: 'Built around the ZOTAC RTX 5060 White OC, Zen 4 AM5 processing, and high-clock 32GB DDR5 memory.',
    productIds: ['zotac-rtx-5060-white', 'amd-ryzen-5-7600x', 'corsair-vengeance-32gb-ddr5', 'logitech-g515-tkl'],
    highlights: ['AM5 + 32GB DDR5 matched compatibility', 'Auto-qualifies for ₹1,000 instant checkout off']
  },
  {
    id: 'console-lounge',
    label: 'PS5 + Pro Battle Station',
    fpsBadge: '4K 120Hz · GTA VI Ready',
    subtitle: 'Instant plug-and-play next-gen console setup paired with official NVMe expansion and ergonomic seating.',
    productIds: ['ps5-digital-1tb', 'sandisk-optimus-gx-pro', 'cellbell-transformer-chair'],
    highlights: ['PCIe Gen 4 PS5-certified expansion included', 'Auto-qualifies for ₹1,000 instant checkout off']
  },
  {
    id: 'flagship-4k',
    label: '4K Flagship RTX 5090',
    fpsBadge: 'Unrestricted 4K Ultra · 32GB GDDR7',
    subtitle: 'Zero-compromise studio & esports flagship anchored by the MSI RTX 5090 Gaming Trio OC.',
    productIds: ['msi-rtx-5090', 'amd-ryzen-5-7600x', 'sandisk-optimus-gx-pro', 'logitech-g515-tkl'],
    highlights: ['Factory-sealed 32GB GDDR7 flagship silicon', 'Priority insured damage-proof courier dispatch']
  }
];

export const BRANDS = [
  {
    name: 'MSI',
    filterBrand: 'MSI',
    tagline: 'GPUs & Boards',
    svg: `<svg viewBox="0 0 88 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 4L28 8V19C28 26 22.5 30.5 16 33C9.5 30.5 4 26 4 19V8L16 4Z" fill="#E11D48" fill-opacity="0.16" stroke="#E11D48" stroke-width="2"/>
      <path d="M11 21L13.5 13L16 17.5L18.5 13L21 21" stroke="#E11D48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="36" y="25" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="22" font-style="italic" letter-spacing="1">MSI</text>
    </svg>`
  },
  {
    name: 'ZOTAC',
    filterBrand: 'ZOTAC',
    tagline: 'GeForce RTX',
    svg: `<svg viewBox="0 0 98 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="15,4 26,10 26,26 15,32 4,26 4,10" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="2"/>
      <path d="M10 13H20L10 23H20" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="32" y="24" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="18.5" letter-spacing="1.4">ZOTAC</text>
    </svg>`
  },
  {
    name: 'CORSAIR',
    filterBrand: 'Corsair',
    tagline: 'DDR4 & DDR5',
    svg: `<svg viewBox="0 0 108 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 27C10 20 11 13 9 7C14 10 16 17 13 27H7Z" fill="#FACC15"/>
      <path d="M14.5 27C18 19 19 11 16.5 4C22 8 24.5 16 21 27H14.5Z" fill="currentColor"/>
      <path d="M22.5 27C25 21 25.5 15 24 10C28 13 29.5 19 27 27H22.5Z" fill="#FACC15"/>
      <text x="34" y="24" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="17" letter-spacing="1.2">CORSAIR</text>
    </svg>`
  },
  {
    name: 'KINGSTON',
    filterBrand: 'Kingston',
    tagline: 'FURY DDR5',
    svg: `<svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="5" width="24" height="26" rx="5" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="1.8"/>
      <path d="M12 11H19L22 15V22L18 26H11V21L14 19L11 16V11Z" fill="#DC2626"/>
      <circle cx="17.5" cy="15.5" r="1.2" fill="#FFFFFF"/>
      <text x="34" y="24" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="16" letter-spacing="0.8">KINGSTON</text>
    </svg>`
  },
  {
    name: 'INTEL',
    filterBrand: 'Intel',
    tagline: 'Core 14th Gen',
    svg: `<svg viewBox="0 0 92 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="7" width="22" height="22" rx="5" fill="rgba(0,113,197,0.16)" stroke="#0071C5" stroke-width="2"/>
      <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#0071C5"/>
      <rect x="36" y="11" width="3.5" height="3.5" fill="#00A4E4"/>
      <text x="35" y="25" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="19" letter-spacing="-0.4">intel</text>
    </svg>`
  },
  {
    name: 'AMD',
    filterBrand: 'AMD',
    tagline: 'Ryzen AM5',
    svg: `<svg viewBox="0 0 92 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 7H27V28L20.5 21.5V13.5H12.5L6 7Z" fill="#EF4444"/>
      <path d="M6 16.5L12.5 23V28H6V16.5Z" fill="currentColor"/>
      <path d="M12.5 28L18 22.5H12.5V28Z" fill="currentColor"/>
      <text x="34" y="25" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="22" letter-spacing="1.2">AMD</text>
    </svg>`
  },
  {
    name: 'LG ULTRAGEAR',
    filterBrand: 'LG',
    tagline: 'Esports Panels',
    svg: `<svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="17" cy="18" r="12" fill="#E11D48" fill-opacity="0.15" stroke="#E11D48" stroke-width="2"/>
      <path d="M17 11V21H22" stroke="#E11D48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="13.2" cy="14.5" r="1.4" fill="#E11D48"/>
      <text x="35" y="23.5" fill="currentColor" font-family="Rajdhani, sans-serif" font-weight="700" font-size="15.5" letter-spacing="0.6">UltraGear</text>
    </svg>`
  },
  {
    name: 'SANDISK',
    filterBrand: 'SanDisk',
    tagline: 'NVMe SSDs',
    svg: `<svg viewBox="0 0 106 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="8" width="22" height="20" rx="4" fill="#E11D48" fill-opacity="0.15" stroke="#E11D48" stroke-width="1.8"/>
      <path d="M11 14H21M11 18H19M11 22H16" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/>
      <text x="33" y="24" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="15.5" letter-spacing="-0.3">SanDisk</text>
    </svg>`
  },
  {
    name: 'LOGITECH G',
    filterBrand: 'Logitech',
    tagline: 'Keyboards',
    svg: `<svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M25 14.5C23.5 10.5 19.8 8 15.5 8C9.8 8 5.5 12.4 5.5 18C5.5 23.6 9.8 28 15.5 28C21 28 25 24 25 18.5H16" stroke="#00A8E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="32" y="23.5" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="14.5" letter-spacing="-0.2">logitech</text>
      <text x="95" y="23.5" fill="#00A8E8" font-family="Rajdhani, sans-serif" font-weight="700" font-size="17">G</text>
    </svg>`
  }
];

export const REVIEWS = [
  {
    name: 'Rohan Deshmukh',
    city: 'Bengaluru',
    product: 'ZOTAC RTX 5060 Twin Edge OC',
    rating: 5,
    title: 'Zero-stress GPU delivery & genuine seal',
    body: 'Bubble-wrapped inside a double-wall corrugated box with GST invoice right in the email. Checked serial on ZOTAC India for the 5-year warranty—100% legit.'
  },
  {
    name: 'Aarav Nair',
    city: 'Mumbai',
    product: 'AULA F75 Tri-Mode Keyboard',
    rating: 5,
    title: 'Best price in India, shipped same day',
    body: 'Ordered at 2 PM and had the Shiprocket tracking link by evening. Keyboard sounds incredible out of the box and saved ₹500 automatically on my cart.'
  },
  {
    name: 'Siddharth Verma',
    city: 'Delhi NCR',
    product: 'PS5 Digital + CellBell Chair',
    rating: 5,
    title: 'WhatsApp support actually replies fast',
    body: 'Had a question about EasyEMI and chair dispatch timing—their team replied on WhatsApp within 5 minutes and coordinated delivery smoothly.'
  },
  {
    name: 'Meera Kulkarni',
    city: 'Pune',
    product: 'MSI B550M + Intel i5 Upgrade',
    rating: 4,
    title: 'Clean packaging & authentic components',
    body: 'Everything arrived factory-sealed and intact. Would love even more white-themed PC cabinet options, otherwise a solid 10/10 experience.'
  }
];

export const FAQS = [
  {
    question: 'What customer support do you provide?',
    answer: 'Our dedicated hardware specialists are available Monday to Saturday, 10:00 AM – 7:00 PM IST via phone (+91-9123754208), WhatsApp, live site chat, and email. We assist with part compatibility checks, GST invoicing, order tracking, and warranty claims.'
  },
  {
    question: 'How do I cancel or modify an order?',
    answer: 'Orders can be cancelled or modified anytime before courier handoff (usually within 4–6 business hours of placing the order). Simply message our support team with your order ID on WhatsApp or call +91-9123754208 for instant processing and a full refund to your original payment method.'
  },
  {
    question: 'How does the official brand warranty work?',
    answer: 'Every product sold on Shop LetsGameNow is 100% brand-new, factory-sealed, and sourced through authorized Indian distributors. Your order includes a valid GST tax invoice that qualifies for direct manufacturer warranty across India (MSI, ZOTAC, Sony, Intel, AMD, Corsair, LG, and more).'
  },
  {
    question: 'What is your returns & transit-damage policy?',
    answer: 'All shipments are packed in multi-layer damage-proof protective boxes. In the rare event of transit damage or a Dead-on-Arrival (DOA) unit, record an unboxing video and notify us within 48 hours of delivery for a swift replacement or full refund.'
  },
  {
    question: 'How do the ₹500 and ₹1,000 instant checkout discounts apply?',
    answer: 'No coupon codes needed! Orders above ₹30,000 automatically unlock ₹500 instant off, and orders above ₹60,000 automatically unlock ₹1,000 instant off right inside your cart—stackable with free pan-India insured shipping.'
  }
];

/* ==========================================================================
   SIMPLIFIED AUTHENTIC BUNDLE DEALS
   - Built ONLY from real shop.letsgamenow.com products
   - Clean 1-step variant pills & exact included items (no extra unrelated items!)
   ========================================================================== */

export const BUNDLES = [
  {
    id: 'ps5-chair',
    category: 'consoles',
    categoryName: 'Console Bundles',
    badge: 'FREE CHAIR WORTH ₹11,999',
    badgeType: 'red',
    title: 'PS5 + GTA VI + Free CellBell Gaming Chair',
    subtitle: 'Official Shop LetsGameNow console combo: get a CellBell ISGL Transformer Series Gaming Chair (worth ₹11,999) included free with your PlayStation 5 1TB Console.',
    heroImage: './public/images/bundle-ps5.jpg',
    variantLabel: 'Choose PS5 Edition',
    variants: [
      {
        id: 'digital',
        label: '1TB Digital Edition',
        price: 64999,
        mrp: 81989,
        status: 'In Stock · Ships in 24h',
        included: [
          {
            role: 'Console',
            name: 'Sony PlayStation 5 – 1TB Digital Edition',
            note: 'Factory-sealed Indian unit · 1× DualSense · 1 Yr Sony Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/ps5-digital-edition-box-black-background.webp?v=1794820658&width=600'
          },
          {
            role: 'Free Bonus (₹11,999 Value)',
            name: 'CellBell ISGL Transformer Gaming Chair',
            note: '180° recline · Lumbar & neck pillows · Included FREE',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.17PM.jpg?v=1790797454&width=600'
          }
        ],
        specs: [
          ['Console CPU & GPU', '8-Core AMD Zen 2 (3.5GHz) · 10.28 TFLOPS RDNA 2 · 16GB GDDR6'],
          ['Storage & Drive', '1TB Custom NVMe SSD · All-Digital (No Optical Drive)'],
          ['Display Output', 'HDMI 2.1 · 4K up to 120Hz · VRR & HDR10 · Tempest 3D Audio'],
          ['Included Gaming Chair', 'CellBell ISGL Transformer · 180° Recline · Molded Foam · 120kg Load'],
          ['Warranty & Invoice', '1 Year Official Sony India + 1 Year CellBell · GST Invoice Included']
        ]
      },
      {
        id: 'disc',
        label: '1TB Disc Edition',
        price: 69999,
        mrp: 86989,
        status: 'Priority Batch · 4K Blu-ray',
        included: [
          {
            role: 'Console',
            name: 'Sony PlayStation 5 – 1TB Disc Edition',
            note: '4K UHD Blu-ray drive · 1× DualSense · 1 Yr Sony Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/sony-playstation-5-1tb-retail-box.webp?v=1794820596&width=600'
          },
          {
            role: 'Free Bonus (₹11,999 Value)',
            name: 'CellBell ISGL Transformer Gaming Chair',
            note: '180° recline · Lumbar & neck pillows · Included FREE',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/WhatsAppImage2026-09-30at6.47.17PM.jpg?v=1790797454&width=600'
          }
        ],
        specs: [
          ['Console CPU & GPU', '8-Core AMD Zen 2 (3.5GHz) · 10.28 TFLOPS RDNA 2 · 16GB GDDR6'],
          ['Storage & Drive', '1TB Custom NVMe SSD · Ultra HD 4K Blu-ray Disc Drive (PS4/PS5 Discs)'],
          ['Display Output', 'HDMI 2.1 · 4K up to 120Hz · VRR & HDR10 · Tempest 3D Audio'],
          ['Included Gaming Chair', 'CellBell ISGL Transformer · 180° Recline · Molded Foam · 120kg Load'],
          ['Warranty & Invoice', '1 Year Official Sony India + 1 Year CellBell · GST Invoice Included']
        ]
      }
    ]
  },
  {
    id: 'gpu-cpu-am5',
    category: 'pc-hardware',
    categoryName: 'PC Hardware Combos',
    badge: 'MATCHED AM5 CORE',
    badgeType: 'cyan',
    title: 'RTX GPU + Ryzen 5 7600X + MSI B650M WiFi Bundle',
    subtitle: 'Pre-matched 1440p PC upgrade core combining an RTX graphics card, AMD Ryzen 5 7600X processor, and MSI B650M Gaming WiFi DDR5 motherboard.',
    heroImage: './public/images/hero-rig.jpg',
    variantLabel: 'Choose Graphics Card',
    variants: [
      {
        id: 'rtx-5060',
        label: 'ZOTAC RTX 5060 White (8GB GDDR7)',
        price: 89950,
        mrp: 104680,
        status: 'In Stock · DLSS 4 Ready',
        included: [
          {
            role: 'Graphics Card',
            name: 'ZOTAC Gaming GeForce RTX 5060 8GB White OC',
            note: '8GB GDDR7 · IceStorm 2.0 · 3+2 Yr Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/ZT-B50600Q-10M_-image01_0.jpg?v=1794299663&width=600'
          },
          {
            role: 'Processor',
            name: 'AMD Ryzen 5 7600X (6C / 12T · 5.3GHz)',
            note: 'Zen 4 AM5 · 3 Yr AMD India Warranty',
            image: './public/images/cpu-ryzen5.jpg'
          },
          {
            role: 'Motherboard',
            name: 'MSI B650M Gaming WiFi DDR5 (AM5)',
            note: 'Wi-Fi 6E · 2.5G LAN · 3 Yr MSI India Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600'
          }
        ],
        specs: [
          ['Graphics Card', 'ZOTAC RTX 5060 Twin Edge OC White · 8GB GDDR7 · DLSS 4'],
          ['Processor', 'AMD Ryzen 5 7600X · 6 Cores / 12 Threads · Up to 5.3GHz Boost'],
          ['Motherboard', 'MSI B650M Gaming WiFi · AM5 Socket · DDR5 · PCIe 4.0 · Wi-Fi 6E'],
          ['Recommended Memory', 'Pairs with 32GB DDR5 (Corsair Vengeance or Kingston FURY)'],
          ['Warranty & Invoice', '3–5 Years Official Brand Warranty per component · GST Invoice']
        ]
      },
      {
        id: 'rtx-3060',
        label: 'Colorful RTX 3060 (12GB GDDR6)',
        price: 86450,
        mrp: 100680,
        status: 'In Stock · 12GB VRAM',
        included: [
          {
            role: 'Graphics Card',
            name: 'Colorful RTX 3060 NB Duo 12GB GDDR6',
            note: '12GB VRAM · Dual Fan · 3 Yr Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/product_1737081391df0edd81daeead5bd52c24e71abeae13.webp?v=1786949368&width=600'
          },
          {
            role: 'Processor',
            name: 'AMD Ryzen 5 7600X (6C / 12T · 5.3GHz)',
            note: 'Zen 4 AM5 · 3 Yr AMD India Warranty',
            image: './public/images/cpu-ryzen5.jpg'
          },
          {
            role: 'Motherboard',
            name: 'MSI B650M Gaming WiFi DDR5 (AM5)',
            note: 'Wi-Fi 6E · 2.5G LAN · 3 Yr MSI India Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/mb.webp?v=1788500765&width=600'
          }
        ],
        specs: [
          ['Graphics Card', 'Colorful GeForce RTX 3060 Battle AX Duo · 12GB GDDR6'],
          ['Processor', 'AMD Ryzen 5 7600X · 6 Cores / 12 Threads · Up to 5.3GHz Boost'],
          ['Motherboard', 'MSI B650M Gaming WiFi · AM5 Socket · DDR5 · PCIe 4.0 · Wi-Fi 6E'],
          ['Ideal Workload', '1080p/1440p AAA Gaming + 12GB VRAM 3D/Video Editing'],
          ['Warranty & Invoice', '3 Years Official Brand Warranty per component · GST Invoice']
        ]
      }
    ]
  },
  {
    id: 'monitor-keyboard',
    category: 'monitors-peripherals',
    categoryName: 'Monitors & Keyboards',
    badge: 'UP TO 29% OFF',
    badgeType: 'red',
    title: 'Fast IPS Monitor + Mechanical Keyboard Desk Combo',
    subtitle: 'Upgrade your desk display and mechanical input together with factory-sealed esports gear from LG, AOC, AULA, and Logitech.',
    heroImage: './public/images/esports-arena.jpg',
    variantLabel: 'Choose Desk Combo',
    variants: [
      {
        id: 'lg-aula',
        label: 'LG UltraGear 24" + AULA F75',
        price: 14949,
        mrp: 20498,
        status: 'In Stock · Best Value',
        included: [
          {
            role: 'Gaming Monitor',
            name: 'LG UltraGear 24G411A-B 24" IPS FHD',
            note: '1ms MBR · FreeSync · 3 Yr LG India Warranty',
            image: './public/images/monitor-ultragear.jpg'
          },
          {
            role: 'Mechanical Keyboard',
            name: 'AULA F75 75% Tri-Mode Gasket Keyboard',
            note: '2.4G / BT / USB-C · Hot-Swappable · Rotary Knob',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/LLL.webp?v=1787211637&width=600'
          }
        ],
        specs: [
          ['Monitor Panel', '24" Full HD (1920×1080) IPS · 1ms MBR · AMD FreeSync'],
          ['Keyboard Layout', '75% Compact (80 Keys) · Gasket Mounted · Side-Engraved PBT'],
          ['Connectivity', 'Tri-Mode Wireless (2.4GHz Dongle, Bluetooth 5.0, USB-C)'],
          ['Warranty & Invoice', '3 Yr LG India Monitor + 1 Yr Keyboard · GST Invoice']
        ]
      },
      {
        id: 'aoc-g515',
        label: 'AOC 180Hz 24.5" + Logitech G515 TKL',
        price: 18049,
        mrp: 25485,
        status: 'In Stock · Pro 180Hz',
        included: [
          {
            role: 'Gaming Monitor',
            name: 'AOC 25G42E 24.5" 180Hz Fast IPS',
            note: '180Hz · 0.5ms MPRT · 3 Yr AOC India Warranty',
            image: './public/images/monitor-ultragear.jpg'
          },
          {
            role: 'Mechanical Keyboard',
            name: 'Logitech G515 LIGHTSPEED Low-Profile TKL',
            note: '1ms LIGHTSPEED Wireless · 2 Yr Logitech India Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/g515.webp?v=1787118425&width=600'
          }
        ],
        specs: [
          ['Monitor Panel', '24.5" Fast IPS FHD · 180Hz Refresh Rate · 0.5ms MPRT'],
          ['Keyboard Layout', 'Slim 22mm TKL · Low-Profile GL Switches · Double-Shot PBT'],
          ['Connectivity', 'Pro-Grade 1ms LIGHTSPEED 2.4GHz + Bluetooth + USB-C'],
          ['Warranty & Invoice', '3 Yr AOC India Monitor + 2 Yr Logitech India · GST Invoice']
        ]
      }
    ]
  },
  {
    id: 'ram-ssd-boost',
    category: 'pc-hardware',
    categoryName: 'PC Hardware Combos',
    badge: 'DDR5 + GEN4 NVME',
    badgeType: 'cyan',
    title: '32GB DDR5 RAM + PCIe Gen 4.0 NVMe Speed Pack',
    subtitle: 'Eliminate stuttering and slow load screens with matched DDR5 memory and 7,250+ MB/s NVMe storage from Corsair, Kingston, WD_BLACK, and SanDisk.',
    heroImage: './public/images/hero-rig.jpg',
    variantLabel: 'Choose Storage Tier',
    variants: [
      {
        id: 'corsair-wd',
        label: 'Corsair 32GB DDR5 + WD_BLACK SN7100 1TB',
        price: 70990,
        mrp: 80490,
        status: 'In Stock · Saves ₹9,500',
        included: [
          {
            role: 'DDR5 RAM',
            name: 'Corsair Vengeance 32GB (1×32GB) DDR5 5600MHz',
            note: '5600MHz · Aluminum Spreader · Lifetime Warranty',
            image: './public/images/ram-ddr5.jpg'
          },
          {
            role: 'NVMe SSD',
            name: 'WD_BLACK SN7100 1TB PCIe Gen 4.0 NVMe',
            note: '7,250 MB/s Read · 5 Yr WD India Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/sandisk-optimus-gx-pro-ps5-ssd.jpg?v=1794820291&width=600'
          }
        ],
        specs: [
          ['Memory Module', 'Corsair Vengeance 32GB DDR5 · 5600MT/s · Onboard PMIC'],
          ['NVMe SSD', 'Western Digital WD_BLACK SN7100 1TB · PCIe 4.0 x4 · 7,250 MB/s'],
          ['Auto Checkout Discount', 'Auto-unlocks ₹1,000 additional instant off in cart'],
          ['Warranty & Invoice', 'Limited Lifetime RAM + 5 Years WD India SSD · GST Invoice']
        ]
      },
      {
        id: 'kingston-sandisk',
        label: 'Kingston FURY 32GB DDR5 + SanDisk GX PRO SSD',
        price: 95990,
        mrp: 108490,
        status: 'In Stock · Heatsink Pro',
        included: [
          {
            role: 'DDR5 RAM',
            name: 'Kingston FURY Beast 32GB DDR5 5200MHz',
            note: 'Intel XMP 3.0 · On-Die ECC · Lifetime Warranty',
            image: './public/images/ram-ddr5.jpg'
          },
          {
            role: 'NVMe SSD',
            name: 'SanDisk Optimus GX PRO 850P NVMe (Heatsink)',
            note: '7,300 MB/s · Integrated Heatsink · 5 Yr SanDisk Warranty',
            image: 'https://shop.letsgamenow.com/cdn/shop/files/sandisk-optimus-gx-pro-ps5-ssd.jpg?v=1794820291&width=600'
          }
        ],
        specs: [
          ['Memory Module', 'Kingston FURY Beast 32GB DDR5 · 5200MT/s · XMP 3.0'],
          ['NVMe SSD', 'SanDisk Optimus GX PRO 850P · Integrated Heatsink · 7,300 MB/s'],
          ['Auto Checkout Discount', 'Auto-unlocks ₹1,000 additional instant off in cart'],
          ['Warranty & Invoice', 'Limited Lifetime RAM + 5 Years SanDisk India · GST Invoice']
        ]
      }
    ]
  }
];

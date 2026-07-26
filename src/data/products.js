export const products = [
  // SMARTPHONES
  {
    id: "iphone-15",
    name: "Apple iPhone 15",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Apple",
    price: 799.00,
    originalPrice: 899.00,
    rating: 5.0,
    reviewsCount: 124,
    isBestseller: true,
    isNew: false,
    stock: 25,
    colors: [
      { name: "Blue", hex: "#a4c2e6", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
      { name: "Pink", hex: "#f1c2d0", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80" },
      { name: "Yellow", hex: "#fbf3be", image: "https://images.unsplash.com/photo-1530319067432-f2a729c03db5?auto=format&fit=crop&w=600&q=80" },
      { name: "Black", hex: "#232323", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-IP15-128",
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: "A16 Bionic chip with 5-core GPU",
      Camera: "48MP Main | 12MP Ultra Wide",
      Storage: "128GB / 256GB / 512GB",
      Battery: "Up to 20 hours video playback"
    },
    description: "Dynamic Island comes to iPhone 15. Innovative 48MP Main camera with 2x Telephoto. Durable color-infused glass and aluminum design."
  },
  {
    id: "iphone-15-plus",
    name: "Apple iPhone 15 Plus",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Apple",
    price: 899.00,
    originalPrice: 999.00,
    rating: 5.0,
    reviewsCount: 88,
    isBestseller: true,
    isNew: false,
    stock: 18,
    colors: [
      { name: "Blue", hex: "#a4c2e6", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80" },
      { name: "Green", hex: "#cbe8d8", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
      { name: "Black", hex: "#232323", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-IP15P-128",
    specs: {
      Display: '6.7" Super Retina XDR OLED',
      Chip: "A16 Bionic chip",
      Camera: "48MP Main | 12MP Ultra Wide",
      Battery: "Up to 26 hours video playback"
    },
    description: "Expanded 6.7-inch Super Retina XDR screen with incredible all-day battery life and USB-C connectivity."
  },
  {
    id: "iphone-15-pro",
    name: "Apple iPhone 15 Pro",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Apple",
    price: 999.00,
    originalPrice: 1099.00,
    rating: 5.0,
    reviewsCount: 210,
    isBestseller: true,
    isNew: false,
    stock: 12,
    colors: [
      { name: "Natural Titanium", hex: "#bcbaa6", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" },
      { name: "Blue Titanium", hex: "#2d3848", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
      { name: "White Titanium", hex: "#e5e5e0", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-IP15PRO-256",
    specs: {
      Display: '6.1" ProMotion 120Hz OLED',
      Chip: "A17 Pro chip with 6-core GPU",
      Frame: "Aerospace-grade Titanium design",
      Camera: "48MP Pro System | 3x Telephoto"
    },
    description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and a versatile Pro camera system."
  },
  {
    id: "iphone-15-pro-max",
    name: "Apple iPhone 15 Pro Max",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Apple",
    price: 1199.00,
    originalPrice: 1299.00,
    rating: 5.0,
    reviewsCount: 340,
    isBestseller: true,
    isFeatured: true,
    stock: 8,
    colors: [
      { name: "Natural Titanium", hex: "#bcbaa6", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" },
      { name: "Black Titanium", hex: "#2b2b2b", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-IP15PM-256",
    specs: {
      Display: '6.7" ProMotion Always-On OLED',
      Chip: "A17 Pro chip",
      Camera: "48MP | 5x Optical Zoom Telephoto",
      Storage: "256GB / 512GB / 1TB"
    },
    description: "The ultimate iPhone experience with 5x optical zoom lens, pro video formats, and maximum battery life."
  },
  {
    id: "iphone-17-concept",
    name: "Apple iPhone 17 Pro",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Apple",
    price: 1099.00,
    rating: 5.0,
    reviewsCount: 15,
    isNew: true,
    stock: 10,
    colors: [
      { name: "Titanium Gold", hex: "#d3b88c", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80" },
      { name: "Space Black", hex: "#1c1c1c", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-IP17PRO-256",
    specs: {
      Display: '6.3" LTPO OLED 120Hz',
      Chip: "A19 Pro Neural Chip",
      Camera: "48MP Triple Fusion System"
    },
    description: "Next-generation iPhone with ultra-thin bezels and advanced generative Apple Intelligence."
  },
  {
    id: "pixel-8-pro",
    name: "Google Pixel 8 Pro",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Google",
    price: 999.99,
    originalPrice: 1099.00,
    rating: 5.0,
    reviewsCount: 92,
    isBestseller: true,
    stock: 14,
    colors: [
      { name: "Bay Blue", hex: "#7ba7cd", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80" },
      { name: "Obsidian", hex: "#222222", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "GOOG-PX8P-128",
    specs: {
      Display: '6.7" Super Actua Display 120Hz',
      Chip: "Google Tensor G3",
      Camera: "50MP Main + 48MP Telephoto + 48MP Ultrawide",
      Battery: "5050 mAh with 30W Fast Charge"
    },
    description: "Google Tensor G3 brings advanced AI capabilities, Best Take photo editing, and 7 years of software updates."
  },
  {
    id: "moto-razr-40",
    name: "Motorola Moto Razr 40",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Motorola",
    price: 899.99,
    originalPrice: 999.00,
    rating: 4.0,
    reviewsCount: 45,
    isBestseller: true,
    stock: 11,
    colors: [
      { name: "Sage Green", hex: "#738b72", image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=600&q=80" },
      { name: "Vanilla", hex: "#f3eedc", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "MOTO-R40-256",
    specs: {
      Display: '6.9" FHD+ pOLED Foldable 144Hz',
      Chip: "Snapdragon 7 Gen 1",
      Design: "Compact flip phone with vegan leather finish"
    },
    description: "Ultra-compact flip design with smooth teardrop hinge and vibrant outer display notification center."
  },
  {
    id: "nokia-g60-5g",
    name: "Nokia G60 5G",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Nokia",
    price: 378.00,
    originalPrice: 420.00,
    rating: 5.0,
    reviewsCount: 31,
    isBestseller: true,
    stock: 30,
    colors: [
      { name: "Black", hex: "#1f1f1f", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "NOK-G60-128",
    specs: {
      Display: '6.58" FHD+ 120Hz',
      Chip: "Snapdragon 695 5G",
      Eco: "100% recycled plastic frame",
      Camera: "50MP AI Triple Camera"
    },
    description: "Built with 60% recycled plastic frame, 3 years of OS upgrades and security updates for sustainable reliability."
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra 5G",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Samsung",
    price: 1299.00,
    originalPrice: 1399.00,
    rating: 5.0,
    reviewsCount: 310,
    isBestseller: true,
    isNew: true,
    stock: 20,
    colors: [
      { name: "Titanium Gray", hex: "#7d7e80", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80" },
      { name: "Titanium Black", hex: "#2b2b2d", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SAM-S24U-512",
    specs: {
      Display: '6.8" Dynamic AMOLED 2X 120Hz QHD+',
      Chip: "Snapdragon 8 Gen 3 for Galaxy",
      Camera: "200MP Quad Telephoto Camera | 100x Space Zoom",
      Pen: "Embedded S Pen stylus"
    },
    description: "Galaxy AI powered flagship with titanium shield, 200MP Quad Tele camera, and live call translation."
  },
  {
    id: "xiaomi-14-pro",
    name: "Xiaomi 14 Pro Leica Optics",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Xiaomi",
    price: 899.00,
    originalPrice: 999.00,
    rating: 4.9,
    reviewsCount: 145,
    isBestseller: true,
    stock: 14,
    colors: [
      { name: "Titanium", hex: "#8c8e91", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "XIA-14P-256",
    specs: {
      Display: '6.73" C8 WQHD+ 120Hz LTPO OLED',
      Camera: "Leica Summilux 50MP Triple Lens",
      Charging: "120W HyperCharge (0-100% in 18 mins)"
    },
    description: "Co-engineered with Leica, featuring variable aperture main camera and ultra-bright 3000 nits OLED panel."
  },
  {
    id: "oneplus-12-5g",
    name: "OnePlus 12 5G Hasselblad",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "OnePlus",
    price: 799.00,
    originalPrice: 899.00,
    rating: 4.9,
    reviewsCount: 182,
    isBestseller: true,
    stock: 22,
    colors: [
      { name: "Flowy Emerald", hex: "#2d5a4c", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "1PL-12-512",
    specs: {
      Display: '6.82" 2K 120Hz ProXDR',
      Chip: "Snapdragon 8 Gen 3",
      Battery: "5400mAh with 80W SUPERVOOC"
    },
    description: "4th Gen Hasselblad Camera for Mobile, dual vapor chamber cooling, and 5400mAh battery for power users."
  },

  // APPLIANCES
  {
    id: "dyson-v15-vacuum",
    name: "Dyson V15 Detect Cordless Vacuum Cleaner",
    category: "appliances",
    categoryLabel: "Vacuums",
    brand: "Dyson",
    price: 649.00,
    originalPrice: 749.00,
    rating: 5.0,
    reviewsCount: 142,
    isBestseller: true,
    isNew: true,
    stock: 12,
    colors: [
      { name: "Yellow/Nickel", hex: "#f1c40f", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "DYS-V15-DET",
    specs: {
      Suction: "230AW Intelligent Suction",
      Runtime: "Up to 60 minutes",
      Feature: "Laser illumination reveals invisible dust"
    },
    description: "Laser reveals microscopic dust. Intelligently adapts suction power based on floor type and debris level."
  },
  {
    id: "delonghi-dedica-espresso",
    name: "DeLonghi Dedica Deluxe Espresso Machine",
    category: "appliances",
    categoryLabel: "Coffee Makers",
    brand: "DeLonghi",
    price: 299.00,
    originalPrice: 349.00,
    rating: 4.9,
    reviewsCount: 98,
    isBestseller: true,
    stock: 18,
    colors: [
      { name: "Stainless Steel", hex: "#d1d5db", image: "https://images.unsplash.com/photo-1517668808822-9a08e1694a50?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1517668808822-9a08e1694a50?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "DLG-DED-SS",
    specs: {
      Pressure: "15 Bar Professional Pump",
      Milk: "Adjustable Cappuccino Frothing System",
      Width: "Ultra-compact 6-inch design"
    },
    description: "Brew authentic barista-quality espresso, lattes, and cappuccinos in a space-saving slim stainless steel design."
  },
  {
    id: "ariete-0979",
    name: "ARIETE 0979 Vintage Convection Oven",
    category: "appliances",
    categoryLabel: "Ovens",
    brand: "Ariete",
    price: 110.00,
    originalPrice: 135.00,
    rating: 5.0,
    reviewsCount: 19,
    stock: 15,
    colors: [
      { name: "Beige", hex: "#e8dfd8", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ARI-OVEN-0979",
    specs: {
      Capacity: "18 Liters",
      Power: "1380 Watts",
      Features: "Convection bake, grill, defrost"
    },
    description: "Charming vintage design electric oven with double glass door and 3 cooking positions for delicious baking."
  },
  {
    id: "ariete-986",
    name: "ARIETE 986 Compact Toaster Oven",
    category: "appliances",
    categoryLabel: "Ovens",
    brand: "Ariete",
    price: 150.00,
    rating: 4.0,
    reviewsCount: 12,
    stock: 20,
    colors: [
      { name: "Silver", hex: "#c0c0c0", image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ARI-OVEN-986",
    specs: {
      Capacity: "45 Liters",
      Power: "1800 Watts",
      Timer: "60 Minute with end signal"
    },
    description: "High capacity counter-top oven ideal for baking pizza, roasting chicken, and versatile family meals."
  },
  {
    id: "bamix-deluxe-m200",
    name: "Bamix DeLuxe M200 Immersion Blender",
    category: "appliances",
    categoryLabel: "Blenders",
    brand: "Bamix",
    price: 230.00,
    rating: 4.0,
    reviewsCount: 27,
    stock: 14,
    colors: [
      { name: "White", hex: "#ffffff", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BMX-M200-DLX",
    specs: {
      Motor: "200W Heavy Duty AC Motor",
      Speed: "12,000 to 17,000 RPM",
      Origin: "Made in Switzerland"
    },
    description: "Swiss-made professional hand blender with multi-purpose blade, whisk, and processor attachment."
  },
  {
    id: "bamix-luxury-m200",
    name: "Bamix Luxurylin M200 Gold Edition",
    category: "appliances",
    categoryLabel: "Blenders",
    brand: "Bamix",
    price: 605.00,
    originalPrice: 699.00,
    rating: 5.0,
    reviewsCount: 8,
    stock: 5,
    colors: [
      { name: "Rose Gold", hex: "#b76e79", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BMX-M200-GLD",
    specs: {
      Finish: "24k Gold Plated Accent",
      Motor: "200W Whisper Silent AC Motor",
      Warranty: "Lifetime motor warranty"
    },
    description: "Luxury edition stick blender designed for elite culinary enthusiasts with 24k gold-plated accents."
  },
  {
    id: "bosch-kuw20vhfog",
    name: "Bosch KUW20VHF0G Wine Cooler",
    category: "appliances",
    categoryLabel: "Fridges",
    brand: "Bosch",
    price: 745.00,
    originalPrice: 820.00,
    rating: 4.0,
    reviewsCount: 16,
    stock: 7,
    colors: [
      { name: "Black Glass", hex: "#111111", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BSH-WINE-KUW",
    specs: {
      Capacity: "21 Bottles",
      Zones: "Dual Temperature Control (5°C to 20°C)",
      Shelves: "Oak wood extendable shelves"
    },
    description: "Under-counter wine cabinet with UV-protected glass door and bamboo oak shelves to preserve taste."
  },
  {
    id: "bosch-mmb6411b",
    name: "Bosch MMB6411B SilentMixx Pro",
    category: "appliances",
    categoryLabel: "Blenders",
    brand: "Bosch",
    price: 90.00,
    rating: 4.0,
    reviewsCount: 39,
    stock: 22,
    colors: [
      { name: "Black", hex: "#222222", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BSH-BLN-MMB",
    specs: {
      Power: "900 Watts",
      Jug: "ThermoSafe Glass 2.3L",
      Feature: "Noise Reduction Shield"
    },
    description: "Quiet power blender with ThermoSafe glass container for blending hot soups and ice-cold smoothies effortlessly."
  },

  // GAMING
  {
    id: "nintendo-switch-oled",
    name: "Nintendo Switch OLED Model White Set",
    category: "gaming",
    categoryLabel: "Consoles Games",
    brand: "Sony",
    price: 349.99,
    originalPrice: 379.99,
    rating: 5.0,
    reviewsCount: 280,
    isBestseller: true,
    isHot: true,
    stock: 25,
    colors: [
      { name: "White", hex: "#ffffff", image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "NIN-SWT-OLED",
    specs: {
      Display: '7.0" OLED Screen with vivid colors',
      Audio: "Enhanced onboard speakers",
      Dock: "Wired LAN port equipped dock"
    },
    description: "Features a vibrant 7-inch OLED screen, wide adjustable stand, LAN port dock, and 64GB internal storage."
  },
  {
    id: "asus-rog-ally",
    name: "ASUS ROG Ally Z1 Extreme Gaming Handheld",
    category: "gaming",
    categoryLabel: "Consoles Games",
    brand: "ASUS",
    price: 699.99,
    originalPrice: 749.99,
    rating: 4.9,
    reviewsCount: 165,
    isBestseller: true,
    isNew: true,
    stock: 15,
    colors: [
      { name: "White", hex: "#f5f5f5", image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ASU-ROG-ALLY-Z1E",
    specs: {
      Processor: "AMD Ryzen Z1 Extreme Processor",
      Display: '7" FHD 120Hz 500 nits Touchscreen',
      OS: "Windows 11 Home"
    },
    description: "Full Windows 11 AAA handheld gaming PC powered by AMD Ryzen Z1 Extreme processor and 120Hz FreeSync display."
  },
  {
    id: "cobra-rally-gt900",
    name: "Cobra Rally GT900 Force Wheel",
    category: "gaming",
    categoryLabel: "Wheels",
    brand: "Logitech",
    price: 180.00,
    originalPrice: 220.00,
    rating: 4.0,
    reviewsCount: 41,
    stock: 12,
    colors: [
      { name: "Black", hex: "#111111", image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "CBR-GT900-WHL",
    specs: {
      Rotation: "900 Degree Force Feedback",
      Pedals: "Responsive 3-pedal floor unit",
      Compatibility: "PS5, Xbox, PC"
    },
    description: "Professional racing simulator wheel with dual-motor force feedback and stainless steel paddle shifters."
  },
  {
    id: "cyberpunk-2077",
    name: "Cyberpunk 2077: Ultimate Edition",
    category: "gaming",
    categoryLabel: "PC Games",
    brand: "Sony",
    price: 60.00,
    originalPrice: 70.00,
    rating: 5.0,
    reviewsCount: 156,
    stock: 50,
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "GM-CP2077-ULT",
    specs: {
      Platform: "PS5 / Xbox Series X / PC",
      Genre: "Open World Action RPG",
      Includes: "Phantom Liberty Expansion"
    },
    description: "Immerse yourself in Night City with ray tracing Overdrive mode, expanded spy thriller story expansion, and next-gen visual upgrades."
  },
  {
    id: "dualsense-controller",
    name: "PlayStation DualSense Wireless Controller",
    category: "gaming",
    categoryLabel: "Gamepads",
    brand: "Sony",
    price: 70.00,
    rating: 5.0,
    reviewsCount: 420,
    isBestseller: true,
    stock: 35,
    colors: [
      { name: "White", hex: "#f0f0f0", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80" },
      { name: "Midnight Black", hex: "#111111", image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80" },
      { name: "Cosmic Red", hex: "#a11c38", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SNY-DS5-WHT",
    specs: {
      Haptics: "Tactile Haptic Feedback",
      Triggers: "Adaptive Dynamic Resistance",
      Microphone: "Built-in mic & 3.5mm jack"
    },
    description: "Discover a deeper gaming experience with tactile haptic feedback and dynamic trigger effects."
  },
  {
    id: "fifa-22",
    name: "EA SPORTS FIFA 22",
    category: "gaming",
    categoryLabel: "PC Games",
    brand: "Sony",
    price: 39.00,
    originalPrice: 59.00,
    rating: 4.0,
    reviewsCount: 88,
    stock: 19,
    images: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "GM-FIFA22",
    specs: {
      Platform: "PS5 / Xbox / PC",
      Technology: "HyperMotion Gameplay Tech"
    },
    description: "Powered by HyperMotion technology delivering ground-breaking gameplay animations across all modes."
  },
  {
    id: "fifa-23",
    name: "EA SPORTS FIFA 23",
    category: "gaming",
    categoryLabel: "Consoles Games",
    brand: "Sony",
    price: 69.00,
    rating: 5.0,
    reviewsCount: 110,
    stock: 28,
    images: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "GM-FIFA23",
    specs: {
      Mode: "Men & Women World Cup",
      Feature: "Cross-play connectivity"
    },
    description: "HyperMotion2 Technology brings even more action and realism to the pitch in World Cup tournament modes."
  },

  // LIMITED DEALS & ACCESSORIES
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3 Active Noise Cancellation",
    category: "tv-audio",
    categoryLabel: "Audio",
    brand: "Apple",
    price: 249.00,
    originalPrice: 299.00,
    rating: 5.0,
    reviewsCount: 180,
    isHot: true,
    isFeatured: true,
    stock: 15,
    colors: [
      { name: "White", hex: "#ffffff", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-APP3-WHT",
    specs: {
      Chip: "H2 Headphones Chip",
      NoiseControl: "2x Active Noise Cancellation + Adaptive Transparency",
      Battery: "Up to 30 hours listening time with MagSafe case"
    },
    description: "Next level Active Noise Cancellation with personalized spatial audio and USB-C MagSafe charging case."
  },
  {
    id: "baseus-ring-bracket",
    name: "Baseus Privity Ring Bracket",
    category: "home-outdoor",
    categoryLabel: "Accessories",
    brand: "Baseus",
    price: 12.00,
    originalPrice: 18.00,
    rating: 5.0,
    reviewsCount: 65,
    stock: 100,
    images: [
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BAS-RING-BLK",
    specs: {
      Material: "Zinc Alloy Metal",
      Rotation: "360 degree rotation + 180 degree flip",
      Mount: "Magnetic car holder compatible"
    },
    description: "Sleek ultra-thin zinc alloy phone ring grip and kickstand with magnetic car mount functionality."
  },
  {
    id: "belkin-blue-light",
    name: "Belkin Blue Light UltraGlass 2 Screen Protector",
    category: "home-outdoor",
    categoryLabel: "Accessories",
    brand: "Belkin",
    price: 44.99,
    rating: 5.0,
    reviewsCount: 32,
    stock: 45,
    images: [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BLK-SCRN-U2",
    specs: {
      Hardness: "9H Double Ion-Exchange",
      Feature: "Blue light filtering layer"
    },
    description: "Engineered to be 2.7x stronger than tempered glass with built-in eye safety blue light filter."
  },
  {
    id: "otterbox-figura",
    name: "OtterBox Figura Series Case for iPhone 15",
    category: "home-outdoor",
    categoryLabel: "Accessories",
    brand: "OtterBox",
    price: 49.95,
    rating: 5.0,
    reviewsCount: 24,
    stock: 30,
    images: [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "OTB-FIG-IP15",
    specs: {
      Protection: "DROP+ Tested",
      Design: "Ultra-slim artistic artistic gradient profile"
    },
    description: "Specially designed for MagSafe with artistic graphic color combinations and flexible soft touch grip."
  },
  {
    id: "poco-honor-x9b",
    name: "Poco Honor X9b 5G Smartphone",
    category: "smartphones",
    categoryLabel: "Smartphones",
    brand: "Samsung",
    price: 350.00,
    originalPrice: 399.00,
    rating: 5.0,
    reviewsCount: 42,
    stock: 16,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "X9B-5G-256",
    specs: {
      Screen: "1.5K AMOLED Curved Display",
      Battery: "5800mAh 3-Day Battery",
      Protection: "Ultra-Bounce Anti-Drop Display"
    },
    description: "Unbreakable 120Hz curved AMOLED display with massive 5800mAh battery capacity."
  },
  {
    id: "sandisk-max-endurance",
    name: "SanDisk MAX ENDURANCE 128GB MicroSD",
    category: "pc-components",
    categoryLabel: "Storage",
    brand: "Sandisk",
    price: 32.00,
    originalPrice: 45.00,
    rating: 5.0,
    reviewsCount: 95,
    stock: 80,
    images: [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SND-MAX-128",
    specs: {
      ReadSpeed: "Up to 100MB/s",
      Endurance: "Up to 60,000 hours continuous video recording",
      Rating: "Class 10, U3, V30"
    },
    description: "Designed specifically for home security cameras and dash cams with extreme temperature resistance."
  },

  // LAPTOPS & COMPONENTS
  {
    id: "macbook-pro-m3-max",
    name: 'Apple MacBook Pro 16" M3 Max',
    category: "laptops",
    categoryLabel: "Laptops",
    brand: "Apple",
    price: 3499.00,
    originalPrice: 3799.00,
    rating: 5.0,
    reviewsCount: 112,
    isBestseller: true,
    isFeatured: true,
    stock: 6,
    colors: [
      { name: "Space Black", hex: "#1d1d1f", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
      { name: "Silver", hex: "#e2e2e2", image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80" }
    ],
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "APL-MBP16-M3M",
    specs: {
      Chip: "Apple M3 Max (16-core CPU, 40-core GPU)",
      RAM: "36GB Unified Memory",
      Display: '16.2" Liquid Retina XDR 120Hz',
      SSD: "1TB Superfast Storage"
    },
    description: "The most advanced Mac laptop ever created for demanding pro workflows, 3D rendering, and AI model compilation."
  },
  {
    id: "rog-rtx-4090",
    name: "ASUS ROG Strix GeForce RTX 4090 OC 24GB",
    category: "pc-components",
    categoryLabel: "Graphics Cards",
    brand: "ASUS",
    price: 1999.00,
    rating: 5.0,
    reviewsCount: 88,
    isTrending: true,
    stock: 4,
    images: [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ASU-RTX4090-24G",
    specs: {
      VRAM: "24GB GDDR6X",
      Architecture: "NVIDIA Ada Lovelace",
      Cooling: "Vapor chamber + Axial-tech fans"
    },
    description: "The ultimate GPU for 4K ray-traced gaming performance with DLSS 3 frame generation."
  },

  // CAMERAS
  {
    id: "sony-a7iv",
    name: "Sony Alpha a7 IV Full-Frame Mirrorless Camera",
    category: "cameras",
    categoryLabel: "Cameras",
    brand: "Sony",
    price: 2498.00,
    originalPrice: 2699.00,
    rating: 5.0,
    reviewsCount: 142,
    isBestseller: true,
    isFeatured: true,
    stock: 9,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SNY-A7M4-BODY",
    specs: {
      Sensor: "33MP Full-Frame Exmor R CMOS",
      Video: "4K 60p 10-bit 4:2:2 video",
      Autofocus: "759-point AF with Real-time Eye AF"
    },
    description: "Hybrid powerhouse featuring 33MP resolution, 4K 60p recording, and advanced AI-based real-time tracking autofocus."
  },
  {
    id: "canon-eos-r6ii",
    name: "Canon EOS R6 Mark II Mirrorless Camera",
    category: "cameras",
    categoryLabel: "Cameras",
    brand: "Canon",
    price: 2299.00,
    originalPrice: 2499.00,
    rating: 5.0,
    reviewsCount: 98,
    isNew: true,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "CAN-R6MK2-BODY",
    specs: {
      Sensor: "24.2MP Full-Frame CMOS",
      Burst: "Up to 40 fps electronic shutter",
      Video: "Over-sampled 4K 60p uncropped"
    },
    description: "Versatile mirrorless camera delivering up to 40 fps continuous shooting, intelligent subject detection, and uncropped 4K video."
  },
  {
    id: "dji-osmo-pocket-3",
    name: "DJI Osmo Pocket 3 Creator Combo",
    category: "cameras",
    categoryLabel: "Cameras",
    brand: "DJI",
    price: 669.00,
    rating: 5.0,
    reviewsCount: 215,
    isBestseller: true,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "DJI-POCKET3-CMB",
    specs: {
      Sensor: '1-inch CMOS Sensor',
      Screen: '2-inch Rotatable OLED Touchscreen',
      Stabilization: "3-Axis Mechanical Gimbal"
    },
    description: "Compact vlogging camera with 1-inch CMOS sensor, 4K 120fps recording, and active tracking 6.0 mechanical stabilization."
  },
  {
    id: "fujifilm-xt5",
    name: "Fujifilm X-T5 Mirrorless Camera Body",
    category: "cameras",
    categoryLabel: "Cameras",
    brand: "Fujifilm",
    price: 1699.00,
    originalPrice: 1799.00,
    rating: 5.0,
    reviewsCount: 76,
    stock: 7,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "FUJ-XT5-BLK",
    specs: {
      Sensor: "40.2MP APS-C X-Trans CMOS 5 HR",
      IBIS: "7-Stop In-Body Image Stabilization",
      Design: "Classic Dial Operation & Weather Sealed"
    },
    description: "Photography-first camera combining traditional mechanical dials with 40MP resolution and 19 Film Simulation modes."
  },
  {
    id: "gopro-hero-12",
    name: "GoPro HERO12 Black Action Camera",
    category: "cameras",
    categoryLabel: "Cameras",
    brand: "GoPro",
    price: 399.99,
    originalPrice: 449.99,
    rating: 4.8,
    reviewsCount: 189,
    isTrending: true,
    stock: 25,
    images: [
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "GOPRO-HERO12-BLK",
    specs: {
      Video: "5.3K 60fps & 4K 120fps HDR",
      Stabilization: "HyperSmooth 6.0 with AutoBoost",
      Waterproof: "Waterproof up to 33ft (10m) without housing"
    },
    description: "Rugged action camera featuring HDR video, Bluetooth audio support for AirPods, and unmatched HyperSmooth video stabilization."
  },

  // ADDITIONAL LAPTOPS
  {
    id: "dell-xps-16",
    name: "Dell XPS 16 OLED Laptop (Core Ultra 9 / RTX 4070)",
    category: "laptops",
    categoryLabel: "Laptops",
    brand: "Dell",
    price: 2699.00,
    originalPrice: 2899.00,
    rating: 4.9,
    reviewsCount: 64,
    isFeatured: true,
    stock: 8,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "DEL-XPS16-OLED",
    specs: {
      Processor: "Intel Core Ultra 9 185H",
      Display: "16.3-inch 4K+ OLED Touch (90Hz)",
      GPU: "NVIDIA GeForce RTX 4070 8GB",
      RAM: "32GB LPDDR5x RAM"
    },
    description: "Iconic CNC aluminum chassis housing a 4K OLED touch panel and Intel AI Boost NPU for cutting-edge productivity."
  },
  {
    id: "lenovo-legion-pro-7i",
    name: "Lenovo Legion Pro 7i Gen 9 Gaming Laptop",
    category: "laptops",
    categoryLabel: "Laptops",
    brand: "Lenovo",
    price: 2399.00,
    originalPrice: 2599.00,
    rating: 5.0,
    reviewsCount: 82,
    isBestseller: true,
    stock: 10,
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "LNV-LEGION7I-G9",
    specs: {
      CPU: "Intel Core i9-14900HX",
      GPU: "NVIDIA GeForce RTX 4080 12GB",
      Display: '16" WQXGA 240Hz 500 nits',
      Cooling: "Coldfront 5.0 Vapor Chamber"
    },
    description: "Dominant gaming laptop engineered with AI-tuned power limits and ultra-fast 240Hz G-SYNC display."
  },
  {
    id: "asus-zenbook-duo",
    name: "ASUS Zenbook DUO Dual 14-inch OLED Laptop",
    category: "laptops",
    categoryLabel: "Laptops",
    brand: "ASUS",
    price: 1499.00,
    originalPrice: 1699.00,
    rating: 4.8,
    reviewsCount: 45,
    isNew: true,
    stock: 11,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ASU-ZENBOOK-DUO",
    specs: {
      Screens: "Dual 14-inch 3K 120Hz OLED Displays",
      Keyboard: "Detachable Full-size Bluetooth Keyboard",
      Processor: "Intel Core Ultra 7 155H"
    },
    description: "Revolutionary dual-screen OLED workstation laptop offering double the screen real estate in a portable form factor."
  },

  // ADDITIONAL PC COMPONENTS
  {
    id: "intel-i9-14900k",
    name: "Intel Core i9-14900K Desktop Processor",
    category: "pc-components",
    categoryLabel: "Processors",
    brand: "Intel",
    price: 549.00,
    originalPrice: 599.00,
    rating: 4.9,
    reviewsCount: 118,
    isBestseller: true,
    stock: 15,
    images: [
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "INTEL-14900K-LGA1700",
    specs: {
      Cores: "24 Cores (8 P-cores + 16 E-cores)",
      Clock: "Up to 6.0 GHz Max Turbo Frequency",
      Socket: "LGA1700 (Intel 600/700 series)"
    },
    description: "Flagship 24-core desktop processor pushing thermal and frequency boundaries for elite gaming and content creation."
  },
  {
    id: "samsung-990-pro-2tb",
    name: "Samsung 990 PRO 2TB PCIe 4.0 NVMe SSD",
    category: "pc-components",
    categoryLabel: "Storage",
    brand: "Samsung",
    price: 179.99,
    originalPrice: 219.99,
    rating: 5.0,
    reviewsCount: 310,
    isBestseller: true,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SAM-990PRO-2TB",
    specs: {
      Read: "Up to 7,450 MB/s",
      Write: "Up to 6,900 MB/s",
      Cache: "2GB Low Power DDR4 SDRAM"
    },
    description: "Blazing fast PCIe 4.0 SSD engineered for gaming powerhouses, PS5 storage expansion, and heavy video editing."
  },
  {
    id: "corsair-vengeance-ddr5-32gb",
    name: "Corsair Vengeance RGB 32GB (2x16GB) DDR5 6000MHz",
    category: "pc-components",
    categoryLabel: "Memory",
    brand: "Corsair",
    price: 134.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviewsCount: 156,
    stock: 22,
    images: [
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "COR-DDR5-32G-6000",
    specs: {
      Speed: "DDR5-6000MHz C36",
      Lighting: "Dynamic 10-Zone RGB Lightbar",
      Profile: "Intel XMP 3.0 & AMD EXPO Ready"
    },
    description: "Next-gen DDR5 memory with customizable RGB illumination and onboard voltage regulation for precision overclocking."
  },

  // ADDITIONAL TV & AUDIO
  {
    id: "sony-bravia-a80l-65",
    name: 'Sony BRAVIA XR 65" A80L OLED 4K HDR Google TV',
    category: "tv-audio",
    categoryLabel: "TV & Audio",
    brand: "Sony",
    price: 1698.00,
    originalPrice: 1999.00,
    rating: 5.0,
    reviewsCount: 88,
    isFeatured: true,
    stock: 5,
    images: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SNY-A80L-65OLED",
    specs: {
      Panel: '65" Cognitive Processor XR OLED',
      Gaming: "HDMI 2.1 (4K 120Hz, VRR, ALLM)",
      Audio: "Acoustic Surface Audio+ (Screen acts as speaker)"
    },
    description: "Breathtaking pure black levels and cognitive intelligence color contrast paired with exclusive PS5 auto HDR features."
  },
  {
    id: "bose-qc-ultra-headphones",
    name: "Bose QuietComfort Ultra Wireless Noise Canceling Headphones",
    category: "tv-audio",
    categoryLabel: "Audio",
    brand: "Bose",
    price: 429.00,
    rating: 4.9,
    reviewsCount: 140,
    isBestseller: true,
    stock: 14,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "BOS-QCULTRA-BLK",
    specs: {
      ANC: "World-Class Noise Cancellation + Immersive Spatial Audio",
      Battery: "Up to 24 Hours Battery Life",
      Microphones: "Revolutionary Voice Pickup Array"
    },
    description: "Flagship wireless over-ear headphones introducing spatial audio immersion and unmatched noise cancellation comfort."
  },
  {
    id: "sonos-arc-soundbar",
    name: "Sonos Arc Premium Smart Soundbar with Dolby Atmos",
    category: "tv-audio",
    categoryLabel: "Audio",
    brand: "Bose",
    price: 899.00,
    originalPrice: 999.00,
    rating: 5.0,
    reviewsCount: 175,
    isTrending: true,
    stock: 9,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SNS-ARC-SNDBR",
    specs: {
      Channels: "11 High-Performance Drivers including upward-firing",
      Format: "Dolby Atmos 3D Surround Sound",
      Control: "Apple AirPlay 2, Voice Assistant, Sonos App"
    },
    description: "Cinematic 3D acoustic soundbar tuned by Oscar-winning audio engineers to bring movies, music, and games to life."
  },

  // ADDITIONAL HOME & OUTDOOR
  {
    id: "ecoflow-delta-2-max",
    name: "EcoFlow DELTA 2 Max Portable Power Station 2048Wh",
    category: "home-outdoor",
    categoryLabel: "Power",
    brand: "Baseus",
    price: 1499.00,
    originalPrice: 1699.00,
    rating: 5.0,
    reviewsCount: 52,
    isFeatured: true,
    stock: 6,
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "ECO-DELTA2-MAX",
    specs: {
      Capacity: "2048Wh LFP Battery (3000+ Cycles)",
      Output: "2400W AC Output (Surge 4800W)",
      Recharge: "0-80% in 43 minutes via AC + Solar"
    },
    description: "Heavy-duty home backup generator and outdoor power hub capable of running 99% of home appliances effortlessly."
  },
  {
    id: "segway-ninebot-max-g2",
    name: "Segway Ninebot MAX G2 Electric Scooter",
    category: "home-outdoor",
    categoryLabel: "Outdoor Mobility",
    brand: "OtterBox",
    price: 899.99,
    originalPrice: 999.99,
    rating: 4.8,
    reviewsCount: 94,
    stock: 8,
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80"
    ],
    sku: "SEG-MAX-G2",
    specs: {
      Speed: "Top speed 22 mph",
      Range: "Up to 43 miles range",
      Suspension: "Double Suspension System (Front + Rear)"
    },
    description: "Premium long-range electric commuter scooter with Apple Find My integration, anti-skid traction control, and dual suspension."
  }
];

export const categories = [
  {
    id: "smartphones",
    slug: "smartphones",
    name: "Smartphones",
    icon: "Smartphone",
    count: 42,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    description: "Explore the latest flagship mobile devices, folding phones, and budget powerhouses from Apple, Samsung, Google, and more.",
    subcategories: [
      { name: "iPhones", filter: "Apple" },
      { name: "Samsung Galaxy", filter: "Samsung" },
      { name: "Google Pixel", filter: "Google" },
      { name: "Foldables & Flips", filter: "Motorola" },
      { name: "Budget & 5G Phones", filter: "Nokia" }
    ]
  },
  {
    id: "laptops",
    slug: "laptops",
    name: "Laptops, Tablets & PCs",
    icon: "Laptop",
    count: 38,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    description: "High performance laptops, Surface devices, iPads, and pre-built gaming desktops for work, study, and play.",
    subcategories: [
      { name: "MacBook Pro & Air", filter: "Apple" },
      { name: "Windows Copilot+ PCs", filter: "Microsoft" },
      { name: "Gaming Laptops", filter: "ASUS" },
      { name: "Business Notebooks", filter: "Lenovo" }
    ]
  },
  {
    id: "components",
    slug: "pc-components",
    name: "PC Components",
    icon: "Cpu",
    count: 65,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80",
    description: "Graphics cards, processors, liquid coolers, motherboards, DDR5 RAM, and high-speed NVMe SSDs.",
    subcategories: [
      { name: "NVIDIA RTX GPUs", filter: "ASUS" },
      { name: "High Speed SSDs", filter: "Sandisk" },
      { name: "Processors & Cooling", filter: "Intel" },
      { name: "RAM & Motherboards", filter: "Corsair" }
    ]
  },
  {
    id: "gaming",
    slug: "gaming",
    name: "Gaming",
    icon: "Gamepad2",
    count: 54,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
    description: "PlayStation 5, Xbox Series X, Nintendo Switch OLED, mechanical keyboards, gaming headsets, and VR gear.",
    subcategories: [
      { name: "PlayStation Controllers", filter: "Sony" },
      { name: "Racing Wheels & Sims", filter: "Logitech" },
      { name: "PC & Console Games", filter: "Games" },
      { name: "VR & AR Headsets", filter: "Meta" }
    ]
  },
  {
    id: "appliances",
    slug: "appliances",
    name: "Appliances",
    icon: "Microwave",
    count: 29,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    description: "Smart ovens, immersion blenders, espresso machines, wine fridges, and robot vacuum cleaners.",
    subcategories: [
      { name: "Electric Ovens", filter: "Ariete" },
      { name: "Hand & Stick Blenders", filter: "Bamix" },
      { name: "Wine Coolers", filter: "Bosch" },
      { name: "Countertop Kitchen", filter: "Kitchen" }
    ]
  },
  {
    id: "tv-audio",
    slug: "tv-audio",
    name: "TV & Audio",
    icon: "Tv",
    count: 47,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
    description: "4K OLED TVs, wireless soundbars, studio monitors, noise-canceling headphones, and Bluetooth speakers.",
    subcategories: [
      { name: "AirPods & Earbuds", filter: "Apple" },
      { name: "Wireless Speakers", filter: "Audioengine" },
      { name: "4K OLED Smart TVs", filter: "Sony" },
      { name: "Soundbars & Hi-Fi", filter: "Bose" }
    ]
  },
  {
    id: "home-outdoor",
    slug: "home-outdoor",
    name: "Home & Outdoor",
    icon: "Home",
    count: 31,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
    description: "Smart home hubs, security cameras, portable power stations, electric scooters, and outdoor lighting.",
    subcategories: [
      { name: "Phone Rings & Stands", filter: "Baseus" },
      { name: "Screen Protectors", filter: "Belkin" },
      { name: "Protective Phone Cases", filter: "OtterBox" },
      { name: "Outdoor Gadgets", filter: "Gadgets" }
    ]
  },
  {
    id: "cameras",
    slug: "cameras",
    name: "Cameras",
    icon: "Camera",
    count: 22,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    description: "Mirrorless cameras, 4K vlog cameras, gimbals, prime lenses, and action cameras.",
    subcategories: [
      { name: "Mirrorless Cameras", filter: "Sony" },
      { name: "Action & Vlog Cameras", filter: "GoPro" },
      { name: "Gimbals & Stabilizers", filter: "DJI" },
      { name: "Camera Lenses & Flash", filter: "Canon" }
    ]
  }
];

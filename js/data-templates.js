window.Potrek = window.Potrek || {};

Potrek.Templates = {
  LAYOUTS: {
    "4-strip": { id: "4-strip", label: "4 Shots Strip", slots: 4, cols: 1, rows: 4 },
    "3-strip": { id: "3-strip", label: "3 Shots Strip", slots: 3, cols: 1, rows: 3 },
    "2x2-grid": { id: "2x2-grid", label: "2×2 Grid Box", slots: 4, cols: 2, rows: 2 }
  },

  CATEGORIES: ["Semua", "Collage & Y2K", "Hero & Comic", "Estetik", "Retro", "Minimal", "Event"],

  // KOLEKSI TEMPLATE BINGKAI
  ITEMS: [
    // COLLAGE & Y2K (INSPIRASI COLLAGE FRAMES)
    {
      id: "win95-retro",
      category: "Collage & Y2K",
      name: "Windows 95 OS",
      icon: "🖥️",
      bg: "#FFF7ED",
      bg2: null,
      preview: "linear-gradient(135deg, #FDBA74, #4F46E5)",
      text: "#18181B",
      accent: "#FDBA74",
      pattern: "gingham",
      slotStyle: "win95",
      decor: "win95"
    },
    {
      id: "comp-notebook",
      category: "Collage & Y2K",
      name: "Comp Notebook",
      icon: "📓",
      bg: "#18181B",
      bg2: null,
      preview: "repeating-radial-gradient(circle, #fff 0 2px, #18181B 2px 5px)",
      text: "#FFFFFF",
      accent: "#FFFFFF",
      pattern: "composition",
      slotStyle: "rounded-white",
      decor: "smiley-cherry"
    },
    {
      id: "cloud-wave",
      category: "Collage & Y2K",
      name: "Cloud & Wave",
      icon: "🌈",
      bg: "#BAE6FD",
      bg2: "#E0F2FE",
      preview: "linear-gradient(135deg, #38BDF8, #F472B6, #FACC15)",
      text: "#0C4A6E",
      accent: "#F472B6",
      pattern: "rainbow-wave",
      slotStyle: "cloud",
      decor: "cloud-doodle"
    },
    {
      id: "kraft-scrapbook",
      category: "Collage & Y2K",
      name: "Torn Kraft",
      icon: "📜",
      bg: "#E7DFD5",
      bg2: null,
      preview: "linear-gradient(135deg, #E7DFD5 55%, #C69C72 55%)",
      text: "#292524",
      accent: "#D97706",
      pattern: "torn-kraft",
      slotStyle: "polaroid-thin",
      decor: "kraft-collage"
    },
    {
      id: "mint-pink-checker",
      category: "Collage & Y2K",
      name: "Mint Checker",
      icon: "🌼",
      bg: "#FFFFFF",
      bg2: null,
      preview: "linear-gradient(135deg, #2DD4BF, #F472B6)",
      text: "#0F766E",
      accent: "#2DD4BF",
      pattern: "dual-checker",
      slotStyle: "clean",
      decor: "daisy-pop"
    },

    // HERO & COMIC (TERINSPIRASI SUPERHERO & KOMIK)
    {
      id: "stark-armor",
      category: "Hero & Comic",
      name: "Stark Armor",
      icon: "🦾",
      bg: "#7F1D1D",
      bg2: "#450A0A",
      preview: "linear-gradient(135deg, #991B1B, #450A0A)",
      text: "#FACC15",
      accent: "#FACC15",
      pattern: "tech-hud",
      decor: "stark"
    },
    {
      id: "captain-shield",
      category: "Hero & Comic",
      name: "First Avenger",
      icon: "🛡️",
      bg: "#1E3A8A",
      bg2: "#172554",
      preview: "linear-gradient(135deg, #1D4ED8, #DC2626)",
      text: "#FFFFFF",
      accent: "#EF4444",
      pattern: "star-shield",
      decor: "shield"
    },
    {
      id: "spider-verse",
      category: "Hero & Comic",
      name: "Spider-Verse",
      icon: "🕸️",
      bg: "#DC2626",
      bg2: "#1D4ED8",
      preview: "linear-gradient(135deg, #EF4444, #2563EB)",
      text: "#FFFFFF",
      accent: "#FDE047",
      pattern: "spider-web",
      decor: "spider"
    },
    {
      id: "cosmic-infinity",
      category: "Hero & Comic",
      name: "Cosmic Galaxy",
      icon: "🌌",
      bg: "#1E1B4B",
      bg2: "#3B0764",
      preview: "linear-gradient(135deg, #312E81, #581C87)",
      text: "#FDE047",
      accent: "#F59E0B",
      pattern: "cosmic",
      decor: "infinity"
    },
    {
      id: "gamma-smash",
      category: "Hero & Comic",
      name: "Gamma Comic",
      icon: "💥",
      bg: "#365314",
      bg2: "#1A2E05",
      preview: "linear-gradient(135deg, #65A30D, #581C87)",
      text: "#D9F99D",
      accent: "#A855F7",
      pattern: "halftone",
      decor: "comic"
    },
    {
      id: "comic-pop",
      category: "Hero & Comic",
      name: "Comic Boom!",
      icon: "⚡",
      bg: "#FEF08A",
      bg2: "#FDE047",
      preview: "linear-gradient(135deg, #FEF08A, #38BDF8)",
      text: "#18181B",
      accent: "#EF4444",
      pattern: "halftone",
      decor: "comic"
    },

    // ESTETIK (KOREAN BOOTH & SCRAPBOOK)
    {
      id: "potrek-strawberry-3shots",
      category: "Estetik",
      name: "Potrek Strawberry",
      icon: "🍓",
      desc: "Tema stroberi & pita kotak-kotak digambar langsung di canvas",
      bg: "#FDF7F2",
      bg2: null,
      preview: "linear-gradient(135deg, #FDF7F2, #FECDD3)",
      text: "#9F1239",
      accent: "#E11D48",
      pattern: "strawberry-gingham",
      slotStyle: "polaroid-thin",
      decor: "strawberry-frame"
    },
    {
      id: "coquette-lace",
      category: "Estetik",
      name: "Coquette Lace",
      icon: "🎀",
      bg: "#FFE4E6",
      bg2: "#FECDD3",
      preview: "linear-gradient(135deg, #FFE4E6, #FDA4AF)",
      text: "#9F1239",
      accent: "#FB7185",
      pattern: "lace",
      decor: "ribbon"
    },
    {
      id: "botanical-press",
      category: "Estetik",
      name: "Pressed Floral",
      icon: "🌿",
      bg: "#FAF7F0",
      bg2: "#F3EFE6",
      preview: "linear-gradient(135deg, #FAF7F0, #DCFCE7)",
      text: "#365314",
      accent: "#65A30D",
      pattern: "floral",
      decor: "floral"
    },
    {
      id: "cloud-dream",
      category: "Estetik",
      name: "Cloud Dream",
      icon: "☁️",
      bg: "#E0F2FE",
      bg2: "#FCE7F3",
      preview: "linear-gradient(135deg, #BAE6FD, #FBCFE8)",
      text: "#0369A1",
      accent: "#FFFFFF",
      pattern: "clouds",
      decor: "stars"
    },
    {
      id: "gingham-sage",
      category: "Estetik",
      name: "Sage Gingham",
      icon: "🧺",
      bg: "#ECFCCB",
      bg2: null,
      preview: "#ECFCCB",
      text: "#1A2E05",
      accent: "#84CC16",
      pattern: "gingham",
      decor: "polaroid"
    },
    {
      id: "strawberry-milk",
      category: "Estetik",
      name: "Berry Stripes",
      icon: "🍓",
      bg: "#FFF1F2",
      bg2: null,
      preview: "#FECDD3",
      text: "#BE123C",
      accent: "#FDA4AF",
      pattern: "stripes",
      decor: "ribbon"
    },
    {
      id: "aura-lavender",
      category: "Estetik",
      name: "Aura Dream",
      icon: "✨",
      bg: "#F3E8FF",
      bg2: "#FFE4E6",
      preview: "linear-gradient(135deg, #E9D5FF, #FECDD3)",
      text: "#581C87",
      accent: "#C084FC",
      pattern: "dots",
      decor: "stars"
    },

    // RETRO & EDITORIAL
    {
      id: "daily-news",
      category: "Retro",
      name: "Daily News",
      icon: "📰",
      bg: "#F4F1EA",
      bg2: "#E7E2D5",
      preview: "linear-gradient(135deg, #F4F1EA, #D6D3D1)",
      text: "#18181B",
      accent: "#52525B",
      pattern: "newspaper",
      decor: "polaroid"
    },
    {
      id: "film-roll",
      category: "Retro",
      name: "Cinema 35mm",
      icon: "🎞️",
      bg: "#09090B",
      bg2: null,
      preview: "#18181B",
      text: "#FACC15",
      accent: "#27272A",
      pattern: "film",
      decor: "none"
    },
    {
      id: "y2k-checker",
      category: "Retro",
      name: "Y2K Checker",
      icon: "🏁",
      bg: "#EEF2FF",
      bg2: null,
      preview: "#C7D2FE",
      text: "#1E1B4B",
      accent: "#6366F1",
      pattern: "checker",
      decor: "stars"
    },
    {
      id: "retro-amber",
      category: "Retro",
      name: "Amber Kodak",
      icon: "📷",
      bg: "#FEF3C7",
      bg2: null,
      preview: "#FDE68A",
      text: "#78350F",
      accent: "#D97706",
      pattern: "film",
      decor: "polaroid"
    },

    // MINIMAL
    {
      id: "pure-white",
      category: "Minimal",
      name: "Pure White",
      icon: "🤍",
      bg: "#FFFFFF",
      bg2: null,
      preview: "#FFFFFF",
      text: "#18181B",
      accent: "#E4E4E7",
      pattern: "none",
      decor: "none"
    },
    {
      id: "editorial-cream",
      category: "Minimal",
      name: "Editorial Cream",
      icon: "🤎",
      bg: "#FDF6EC",
      bg2: null,
      preview: "#FDF6EC",
      text: "#431407",
      accent: "#D6D3D1",
      pattern: "none",
      decor: "polaroid"
    },
    {
      id: "midnight-noir",
      category: "Minimal",
      name: "Midnight Noir",
      icon: "🖤",
      bg: "#18181B",
      bg2: null,
      preview: "#18181B",
      text: "#FAFAFA",
      accent: "#3F3F46",
      pattern: "none",
      decor: "none"
    },
    {
      id: "matcha-grid",
      category: "Minimal",
      name: "Note Grid",
      icon: "🗒️",
      bg: "#F8FAFC",
      bg2: null,
      preview: "#E2E8F0",
      text: "#0F172A",
      accent: "#94A3B8",
      pattern: "grid",
      decor: "polaroid"
    },

    // EVENT
    {
      id: "birthday-pop",
      category: "Event",
      name: "Birthday Confetti",
      icon: "🎂",
      bg: "#FEF9C3",
      bg2: "#FCE7F3",
      preview: "linear-gradient(135deg, #FEF08A, #FBCFE8)",
      text: "#854D0E",
      accent: "#F43F5E",
      pattern: "dots",
      decor: "ribbon"
    },
    {
      id: "valentine-rose",
      category: "Event",
      name: "Love Letter",
      icon: "💌",
      bg: "#FECDD3",
      bg2: "#FFE4E6",
      preview: "#FDA4AF",
      text: "#9F1239",
      accent: "#E11D48",
      pattern: "lace",
      decor: "ribbon"
    },
    {
      id: "grad-gold",
      category: "Event",
      name: "Graduation Gold",
      icon: "🎓",
      bg: "#1E1B4B",
      bg2: "#0F172A",
      preview: "#1E1B4B",
      text: "#FDE047",
      accent: "#FACC15",
      pattern: "cosmic",
      decor: "stars"
    },
    {
      id: "concert-vip",
      category: "Event",
      name: "Concert VIP",
      icon: "🎤",
      bg: "#18181B",
      bg2: "#311042",
      preview: "linear-gradient(135deg, #18181B, #701A75)",
      text: "#D9F99D",
      accent: "#E879F9",
      pattern: "tech-hud",
      decor: "stars"
    }
  ],

  FILTER_CATEGORIES: ["Semua", "Korean & Soft", "Analog Film", "Retro & Moody", "B&W"],

  FILTERS: [
    { id: "normal", category: "Korean & Soft", name: "Original", swatch: "#E4E4E7", css: "none" },
    { id: "seoul-milk", category: "Korean & Soft", name: "Seoul Milk", swatch: "#FFF1F2", css: "brightness(108%) contrast(92%) saturate(95%)" },
    { id: "peach-soda", category: "Korean & Soft", name: "Peach Soda", swatch: "#FDBA74", css: "brightness(106%) contrast(96%) saturate(122%) sepia(14%) hue-rotate(-8deg)" },
    { id: "soft-glow", category: "Korean & Soft", name: "Soft Glow", swatch: "#FDE68A", css: "brightness(107%) contrast(90%) saturate(112%)" },
    { id: "airy-pastel", category: "Korean & Soft", name: "Airy Pastel", swatch: "#BAE6FD", css: "brightness(110%) contrast(88%) saturate(105%) hue-rotate(6deg)" },

    { id: "kodak-portra", category: "Analog Film", name: "Portra 400", swatch: "#F59E0B", css: "brightness(104%) contrast(104%) saturate(118%) sepia(16%)" },
    { id: "fuji-superia", category: "Analog Film", name: "Fuji Superia", swatch: "#34D399", css: "brightness(102%) contrast(108%) saturate(125%) hue-rotate(8deg)" },
    { id: "kodak-gold", category: "Analog Film", name: "Kodak Gold", swatch: "#D97706", css: "brightness(103%) contrast(110%) saturate(135%) sepia(28%)" },
    { id: "cinestill-800t", category: "Analog Film", name: "Cinestill 800T", swatch: "#38BDF8", css: "brightness(98%) contrast(116%) saturate(120%) hue-rotate(-16deg)" },
    { id: "agfa-vista", category: "Analog Film", name: "Agfa Vista", swatch: "#FB7185", css: "brightness(103%) contrast(112%) saturate(130%) sepia(12%) hue-rotate(-6deg)" },

    { id: "disposable-98", category: "Retro & Moody", name: "Disposable '98", swatch: "#A3E635", css: "brightness(101%) contrast(114%) saturate(115%) sepia(32%) hue-rotate(10deg)" },
    { id: "vintage-90s", category: "Retro & Moody", name: "90s Warm", swatch: "#B45309", css: "sepia(45%) contrast(96%) brightness(99%) saturate(110%)" },
    { id: "tokyo-night", category: "Retro & Moody", name: "Tokyo Blue", swatch: "#6366F1", css: "hue-rotate(-15deg) saturate(122%) contrast(110%) brightness(100%)" },
    { id: "golden-hour", category: "Retro & Moody", name: "Golden Hour", swatch: "#FACC15", css: "sepia(35%) saturate(145%) contrast(106%) brightness(104%)" },
    { id: "faded-polaroid", category: "Retro & Moody", name: "Faded Polaroid", swatch: "#D6D3D1", css: "brightness(108%) contrast(84%) saturate(85%) sepia(22%)" },
    { id: "cyber-pop", category: "Retro & Moody", name: "Cyber Pop", swatch: "#E879F9", css: "contrast(122%) saturate(145%) hue-rotate(18deg)" },

    { id: "bw-classic", category: "B&W", name: "B&W Mono", swatch: "#52525B", css: "grayscale(100%) contrast(115%)" },
    { id: "ilford-hp5", category: "B&W", name: "Ilford HP5", swatch: "#27272A", css: "grayscale(100%) contrast(135%) brightness(98%)" },
    { id: "noir-cinema", category: "B&W", name: "Noir High-Con", swatch: "#09090B", css: "grayscale(100%) contrast(155%) brightness(92%)" },
    { id: "silver-soft", category: "B&W", name: "Silver Soft", swatch: "#A1A1AA", css: "grayscale(100%) contrast(95%) brightness(108%)" }
  ],

  POSES: [
    "Peace Sign & Senyum Lebar ✌️",
    "Finger Heart ala Korea 🫰",
    "Ekspresi Kaget Lucu 😲",
    "Flower Pose di Dagu 🌸",
    "Gaya Cool Tanpa Senyum 😎",
    "High Five ke Kamera 🖐️"
  ]
};
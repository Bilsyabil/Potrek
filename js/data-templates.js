window.Potrek = window.Potrek || {};

Potrek.Templates = {
  LAYOUTS: {
    "4-strip": { id: "4-strip", label: "4 Shots Strip", slots: 4, cols: 1, rows: 4 },
    "3-strip": { id: "3-strip", label: "3 Shots Strip", slots: 3, cols: 1, rows: 3 },
    "2x2-grid": { id: "2x2-grid", label: "2×2 Grid Box", slots: 4, cols: 2, rows: 2 }
  },

  CATEGORIES: ["Semua", "Minimal", "Estetik", "Retro", "Event"],

  ITEMS: [
    // MINIMAL
    { id: "pure-white", category: "Minimal", name: "Pure White", bg: "#FFFFFF", text: "#18181B", pattern: "none" },
    { id: "editorial-cream", category: "Minimal", name: "Editorial Cream", bg: "#FDF6EC", text: "#431407", pattern: "none" },
    { id: "midnight-noir", category: "Minimal", name: "Midnight Noir", bg: "#18181B", text: "#FAFAFA", pattern: "none" },
    { id: "slate-ash", category: "Minimal", name: "Slate Ash", bg: "#E4E4E7", text: "#18181B", pattern: "none" },

    // ESTETIK
    { id: "sakura-dots", category: "Estetik", name: "Sakura Polka", bg: "#FFE4E6", text: "#881337", pattern: "dots" },
    { id: "matcha-grid", category: "Estetik", name: "Matcha Grid", bg: "#ECFCCB", text: "#1A2E05", pattern: "grid" },
    { id: "sky-cloud", category: "Estetik", name: "Sky Pastel", bg: "#E0F2FE", text: "#0C4A6E", pattern: "dots" },
    { id: "lavender-mist", category: "Estetik", name: "Lavender Grid", bg: "#F3E8FF", text: "#581C87", pattern: "grid" },

    // RETRO
    { id: "y2k-checker", category: "Retro", name: "Y2K Checker", bg: "#EEF2FF", text: "#1E1B4B", pattern: "checker" },
    { id: "film-roll", category: "Retro", name: "Cinema Film", bg: "#09090B", text: "#FACC15", pattern: "film" },
    { id: "retro-amber", category: "Retro", name: "Amber Kodak", bg: "#FEF3C7", text: "#78350F", pattern: "film" },
    { id: "mint-checker", category: "Retro", name: "Mint Checker", bg: "#D1FAE5", text: "#064E3B", pattern: "checker" },

    // EVENT
    { id: "birthday-pop", category: "Event", name: "Birthday Pop", bg: "#FEF08A", text: "#854D0E", pattern: "dots" },
    { id: "valentine-rose", category: "Event", name: "Love Letter", bg: "#FECDD3", text: "#9F1239", pattern: "dots" },
    { id: "grad-gold", category: "Event", name: "Graduation Gold", bg: "#1E1B4B", text: "#FDE047", pattern: "none" }
  ],

  FILTER_CATEGORIES: ["Semua", "Korean & Soft", "Analog Film", "Retro & Moody", "B&W"],

  // 20 KOLEKSI FILM FILTER STUDIO & ANALOG
  FILTERS: [
    // KOREAN & SOFT
    { id: "normal", category: "Korean & Soft", name: "Original", swatch: "#E4E4E7", css: "none" },
    { id: "seoul-milk", category: "Korean & Soft", name: "Seoul Milk", swatch: "#FFF1F2", css: "brightness(108%) contrast(92%) saturate(95%)" },
    { id: "peach-soda", category: "Korean & Soft", name: "Peach Soda", swatch: "#FDBA74", css: "brightness(106%) contrast(96%) saturate(122%) sepia(14%) hue-rotate(-8deg)" },
    { id: "soft-glow", category: "Korean & Soft", name: "Soft Glow", swatch: "#FDE68A", css: "brightness(107%) contrast(90%) saturate(112%)" },
    { id: "airy-pastel", category: "Korean & Soft", name: "Airy Pastel", swatch: "#BAE6FD", css: "brightness(110%) contrast(88%) saturate(105%) hue-rotate(6deg)" },

    // ANALOG FILM
    { id: "kodak-portra", category: "Analog Film", name: "Portra 400", swatch: "#F59E0B", css: "brightness(104%) contrast(104%) saturate(118%) sepia(16%)" },
    { id: "fuji-superia", category: "Analog Film", name: "Fuji Superia", swatch: "#34D399", css: "brightness(102%) contrast(108%) saturate(125%) hue-rotate(8deg)" },
    { id: "kodak-gold", category: "Analog Film", name: "Kodak Gold", swatch: "#D97706", css: "brightness(103%) contrast(110%) saturate(135%) sepia(28%)" },
    { id: "cinestill-800t", category: "Analog Film", name: "Cinestill 800T", swatch: "#38BDF8", css: "brightness(98%) contrast(116%) saturate(120%) hue-rotate(-16deg)" },
    { id: "agfa-vista", category: "Analog Film", name: "Agfa Vista", swatch: "#FB7185", css: "brightness(103%) contrast(112%) saturate(130%) sepia(12%) hue-rotate(-6deg)" },

    // RETRO & MOODY
    { id: "disposable-98", category: "Retro & Moody", name: "Disposable '98", swatch: "#A3E635", css: "brightness(101%) contrast(114%) saturate(115%) sepia(32%) hue-rotate(10deg)" },
    { id: "vintage-90s", category: "Retro & Moody", name: "90s Warm", swatch: "#B45309", css: "sepia(45%) contrast(96%) brightness(99%) saturate(110%)" },
    { id: "tokyo-night", category: "Retro & Moody", name: "Tokyo Blue", swatch: "#6366F1", css: "hue-rotate(-15deg) saturate(122%) contrast(110%) brightness(100%)" },
    { id: "golden-hour", category: "Retro & Moody", name: "Golden Hour", swatch: "#FACC15", css: "sepia(35%) saturate(145%) contrast(106%) brightness(104%)" },
    { id: "faded-polaroid", category: "Retro & Moody", name: "Faded Polaroid", swatch: "#D6D3D1", css: "brightness(108%) contrast(84%) saturate(85%) sepia(22%)" },
    { id: "cyber-pop", category: "Retro & Moody", name: "Cyber Pop", swatch: "#E879F9", css: "contrast(122%) saturate(145%) hue-rotate(18deg)" },

    // B&W (HITAM PUTIH)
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
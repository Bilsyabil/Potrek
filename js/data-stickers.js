window.Potrek = window.Potrek || {};

(function () {
  function svgToDataUrl(svgString) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString.trim());
  }

  Potrek.Stickers = {
    CATEGORIES: ["Semua", "Coquette", "Y2K", "Tape & Stamp", "Cute"],

    ITEMS: [
      // COQUETTE
      {
        id: "pink-ribbon",
        category: "Coquette",
        name: "Pink Ribbon",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
            <path d="M70 66 C45 36, 15 44, 24 72 C30 90, 56 80, 70 70 Z" fill="#FB7185" stroke="#18181B" stroke-width="4"/>
            <path d="M70 66 C95 36, 125 44, 116 72 C110 90, 84 80, 70 70 Z" fill="#FB7185" stroke="#18181B" stroke-width="4"/>
            <path d="M64 72 L42 114 L56 108 L68 76 Z" fill="#FDA4AF" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <path d="M76 72 L98 114 L84 108 L72 76 Z" fill="#FDA4AF" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="70" cy="69" r="10" fill="#FFE4E6" stroke="#18181B" stroke-width="4"/>
          </svg>
        `)
      },
      {
        id: "cherry-pair",
        category: "Coquette",
        name: "Sweet Cherry",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
            <path d="M46 86 Q66 36 96 26" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
            <path d="M94 92 Q92 48 96 26" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
            <path d="M96 26 C114 20, 124 34, 108 42 C98 46, 94 34, 96 26 Z" fill="#4ADE80" stroke="#18181B" stroke-width="3.5"/>
            <circle cx="44" cy="94" r="22" fill="#F43F5E" stroke="#18181B" stroke-width="4"/>
            <circle cx="94" cy="98" r="22" fill="#E11D48" stroke="#18181B" stroke-width="4"/>
            <circle cx="37" cy="87" r="5" fill="#FFE4E6"/>
            <circle cx="87" cy="91" r="5" fill="#FFE4E6"/>
          </svg>
        `)
      },
      {
        id: "angel-wing",
        category: "Coquette",
        name: "Angel Wing",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120">
            <path d="M22 65 C18 32, 58 18, 92 42 C112 56, 132 54, 142 66 C126 78, 108 76, 98 84 C84 96, 62 94, 52 84 C34 86, 24 76, 22 65 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <path d="M48 56 Q72 52 94 64" fill="none" stroke="#93C5FD" stroke-width="4" stroke-linecap="round"/>
          </svg>
        `)
      },

      // Y2K
      {
        id: "y2k-sparkle",
        category: "Y2K",
        name: "Y2K Sparkle",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
            <path d="M62 14 L74 52 L112 64 L74 76 L62 114 L50 76 L12 64 L50 52 Z" fill="#D9F99D" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <path d="M108 18 L113 33 L128 38 L113 43 L108 58 L103 43 L88 38 L103 33 Z" fill="#FF5A36" stroke="#18181B" stroke-width="3" stroke-linejoin="round"/>
          </svg>
        `)
      },
      {
        id: "chrome-star",
        category: "Y2K",
        name: "Pop Star",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
            <polygon points="70,12 87,48 126,53 97,80 105,119 70,100 35,119 43,80 14,53 53,48" fill="#FDE047" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="58" cy="66" r="4" fill="#18181B"/>
            <circle cx="82" cy="66" r="4" fill="#18181B"/>
            <path d="M62 78 Q70 86 78 78" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/>
          </svg>
        `)
      },
      {
        id: "cyber-heart",
        category: "Y2K",
        name: "Pixel Heart",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
            <path d="M70 116 L24 70 C10 54, 16 28, 38 24 C52 22, 64 32, 70 42 C76 32, 88 22, 102 24 C124 28, 130 54, 116 70 Z" fill="#FF5A36" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <ellipse cx="42" cy="44" rx="8" ry="5" transform="rotate(-30 42 44)" fill="#FFFFFF"/>
          </svg>
        `)
      },

      // TAPE & STAMP
      {
        id: "washi-tape",
        category: "Tape & Stamp",
        name: "Washi Tape",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="180" height="70" viewBox="0 0 180 70">
            <polygon points="10,14 170,10 164,34 172,58 8,60 16,36" fill="#FDE68A" fill-opacity="0.92" stroke="#18181B" stroke-width="3"/>
            <line x1="26" y1="26" x2="152" y2="24" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 8"/>
            <line x1="26" y1="44" x2="152" y2="42" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 8"/>
          </svg>
        `)
      },
      {
        id: "stamp-bestie",
        category: "Tape & Stamp",
        name: "Bestie Stamp",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="180" height="80" viewBox="0 0 180 80">
            <rect x="8" y="10" width="164" height="60" rx="14" fill="#D9F99D" stroke="#18181B" stroke-width="4"/>
            <text x="90" y="48" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#18181B">BESTIE ✦ 26</text>
          </svg>
        `)
      },
      {
        id: "stamp-memory",
        category: "Tape & Stamp",
        name: "Core Memory",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="190" height="80" viewBox="0 0 190 80">
            <rect x="8" y="12" width="174" height="56" rx="28" fill="#18181B" stroke="#FFFFFF" stroke-width="3"/>
            <text x="95" y="47" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="19" fill="#D9F99D">CORE MEMORY ★</text>
          </svg>
        `)
      },

      // CUTE
      {
        id: "cat-ears",
        category: "Cute",
        name: "Kitty Ears",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="180" height="90" viewBox="0 0 180 90">
            <polygon points="20,80 42,14 78,72" fill="#18181B" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="33,68 45,30 65,64" fill="#FDA4AF"/>
            <polygon points="102,72 138,14 160,80" fill="#18181B" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="115,64 135,30 147,68" fill="#FDA4AF"/>
          </svg>
        `)
      },
      {
        id: "bunny-face",
        category: "Cute",
        name: "Mochi Bunny",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="140" height="150" viewBox="0 0 140 150">
            <ellipse cx="52" cy="38" rx="12" ry="30" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
            <ellipse cx="88" cy="38" rx="12" ry="30" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
            <ellipse cx="52" cy="40" rx="5" ry="18" fill="#FDA4AF"/>
            <ellipse cx="88" cy="40" rx="5" ry="18" fill="#FDA4AF"/>
            <ellipse cx="70" cy="96" rx="44" ry="36" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
            <circle cx="55" cy="92" r="4.5" fill="#18181B"/>
            <circle cx="85" cy="92" r="4.5" fill="#18181B"/>
            <circle cx="45" cy="102" r="6" fill="#FDA4AF"/>
            <circle cx="95" cy="102" r="6" fill="#FDA4AF"/>
            <path d="M64 103 Q70 109 76 103" fill="none" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
          </svg>
        `)
      },
      {
        id: "crown-gold",
        category: "Cute",
        name: "Mini Crown",
        src: svgToDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" width="150" height="110" viewBox="0 0 150 110">
            <polygon points="20,88 16,32 50,58 75,20 100,58 134,32 130,88" fill="#FACC15" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="16" cy="26" r="6" fill="#FF5A36" stroke="#18181B" stroke-width="3"/>
            <circle cx="75" cy="14" r="7" fill="#FF5A36" stroke="#18181B" stroke-width="3"/>
            <circle cx="134" cy="26" r="6" fill="#FF5A36" stroke="#18181B" stroke-width="3"/>
          </svg>
        `)
      }

      // CONTOH MENAMBAH STIKER PNG KUSTOM DARI FOLDER assets/stickers/:
      // { id: "my-png-1", category: "Cute", name: "Stiker Saya", src: "assets/stickers/stiker1.png" }
    ]
  };
})();
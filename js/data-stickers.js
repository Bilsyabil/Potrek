window.Potrek = window.Potrek || {};

Potrek.Stickers = (function () {
  function toDataUri(svgStr) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgStr.trim());
  }

  function badgeSvg(bg, border, label, subColor = "#18181B") {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="${bg}" stroke="${border}" stroke-width="6"/>
        <text x="60" y="68" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="22" font-weight="900" fill="${subColor}">${label}</text>
      </svg>
    `;
  }

  function pillSvg(bg, border, label, textColor = "#18181B") {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 80">
        <rect x="8" y="14" width="124" height="52" rx="26" fill="${bg}" stroke="${border}" stroke-width="5"/>
        <text x="70" y="48" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="20" font-weight="900" fill="${textColor}">${label}</text>
      </svg>
    `;
  }

  const RAW_ITEMS = [
    // HERO & COMIC (9 STIKER)
    {
      id: "arc-reactor",
      category: "Hero & Comic",
      name: "Arc Core",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#18181B" stroke="#FACC15" stroke-width="6"/>
          <circle cx="60" cy="60" r="34" fill="#0284C7" stroke="#E0F2FE" stroke-width="4"/>
          <circle cx="60" cy="60" r="16" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M60 12 V26 M60 94 V108 M12 60 H26 M94 60 H108" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "hero-shield",
      category: "Hero & Comic",
      name: "Star Shield",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="#DC2626" stroke="#18181B" stroke-width="5"/>
          <circle cx="60" cy="60" r="38" fill="#FFFFFF"/>
          <circle cx="60" cy="60" r="25" fill="#DC2626"/>
          <circle cx="60" cy="60" r="14" fill="#1D4ED8"/>
          <polygon points="60,47 64,56 74,56 66,62 69,71 60,65 51,71 54,62 46,56 56,56" fill="#FFFFFF"/>
        </svg>
      `
    },
    {
      id: "spider-mask",
      category: "Hero & Comic",
      name: "Web Hero",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <ellipse cx="60" cy="62" rx="42" ry="50" fill="#EF4444" stroke="#18181B" stroke-width="5"/>
          <path d="M60 12 V112 M18 62 H102 M26 28 L94 96 M94 28 L26 96" stroke="#18181B" stroke-width="2.5" opacity="0.65"/>
          <path d="M22 52 Q38 42 48 60 Q35 68 22 52 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
          <path d="M98 52 Q82 42 72 60 Q85 68 98 52 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "thunder-hammer",
      category: "Hero & Comic",
      name: "Mjolnir",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <rect x="54" y="54" width="12" height="54" rx="5" fill="#78350F" stroke="#18181B" stroke-width="4"/>
          <rect x="24" y="18" width="72" height="40" rx="6" fill="#94A3B8" stroke="#18181B" stroke-width="5"/>
          <path d="M30 24 H90" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
          <circle cx="60" cy="106" r="7" fill="#D97706" stroke="#18181B" stroke-width="3"/>
        </svg>
      `
    },
    {
      id: "infinity-gems",
      category: "Hero & Comic",
      name: "Power Gems",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#1E1B4B" stroke="#FDE047" stroke-width="4"/>
          <circle cx="60" cy="24" r="9" fill="#EF4444" stroke="#FFF" stroke-width="2"/>
          <circle cx="92" cy="44" r="9" fill="#3B82F6" stroke="#FFF" stroke-width="2"/>
          <circle cx="84" cy="84" r="9" fill="#FACC15" stroke="#FFF" stroke-width="2"/>
          <circle cx="36" cy="84" r="9" fill="#10B981" stroke="#FFF" stroke-width="2"/>
          <circle cx="28" cy="44" r="9" fill="#A855F7" stroke="#FFF" stroke-width="2"/>
          <circle cx="60" cy="60" r="11" fill="#F97316" stroke="#FFF" stroke-width="2"/>
        </svg>
      `
    },
    {
      id: "comic-pow",
      category: "Hero & Comic",
      name: "POW!",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="60,8 73,32 102,22 92,50 114,68 88,82 94,110 66,96 44,114 40,86 12,86 28,62 12,38 40,36" fill="#FACC15" stroke="#18181B" stroke-width="5" stroke-linejoin="round"/>
          <text x="60" y="69" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="28" fill="#DC2626" stroke="#18181B" stroke-width="1.5">POW!</text>
        </svg>
      `
    },
    {
      id: "lightning-bolt",
      category: "Hero & Comic",
      name: "Thunder Bolt",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="68,12 28,66 56,66 48,108 92,52 64,52" fill="#FACC15" stroke="#18181B" stroke-width="5" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      id: "hero-star-badge",
      category: "Hero & Comic",
      name: "Hero Star",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="60,12 75,42 108,46 84,69 90,102 60,86 30,102 36,69 12,46 45,42" fill="#EF4444" stroke="#18181B" stroke-width="5" stroke-linejoin="round"/>
          <polygon points="60,28 69,47 90,50 75,64 79,85 60,75 41,85 45,64 30,50 51,47" fill="#FDE047"/>
        </svg>
      `
    },
    {
      id: "comic-zap",
      category: "Hero & Comic",
      name: "ZAP!",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="60,10 76,34 104,28 92,54 112,72 84,82 88,110 60,94 32,110 36,82 8,72 28,54 16,28 44,34" fill="#38BDF8" stroke="#18181B" stroke-width="5" stroke-linejoin="round"/>
          <text x="60" y="69" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="28" fill="#FEF08A" stroke="#18181B" stroke-width="1.5">ZAP!</text>
        </svg>
      `
    },

    // CARTOON & Y2K (10 STIKER)
    {
      id: "retro-smiley",
      category: "Cartoon & Y2K",
      name: "Groovy Smile",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#FACC15" stroke="#18181B" stroke-width="5"/>
          <ellipse cx="43" cy="48" rx="6" ry="11" fill="#18181B"/>
          <ellipse cx="77" cy="48" rx="6" ry="11" fill="#18181B"/>
          <path d="M34 68 Q60 94 86 68" fill="none" stroke="#18181B" stroke-width="6" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "cool-cat",
      category: "Cartoon & Y2K",
      name: "Cool Kitty",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="24,46 30,16 50,34" fill="#FDBA74" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="96,46 90,16 70,34" fill="#FDBA74" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="60" cy="66" rx="42" ry="36" fill="#FED7AA" stroke="#18181B" stroke-width="5"/>
          <rect x="28" y="52" width="26" height="16" rx="3" fill="#18181B"/>
          <rect x="66" y="52" width="26" height="16" rx="3" fill="#18181B"/>
          <line x1="54" y1="58" x2="66" y2="58" stroke="#18181B" stroke-width="4"/>
          <polygon points="56,74 64,74 60,80" fill="#FB7185"/>
          <path d="M48 84 Q60 92 72 84" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "y2k-cd",
      category: "Cartoon & Y2K",
      name: "Holo CD",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="cdGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#67E8F9"/>
              <stop offset="50%" stop-color="#F0ABFC"/>
              <stop offset="100%" stop-color="#FDE047"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="url(#cdGrad)" stroke="#18181B" stroke-width="4"/>
          <circle cx="60" cy="60" r="24" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.8"/>
          <circle cx="60" cy="60" r="14" fill="#FAF8F5" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "cherry-duo",
      category: "Cartoon & Y2K",
      name: "Sweet Cherry",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M40 72 Q46 32 72 22 Q62 46 82 72" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="78" cy="24" rx="14" ry="7" transform="rotate(-20 78 24)" fill="#22C55E" stroke="#18181B" stroke-width="3"/>
          <circle cx="40" cy="78" r="22" fill="#EF4444" stroke="#18181B" stroke-width="4"/>
          <circle cx="82" cy="80" r="22" fill="#EF4444" stroke="#18181B" stroke-width="4"/>
          <circle cx="33" cy="70" r="5" fill="#FCA5A5"/>
          <circle cx="75" cy="72" r="5" fill="#FCA5A5"/>
        </svg>
      `
    },
    {
      id: "pixel-heart",
      category: "Cartoon & Y2K",
      name: "Pixel Heart",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M60 102 L22 64 C10 52 12 28 30 22 C44 18 55 26 60 36 C65 26 76 18 90 22 C108 28 110 52 98 64 Z" fill="#FB7185" stroke="#18181B" stroke-width="5" stroke-linejoin="round"/>
          <circle cx="34" cy="40" r="6" fill="#FFE4E6"/>
        </svg>
      `
    },
    {
      id: "daisy-flower",
      category: "Cartoon & Y2K",
      name: "Happy Daisy",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <g fill="#FFFFFF" stroke="#18181B" stroke-width="4">
            <circle cx="60" cy="24" r="18"/>
            <circle cx="60" cy="96" r="18"/>
            <circle cx="24" cy="60" r="18"/>
            <circle cx="96" cy="60" r="18"/>
            <circle cx="34" cy="34" r="17"/>
            <circle cx="86" cy="34" r="17"/>
            <circle cx="34" cy="86" r="17"/>
            <circle cx="86" cy="86" r="17"/>
          </g>
          <circle cx="60" cy="60" r="20" fill="#FACC15" stroke="#18181B" stroke-width="4"/>
          <circle cx="53" cy="56" r="3" fill="#18181B"/>
          <circle cx="67" cy="56" r="3" fill="#18181B"/>
          <path d="M53 65 Q60 72 67 65" fill="none" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "dizzy-smiley",
      category: "Cartoon & Y2K",
      name: "Dizzy Mood",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#BEF264" stroke="#18181B" stroke-width="5"/>
          <path d="M35 42 L49 56 M49 42 L35 56" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M71 42 L85 56 M85 42 L71 56" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M38 74 Q49 65 60 74 Q71 83 82 74" fill="none" stroke="#18181B" stroke-width="5" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "retro-dice",
      category: "Cartoon & Y2K",
      name: "Lucky Dice",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <rect x="20" y="20" width="80" height="80" rx="18" fill="#FFFFFF" stroke="#18181B" stroke-width="5"/>
          <circle cx="42" cy="42" r="7" fill="#EF4444"/>
          <circle cx="78" cy="42" r="7" fill="#18181B"/>
          <circle cx="60" cy="60" r="8" fill="#EF4444"/>
          <circle cx="42" cy="78" r="7" fill="#18181B"/>
          <circle cx="78" cy="78" r="7" fill="#EF4444"/>
        </svg>
      `
    },
    {
      id: "smiley-tongue",
      category: "Cartoon & Y2K",
      name: "Silly Smile",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#FDE047" stroke="#18181B" stroke-width="5"/>
          <circle cx="43" cy="46" r="6" fill="#18181B"/>
          <circle cx="77" cy="46" r="6" fill="#18181B"/>
          <path d="M34 66 Q60 82 86 66" fill="none" stroke="#18181B" stroke-width="5" stroke-linecap="round"/>
          <path d="M52 72 V88 A8 8 0 0 0 68 88 V72 Z" fill="#FB7185" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "y2k-butterfly",
      category: "Cartoon & Y2K",
      name: "Y2K Wing",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M60 54 C36 18 10 26 18 54 C22 68 42 64 60 62 Z" fill="#C084FC" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <path d="M60 54 C84 18 110 26 102 54 C98 68 78 64 60 62 Z" fill="#C084FC" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <path d="M60 62 C40 66 24 84 36 96 C46 104 56 84 60 68 Z" fill="#F472B6" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <path d="M60 62 C80 66 96 84 84 96 C74 104 64 84 60 68 Z" fill="#F472B6" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <rect x="56" y="36" width="8" height="54" rx="4" fill="#18181B"/>
        </svg>
      `
    },

    // PLANET & SPACE (9 STIKER)
    {
      id: "saturn-ring",
      category: "Planet & Space",
      name: "Saturn Orbit",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="28" fill="#F59E0B" stroke="#18181B" stroke-width="4"/>
          <path d="M26 50 H94 M22 62 H98 M28 74 H92" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="60" cy="60" rx="54" ry="15" transform="rotate(-24 60 60)" fill="none" stroke="#FDE047" stroke-width="7"/>
          <ellipse cx="60" cy="60" rx="54" ry="15" transform="rotate(-24 60 60)" fill="none" stroke="#18181B" stroke-width="2.5"/>
        </svg>
      `
    },
    {
      id: "pastel-earth",
      category: "Planet & Space",
      name: "Dream Planet",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="44" fill="#38BDF8" stroke="#18181B" stroke-width="5"/>
          <path d="M32 36 Q48 28 56 44 Q46 56 30 50 Z" fill="#86EFAC"/>
          <path d="M64 62 Q82 56 88 74 Q74 88 60 78 Z" fill="#F9A8D4"/>
          <circle cx="42" cy="36" r="7" fill="#FFFFFF" opacity="0.45"/>
        </svg>
      `
    },
    {
      id: "crescent-moon",
      category: "Planet & Space",
      name: "Sleepy Moon",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M76 20 A42 42 0 1 0 98 84 A34 34 0 1 1 76 20 Z" fill="#FDE047" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="44" cy="54" r="3" fill="#18181B"/>
          <path d="M40 64 Q46 69 52 64" fill="none" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "rocket-blast",
      category: "Planet & Space",
      name: "Star Rocket",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="34,76 18,92 38,94" fill="#EF4444" stroke="#18181B" stroke-width="3.5"/>
          <path d="M60 16 C82 28 88 56 76 80 L44 80 C32 56 38 28 60 16 Z" fill="#F8FAFC" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="60" cy="48" r="11" fill="#38BDF8" stroke="#18181B" stroke-width="4"/>
          <path d="M46 84 Q60 112 74 84 Z" fill="#FB923C" stroke="#18181B" stroke-width="3.5"/>
        </svg>
      `
    },
    {
      id: "sparkle-star",
      category: "Planet & Space",
      name: "4-Point Spark",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M60 10 Q66 54 110 60 Q66 66 60 110 Q54 66 10 60 Q54 54 60 10 Z" fill="#FDE047" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      id: "ufo-beam",
      category: "Planet & Space",
      name: "Mini UFO",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M36 54 C36 30 84 30 84 54 Z" fill="#A5F3FC" stroke="#18181B" stroke-width="4"/>
          <ellipse cx="60" cy="60" rx="46" ry="15" fill="#C084FC" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="38" cy="60" r="4" fill="#FEF08A"/>
          <circle cx="60" cy="63" r="4" fill="#FEF08A"/>
          <circle cx="82" cy="60" r="4" fill="#FEF08A"/>
        </svg>
      `
    },
    {
      id: "mars-crater",
      category: "Planet & Space",
      name: "Red Mars",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="44" fill="#FB7185" stroke="#18181B" stroke-width="5"/>
          <circle cx="42" cy="44" r="9" fill="#E11D48" opacity="0.55"/>
          <circle cx="74" cy="68" r="11" fill="#E11D48" opacity="0.55"/>
          <circle cx="52" cy="78" r="6" fill="#E11D48" opacity="0.55"/>
        </svg>
      `
    },
    {
      id: "shooting-star",
      category: "Planet & Space",
      name: "Comet Trail",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <line x1="20" y1="96" x2="66" y2="50" stroke="#7DD3FC" stroke-width="6" stroke-linecap="round"/>
          <line x1="34" y1="102" x2="72" y2="64" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>
          <polygon points="82,22 89,39 108,41 93,53 98,72 82,62 66,72 71,53 56,41 75,39" fill="#FDE047" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      id: "astronaut-helmet",
      category: "Planet & Space",
      name: "Astro Helm",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="46" fill="#F8FAFC" stroke="#18181B" stroke-width="5"/>
          <rect x="30" y="34" width="60" height="40" rx="16" fill="#1E1B4B" stroke="#18181B" stroke-width="4"/>
          <path d="M38 44 L52 62" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/>
          <circle cx="60" cy="88" r="6" fill="#FACC15" stroke="#18181B" stroke-width="2.5"/>
        </svg>
      `
    },

    // COQUETTE & POP (9 STIKER)
    {
      id: "pink-ribbon",
      category: "Coquette & Pop",
      name: "Coquette Bow",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M52 56 L22 34 C14 42 16 64 26 70 L52 62 Z" fill="#FDA4AF" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <path d="M68 56 L98 34 C106 42 104 64 94 70 L68 62 Z" fill="#FDA4AF" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <path d="M54 66 L38 98 L50 96 L60 72 L70 96 L82 98 L66 66 Z" fill="#FB7185" stroke="#18181B" stroke-width="4" stroke-linejoin="round"/>
          <rect x="50" y="50" width="20" height="18" rx="6" fill="#F43F5E" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "strawberry-pop",
      category: "Coquette & Pop",
      name: "Berry Cute",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M36 22 L60 34 L84 22 L72 38 L48 38 Z" fill="#22C55E" stroke="#18181B" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M28 42 C28 32 92 32 92 42 C96 72 74 102 60 102 C46 102 24 72 28 42 Z" fill="#F43F5E" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="46" cy="56" r="3" fill="#FEF08A"/>
          <circle cx="64" cy="52" r="3" fill="#FEF08A"/>
          <circle cx="76" cy="64" r="3" fill="#FEF08A"/>
          <circle cx="52" cy="74" r="3" fill="#FEF08A"/>
          <circle cx="66" cy="80" r="3" fill="#FEF08A"/>
        </svg>
      `
    },
    {
      id: "matcha-cup",
      category: "Coquette & Pop",
      name: "Matcha Latte",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="34,36 86,36 78,100 42,100" fill="#ECFCCB" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
          <polygon points="38,54 82,54 78,96 42,96" fill="#84CC16"/>
          <line x1="66" y1="14" x2="58" y2="54" stroke="#18181B" stroke-width="5" stroke-linecap="round"/>
          <rect x="28" y="30" width="64" height="10" rx="4" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "bunny-ears",
      category: "Coquette & Pop",
      name: "Soft Bunny",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <ellipse cx="44" cy="34" rx="10" ry="24" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
          <ellipse cx="76" cy="34" rx="10" ry="24" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
          <ellipse cx="44" cy="35" rx="4.5" ry="14" fill="#FDA4AF"/>
          <ellipse cx="76" cy="35" rx="4.5" ry="14" fill="#FDA4AF"/>
          <ellipse cx="60" cy="74" rx="36" ry="28" fill="#FFFFFF" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="46" cy="70" r="4" fill="#18181B"/>
          <circle cx="74" cy="70" r="4" fill="#18181B"/>
          <circle cx="60" cy="76" r="4" fill="#FB7185"/>
        </svg>
      `
    },
    {
      id: "badge-vip",
      category: "Coquette & Pop",
      name: "VIP Pass",
      svg: badgeSvg("#18181B", "#FACC15", "VIP", "#FDE047")
    },
    {
      id: "badge-cute",
      category: "Coquette & Pop",
      name: "SO CUTE",
      svg: badgeSvg("#FFE4E6", "#18181B", "CUTE", "#BE123C")
    },
    {
      id: "pearl-heart",
      category: "Coquette & Pop",
      name: "Pearl Love",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M60 100 C24 74 14 48 28 30 C40 16 55 24 60 36 C65 24 80 16 92 30 C106 48 96 74 60 100 Z" fill="#FCE7F3" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="40" cy="42" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="2"/>
          <circle cx="80" cy="42" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="2"/>
          <circle cx="60" cy="64" r="6" fill="#F9A8D4" stroke="#18181B" stroke-width="2"/>
        </svg>
      `
    },
    {
      id: "iced-coffee",
      category: "Coquette & Pop",
      name: "Iced Latte",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <polygon points="36,38 84,38 78,100 42,100" fill="#FEF3C7" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
          <polygon points="39,58 81,58 78,96 42,96" fill="#92400E"/>
          <line x1="68" y1="14" x2="60" y2="58" stroke="#18181B" stroke-width="5" stroke-linecap="round"/>
          <rect x="30" y="32" width="60" height="10" rx="4" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
        </svg>
      `
    },
    {
      id: "tulip-bloom",
      category: "Coquette & Pop",
      name: "Pink Tulip",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M60 58 V106" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
          <path d="M60 84 C40 76 34 90 58 94" fill="#4ADE80" stroke="#18181B" stroke-width="3.5"/>
          <path d="M34 26 C34 52 46 64 60 64 C74 64 86 52 86 26 L72 40 L60 22 L48 40 Z" fill="#FB7185" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
        </svg>
      `
    },

    // MOOD & VIBE (9 STIKER TREN)
    {
      id: "pill-main-char",
      category: "Mood & Vibe",
      name: "Main Character",
      svg: pillSvg("#FDE047", "#18181B", "MAIN", "#18181B")
    },
    {
      id: "pill-bestie",
      category: "Mood & Vibe",
      name: "Bestie Energy",
      svg: pillSvg("#FBCFE8", "#18181B", "BESTIE", "#831843")
    },
    {
      id: "pill-no-thoughts",
      category: "Mood & Vibe",
      name: "No Thoughts",
      svg: pillSvg("#BAE6FD", "#18181B", "CHILL", "#0C4A6E")
    },
    {
      id: "pill-100",
      category: "Mood & Vibe",
      name: "100% Vibe",
      svg: pillSvg("#D9F99D", "#18181B", "100%", "#1A2E05")
    },
    {
      id: "badge-2026",
      category: "Mood & Vibe",
      name: "2026 Era",
      svg: badgeSvg("#FF5A36", "#18181B", "2026", "#FFFFFF")
    },
    {
      id: "badge-mood",
      category: "Mood & Vibe",
      name: "Good Mood",
      svg: badgeSvg("#E9D5FF", "#18181B", "MOOD", "#581C87")
    },
    {
      id: "camera-flash-stk",
      category: "Mood & Vibe",
      name: "Flash Snap",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <rect x="18" y="34" width="84" height="60" rx="14" fill="#27272A" stroke="#18181B" stroke-width="5"/>
          <rect x="38" y="22" width="24" height="12" rx="4" fill="#FACC15" stroke="#18181B" stroke-width="4"/>
          <circle cx="64" cy="64" r="20" fill="#38BDF8" stroke="#FFFFFF" stroke-width="4"/>
          <circle cx="64" cy="64" r="8" fill="#18181B"/>
        </svg>
      `
    },
    {
      id: "music-note",
      category: "Mood & Vibe",
      name: "Beat Drop",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M46 84 V28 L92 20 V76" fill="none" stroke="#18181B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="34" cy="84" r="14" fill="#F472B6" stroke="#18181B" stroke-width="4.5"/>
          <circle cx="80" cy="76" r="14" fill="#38BDF8" stroke="#18181B" stroke-width="4.5"/>
        </svg>
      `
    },
    {
      id: "flame-vibe",
      category: "Mood & Vibe",
      name: "On Fire",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
          <path d="M62 14 C78 36 92 50 92 72 C92 92 78 106 60 106 C40 106 28 90 28 70 C28 54 38 42 46 34 C44 46 50 52 54 52 C48 36 54 22 62 14 Z" fill="#FF5A36" stroke="#18181B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M60 62 C68 72 74 80 74 88 C74 96 68 102 60 102 C52 102 46 96 46 88 C46 80 54 72 60 62 Z" fill="#FDE047"/>
        </svg>
      `
    }
  ];

  const CATEGORIES = ["Semua", "Hero & Comic", "Cartoon & Y2K", "Planet & Space", "Coquette & Pop", "Mood & Vibe"];

  const ITEMS = RAW_ITEMS.map((item) => ({
    id: item.id,
    category: item.category,
    name: item.name,
    src: toDataUri(item.svg)
  }));

  return { CATEGORIES, ITEMS };
})();
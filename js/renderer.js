window.Potrek = window.Potrek || {};

Potrek.Renderer = {
  state: {
    layout: "4-strip",
    templateCategory: "Semua",
    templateId: "pure-white",
    customBg: null,
    filterId: "normal",
    stickerCategory: "Semua",
    caption: "POTREK STUDIO",
    showDate: true,
    selectedSlot: 0,
    slots: [null, null, null, null],
    placedStickers: [],
    selectedStickerUid: null
  },
  slotRects: [],
  stickerRects: [],
  imageCache: {},

  loadCachedImage(src) {
    if (!src) return Promise.resolve(null);
    if (this.imageCache[src]) return Promise.resolve(this.imageCache[src]);

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        this.imageCache[src] = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  },

  setLayout(layoutId) {
    const cfg = Potrek.Templates.LAYOUTS[layoutId];
    if (!cfg) return;
    this.state.layout = layoutId;
    const current = this.state.slots;
    this.state.slots = Array.from({ length: cfg.slots }, (_, i) => current[i] || null);
    if (this.state.selectedSlot >= cfg.slots) this.state.selectedSlot = 0;
  },

  setSlotImage(index, dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.state.slots[index] = {
          src: dataUrl,
          img,
          zoom: 1,
          panX: 0,
          panY: 0
        };
        resolve();
      };
      img.onerror = (err) => reject(err);
      img.src = dataUrl;
    });
  },

  addSticker(src) {
    const uid = "stk_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    const offset = (this.state.placedStickers.length % 5) * 0.04;
    const newSticker = {
      uid,
      src,
      x: 0.5 + (offset - 0.08),
      y: 0.25 + offset,
      size: 0.18,
      rotation: 0
    };
    this.state.placedStickers.push(newSticker);
    this.state.selectedStickerUid = uid;
    return newSticker;
  },

  getSelectedSticker() {
    return this.state.placedStickers.find((s) => s.uid === this.state.selectedStickerUid) || null;
  },

  duplicateSelectedSticker() {
    const active = this.getSelectedSticker();
    if (!active) return null;
    const uid = "stk_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    const copy = {
      ...active,
      uid,
      x: Math.min(0.92, active.x + 0.06),
      y: Math.min(0.92, active.y + 0.04)
    };
    this.state.placedStickers.push(copy);
    this.state.selectedStickerUid = uid;
    return copy;
  },

  deleteSelectedSticker() {
    if (!this.state.selectedStickerUid) return;
    this.state.placedStickers = this.state.placedStickers.filter(
      (s) => s.uid !== this.state.selectedStickerUid
    );
    this.state.selectedStickerUid = null;
  },

  getTemplate() {
    const tpl =
      Potrek.Templates.ITEMS.find((t) => t.id === this.state.templateId) ||
      Potrek.Templates.ITEMS[0];
    return this.state.customBg
      ? { ...tpl, bg: this.state.customBg, bg2: null, pattern: "none", slotStyle: "clean", decor: "none", overlaySrc: null }
      : tpl;
  },

  getFilterCss() {
    const f = Potrek.Templates.FILTERS.find((item) => item.id === this.state.filterId);
    return f ? f.css : "none";
  },

  parseFilterSteps(filterCss) {
    if (!filterCss || filterCss === "none") return [];
    const steps = [];
    const regex = /([a-z-]+)\(([^)]+)\)/g;
    let match;
    while ((match = regex.exec(filterCss)) !== null) {
      const fn = match[1];
      const raw = match[2].trim();
      const num = parseFloat(raw);
      if (isNaN(num)) continue;
      const val = raw.endsWith("%") ? num / 100 : num;
      steps.push({ fn, val });
    }
    return steps;
  },

  applyPixelFilter(ctx, width, height, filterCss) {
    const steps = this.parseFilterSteps(filterCss);
    if (steps.length === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    for (let s = 0; s < steps.length; s++) {
      const { fn, val } = steps[s];

      if (fn === "brightness") {
        for (let i = 0; i < data.length; i += 4) {
          data[i] = data[i] * val;
          data[i + 1] = data[i + 1] * val;
          data[i + 2] = data[i + 2] * val;
        }
      } else if (fn === "contrast") {
        for (let i = 0; i < data.length; i += 4) {
          data[i] = (data[i] - 128) * val + 128;
          data[i + 1] = (data[i + 1] - 128) * val + 128;
          data[i + 2] = (data[i + 2] - 128) * val + 128;
        }
      } else if (fn === "grayscale") {
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          data[i] = data[i] + (lum - data[i]) * val;
          data[i + 1] = data[i + 1] + (lum - data[i + 1]) * val;
          data[i + 2] = data[i + 2] + (lum - data[i + 2]) * val;
        }
      } else if (fn === "sepia") {
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const sr = r * 0.393 + g * 0.769 + b * 0.189;
          const sg = r * 0.349 + g * 0.686 + b * 0.168;
          const sb = r * 0.272 + g * 0.534 + b * 0.131;
          data[i] = r * (1 - val) + sr * val;
          data[i + 1] = g * (1 - val) + sg * val;
          data[i + 2] = b * (1 - val) + sb * val;
        }
      } else if (fn === "saturate") {
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          data[i] = lum + (r - lum) * val;
          data[i + 1] = lum + (g - lum) * val;
          data[i + 2] = lum + (b - lum) * val;
        }
      } else if (fn === "hue-rotate") {
        const rad = (val * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const a00 = 0.213 + cos * 0.787 - sin * 0.213;
        const a01 = 0.715 - cos * 0.715 - sin * 0.715;
        const a02 = 0.072 - cos * 0.072 + sin * 0.928;
        const a10 = 0.213 - cos * 0.213 + sin * 0.143;
        const a11 = 0.715 + cos * 0.285 + sin * 0.140;
        const a12 = 0.072 - cos * 0.072 - sin * 0.283;
        const a20 = 0.213 - cos * 0.213 - sin * 0.787;
        const a21 = 0.715 - cos * 0.715 + sin * 0.715;
        const a22 = 0.072 + cos * 0.928 + sin * 0.072;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          data[i] = r * a00 + g * a01 + b * a02;
          data[i + 1] = r * a10 + g * a11 + b * a12;
          data[i + 2] = r * a20 + g * a21 + b * a22;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  },

  drawFilteredSlot(targetCtx, x, y, slotW, slotH, slotData, filterCss) {
    const img = slotData.img;
    const baseScale = Math.max(slotW / img.width, slotH / img.height);
    const scale = baseScale * slotData.zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const offsetX = (slotW - drawW) / 2 + (slotData.panX / 100) * (slotW * 0.35);
    const offsetY = (slotH - drawH) / 2 + (slotData.panY / 100) * (slotH * 0.35);

    targetCtx.imageSmoothingEnabled = true;
    targetCtx.imageSmoothingQuality = "high";

    if (!filterCss || filterCss === "none") {
      targetCtx.drawImage(img, x + offsetX, y + offsetY, drawW, drawH);
      return;
    }

    const tmp = document.createElement("canvas");
    tmp.width = Math.max(1, Math.round(slotW));
    tmp.height = Math.max(1, Math.round(slotH));
    const tmpCtx = tmp.getContext("2d");
    tmpCtx.imageSmoothingEnabled = true;
    tmpCtx.imageSmoothingQuality = "high";

    tmpCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    this.applyPixelFilter(tmpCtx, tmp.width, tmp.height, filterCss);
    targetCtx.drawImage(tmp, x, y, slotW, slotH);
  },

  drawFourPointStar(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx, cy, cx + r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r);
    ctx.quadraticCurveTo(cx, cy, cx - r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    ctx.fill();
    ctx.restore();
  },

  drawNewspaperCalendar(ctx, w, h, year = 2026) {
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);

    const marginX = Math.round(w * 0.035);
    const colSideW = Math.round(w * 0.21);
    const gapCenter = Math.round(w * 0.025);
    const centerW = w - marginX * 2 - colSideW * 2 - gapCenter * 2;
    const leftColX = marginX;
    const centerX = marginX + colSideW + gapCenter;
    const rightColX = centerX + centerW + gapCenter;

    // Header atas & judul kalender
    ctx.fillStyle = "#111827";
    ctx.textAlign = "center";
    ctx.font = `italic 700 ${Math.round(w * 0.032)}px Georgia, serif`;
    ctx.fillText("✦ Photomatics ✦", w / 2, Math.round(h * 0.042));

    const barTop = Math.round(h * 0.056);
    const barH = Math.round(w * 0.036);
    ctx.fillRect(marginX, barTop, w - marginX * 2, barH);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(w * 0.017)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("365 Days of Memories", marginX + Math.round(w * 0.012), barTop + barH * 0.68);
    ctx.textAlign = "right";
    ctx.fillText("PHOTOMATICS NEWSPAPER", w - marginX - Math.round(w * 0.012), barTop + barH * 0.68);

    ctx.fillStyle = "#111827";
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(w * 0.052)}px Georgia, 'Times New Roman', serif`;
    ctx.fillText("Photomatics Calender", w / 2, barTop + barH + Math.round(w * 0.058));

    ctx.font = `800 ${Math.round(w * 0.04)}px 'Space Grotesk', sans-serif`;
    ctx.fillText(String(year), w / 2, barTop + barH + Math.round(w * 0.105));

    // Helper menggambar mini kalender per bulan
    const months = [
      "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
      "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
    ];
    const daysHeader = ["S", "M", "T", "W", "T", "F", "S"];
    const calStartY = Math.round(h * 0.195);
    const blockH = (h - calStartY - Math.round(h * 0.04)) / 6;

    const drawMonthBlock = (monthIdx, bx, by, bw) => {
      ctx.fillStyle = "#111827";
      ctx.textAlign = "center";
      ctx.font = `800 ${Math.max(8, Math.round(bw * 0.075))}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillText(months[monthIdx], bx + bw / 2, by + blockH * 0.14);

      const cellW = bw / 7;
      const headerY = by + blockH * 0.27;
      ctx.font = `700 ${Math.max(7, Math.round(cellW * 0.52))}px monospace`;
      daysHeader.forEach((d, idx) => {
        ctx.fillText(d, bx + (idx + 0.5) * cellW, headerY);
      });

      const firstDay = new Date(year, monthIdx, 1).getDay();
      const totalDays = new Date(year, monthIdx + 1, 0).getDate();
      const rowStep = (blockH * 0.64) / 6;
      const gridTop = headerY + blockH * 0.11;

      ctx.font = `500 ${Math.max(7, Math.round(cellW * 0.5))}px monospace`;
      for (let day = 1; day <= totalDays; day++) {
        const offset = firstDay + day - 1;
        const r = Math.floor(offset / 7);
        const c = offset % 7;
        ctx.fillText(String(day), bx + (c + 0.5) * cellW, gridTop + r * rowStep);
      }
    };

    for (let m = 0; m < 6; m++) {
      drawMonthBlock(m, leftColX, calStartY + m * blockH, colSideW);
      drawMonthBlock(m + 6, rightColX, calStartY + m * blockH, colSideW);
    }

    ctx.restore();
  },

  drawSmiley(ctx, cx, cy, r, fill = "#FACC15") {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#18181B";
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.32, cy - r * 0.18, r * 0.1, r * 0.18, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + r * 0.32, cy - r * 0.18, r * 0.1, r * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.05, r * 0.52, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();
  },

  traceCloudPath(ctx, x, y, w, h) {
    const r = Math.min(w, h) * 0.13;
    const cols = Math.max(4, Math.round(w / (r * 1.45)));
    const rows = Math.max(3, Math.round(h / (r * 1.45)));
    const stepX = (w - r * 2) / cols;
    const stepY = (h - r * 2) / rows;

    ctx.beginPath();
    ctx.roundRect(x + r * 0.7, y + r * 0.7, w - r * 1.4, h - r * 1.4, r);
    for (let i = 0; i <= cols; i++) {
      ctx.arc(x + r + i * stepX, y + r * 0.85, r * 0.85, 0, Math.PI * 2);
      ctx.arc(x + r + i * stepX, y + h - r * 0.85, r * 0.85, 0, Math.PI * 2);
    }
    for (let j = 0; j <= rows; j++) {
      ctx.arc(x + r * 0.85, y + r + j * stepY, r * 0.85, 0, Math.PI * 2);
      ctx.arc(x + w - r * 0.85, y + r + j * stepY, r * 0.85, 0, Math.PI * 2);
    }
  },

  drawSlotChrome(ctx, x, y, slotW, slotH, index, tpl, targetWidth) {
    const style = tpl.slotStyle || "clean";

    if (style === "win95") {
      const barH = Math.max(14, Math.round(slotH * 0.12));
      const pad = Math.max(3, Math.round(targetWidth * 0.01));
      const titles = ["POTREK.EXE", "GEOCITIES", "MERRY_MOTION", "SNAP_98.JPG"];

      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = Math.max(1.5, targetWidth * 0.005);
      ctx.fillStyle = "#E4E4E7";
      ctx.fillRect(x - pad, y - barH - pad, slotW + pad * 2, slotH + barH + pad * 2);
      ctx.strokeRect(x - pad, y - barH - pad, slotW + pad * 2, slotH + barH + pad * 2);

      const grad = ctx.createLinearGradient(x, y - barH, x + slotW, y - barH);
      grad.addColorStop(0, "#1D4ED8");
      grad.addColorStop(1, "#7C3AED");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y - barH, slotW, barH - 2);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.max(8, Math.round(barH * 0.56))}px monospace`;
      ctx.textAlign = "left";
      ctx.fillText(titles[index % titles.length], x + 5, y - barH * 0.3);

      const btnS = barH - 5;
      ["_", "□", "×"].forEach((sym, bi) => {
        const bx = x + slotW - (3 - bi) * (btnS + 2);
        const by = y - barH + 1.5;
        ctx.fillStyle = "#E4E4E7";
        ctx.fillRect(bx, by, btnS, btnS);
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, btnS, btnS);
        ctx.fillStyle = "#18181B";
        ctx.textAlign = "center";
        ctx.fillText(sym, bx + btnS / 2, by + btnS * 0.78);
      });
    } else if (style === "polaroid-thin") {
      const b = Math.max(4, Math.round(targetWidth * 0.014));
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(x - b, y - b, slotW + b * 2, slotH + b * 2.2);
      ctx.strokeStyle = "rgba(0,0,0,0.12)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x - b, y - b, slotW + b * 2, slotH + b * 2.2);
    } else if (style === "rounded-white") {
      const b = Math.max(3, Math.round(targetWidth * 0.01));
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = b;
      ctx.beginPath();
      ctx.roundRect(x, y, slotW, slotH, Math.round(targetWidth * 0.04));
      ctx.stroke();
    }
  },

  drawBackground(ctx, w, h, tpl) {
    if (tpl.pattern === "newspaper-calendar-2026") {
      this.drawNewspaperCalendar(ctx, w, h, 2026);
      return;
    }

    if (tpl.bg2) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, tpl.bg);
      grad.addColorStop(1, tpl.bg2);
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = tpl.bg;
    }
    ctx.fillRect(0, 0, w, h);

    const step = Math.max(16, Math.round(w * 0.065));

    if (tpl.pattern === "composition") {
      ctx.fillStyle = "#FFFFFF";
      for (let i = 0; i < 420; i++) {
        const cx = ((i * 97 + (i % 7) * 31) % 100) * (w / 100);
        const cy = ((i * 53 + (i % 11) * 19) % 100) * (h / 100);
        ctx.beginPath();
        ctx.ellipse(cx, cy, (i % 4 + 2) * (w * 0.004), (i % 3 + 1.5) * (w * 0.003), i * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#18181B";
      for (let i = 0; i < 220; i++) {
        const cx = ((i * 61 + 17) % 100) * (w / 100);
        const cy = ((i * 89 + 23) % 100) * (h / 100);
        ctx.beginPath();
        ctx.arc(cx, cy, (i % 3 + 1) * (w * 0.0025), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tpl.pattern === "rainbow-wave") {
      const colors = ["#F43F5E", "#FB923C", "#FACC15", "#4ADE80", "#38BDF8"];
      colors.forEach((col, ci) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let y = 0; y <= h; y += 12) {
          const wx = w * (0.14 - ci * 0.022) + Math.sin(y * 0.035 + ci * 0.4) * (w * 0.028);
          ctx.lineTo(wx, y);
        }
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
      });
    } else if (tpl.pattern === "torn-kraft") {
      const tearY = h * 0.62;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(0, tearY - 6);
      for (let x = 0; x <= w; x += 14) {
        ctx.lineTo(x, tearY - 6 + Math.sin(x * 0.25) * 4 + (x % 28 === 0 ? -3 : 2));
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#C69C72";
      ctx.beginPath();
      ctx.moveTo(0, tearY);
      for (let x = 0; x <= w; x += 14) {
        ctx.lineTo(x, tearY + Math.sin(x * 0.25) * 4 + (x % 28 === 0 ? -3 : 2));
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
    } else if (tpl.pattern === "dual-checker") {
      const sq = Math.max(10, Math.round(w * 0.036));
      for (let y = 0; y < h; y += sq) {
        for (let x = 0; x < w; x += sq) {
          const isEdge = x < sq * 2 || x >= w - sq * 2 || y < sq * 2 || y >= h - sq * 3;
          if (!isEdge) continue;
          const even = (Math.floor(x / sq) + Math.floor(y / sq)) % 2 === 0;
          ctx.fillStyle = even ? "#2DD4BF" : "#F472B6";
          ctx.fillRect(x, y, sq, sq);
        }
      }
    } else if (tpl.pattern === "dots") {
      ctx.fillStyle = tpl.accent || "rgba(244, 63, 94, 0.16)";
      ctx.globalAlpha = 0.22;
      for (let y = step * 0.6; y < h; y += step) {
        for (let x = step * 0.6; x < w; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, Math.max(2, w * 0.008), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "grid") {
      ctx.strokeStyle = tpl.accent || "rgba(101, 163, 13, 0.2)";
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = Math.max(1, w * 0.003);
      for (let x = 0; x < w; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "checker") {
      ctx.fillStyle = tpl.accent || "rgba(99, 102, 241, 0.15)";
      ctx.globalAlpha = 0.16;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if ((Math.round(x / step) + Math.round(y / step)) % 2 === 0) ctx.fillRect(x, y, step, step);
        }
      }
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "film") {
      ctx.fillStyle = "#27272A";
      const holeSize = Math.round(w * 0.025);
      for (let y = 14; y < h - 14; y += holeSize * 2.2) {
        ctx.fillRect(6, y, holeSize, holeSize * 1.3);
        ctx.fillRect(w - 6 - holeSize, y, holeSize, holeSize * 1.3);
      }
    } else if (tpl.pattern === "tech-hud") {
      ctx.strokeStyle = tpl.accent || "#FACC15";
      ctx.globalAlpha = 0.16;
      ctx.lineWidth = Math.max(1, w * 0.004);
      for (let y = step; y < h; y += step * 1.8) {
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(w * 0.25, y); ctx.lineTo(w * 0.35, y + step * 0.5);
        ctx.lineTo(w * 0.65, y + step * 0.5); ctx.lineTo(w * 0.75, y); ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.75;
      const m = Math.round(w * 0.025);
      ctx.strokeRect(m, m, w - m * 2, h - m * 2);
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "star-shield") {
      ctx.fillStyle = "#DC2626";
      ctx.globalAlpha = 0.25;
      const stripeW = Math.round(w * 0.035);
      ctx.fillRect(0, 0, stripeW, h);
      ctx.fillRect(w - stripeW, 0, stripeW, h);
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, w * 0.006);
      ctx.strokeRect(stripeW + 3, stripeW + 3, w - (stripeW + 3) * 2, h - (stripeW + 3) * 2);
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "spider-web") {
      ctx.fillStyle = "#000000";
      ctx.globalAlpha = 0.12;
      for (let y = 10; y < h; y += step * 0.75) {
        for (let x = 10; x < w; x += step * 0.75) {
          ctx.beginPath(); ctx.arc(x, y, Math.max(1.5, w * 0.006), 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.strokeStyle = "#FFFFFF";
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = Math.max(1.5, w * 0.004);
      for (let r = w * 0.15; r <= w * 0.65; r += w * 0.14) {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI / 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w, h, r, Math.PI, Math.PI * 1.5); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "cosmic") {
      const starColors = ["#FDE047", "#38BDF8", "#F472B6", "#A78BFA", "#FFFFFF"];
      for (let i = 0; i < 28; i++) {
        const sx = ((i * 73) % 94 + 3) * (w / 100);
        const sy = ((i * 137) % 94 + 3) * (h / 100);
        const sr = (i % 3 === 0 ? 0.022 : 0.012) * w;
        this.drawFourPointStar(ctx, sx, sy, sr, starColors[i % starColors.length]);
      }
    } else if (tpl.pattern === "halftone") {
      ctx.fillStyle = tpl.accent || "#EF4444";
      ctx.globalAlpha = 0.22;
      for (let y = 12; y < h; y += step * 0.85) {
        for (let x = 12; x < w; x += step * 0.85) {
          ctx.beginPath(); ctx.arc(x, y, Math.max(2, w * 0.009), 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = Math.max(3, w * 0.012);
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
    } else if (tpl.pattern === "lace") {
      ctx.fillStyle = "#FFFFFF";
      ctx.globalAlpha = 0.85;
      const r = Math.round(w * 0.026);
      for (let x = r; x < w; x += r * 1.7) {
        ctx.beginPath(); ctx.arc(x, 4, r, 0, Math.PI * 2); ctx.arc(x, h - 4, r, 0, Math.PI * 2); ctx.fill();
      }
      for (let y = r; y < h; y += r * 1.7) {
        ctx.beginPath(); ctx.arc(4, y, r, 0, Math.PI * 2); ctx.arc(w - 4, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "gingham") {
      ctx.fillStyle = tpl.accent || "#84CC16";
      ctx.globalAlpha = 0.24;
      const band = Math.round(w * 0.065);
      for (let x = 0; x < w; x += band * 2) ctx.fillRect(x, 0, band, h);
      for (let y = 0; y < h; y += band * 2) ctx.fillRect(0, y, w, band);
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "stripes") {
      ctx.fillStyle = "#FFFFFF";
      ctx.globalAlpha = 0.55;
      const sw = Math.round(w * 0.045);
      for (let x = 0; x < w; x += sw * 2) ctx.fillRect(x, 0, sw, h);
      ctx.globalAlpha = 1;
    } else if (tpl.pattern === "floral") {
      const petalColors = ["#FB7185", "#FBBF24", "#A78BFA", "#F472B6"];
      for (let i = 0; i < 18; i++) {
        const fx = i % 2 === 0 ? w * 0.035 : w * 0.965;
        const fy = ((i + 0.5) / 18) * h;
        const pr = w * 0.014;
        ctx.fillStyle = "#65A30D";
        ctx.beginPath(); ctx.ellipse(fx + pr, fy + pr * 0.6, pr * 1.1, pr * 0.5, 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = petalColors[i % petalColors.length];
        for (let p = 0; p < 5; p++) {
          const ang = (p * Math.PI * 2) / 5;
          ctx.beginPath(); ctx.arc(fx + Math.cos(ang) * pr * 0.8, fy + Math.sin(ang) * pr * 0.8, pr * 0.55, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#FEF08A";
        ctx.beginPath(); ctx.arc(fx, fy, pr * 0.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (tpl.pattern === "clouds") {
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      const positions = [[0.14, 0.06], [0.86, 0.14], [0.12, 0.48], [0.88, 0.62], [0.18, 0.88], [0.84, 0.91]];
      positions.forEach(([px, py]) => {
        const cx = px * w; const cy = py * h; const cr = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.arc(cx - cr * 0.8, cy + cr * 0.2, cr * 0.72, 0, Math.PI * 2);
        ctx.arc(cx + cr * 0.8, cy + cr * 0.2, cr * 0.72, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (tpl.pattern === "newspaper") {
      const m = Math.round(w * 0.03);
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = Math.max(1.5, w * 0.005);
      ctx.strokeRect(m, m, w - m * 2, h - m * 2);
      ctx.globalAlpha = 0.14;
      for (let y = m * 2.5; y < h - m * 2; y += Math.round(w * 0.035)) {
        ctx.beginPath(); ctx.moveTo(m * 1.6, y); ctx.lineTo(w - m * 1.6, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  },

  drawFrameDecorations(ctx, w, h, tpl) {
    if (!tpl.decor || tpl.decor === "none") return;
    ctx.save();

    if (tpl.decor === "win95") {
      const bx = w * 0.07;
      const by = h - w * 0.13;
      const bw = w * 0.34;
      const bh = w * 0.065;
      ctx.fillStyle = "#E4E4E7";
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 1.5;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = "#EC4899";
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(bx + 4 + i * (bw * 0.13), by + bh * 0.35, bw * 0.1, bh * 0.45);
      }

      const cx = w * 0.9;
      const cy = w * 0.05;
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy + w * 0.05);
      ctx.lineTo(cx + w * 0.015, cy + w * 0.038);
      ctx.lineTo(cx + w * 0.035, cy + w * 0.038);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (tpl.decor === "smiley-cherry") {
      this.drawSmiley(ctx, w * 0.14, h - w * 0.1, w * 0.052, "#FACC15");
      this.drawFourPointStar(ctx, w * 0.88, w * 0.06, w * 0.035, "#F43F5E");
    } else if (tpl.decor === "cloud-doodle") {
      const bx = w * 0.72;
      const by = w * 0.03;
      ctx.fillStyle = "#0284C7";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, w * 0.23, w * 0.055, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `800 ${Math.max(7, Math.round(w * 0.022))}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("SUPER OKAY", bx + w * 0.115, by + w * 0.036);
    } else if (tpl.decor === "kraft-collage") {
      this.drawSmiley(ctx, w * 0.15, h * 0.62, w * 0.075, "#FACC15");
      this.drawFourPointStar(ctx, w * 0.86, h * 0.61, w * 0.042, "#D97706");
    } else if (tpl.decor === "daisy-pop") {
      const drawDaisy = (dx, dy, r) => {
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI * 2) / 6;
          ctx.beginPath();
          ctx.arc(dx + Math.cos(a) * r, dy + Math.sin(a) * r, r * 0.58, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = "#FACC15";
        ctx.beginPath();
        ctx.arc(dx, dy, r * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };
      drawDaisy(w * 0.88, w * 0.06, w * 0.025);
      drawDaisy(w * 0.12, h - w * 0.09, w * 0.025);
    } else if (tpl.decor === "stark") {
      const bLen = w * 0.09;
      const pad = w * 0.025;
      ctx.strokeStyle = "#FACC15";
      ctx.lineWidth = Math.max(2.5, w * 0.008);
      ctx.beginPath();
      ctx.moveTo(pad, pad + bLen); ctx.lineTo(pad, pad); ctx.lineTo(pad + bLen, pad);
      ctx.moveTo(w - pad - bLen, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + bLen);
      ctx.moveTo(pad, h - pad - bLen); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + bLen, h - pad);
      ctx.moveTo(w - pad - bLen, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - bLen);
      ctx.stroke();

      const ax = w * 0.13; const ay = h - w * 0.1; const ar = w * 0.036;
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath(); ctx.arc(ax, ay, ar, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(1.5, w * 0.005);
      ctx.stroke();
    } else if (tpl.decor === "shield") {
      const sx = w * 0.13; const sy = h - w * 0.1; const r = w * 0.042;
      ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(sx, sy, r * 0.72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.arc(sx, sy, r * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1D4ED8"; ctx.beginPath(); ctx.arc(sx, sy, r * 0.28, 0, Math.PI * 2); ctx.fill();
      this.drawFourPointStar(ctx, sx, sy, r * 0.25, "#FFFFFF");
    } else if (tpl.decor === "infinity") {
      const gemColors = ["#F59E0B", "#3B82F6", "#EF4444", "#A855F7", "#10B981", "#F97316"];
      const y = h - w * 0.185;
      gemColors.forEach((col, idx) => {
        const gx = w * 0.32 + idx * (w * 0.072);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(gx, y, w * 0.013, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1; ctx.stroke();
      });
    } else if (tpl.decor === "ribbon") {
      const drawBow = (bx, by, s) => {
        ctx.fillStyle = "#FB7185"; ctx.strokeStyle = "#881337"; ctx.lineWidth = Math.max(1.5, w * 0.004);
        ctx.beginPath();
        ctx.ellipse(bx - s * 0.65, by, s * 0.6, s * 0.38, -0.3, 0, Math.PI * 2);
        ctx.ellipse(bx + s * 0.65, by, s * 0.6, s * 0.38, 0.3, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx, by, s * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      };
      drawBow(w * 0.88, w * 0.055, w * 0.032);
      drawBow(w * 0.13, h - w * 0.09, w * 0.032);
    } else if (tpl.decor === "polaroid") {
      ctx.fillStyle = "rgba(253, 230, 138, 0.78)";
      ctx.save(); ctx.translate(w * 0.14, w * 0.035); ctx.rotate(-0.35);
      ctx.fillRect(-w * 0.08, -w * 0.018, w * 0.16, w * 0.036); ctx.restore();
      ctx.save(); ctx.translate(w * 0.86, w * 0.035); ctx.rotate(0.35);
      ctx.fillRect(-w * 0.08, -w * 0.018, w * 0.16, w * 0.036); ctx.restore();
    } else if (tpl.decor === "stars") {
      this.drawFourPointStar(ctx, w * 0.1, w * 0.06, w * 0.028, tpl.accent || "#FACC15");
      this.drawFourPointStar(ctx, w * 0.9, h - w * 0.08, w * 0.032, tpl.accent || "#FACC15");
    } else if (tpl.decor === "comic") {
      this.drawFourPointStar(ctx, w * 0.89, w * 0.06, w * 0.038, "#EF4444");
      this.drawFourPointStar(ctx, w * 0.11, h - w * 0.09, w * 0.035, "#38BDF8");
    }

    ctx.restore();
  },

  async renderStrip(canvas, targetWidth = 340, highlightSelected = true) {
    const layoutCfg = Potrek.Templates.LAYOUTS[this.state.layout] || Potrek.Templates.LAYOUTS["4-strip"];
    const tpl = this.getTemplate();
    const filterCss = this.getFilterCss();
    const isCalendar2026 = tpl.pattern === "newspaper-calendar-2026";

    const isWin95 = tpl.slotStyle === "win95";
    const pad = Math.round(targetWidth * 0.072);
    const gap = Math.round(targetWidth * (isWin95 ? 0.075 : isCalendar2026 ? 0.022 : 0.045));
    const topOffset = isWin95 ? Math.round(targetWidth * 0.035) : 0;
    const footerH = isCalendar2026 ? Math.round(targetWidth * 0.04) : Math.round(targetWidth * 0.22);

    const standardSlotW =
      layoutCfg.cols === 1
        ? targetWidth - pad * 2
        : Math.floor((targetWidth - pad * 2 - gap) / 2);
    const standardSlotH = Math.round(standardSlotW * 0.74);

    const calTopOffset = isCalendar2026 ? Math.round(targetWidth * 0.28) : 0;
    const calSlotW = Math.round(targetWidth * 0.44);
    const calSlotH = Math.round(calSlotW * 0.72);

    const totalH = isCalendar2026
      ? calTopOffset + layoutCfg.rows * calSlotH + (layoutCfg.rows - 1) * gap + footerH
      : pad + topOffset + layoutCfg.rows * standardSlotH + (layoutCfg.rows - 1) * gap + footerH;

    canvas.width = targetWidth;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    this.drawBackground(ctx, targetWidth, totalH, tpl);

    this.slotRects = [];
    for (let i = 0; i < layoutCfg.slots; i++) {
      const col = i % layoutCfg.cols;
      const row = Math.floor(i / layoutCfg.cols);
      const slotW = isCalendar2026 ? calSlotW : standardSlotW;
      const slotH = isCalendar2026 ? calSlotH : standardSlotH;
      const x = isCalendar2026
        ? Math.round((targetWidth - slotW) / 2)
        : pad + col * (slotW + gap);
      const y = isCalendar2026
        ? calTopOffset + row * (slotH + gap)
        : pad + topOffset + row * (slotH + gap);

      this.slotRects.push({ index: i, x, y, w: slotW, h: slotH });

      this.drawSlotChrome(ctx, x, y, slotW, slotH, i, tpl, targetWidth);

      ctx.save();
      if (tpl.slotStyle === "cloud") {
        this.traceCloudPath(ctx, x, y, slotW, slotH);
      } else {
        ctx.beginPath();
        const rad = tpl.slotStyle === "win95" || tpl.slotStyle === "polaroid-thin" || isCalendar2026
          ? 2
          : Math.round(targetWidth * (tpl.slotStyle === "rounded-white" ? 0.04 : 0.02));
        ctx.roundRect(x, y, slotW, slotH, rad);
      }
      ctx.clip();

      const slotData = this.state.slots[i];
      if (slotData && slotData.img) {
        this.drawFilteredSlot(ctx, x, y, slotW, slotH, slotData, filterCss);
      } else {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.fillRect(x, y, slotW, slotH);
        ctx.fillStyle = tpl.text;
        ctx.font = `700 ${Math.round(targetWidth * 0.035)}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(`Slot #${i + 1}`, x + slotW / 2, y + slotH / 2 + 5);
      }
      ctx.restore();

      if (tpl.slotStyle === "cloud") {
        ctx.save();
        this.traceCloudPath(ctx, x, y, slotW, slotH);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = Math.max(2, targetWidth * 0.008);
        ctx.stroke();
        ctx.restore();
      }

      if (highlightSelected && this.state.selectedSlot === i && !this.state.selectedStickerUid) {
        ctx.strokeStyle = "#FF5A36";
        ctx.lineWidth = Math.max(3, targetWidth * 0.01);
        ctx.strokeRect(x, y, slotW, slotH);
      }
    }

    this.drawFrameDecorations(ctx, targetWidth, totalH, tpl);

    if (tpl.overlaySrc) {
      const overlayImg = await this.loadCachedImage(tpl.overlaySrc);
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, targetWidth, totalH);
      }
    }

    if (!isCalendar2026) {
      const footerCenterY = totalH - footerH * 0.42;
      ctx.fillStyle = tpl.text;
      ctx.textAlign = "center";
      ctx.font = `700 ${Math.round(targetWidth * 0.05)}px 'Space Grotesk', sans-serif`;
      ctx.fillText(this.state.caption || "POTREK STUDIO", targetWidth / 2, footerCenterY);

      if (this.state.showDate) {
        const today = new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
        ctx.globalAlpha = 0.72;
        ctx.font = `600 ${Math.round(targetWidth * 0.03)}px 'Plus Jakarta Sans', sans-serif`;
        ctx.fillText(today, targetWidth / 2, footerCenterY + Math.round(targetWidth * 0.055));
        ctx.globalAlpha = 1;
      }
    }

    this.stickerRects = [];
    for (const stk of this.state.placedStickers) {
      const img = await this.loadCachedImage(stk.src);
      if (!img) continue;

      const drawW = targetWidth * stk.size;
      const ratio = img.height && img.width ? img.height / img.width : 1;
      const drawH = drawW * ratio;
      const cx = stk.x * targetWidth;
      const cy = stk.y * totalH;

      this.stickerRects.push({
        uid: stk.uid,
        cx,
        cy,
        halfW: drawW / 2,
        halfH: drawH / 2
      });

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((stk.rotation * Math.PI) / 180);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);

      if (highlightSelected && this.state.selectedStickerUid === stk.uid) {
        const dashUnit = Math.max(4, Math.round(targetWidth * 0.012));
        ctx.strokeStyle = "#FF5A36";
        ctx.lineWidth = Math.max(2, targetWidth * 0.005);
        ctx.setLineDash([dashUnit, Math.round(dashUnit * 0.8)]);
        ctx.strokeRect(-drawW / 2 - 4, -drawH / 2 - 4, drawW + 8, drawH + 8);
      }
      ctx.restore();
    }
  },

  canvasPoint(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) * canvas.width) / rect.width,
      y: ((clientY - rect.top) * canvas.height) / rect.height
    };
  },

  hitTestSticker(canvas, clientX, clientY) {
    const pt = this.canvasPoint(canvas, clientX, clientY);
    for (let i = this.stickerRects.length - 1; i >= 0; i--) {
      const s = this.stickerRects[i];
      const pad = 8;
      if (
        pt.x >= s.cx - s.halfW - pad &&
        pt.x <= s.cx + s.halfW + pad &&
        pt.y >= s.cy - s.halfH - pad &&
        pt.y <= s.cy + s.halfH + pad
      ) {
        return s.uid;
      }
    }
    return null;
  },

  hitTestSlot(canvas, clientX, clientY) {
    const pt = this.canvasPoint(canvas, clientX, clientY);
    const found = this.slotRects.find(
      (s) => pt.x >= s.x && pt.x <= s.x + s.w && pt.y >= s.y && pt.y <= s.y + s.h
    );
    return found ? found.index : null;
  }
};
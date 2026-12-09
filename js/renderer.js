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
    return new Promise((resolve) => {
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
      ? { ...tpl, bg: this.state.customBg, pattern: "none", overlaySrc: null }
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

    if (!filterCss || filterCss === "none") {
      targetCtx.drawImage(img, x + offsetX, y + offsetY, drawW, drawH);
      return;
    }

    const tmp = document.createElement("canvas");
    tmp.width = Math.max(1, Math.round(slotW));
    tmp.height = Math.max(1, Math.round(slotH));
    const tmpCtx = tmp.getContext("2d");

    tmpCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    this.applyPixelFilter(tmpCtx, tmp.width, tmp.height, filterCss);
    targetCtx.drawImage(tmp, x, y, slotW, slotH);
  },

  drawBackground(ctx, w, h, tpl) {
    ctx.fillStyle = tpl.bg;
    ctx.fillRect(0, 0, w, h);

    if (tpl.pattern === "dots") {
      ctx.fillStyle = "rgba(244, 63, 94, 0.14)";
      for (let y = 16; y < h; y += 26) {
        for (let x = 16; x < w; x += 26) {
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (tpl.pattern === "grid") {
      ctx.strokeStyle = "rgba(101, 163, 13, 0.18)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 22) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    } else if (tpl.pattern === "checker") {
      ctx.fillStyle = "rgba(99, 102, 241, 0.12)";
      const size = 22;
      for (let y = 0; y < h; y += size) {
        for (let x = 0; x < w; x += size) {
          if (((x + y) / size) % 2 === 0) ctx.fillRect(x, y, size, size);
        }
      }
    } else if (tpl.pattern === "film") {
      ctx.fillStyle = "#27272A";
      const holeSize = Math.round(w * 0.025);
      for (let y = 14; y < h - 14; y += holeSize * 2.2) {
        ctx.fillRect(6, y, holeSize, holeSize * 1.3);
        ctx.fillRect(w - 6 - holeSize, y, holeSize, holeSize * 1.3);
      }
    }
  },

  async renderStrip(canvas, targetWidth = 340, highlightSelected = true) {
    const layoutCfg = Potrek.Templates.LAYOUTS[this.state.layout];
    const tpl = this.getTemplate();
    const filterCss = this.getFilterCss();

    const pad = Math.round(targetWidth * 0.068);
    const gap = Math.round(targetWidth * 0.04);
    const footerH = Math.round(targetWidth * 0.22);

    const slotW =
      layoutCfg.cols === 1
        ? targetWidth - pad * 2
        : Math.floor((targetWidth - pad * 2 - gap) / 2);
    const slotH = Math.round(slotW * 0.75);
    const totalH = pad + layoutCfg.rows * slotH + (layoutCfg.rows - 1) * gap + footerH;

    canvas.width = targetWidth;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");

    this.drawBackground(ctx, targetWidth, totalH, tpl);

    this.slotRects = [];
    for (let i = 0; i < layoutCfg.slots; i++) {
      const col = i % layoutCfg.cols;
      const row = Math.floor(i / layoutCfg.cols);
      const x = pad + col * (slotW + gap);
      const y = pad + row * (slotH + gap);

      this.slotRects.push({ index: i, x, y, w: slotW, h: slotH });

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, slotW, slotH, Math.round(targetWidth * 0.02));
      ctx.clip();

      const slotData = this.state.slots[i];
      if (slotData && slotData.img) {
        this.drawFilteredSlot(ctx, x, y, slotW, slotH, slotData, filterCss);
      } else {
        ctx.fillStyle = "rgba(0,0,0,0.06)";
        ctx.fillRect(x, y, slotW, slotH);
        ctx.fillStyle = tpl.text;
        ctx.font = `700 ${Math.round(targetWidth * 0.035)}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(`Slot #${i + 1}`, x + slotW / 2, y + slotH / 2 + 5);
      }
      ctx.restore();

      if (highlightSelected && this.state.selectedSlot === i && !this.state.selectedStickerUid) {
        ctx.strokeStyle = "#FF5A36";
        ctx.lineWidth = Math.max(3, targetWidth * 0.01);
        ctx.strokeRect(x, y, slotW, slotH);
      }
    }

    if (tpl.overlaySrc) {
      const overlayImg = await this.loadCachedImage(tpl.overlaySrc);
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, targetWidth, totalH);
      }
    }

    const footerCenterY = totalH - footerH * 0.45;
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
      ctx.globalAlpha = 0.65;
      ctx.font = `600 ${Math.round(targetWidth * 0.03)}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillText(today, targetWidth / 2, footerCenterY + Math.round(targetWidth * 0.055));
      ctx.globalAlpha = 1;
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
        ctx.strokeStyle = "#FF5A36";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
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
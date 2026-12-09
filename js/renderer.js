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
    placedStickers: [], // Tiap item: { uid, src, x, y, size, rotation }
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
    // Sedikit variasi posisi awal agar stiker baru tidak menumpuk di satu titik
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

    // 1. Latar & Pola Kertas
    this.drawBackground(ctx, targetWidth, totalH, tpl);

    // 2. Gambar Setiap Slot Foto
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
        ctx.filter = filterCss;
        const img = slotData.img;
        const baseScale = Math.max(slotW / img.width, slotH / img.height);
        const scale = baseScale * slotData.zoom;
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (slotW - drawW) / 2 + (slotData.panX / 100) * (slotW * 0.35);
        const offsetY = (slotH - drawH) / 2 + (slotData.panY / 100) * (slotH * 0.35);

        ctx.drawImage(img, x + offsetX, y + offsetY, drawW, drawH);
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

    // 3. Lapisan Bingkai PNG Transparan (Jika Ada)
    if (tpl.overlaySrc) {
      const overlayImg = await this.loadCachedImage(tpl.overlaySrc);
      if (overlayImg) {
        ctx.drawImage(overlayImg, 0, 0, targetWidth, totalH);
      }
    }

    // 4. Gambar Teks Footer Caption & Tanggal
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

    // 5. Gambar Semua Stiker Bebas (Di Lapisan Paling Atas)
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

      // Kotak seleksi stiker aktif saat mode edit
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
    // Cek dari stiker teratas (paling akhir digambar)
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
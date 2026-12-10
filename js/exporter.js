window.Potrek = window.Potrek || {};

Potrek.Exporter = {
  async downloadPNG() {
    const offscreen = document.createElement("canvas");
    const ctx = offscreen.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }

    await Potrek.Renderer.renderStrip(offscreen, 1600, false);

    const link = document.createElement("a");
    link.download = `potrek-strip-${Date.now()}.png`;
    link.href = offscreen.toDataURL("image/png", 1.0);
    link.click();
  },

  async downloadAnimatedGIF(onStatus) {
    const validSlots = Potrek.Renderer.state.slots.filter((s) => s && s.img);
    if (validSlots.length === 0) return;

    if (typeof window.gifshot === "undefined") {
      if (onStatus) onStatus("Library GIF belum termuat. Periksa koneksi internet Anda.");
      return;
    }

    if (onStatus) onStatus("Sedang merender frame animasi GIF resolusi tinggi...");

    const tpl = Potrek.Renderer.getTemplate();
    const filterCss = Potrek.Renderer.getFilterCss();
    const frameW = 720;
    const frameH = 630;

    const sequence = [...validSlots, ...validSlots.slice().reverse()];
    const frameImages = [];

    for (const item of sequence) {
      const c = document.createElement("canvas");
      c.width = frameW;
      c.height = frameH;
      const ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      Potrek.Renderer.drawBackground(ctx, frameW, frameH, tpl);

      const pad = 42;
      const boxW = frameW - pad * 2;
      const boxH = frameH - 144;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, pad, boxW, boxH, 20);
      ctx.clip();
      Potrek.Renderer.drawFilteredSlot(ctx, pad, pad, boxW, boxH, item, filterCss);
      ctx.restore();

      ctx.fillStyle = tpl.text;
      ctx.font = "700 32px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(Potrek.Renderer.state.caption || "POTREK STUDIO", frameW / 2, frameH - 38);

      frameImages.push(c.toDataURL("image/png"));
    }

    window.gifshot.createGIF(
      {
        images: frameImages,
        gifWidth: frameW,
        gifHeight: frameH,
        interval: 0.4,
        sampleInterval: 1,
        numFrames: frameImages.length
      },
      (obj) => {
        if (!obj.error) {
          const a = document.createElement("a");
          a.href = obj.image;
          a.download = `potrek-animasi-${Date.now()}.gif`;
          a.click();
          if (onStatus) onStatus("Animasi .GIF berhasil diunduh!");
        } else {
          if (onStatus) onStatus("Gagal membuat file GIF.");
        }
      }
    );
  }
};
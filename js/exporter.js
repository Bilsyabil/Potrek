window.Potrek = window.Potrek || {};

Potrek.Exporter = {
  async downloadPNG() {
    const offscreen = document.createElement("canvas");
    await Potrek.Renderer.renderStrip(offscreen, 1080, false);

    const link = document.createElement("a");
    link.download = `potrek-strip-${Date.now()}.png`;
    link.href = offscreen.toDataURL("image/png");
    link.click();
  },

  async downloadAnimatedGIF(onStatus) {
    const validSlots = Potrek.Renderer.state.slots.filter((s) => s && s.img);
    if (validSlots.length === 0) return;

    if (typeof window.gifshot === "undefined") {
      if (onStatus) onStatus("Library GIF belum termuat. Periksa koneksi internet Anda.");
      return;
    }

    if (onStatus) onStatus("Sedang merender frame animasi GIF...");

    const tpl = Potrek.Renderer.getTemplate();
    const filterCss = Potrek.Renderer.getFilterCss();
    const frameW = 480;
    const frameH = 420;

    const sequence = [...validSlots, ...validSlots.slice().reverse()];
    const frameImages = [];

    for (const item of sequence) {
      const c = document.createElement("canvas");
      c.width = frameW;
      c.height = frameH;
      const ctx = c.getContext("2d");

      Potrek.Renderer.drawBackground(ctx, frameW, frameH, tpl);

      const pad = 28;
      const boxW = frameW - pad * 2;
      const boxH = frameH - 96;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, pad, boxW, boxH, 14);
      ctx.clip();
      ctx.filter = filterCss;

      const scale = Math.max(boxW / item.img.width, boxH / item.img.height) * item.zoom;
      const dw = item.img.width * scale;
      const dh = item.img.height * scale;
      const ox = (boxW - dw) / 2 + (item.panX / 100) * (boxW * 0.35);
      const oy = (boxH - dh) / 2 + (item.panY / 100) * (boxH * 0.35);

      ctx.drawImage(item.img, pad + ox, pad + oy, dw, dh);
      ctx.restore();

      ctx.fillStyle = tpl.text;
      ctx.font = "700 22px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(Potrek.Renderer.state.caption || "POTREK STUDIO", frameW / 2, frameH - 26);

      frameImages.push(c.toDataURL("image/png"));
    }

    window.gifshot.createGIF(
      {
        images: frameImages,
        gifWidth: frameW,
        gifHeight: frameH,
        interval: 0.4,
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
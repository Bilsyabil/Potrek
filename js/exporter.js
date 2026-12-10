window.Potrek = window.Potrek || {};

Potrek.Exporter = {
  async downloadPNG() {
    const offscreen = document.createElement("canvas");
    const ctx = offscreen.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }

    // Naikkan lebar render ke 2400px agar detail foto dari galeri/kamera tetap tajam
    await Potrek.Renderer.renderStrip(offscreen, 2400, false);

    return new Promise((resolve) => {
      const filename = `potrek-strip-${Date.now()}.png`;

      if (typeof offscreen.toBlob === "function") {
        offscreen.toBlob((blob) => {
          if (!blob) {
            const fallbackLink = document.createElement("a");
            fallbackLink.download = filename;
            fallbackLink.href = offscreen.toDataURL("image/png");
            fallbackLink.click();
            resolve();
            return;
          }

          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.download = filename;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setTimeout(() => URL.revokeObjectURL(url), 5000);
          resolve();
        }, "image/png");
      } else {
        const link = document.createElement("a");
        link.download = filename;
        link.href = offscreen.toDataURL("image/png");
        link.click();
        resolve();
      }
    });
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
    const frameW = 960;
    const frameH = 840;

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

      const pad = 56;
      const boxW = frameW - pad * 2;
      const boxH = frameH - 192;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, pad, boxW, boxH, 26);
      ctx.clip();
      Potrek.Renderer.drawFilteredSlot(ctx, pad, pad, boxW, boxH, item, filterCss);
      ctx.restore();

      ctx.fillStyle = tpl.text;
      ctx.font = "700 42px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(Potrek.Renderer.state.caption || "POTREK STUDIO", frameW / 2, frameH - 50);

      frameImages.push(c.toDataURL("image/png"));
    }

    return new Promise((resolve) => {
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
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            if (onStatus) onStatus("Animasi .GIF berhasil diunduh!");
          } else {
            if (onStatus) onStatus("Gagal membuat file GIF.");
          }
          resolve();
        }
      );
    });
  }
};
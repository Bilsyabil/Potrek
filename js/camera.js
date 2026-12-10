window.Potrek = window.Potrek || {};

Potrek.Camera = {
  stream: null,
  facingMode: "user",
  isMirrored: true,
  soundEnabled: true,

  async start(videoEl) {
    this.stop();
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: this.facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });
      videoEl.srcObject = this.stream;
      await videoEl.play();
      return true;
    } catch (err) {
      console.error("Kamera tidak dapat diakses:", err);
      return false;
    }
  },

  async setTorch(enabled) {
    try {
      if (!this.stream) return false;
      const track = this.stream.getVideoTracks()[0];
      if (!track || typeof track.applyConstraints !== "function") return false;

      const caps = typeof track.getCapabilities === "function" ? track.getCapabilities() : {};
      if (!caps.torch) return false;

      await track.applyConstraints({
        advanced: [{ torch: Boolean(enabled) }]
      });
      return true;
    } catch (_) {
      return false;
    }
  },

  stop() {
    if (this.stream) {
      this.setTorch(false);
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
  },

  async flip(videoEl) {
    this.facingMode = this.facingMode === "user" ? "environment" : "user";
    this.isMirrored = this.facingMode === "user";
    videoEl.classList.toggle("video-mirrored", this.isMirrored);
    return await this.start(videoEl);
  },

  toggleMirror(videoEl) {
    this.isMirrored = !this.isMirrored;
    videoEl.classList.toggle("video-mirrored", this.isMirrored);
    return this.isMirrored;
  },

  playShutterSound() {
    if (!this.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
      osc.onended = () => ctx.close().catch(() => {});
    } catch (_) {}
  },

  captureFrame(videoEl) {
    const canvas = document.createElement("canvas");
    const w = videoEl.videoWidth || 1280;
    const h = videoEl.videoHeight || 960;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (this.isMirrored) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(videoEl, 0, 0, w, h);
    this.playShutterSound();
    return canvas.toDataURL("image/png");
  },

  readUploadedFiles(fileList, maxFiles) {
    const files = Array.from(fileList || []).slice(0, maxFiles);
    return Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            if (!file) return resolve(null);
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => results.filter(Boolean));
  }
};
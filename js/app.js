document.addEventListener("DOMContentLoaded", () => {
  const { Templates, Stickers, Camera, Renderer, Exporter } = window.Potrek;

  let timerSeconds = 3;
  let flashEnabled = true;
  let poseIndex = 0;
  let isCapturing = false;
  let isExporting = false;
  let isDraggingSticker = false;
  let activeFilterCategory = "Semua";
  let dragOffset = { x: 0, y: 0 };

  const landingView = document.getElementById("landing-view");
  const studioView = document.getElementById("studio-view");
  const stepIndicator = document.getElementById("step-indicator");
  const videoEl = document.getElementById("camera-video");
  const stripCanvas = document.getElementById("strip-canvas");
  const finalCanvas = document.getElementById("final-canvas");

  async function showStep(stepNum) {
    landingView.classList.add("hidden");
    studioView.classList.remove("hidden");
    stepIndicator.classList.remove("hidden");

    [1, 2, 3].forEach((n) => {
      document.getElementById(`step-${n}`).classList.toggle("hidden", n !== stepNum);
      const badge = document.querySelector(`[data-step-badge="${n}"]`);
      if (badge) badge.classList.toggle("active", n === stepNum);
    });

    if (stepNum === 2) {
      syncSlotControls();
      syncStickerControls();
      await Renderer.renderStrip(stripCanvas, 540, true);
    } else if (stepNum === 3) {
      await Renderer.renderStrip(finalCanvas, 1080, false);
    }
  }

  function renderSlotThumbnails() {
    const container = document.getElementById("slot-thumbnails");
    const slots = Renderer.state.slots;
    const filled = slots.filter(Boolean).length;

    document.getElementById("slot-count-label").textContent = `${filled}/${slots.length}`;
    document.getElementById("btn-to-step-2").disabled = filled === 0;

    container.innerHTML = slots
      .map((slot, idx) => {
        if (slot) {
          return `
            <div class="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-zinc-900">
              <img src="${slot.src}" class="w-full h-full object-cover" />
              <button data-remove-slot="${idx}" class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-rose-600">×</button>
              <span class="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-white/90 text-[10px] font-extrabold">#${idx + 1}</span>
            </div>`;
        }
        return `
          <div class="aspect-[4/3] rounded-xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-xs font-bold text-zinc-400">
            Slot #${idx + 1}
          </div>`;
      })
      .join("");

    container.querySelectorAll("[data-remove-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Renderer.state.slots[Number(btn.dataset.removeSlot)] = null;
        renderSlotThumbnails();
      });
    });
  }

  async function initCamera() {
    const ok = await Camera.start(videoEl);
    const placeholder = document.getElementById("camera-placeholder");
    if (placeholder) placeholder.classList.toggle("hidden", ok);
  }

  async function triggerFlash() {
    if (!flashEnabled) return;

    const torchTurnedOn = await Camera.setTorch(true);

    const boxFlash = document.getElementById("flash-overlay");
    if (boxFlash) {
      boxFlash.classList.remove("flash-active");
      void boxFlash.offsetWidth;
      boxFlash.classList.add("flash-active");
    }

    const screenFlash = document.getElementById("screen-flash-overlay");
    if (screenFlash) {
      screenFlash.style.transition = "none";
      screenFlash.style.opacity = "1";
    }

    await new Promise((resolve) => setTimeout(resolve, torchTurnedOn ? 220 : 120));

    if (screenFlash) {
      requestAnimationFrame(() => {
        screenFlash.style.transition = "opacity 350ms ease-out";
        screenFlash.style.opacity = "0";
      });
    }

    if (torchTurnedOn) {
      setTimeout(() => {
        Camera.setTorch(false);
      }, 150);
    }
  }

  function runCountdown(seconds) {
    return new Promise((resolve) => {
      if (seconds <= 0) return resolve();
      const overlay = document.getElementById("countdown-overlay");
      const numEl = document.getElementById("countdown-number");
      overlay.classList.remove("hidden");
      let current = seconds;
      numEl.textContent = current;

      const interval = setInterval(() => {
        current--;
        if (current > 0) {
          numEl.textContent = current;
        } else {
          clearInterval(interval);
          overlay.classList.add("hidden");
          resolve();
        }
      }, 1000);
    });
  }

  function setCaptureButtonsDisabled(disabled) {
    const snapOne = document.getElementById("btn-snap-one");
    const snapAuto = document.getElementById("btn-snap-auto");
    if (snapOne) snapOne.disabled = disabled;
    if (snapAuto) snapAuto.disabled = disabled;
  }

  async function snapSingle() {
    if (isCapturing) return;
    const emptyIdx = Renderer.state.slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;

    isCapturing = true;
    setCaptureButtonsDisabled(true);
    try {
      await runCountdown(timerSeconds);
      await triggerFlash();
      const dataUrl = Camera.captureFrame(videoEl);
      await Renderer.setSlotImage(emptyIdx, dataUrl);
      renderSlotThumbnails();
    } finally {
      isCapturing = false;
      setCaptureButtonsDisabled(false);
    }
  }

  async function snapAutoAll() {
    if (isCapturing) return;
    isCapturing = true;
    setCaptureButtonsDisabled(true);
    try {
      for (let i = 0; i < Renderer.state.slots.length; i++) {
        if (Renderer.state.slots[i] !== null) continue;
        await runCountdown(timerSeconds);
        await triggerFlash();
        const dataUrl = Camera.captureFrame(videoEl);
        await Renderer.setSlotImage(i, dataUrl);
        renderSlotThumbnails();
      }
    } finally {
      isCapturing = false;
      setCaptureButtonsDisabled(false);
    }
  }

  function renderStickerGrid() {
    const cat = Renderer.state.stickerCategory;
    const list =
      cat === "Semua"
        ? Stickers.ITEMS
        : Stickers.ITEMS.filter((s) => s.category === cat);

    const grid = document.getElementById("sticker-grid");
    grid.innerHTML = list
      .map(
        (s) => `
        <button data-sticker-src="${s.src}" title="${s.name}" class="aspect-square p-2 rounded-xl bg-white border border-zinc-300 hover:border-zinc-900 hover:scale-105 transition flex flex-col items-center justify-center gap-1">
          <img src="${s.src}" alt="${s.name}" class="w-9 h-9 object-contain pointer-events-none" />
          <span class="text-[9px] font-bold text-zinc-600 truncate w-full text-center">${s.name}</span>
        </button>`
      )
      .join("");

    grid.querySelectorAll("[data-sticker-src]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        Renderer.addSticker(btn.dataset.stickerSrc);
        syncStickerControls();
        await Renderer.renderStrip(stripCanvas, 540, true);
      });
    });
  }

  function renderTemplateGrid() {
    const cat = Renderer.state.templateCategory;
    const list =
      cat === "Semua"
        ? Templates.ITEMS
        : Templates.ITEMS.filter((t) => t.category === cat);

    const tplContainer = document.getElementById("template-list");
    tplContainer.className = "grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1";

    tplContainer.innerHTML = list
      .map((t) => {
        const isActive = Renderer.state.templateId === t.id && !Renderer.state.customBg;
        const desc = t.desc || t.subtitle || t.category || "Photo Strip";
        const previewBox = t.thumb
          ? `<img
               src="${t.thumb}"
               alt="${t.name}"
               loading="lazy"
               class="w-full h-28 object-contain rounded-lg border border-zinc-900 bg-white"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
             />
             <div class="hidden w-full h-28 rounded-lg border border-zinc-900 items-center justify-center text-xl font-extrabold" style="background:${t.preview || t.bg}; color:${t.text || "#18181B"};">
               ${t.icon || "✦"}
             </div>`
          : `<div class="w-full h-28 rounded-lg border border-zinc-900 flex items-center justify-center text-xl font-extrabold" style="background:${t.preview || t.bg}; color:${t.text || "#18181B"};">
               ${t.icon || "✦"}
             </div>`;

        return `
          <button
            type="button"
            data-tpl-id="${t.id}"
            class="p-2 rounded-xl border-2 text-left transition flex flex-col gap-1.5 ${
              isActive
                ? "border-[#FF5A36] bg-[#FFF7ED] shadow-[2px_2px_0px_#FF5A36]"
                : "border-zinc-900 bg-[#FAF8F5] hover:bg-white shadow-[2px_2px_0px_#18181B]"
            }"
          >
            ${previewBox}
            <div class="w-full min-w-0 pt-0.5">
              <div class="font-extrabold text-xs text-zinc-900 truncate">${t.name}</div>
              <div class="text-[10px] font-medium text-zinc-600 leading-tight line-clamp-2">${desc}</div>
            </div>
          </button>`;
      })
      .join("");

    tplContainer.querySelectorAll("[data-tpl-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        Renderer.state.templateId = btn.dataset.tplId;
        Renderer.state.customBg = null;
        renderTemplateGrid();
        await Renderer.renderStrip(stripCanvas, 540, true);
      });
    });
  }

  function renderFilterGrid() {
    const list =
      activeFilterCategory === "Semua"
        ? Templates.FILTERS
        : Templates.FILTERS.filter((f) => f.category === activeFilterCategory);

    const filterContainer = document.getElementById("filter-list");
    filterContainer.innerHTML = list
      .map(
        (f) => `
        <button data-filter-id="${f.id}" class="px-3 py-1.5 rounded-xl border-2 ${Renderer.state.filterId === f.id ? "border-[#FF5A36] bg-[#D9F99D]" : "border-zinc-900 bg-white"} text-xs font-bold flex items-center gap-1.5 hover:bg-[#D9F99D]/60 transition">
          <span class="w-3 h-3 rounded-full border border-zinc-900 shrink-0" style="background:${f.swatch || "#E4E4E7"}"></span>
          <span>${f.name}</span>
        </button>`
      )
      .join("");

    filterContainer.querySelectorAll("[data-filter-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        Renderer.state.filterId = btn.dataset.filterId;
        renderFilterGrid();
        await Renderer.renderStrip(stripCanvas, 540, true);
      });
    });
  }

  function buildCustomizationUI() {
    const stkCatContainer = document.getElementById("sticker-categories");
    stkCatContainer.innerHTML = Stickers.CATEGORIES.map(
      (cat) => `
      <button data-stk-cat="${cat}" class="px-2.5 py-1 rounded-lg border border-zinc-900 text-[11px] font-bold ${Renderer.state.stickerCategory === cat ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700"}">
        ${cat}
      </button>`
    ).join("");

    stkCatContainer.querySelectorAll("[data-stk-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Renderer.state.stickerCategory = btn.dataset.stkCat;
        buildCustomizationUI();
      });
    });

    renderStickerGrid();

    const catContainer = document.getElementById("template-categories");
    catContainer.innerHTML = Templates.CATEGORIES.map(
      (cat) => `
      <button data-cat="${cat}" class="px-2.5 py-1 rounded-lg border border-zinc-900 text-[11px] font-bold ${Renderer.state.templateCategory === cat ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700"}">
        ${cat}
      </button>`
    ).join("");

    catContainer.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Renderer.state.templateCategory = btn.dataset.cat;
        buildCustomizationUI();
      });
    });

    renderTemplateGrid();

    const filterCatContainer = document.getElementById("filter-categories");
    if (filterCatContainer) {
      filterCatContainer.innerHTML = Templates.FILTER_CATEGORIES.map(
        (cat) => `
        <button data-flt-cat="${cat}" class="px-2.5 py-1 rounded-lg border border-zinc-900 text-[11px] font-bold ${activeFilterCategory === cat ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700"}">
          ${cat}
        </button>`
      ).join("");

      filterCatContainer.querySelectorAll("[data-flt-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilterCategory = btn.dataset.fltCat;
          buildCustomizationUI();
        });
      });
    }

    renderFilterGrid();
  }

  function syncSlotControls() {
    const idx = Renderer.state.selectedSlot;
    document.getElementById("active-slot-num").textContent = idx + 1;
    const slot = Renderer.state.slots[idx];
    document.getElementById("range-zoom").value = slot ? slot.zoom : 1;
    document.getElementById("zoom-val").textContent = (slot ? slot.zoom : 1).toFixed(1);
    document.getElementById("range-pan-x").value = slot ? slot.panX : 0;
    document.getElementById("range-pan-y").value = slot ? slot.panY : 0;
  }

  function syncStickerControls() {
    const box = document.getElementById("active-sticker-controls");
    const active = Renderer.getSelectedSticker();
    if (!active) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    document.getElementById("range-sticker-size").value = active.size;
    document.getElementById("sticker-size-val").textContent = Math.round(active.size * 100);
    document.getElementById("range-sticker-rot").value = active.rotation;
    document.getElementById("sticker-rot-val").textContent = active.rotation;
  }

  stripCanvas.addEventListener("pointerdown", async (e) => {
    const hitStickerUid = Renderer.hitTestSticker(stripCanvas, e.clientX, e.clientY);
    if (hitStickerUid) {
      Renderer.state.selectedStickerUid = hitStickerUid;
      const active = Renderer.getSelectedSticker();
      const pt = Renderer.canvasPoint(stripCanvas, e.clientX, e.clientY);
      dragOffset.x = pt.x - active.x * stripCanvas.width;
      dragOffset.y = pt.y - active.y * stripCanvas.height;
      isDraggingSticker = true;
      stripCanvas.setPointerCapture(e.pointerId);
      syncStickerControls();
      await Renderer.renderStrip(stripCanvas, 540, true);
      return;
    }

    Renderer.state.selectedStickerUid = null;
    syncStickerControls();

    const hitSlot = Renderer.hitTestSlot(stripCanvas, e.clientX, e.clientY);
    if (hitSlot !== null) {
      Renderer.state.selectedSlot = hitSlot;
      syncSlotControls();
    }
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  stripCanvas.addEventListener("pointermove", async (e) => {
    if (!isDraggingSticker) return;
    const active = Renderer.getSelectedSticker();
    if (!active) return;

    const pt = Renderer.canvasPoint(stripCanvas, e.clientX, e.clientY);
    const nx = (pt.x - dragOffset.x) / stripCanvas.width;
    const ny = (pt.y - dragOffset.y) / stripCanvas.height;

    active.x = Math.max(0.04, Math.min(0.96, nx));
    active.y = Math.max(0.03, Math.min(0.97, ny));
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  stripCanvas.addEventListener("pointerup", (e) => {
    if (isDraggingSticker) {
      isDraggingSticker = false;
      stripCanvas.releasePointerCapture(e.pointerId);
    }
  });

  document.getElementById("range-sticker-size").addEventListener("input", async (e) => {
    const active = Renderer.getSelectedSticker();
    if (!active) return;
    active.size = parseFloat(e.target.value);
    document.getElementById("sticker-size-val").textContent = Math.round(active.size * 100);
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("range-sticker-rot").addEventListener("input", async (e) => {
    const active = Renderer.getSelectedSticker();
    if (!active) return;
    active.rotation = parseInt(e.target.value, 10);
    document.getElementById("sticker-rot-val").textContent = active.rotation;
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("btn-duplicate-sticker").addEventListener("click", async () => {
    Renderer.duplicateSelectedSticker();
    syncStickerControls();
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("btn-delete-sticker").addEventListener("click", async () => {
    Renderer.deleteSelectedSticker();
    syncStickerControls();
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("btn-clear-stickers").addEventListener("click", async () => {
    Renderer.state.placedStickers = [];
    Renderer.state.selectedStickerUid = null;
    syncStickerControls();
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("custom-sticker-upload").addEventListener("change", async (e) => {
    if (!e.target.files[0]) return;
    const [url] = await Camera.readUploadedFiles(e.target.files, 1);
    Renderer.addSticker(url);
    syncStickerControls();
    await Renderer.renderStrip(stripCanvas, 540, true);
    e.target.value = "";
  });

  document.querySelectorAll("#landing-layout-choices .layout-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll("#landing-layout-choices .layout-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      Renderer.setLayout(card.dataset.layout);
    });
  });

  document.getElementById("btn-enter-camera").addEventListener("click", () => {
    renderSlotThumbnails();
    showStep(1);
    initCamera();
  });

  document.getElementById("btn-enter-upload").addEventListener("click", () => {
    renderSlotThumbnails();
    showStep(1);
    document.getElementById("tab-upload").click();
  });

  document.getElementById("btn-logo-home").addEventListener("click", () => {
    Camera.stop();
    studioView.classList.add("hidden");
    stepIndicator.classList.add("hidden");
    landingView.classList.remove("hidden");
  });

  document.getElementById("btn-sound-toggle").addEventListener("click", (e) => {
    Camera.soundEnabled = !Camera.soundEnabled;
    e.target.textContent = Camera.soundEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
  });

  const btnFlashToggle = document.getElementById("btn-flash-toggle");
  if (btnFlashToggle) {
    btnFlashToggle.addEventListener("click", () => {
      flashEnabled = !flashEnabled;
      btnFlashToggle.textContent = flashEnabled ? "⚡ Flash: ON" : "⚡ Flash: OFF";
      btnFlashToggle.classList.toggle("bg-[#FEF08A]", flashEnabled);
      btnFlashToggle.classList.toggle("bg-white", !flashEnabled);
    });
  }

  document.getElementById("tab-camera").addEventListener("click", () => {
    document.getElementById("camera-panel").classList.remove("hidden");
    document.getElementById("upload-panel").classList.add("hidden");
    initCamera();
  });

  document.getElementById("tab-upload").addEventListener("click", () => {
    Camera.stop();
    document.getElementById("camera-panel").classList.add("hidden");
    document.getElementById("upload-panel").classList.remove("hidden");
  });

  document.getElementById("btn-start-camera").addEventListener("click", initCamera);
  document.getElementById("btn-snap-one").addEventListener("click", snapSingle);
  document.getElementById("btn-snap-auto").addEventListener("click", snapAutoAll);

  document.getElementById("btn-timer").addEventListener("click", (e) => {
    timerSeconds = timerSeconds === 3 ? 5 : timerSeconds === 5 ? 0 : 3;
    e.target.textContent = `⏱️ Timer: ${timerSeconds === 0 ? "OFF" : timerSeconds + "s"}`;
  });

  document.getElementById("btn-mirror").addEventListener("click", (e) => {
    const on = Camera.toggleMirror(videoEl);
    e.target.textContent = `🪞 Mirror: ${on ? "ON" : "OFF"}`;
  });

  document.getElementById("btn-flip").addEventListener("click", () => Camera.flip(videoEl));

  document.getElementById("btn-next-pose").addEventListener("click", () => {
    poseIndex = (poseIndex + 1) % Templates.POSES.length;
    document.getElementById("pose-text").textContent = Templates.POSES[poseIndex];
  });

  document.getElementById("file-input").addEventListener("change", async (e) => {
    const urls = await Camera.readUploadedFiles(e.target.files, Renderer.state.slots.length);
    for (const url of urls) {
      const emptyIdx = Renderer.state.slots.findIndex((s) => s === null);
      if (emptyIdx === -1) break;
      await Renderer.setSlotImage(emptyIdx, url);
    }
    renderSlotThumbnails();
    e.target.value = "";
  });

  document.getElementById("btn-clear-all").addEventListener("click", () => {
    Renderer.state.slots = Renderer.state.slots.map(() => null);
    renderSlotThumbnails();
  });

  document.getElementById("btn-to-step-2").addEventListener("click", () => {
    Camera.stop();
    showStep(2);
  });

  document.getElementById("btn-back-step-1").addEventListener("click", () => {
    showStep(1);
    initCamera();
  });

  document.getElementById("btn-to-step-3").addEventListener("click", () => showStep(3));
  document.getElementById("btn-back-step-2").addEventListener("click", () => showStep(2));

  document.getElementById("btn-new-session").addEventListener("click", () => {
    Renderer.state.slots = Renderer.state.slots.map(() => null);
    Renderer.state.placedStickers = [];
    Renderer.state.selectedStickerUid = null;
    renderSlotThumbnails();
    showStep(1);
    initCamera();
  });

  document.getElementById("range-zoom").addEventListener("input", async (e) => {
    const slot = Renderer.state.slots[Renderer.state.selectedSlot];
    if (!slot) return;
    slot.zoom = parseFloat(e.target.value);
    document.getElementById("zoom-val").textContent = slot.zoom.toFixed(1);
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("range-pan-x").addEventListener("input", async (e) => {
    const slot = Renderer.state.slots[Renderer.state.selectedSlot];
    if (!slot) return;
    slot.panX = parseInt(e.target.value, 10);
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("range-pan-y").addEventListener("input", async (e) => {
    const slot = Renderer.state.slots[Renderer.state.selectedSlot];
    if (!slot) return;
    slot.panY = parseInt(e.target.value, 10);
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("replace-slot-input").addEventListener("change", async (e) => {
    if (!e.target.files[0]) return;
    const [url] = await Camera.readUploadedFiles(e.target.files, 1);
    await Renderer.setSlotImage(Renderer.state.selectedSlot, url);
    syncSlotControls();
    await Renderer.renderStrip(stripCanvas, 540, true);
    e.target.value = "";
  });

  document.getElementById("btn-retake-slot").addEventListener("click", () => {
    Renderer.state.slots[Renderer.state.selectedSlot] = null;
    renderSlotThumbnails();
    showStep(1);
    initCamera();
  });

  document.getElementById("custom-color-picker").addEventListener("input", async (e) => {
    Renderer.state.customBg = e.target.value;
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("caption-input").addEventListener("input", async (e) => {
    Renderer.state.caption = e.target.value;
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("toggle-date").addEventListener("change", async (e) => {
    Renderer.state.showDate = e.target.checked;
    await Renderer.renderStrip(stripCanvas, 540, true);
  });

  document.getElementById("btn-download-png").addEventListener("click", async () => {
    if (isExporting) return;
    isExporting = true;
    try {
      await Exporter.downloadPNG();
    } finally {
      isExporting = false;
    }
  });

  document.getElementById("btn-export-gif").addEventListener("click", async () => {
    if (isExporting) return;
    isExporting = true;
    const statusEl = document.getElementById("export-status");
    if (statusEl) statusEl.classList.remove("hidden");
    try {
      await Exporter.downloadAnimatedGIF((msg) => {
        if (statusEl) statusEl.textContent = msg;
      });
    } finally {
      isExporting = false;
    }
  });

  buildCustomizationUI();
});
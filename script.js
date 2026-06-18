/* ===================================================================
   LIGHT TABLE — gallery + lightbox behaviour
   No frameworks, no build step. Everything below runs as plain
   browser JavaScript once the page loads.
   =================================================================== */

(() => {
  "use strict";

  /* -----------------------------------------------------------
     1. THE FRAMES
     Edit this array to swap in your own photos. `thumb` loads in
     the grid (kept small for speed), `full` loads in the lightbox.
     `category` must match one of the data-filter values in index.html.
     ----------------------------------------------------------- */
  const images = [
    { id: "01", category: "nature",   title: "Pine Ridge, First Light",     thumb: "https://picsum.photos/seed/pine-ridge/600/450",     full: "https://picsum.photos/seed/pine-ridge/1600/1200" },
    { id: "02", category: "travel",   title: "Harbor Mist, Early Tide",     thumb: "https://picsum.photos/seed/harbor-mist/600/450",    full: "https://picsum.photos/seed/harbor-mist/1600/1200" },
    { id: "03", category: "urban",    title: "Glass Tower, Noon",           thumb: "https://picsum.photos/seed/glass-tower/600/450",    full: "https://picsum.photos/seed/glass-tower/1600/1200" },
    { id: "04", category: "travel",   title: "Market Day Crowd",            thumb: "https://picsum.photos/seed/market-day/600/450",     full: "https://picsum.photos/seed/market-day/1600/1200" },
    { id: "05", category: "portrait", title: "Quiet Portrait, Window Light",thumb: "https://picsum.photos/seed/quiet-portrait/600/450", full: "https://picsum.photos/seed/quiet-portrait/1600/1200" },
    { id: "06", category: "nature",   title: "Fern Floor, Deep Shade",      thumb: "https://picsum.photos/seed/fern-floor/600/450",     full: "https://picsum.photos/seed/fern-floor/1600/1200" },
    { id: "07", category: "urban",    title: "Rooftop Line, Dusk",          thumb: "https://picsum.photos/seed/rooftop-line/600/450",   full: "https://picsum.photos/seed/rooftop-line/1600/1200" },
    { id: "08", category: "travel",   title: "Desert Road, Heat Shimmer",   thumb: "https://picsum.photos/seed/desert-road/600/450",    full: "https://picsum.photos/seed/desert-road/1600/1200" },
    { id: "09", category: "portrait", title: "Studio Profile, Soft Key",    thumb: "https://picsum.photos/seed/studio-profile/600/450", full: "https://picsum.photos/seed/studio-profile/1600/1200" },
    { id: "10", category: "nature",   title: "River Bend, Slow Shutter",    thumb: "https://picsum.photos/seed/river-bend/600/450",     full: "https://picsum.photos/seed/river-bend/1600/1200" },
    { id: "11", category: "urban",    title: "Alley Light, Wet Pavement",   thumb: "https://picsum.photos/seed/alley-light/600/450",    full: "https://picsum.photos/seed/alley-light/1600/1200" },
    { id: "12", category: "travel",   title: "Train Platform, 6AM",         thumb: "https://picsum.photos/seed/train-platform/600/450", full: "https://picsum.photos/seed/train-platform/1600/1200" },
    { id: "13", category: "portrait", title: "Street Portrait, Candid",     thumb: "https://picsum.photos/seed/street-portrait/600/450",full: "https://picsum.photos/seed/street-portrait/1600/1200" },
    { id: "14", category: "nature",   title: "Stone Coast, Low Tide",       thumb: "https://picsum.photos/seed/stone-coast/600/450",    full: "https://picsum.photos/seed/stone-coast/1600/1200" },
    { id: "15", category: "urban",    title: "Night Market, Neon",          thumb: "https://picsum.photos/seed/night-market/600/450",   full: "https://picsum.photos/seed/night-market/1600/1200" },
    { id: "16", category: "travel",   title: "Mountain Pass, Switchback",   thumb: "https://picsum.photos/seed/mountain-pass/600/450",  full: "https://picsum.photos/seed/mountain-pass/1600/1200" }
  ];

  /* -----------------------------------------------------------
     2. STATE
     ----------------------------------------------------------- */
  const STORAGE_KEY = "lightTableKeepers";
  let keepers = new Set(loadKeepers());
  let currentFilter = "all";
  let visible = images.slice();   // images currently shown in the grid
  let currentIndex = 0;           // index into `visible`, while lightbox is open
  let lastFocusedEl = null;

  /* -----------------------------------------------------------
     3. DOM REFERENCES
     ----------------------------------------------------------- */
  const grid = document.getElementById("grid");
  const status = document.getElementById("galleryStatus");
  const tabs = Array.from(document.querySelectorAll(".tab"));

  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbTitle = document.getElementById("lbTitle");
  const lbCount = document.getElementById("lbCount");
  const lbKeeper = document.getElementById("lbKeeper");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  const focusableInLightbox = [lbClose, lbPrev, lbNext, lbKeeper];

  /* -----------------------------------------------------------
     4. RENDERING THE GRID
     ----------------------------------------------------------- */
  function renderGrid() {
    grid.innerHTML = "";

    visible.forEach((img, i) => {
      const li = document.createElement("li");
      li.className = "slide";
      li.style.setProperty("--i", i);
      li.dataset.id = img.id;
      li.dataset.kept = keepers.has(img.id) ? "true" : "false";

      li.innerHTML = `
        <button type="button" class="slide__frame" data-index="${i}" aria-label="Open frame ${img.id}: ${img.title}">
          <img src="${img.thumb}" alt="${img.title}" loading="lazy">
          <span class="slide__notch slide__notch--l" aria-hidden="true"></span>
          <span class="slide__notch slide__notch--r" aria-hidden="true"></span>
          <span class="slide__number">${img.id}</span>
        </button>
        <button type="button" class="slide__keeper" aria-pressed="${keepers.has(img.id)}" aria-label="Mark frame ${img.id} as keeper"></button>
      `;

      grid.appendChild(li);
    });

    status.textContent = `Showing ${visible.length} of ${images.length} frames`;
  }

  /* -----------------------------------------------------------
     5. FILTERING
     ----------------------------------------------------------- */
  function applyFilter(filter) {
    currentFilter = filter;
    visible = filter === "all" ? images.slice() : images.filter((img) => img.category === filter);

    tabs.forEach((tab) => {
      tab.setAttribute("aria-pressed", String(tab.dataset.filter === filter));
    });

    renderGrid();
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => applyFilter(tab.dataset.filter));
  });

  /* -----------------------------------------------------------
     6. KEEPER (favourite) MARKING — persisted to localStorage
     ----------------------------------------------------------- */
  function loadKeepers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveKeepers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(keepers)));
  }

  function toggleKeeper(id) {
    if (keepers.has(id)) keepers.delete(id);
    else keepers.add(id);
    saveKeepers();

    // Sync the grid tile, if present.
    const tile = grid.querySelector(`.slide[data-id="${id}"]`);
    if (tile) {
      const kept = keepers.has(id);
      tile.dataset.kept = kept;
      tile.querySelector(".slide__keeper").setAttribute("aria-pressed", String(kept));
    }

    // Sync the lightbox button, if it's showing this image.
    if (visible[currentIndex] && visible[currentIndex].id === id) {
      lbKeeper.setAttribute("aria-pressed", String(keepers.has(id)));
    }
  }

  grid.addEventListener("click", (event) => {
    const keeperBtn = event.target.closest(".slide__keeper");
    if (keeperBtn) {
      const id = keeperBtn.closest(".slide").dataset.id;
      toggleKeeper(id);
      return;
    }

    const frameBtn = event.target.closest(".slide__frame");
    if (frameBtn) {
      openLightbox(Number(frameBtn.dataset.index));
    }
  });

  /* -----------------------------------------------------------
     7. LIGHTBOX
     ----------------------------------------------------------- */
  function openLightbox(index) {
    lastFocusedEl = document.activeElement;
    currentIndex = index;
    renderLightboxFrame();

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();

    document.addEventListener("keydown", onLightboxKeydown);
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onLightboxKeydown);

    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function renderLightboxFrame() {
    const img = visible[currentIndex];
    if (!img) return;

    lbImage.src = img.full;
    lbImage.alt = img.title;
    lbTitle.textContent = img.title;
    lbCount.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`;
    lbKeeper.setAttribute("aria-pressed", String(keepers.has(img.id)));
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % visible.length;
    renderLightboxFrame();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + visible.length) % visible.length;
    renderLightboxFrame();
  }

  lbClose.addEventListener("click", closeLightbox);
  lbNext.addEventListener("click", showNext);
  lbPrev.addEventListener("click", showPrev);
  lbKeeper.addEventListener("click", () => toggleKeeper(visible[currentIndex].id));

  // Click on the dark backdrop (outside the stage) also closes it.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox__glow")) {
      closeLightbox();
    }
  });

  function onLightboxKeydown(event) {
    switch (event.key) {
      case "Escape":
        closeLightbox();
        break;
      case "ArrowRight":
        showNext();
        break;
      case "ArrowLeft":
        showPrev();
        break;
      case "Tab":
        trapTabFocus(event);
        break;
    }
  }

  // Keep keyboard focus cycling inside the lightbox while it's open.
  function trapTabFocus(event) {
    const currentPos = focusableInLightbox.indexOf(document.activeElement);
    let nextPos;

    if (event.shiftKey) {
      nextPos = currentPos <= 0 ? focusableInLightbox.length - 1 : currentPos - 1;
    } else {
      nextPos = currentPos === focusableInLightbox.length - 1 ? 0 : currentPos + 1;
    }

    event.preventDefault();
    focusableInLightbox[nextPos].focus();
  }

  // Basic swipe support for touch devices.
  let touchStartX = null;
  lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 50) {
      deltaX > 0 ? showPrev() : showNext();
    }
    touchStartX = null;
  }, { passive: true });

  /* -----------------------------------------------------------
     8. INIT
     ----------------------------------------------------------- */
  applyFilter("all");
})();

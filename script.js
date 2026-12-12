const gallery = document.getElementById("gallery");
const overlay = document.getElementById("overlay");
const overlayImage = document.getElementById("overlay-image");
const overlayTitle = document.getElementById("overlay-title");
const overlayCounter = document.getElementById("overlay-counter");
const year = document.getElementById("year");

const photos = [
  { src: "img/mountain-lake.jpg", title: "Bergsee am Morgen", alt: "Ruhiger Bergsee mit Spiegelung der Gipfel" },
  { src: "img/city-night.jpg", title: "Stadt bei Nacht", alt: "Beleuchtete Stadtstrasse in der Nacht" },
  { src: "img/forest-path.jpg", title: "Waldweg", alt: "Sonniger Pfad durch einen gruenen Wald" },
  { src: "img/ocean-wave.jpg", title: "Meereswelle", alt: "Brechende Welle am Strand" },
  { src: "img/desert-dunes.jpg", title: "Wuestenduenen", alt: "Sandduenen in warmem Licht" },
  { src: "img/snow-peak.jpg", title: "Schneegipfel", alt: "Verschneiter Berggipfel unter klarem Himmel" },
  { src: "img/autumn-park.jpg", title: "Herbstpark", alt: "Parkweg mit buntem Herbstlaub" },
  { src: "img/bridge-river.jpg", title: "Bruecke am Fluss", alt: "Bruecke ueber einen ruhigen Fluss" },
  { src: "img/cafe-street.jpg", title: "Cafestrasse", alt: "Belebte Strasse mit Cafe-Terrasse" },
  { src: "img/sunset-field.jpg", title: "Sonnenuntergang", alt: "Feldlandschaft im Abendlicht" },
  { src: "img/old-library.jpg", title: "Alte Bibliothek", alt: "Regale mit Buechern in einer alten Bibliothek" },
  { src: "img/harbor-boats.jpg", title: "Hafenboote", alt: "Boote im Hafen bei Tageslicht" }
];

let currentIndex = 0;

// Called from body onload in the HTML
function init() {
  year.textContent = new Date().getFullYear();
  gallery.innerHTML = renderGallery();
  document.onkeydown = handleKeydown;
}

// Build all thumbnails as HTML
function renderGallery() {
  let html = "";

  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    html += `
      <button type="button" class="gallery-item" onclick="openOverlay(${i})" aria-label="${photo.title} oeffnen">
        <img src="${photo.src}" alt="${photo.alt}" width="200" height="200" loading="lazy">
      </button>
    `;
  }

  return html;
}

function openOverlay(index) {
  currentIndex = index;
  updateOverlay();
  overlay.classList.remove("d-none");
}

function closeOverlay() {
  overlay.classList.add("d-none");
}

function closeOverlayOnBackdrop(event) {
  if (event.target === overlay) {
    closeOverlay();
  }
}

function showPrev() {
  currentIndex = currentIndex - 1;
  if (currentIndex < 0) {
    currentIndex = photos.length - 1;
  }
  updateOverlay();
}

function showNext() {
  currentIndex = currentIndex + 1;
  if (currentIndex >= photos.length) {
    currentIndex = 0;
  }
  updateOverlay();
}

function updateOverlay() {
  const photo = photos[currentIndex];
  overlayImage.src = photo.src;
  overlayImage.alt = photo.alt;
  overlayTitle.textContent = photo.title;
  overlayCounter.textContent = (currentIndex + 1) + "/" + photos.length;
}

function handleKeydown(event) {
  if (overlay.classList.contains("d-none")) {
    return;
  }

  if (event.key === "Escape") {
    closeOverlay();
  }

  if (event.key === "ArrowLeft") {
    showPrev();
  }

  if (event.key === "ArrowRight") {
    showNext();
  }
}

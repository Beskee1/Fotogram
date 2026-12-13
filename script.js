const gallery = document.getElementById("gallery");
const overlay = document.getElementById("overlay");
const overlayImage = document.getElementById("overlay-image");
const overlayTitle = document.getElementById("overlay-title");
const overlayCounter = document.getElementById("overlay-counter");
const year = document.getElementById("year");

const photos = [
  { src: "img/mountain-trail.jpg", title: "Bergpfad", alt: "Gruener Berghang mit einem gewundenen Wanderweg unter Wolken" },
  { src: "img/grain-field.jpg", title: "Getreidefeld", alt: "Weites goldenes Getreidefeld unter bewolktem Himmel" },
  { src: "img/pier-waves.jpg", title: "Unter dem Pier", alt: "Blick unter einem Pier mit Betonpfeilern und Meereswellen" },
  { src: "img/city-viewpoint.jpg", title: "Stadtblick", alt: "Blick auf eine Skyline durch einen Zaun mit Fernglas im Vordergrund" },
  { src: "img/autumn-path.jpg", title: "Herbstlicher Waldweg", alt: "Nebeliger Waldweg mit rotem und orangem Herbstlaub" },
  { src: "img/laptop-desk.jpg", title: "Arbeit am Laptop", alt: "Person tippt an einem Laptop auf einem Holztisch" },
  { src: "img/beach-sunset.jpg", title: "Strand bei Sonnenuntergang", alt: "Menschen als Silhouetten am Strand bei goldenem Sonnenuntergang" },
  { src: "img/lake-tree.jpg", title: "Baum im See", alt: "Einzelner Baum im blauen See vor schneebedeckten Bergen" },
  { src: "img/white-heels.jpg", title: "Weisse High Heels", alt: "Weisse High Heels vor einer roten Wand mit Farbspritzern" },
  { src: "img/harbor-view.jpg", title: "Hafenansicht", alt: "Hafen mit Boot im Vordergrund und Gebaeuden am Ufer" },
  { src: "img/brick-building.jpg", title: "Backsteingebaeude", alt: "Schwarzweiss-Foto eines Backsteinhauses mit Feuerleiter" },
  { src: "img/flower-vase.jpg", title: "Blumenvase", alt: "Glasvase mit weissen Blueten auf einem Tisch vor dem Balkon" }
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
  overlayCounter.textContent = (currentIndex + 1) + " / " + photos.length;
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

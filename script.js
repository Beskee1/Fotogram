const GALLERY = document.getElementById("gallery-grid");
const DIALOG = document.getElementById("photo-dialog");
const DIALOG_IMAGE = document.getElementById("dialog-image");
const DIALOG_CAPTION = document.getElementById("dialog-caption");
const DIALOG_TITLE = document.getElementById("dialog-title");
const CLOSE_DIALOG = document.getElementById("close-dialog");
const PREV_PHOTO = document.getElementById("prev-photo");
const NEXT_PHOTO = document.getElementById("next-photo");
const YEAR = document.getElementById("year");

const PHOTOS = [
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

/**
 * Startet die Galerie und bindet Dialog-Events.
 */
function init() {
  YEAR.textContent = String(new Date().getFullYear());
  GALLERY.innerHTML = renderGallery();
  bindGalleryButtons();
  CLOSE_DIALOG.addEventListener("click", closePhotoDialog);
  PREV_PHOTO.addEventListener("click", showPreviousPhoto);
  NEXT_PHOTO.addEventListener("click", showNextPhoto);
  DIALOG.addEventListener("click", handleDialogBackdropClick);
  document.addEventListener("keydown", handleGlobalKeydown);
}

/**
 * Baut die Thumbnail-Galerie als HTML-String.
 * @returns {string}
 */
function renderGallery() {
  let html = "";

  for (let index = 0; index < PHOTOS.length; index++) {
    const photo = PHOTOS[index];
    html += `
      <figure class="gallery-item" role="listitem">
        <button
          type="button"
          class="gallery-button"
          data-index="${index}"
          aria-label="${photo.title} in Grossansicht oeffnen"
        >
          <img src="${photo.src}" alt="${photo.alt}" width="400" height="400" loading="lazy">
        </button>
        <figcaption class="gallery-caption">${photo.title}</figcaption>
      </figure>
    `;
  }

  return html;
}

/**
 * Verknuepft Klicks auf Thumbnails mit der Grossansicht.
 */
function bindGalleryButtons() {
  const buttons = GALLERY.getElementsByClassName("gallery-button");

  for (let index = 0; index < buttons.length; index++) {
    buttons[index].addEventListener("click", handleThumbnailClick);
  }
}

/**
 * Oeffnet die Grossansicht fuer das geklickte Thumbnail.
 * @param {MouseEvent} event
 */
function handleThumbnailClick(event) {
  const button = event.currentTarget;
  const index = Number(button.getAttribute("data-index"));
  openPhotoDialog(index);
}

/**
 * Oeffnet den Dialog an einem bestimmten Index.
 * @param {number} index
 */
function openPhotoDialog(index) {
  currentIndex = index;
  updateDialogContent();
  if (typeof DIALOG.showModal === "function") {
    DIALOG.showModal();
  } else {
    DIALOG.setAttribute("open", "open");
  }
  CLOSE_DIALOG.focus();
}

/**
 * Schliesst die Grossansicht.
 */
function closePhotoDialog() {
  if (typeof DIALOG.close === "function") {
    DIALOG.close();
  } else {
    DIALOG.removeAttribute("open");
  }
}

/**
 * Zeigt das vorherige Foto.
 */
function showPreviousPhoto() {
  currentIndex = (currentIndex - 1 + PHOTOS.length) % PHOTOS.length;
  updateDialogContent();
}

/**
 * Zeigt das naechste Foto.
 */
function showNextPhoto() {
  currentIndex = (currentIndex + 1) % PHOTOS.length;
  updateDialogContent();
}

/**
 * Aktualisiert Bild, Titel und Caption im Dialog.
 */
function updateDialogContent() {
  const photo = PHOTOS[currentIndex];
  DIALOG_IMAGE.src = photo.src;
  DIALOG_IMAGE.alt = photo.alt;
  DIALOG_CAPTION.textContent = photo.title;
  DIALOG_TITLE.textContent = photo.title;
}

/**
 * Schliesst den Dialog bei Klick auf den Backdrop.
 * @param {MouseEvent} event
 */
function handleDialogBackdropClick(event) {
  if (event.target === DIALOG) {
    closePhotoDialog();
  }
}

/**
 * Tastatursteuerung: Esc schliesst, Pfeile blaettern.
 * @param {KeyboardEvent} event
 */
function handleGlobalKeydown(event) {
  if (!DIALOG.open) {
    return;
  }

  if (event.key === "Escape") {
    closePhotoDialog();
    return;
  }

  if (event.key === "ArrowLeft") {
    showPreviousPhoto();
    return;
  }

  if (event.key === "ArrowRight") {
    showNextPhoto();
  }
}

init();

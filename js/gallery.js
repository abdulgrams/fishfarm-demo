const galleryData = {
  dining: {
    title: "Dining",
    description: "Discover the dining experience at Fish Farm Lagos.",
    images: [
      {
        src: "assets/images/F-lounge.png",
        alt: "Dining at Fish Farm Lagos",
      },

      // Add more Dining images here:
      // { src: "assets/images/dining-02.jpg", alt: "Dining experience" },
      // { src: "assets/images/dining-03.jpg", alt: "Restaurant interior" }
    ],
  },

  ambience: {
    title: "Ambience",
    description:
      "Explore the atmosphere and beautiful surroundings of Fish Farm.",
    images: [
      {
        src: "assets/images/compound.jpg",
        alt: "Fish Farm surroundings",
      },

      // Add more Ambience images here.
    ],
  },

  celebration: {
    title: "Celebration",
    description: "Beautiful spaces for celebrations and special occasions.",
    images: [
      {
        src: "assets/images/home-event-hall.jpg",
        alt: "Celebration venue at Fish Farm",
      },

      // Add more Celebration images here.
    ],
  },

  lounge: {
    title: "Lounge",
    description: "Relax, unwind and enjoy the Fish Farm lounge experience.",
    images: [
      {
        src: "assets/images/kartel-lounge.png",
        alt: "Fish Farm lounge",
      },

      // Add more Lounge images here.
    ],
  },

  pool: {
    title: "Pool Side",
    description: "Enjoy the refreshing poolside experience at Fish Farm Lagos.",
    images: [
      {
        src: "assets/images/pool-side.jpg",
        alt: "Fish Farm poolside",
      },

      // Add more Pool Side images here.
    ],
  },
};

// GET CATEGORY FROM URL

const params = new URLSearchParams(window.location.search);
const category = params.get("category");

const currentGallery = galleryData[category];

const galleryTitle = document.getElementById("galleryTitle");
const galleryDescription = document.getElementById("galleryDescription");
const gallerySubtitle = document.getElementById("gallerySubtitle");
const photoGrid = document.getElementById("photoGrid");
const galleryEmpty = document.getElementById("galleryEmpty");

// PAGE ELEMENTS

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCounter = document.getElementById("lightboxCounter");

const closeButton = document.getElementById("lightboxClose");
const previousButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");

let currentIndex = 0;
let visibleImages = [];

// UPDATE PAGE

function renderGallery() {
  if (!currentGallery) {
    galleryTitle.textContent = "Gallery";
    galleryDescription.textContent =
      "This gallery category could not be found.";

    gallerySubtitle.textContent = "Category unavailable";
    galleryEmpty.hidden = false;
    galleryEmpty.querySelector("h3").textContent =
      "Gallery category not found.";

    photoGrid.innerHTML = "";
    return;
  }

  galleryTitle.textContent = currentGallery.title;
  galleryDescription.textContent = currentGallery.description;
  gallerySubtitle.textContent = currentGallery.title + " Collection";

  document.title = currentGallery.title + " Gallery | Fish Farm Lagos";

  visibleImages = currentGallery.images.filter((image) => image.src);

  photoGrid.innerHTML = "";

  visibleImages.forEach((image, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-label", `Open image ${index + 1}`);

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt || currentGallery.title;
    img.loading = "lazy";

    const number = document.createElement("span");
    number.className = "photo-number";
    number.textContent = String(index + 1).padStart(2, "0");

    card.appendChild(img);
    card.appendChild(number);

    img.addEventListener("error", () => {
      card.remove();
      visibleImages = visibleImages.filter((item) => item !== image);

      if (!visibleImages.length) {
        galleryEmpty.hidden = false;
      }
    });

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    photoGrid.appendChild(card);
  });

  galleryEmpty.hidden = visibleImages.length > 0;
}

// OPEN IMAGE VIEWER

function openLightbox(index) {
  if (!visibleImages.length) return;

  currentIndex = index;

  updateLightbox();

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// UPDATE VIEWER

function updateLightbox() {
  const image = visibleImages[currentIndex];

  if (!image) return;

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt || currentGallery.title;

  lightboxTitle.textContent = image.alt || currentGallery.title;

  lightboxCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;

  previousButton.style.visibility =
    visibleImages.length > 1 ? "visible" : "hidden";

  nextButton.style.visibility = visibleImages.length > 1 ? "visible" : "hidden";
}

// CLOSE VIEWER

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";

  document.body.style.overflow = "";
}

// NEXT IMAGE

function showNextImage() {
  if (visibleImages.length < 2) return;

  currentIndex = (currentIndex + 1) % visibleImages.length;

  updateLightbox();
}

// PREVIOUS IMAGE

function showPreviousImage() {
  if (visibleImages.length < 2) return;

  currentIndex =
    (currentIndex - 1 + visibleImages.length) % visibleImages.length;

  updateLightbox();
}

// BUTTON EVENTS

closeButton.addEventListener("click", closeLightbox);
nextButton.addEventListener("click", showNextImage);
previousButton.addEventListener("click", showPreviousImage);

// CLICK OUTSIDE IMAGE TO CLOSE

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// KEYBOARD NAVIGATION

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("active")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    showNextImage();
  }

  if (event.key === "ArrowLeft") {
    showPreviousImage();
  }
});

// TOUCH / SWIPE NAVIGATION

let touchStartX = 0;

lightbox.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].screenX;
  },
  { passive: true },
);

lightbox.addEventListener(
  "touchend",
  (event) => {
    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
      showNextImage();
    } else {
      showPreviousImage();
    }
  },
  { passive: true },
);

// FOOTER YEAR

document.getElementById("year").textContent = new Date().getFullYear();

// START

renderGallery();

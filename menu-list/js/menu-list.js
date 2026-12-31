const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation",
    );
    primaryNav.classList.toggle("open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("open");
      menuToggle.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".section-heading, .outlet-card, .menu-cta-content",
);
if ("IntersectionObserver" in window) {
  revealTargets.forEach((item) => item.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealTargets.forEach((item) => observer.observe(item));
}

/* =========================================
   FISH FARM LAGOS — HERO CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-carousel");
  const list = document.querySelector(".hero-list");

  const nextButton = document.querySelector(".hero-next");
  const prevButton = document.querySelector(".hero-prev");

  const progressBar = document.querySelector(".hero-progress-bar");

  if (!carousel || !list || !nextButton || !prevButton) {
    return;
  }

  const SLIDE_INTERVAL = 7000;
  const TRANSITION_TIME = 800;

  let autoSlide;
  let transitionTimeout;
  let isAnimating = false;

  function restartProgress() {
    if (!progressBar) return;

    progressBar.classList.remove("running");

    // Restart the CSS animation
    void progressBar.offsetWidth;

    progressBar.classList.add("running");
  }

  function showSlide(direction) {
    if (isAnimating) return;

    isAnimating = true;

    const slides = list.querySelectorAll(".hero-item");

    if (direction === "next") {
      list.appendChild(slides[0]);
    } else {
      list.prepend(slides[slides.length - 1]);
    }

    carousel.classList.remove("slide-next", "slide-prev");
    carousel.classList.add(direction === "next" ? "slide-next" : "slide-prev");

    clearTimeout(transitionTimeout);

    transitionTimeout = setTimeout(() => {
      carousel.classList.remove("slide-next", "slide-prev");
      isAnimating = false;
    }, TRANSITION_TIME);

    restartProgress();
    resetAutoSlide();
  }

  function resetAutoSlide() {
    clearTimeout(autoSlide);

    autoSlide = setTimeout(() => {
      showSlide("next");
    }, SLIDE_INTERVAL);
  }

  nextButton.addEventListener("click", () => {
    showSlide("next");
  });

  prevButton.addEventListener("click", () => {
    showSlide("prev");
  });

  // Pause automatic movement while the visitor is interacting
  carousel.addEventListener("mouseenter", () => {
    clearTimeout(autoSlide);
  });

  carousel.addEventListener("mouseleave", () => {
    resetAutoSlide();
  });

  // Start the carousel
  restartProgress();
  resetAutoSlide();
});

/* =========================================
   FISH FARM LAGOS — HERO IMAGE SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector("#menuHero");

  if (!hero) return;

  const slides = [...hero.querySelectorAll(".menu-hero-slide")];
  const previews = [...hero.querySelectorAll(".hero-preview")];
  const dots = [...hero.querySelectorAll(".hero-dot")];

  const previousButton = hero.querySelector("#heroPrev");
  const nextButton = hero.querySelector("#heroNext");
  const slideNumber = hero.querySelector("#heroSlideNumber");

  if (!slides.length) return;

  let currentSlide = 0;
  let sliderInterval;

  const slideDuration = 5000;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    // Update background slides
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    // Update preview cards
    previews.forEach((preview) => {
      const isActive = Number(preview.dataset.slide) === currentSlide;

      preview.classList.toggle("active", isActive);
      preview.setAttribute("aria-pressed", String(isActive));
    });

    // Update navigation dots
    dots.forEach((dot) => {
      const isActive = Number(dot.dataset.slide) === currentSlide;

      dot.classList.toggle("active", isActive);

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    // Update slide number
    if (slideNumber) {
      slideNumber.textContent = String(currentSlide + 1).padStart(2, "0");
    }
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function previousSlide() {
    showSlide(currentSlide - 1);
  }

  function startSlider() {
    stopSlider();

    sliderInterval = window.setInterval(() => {
      if (!document.hidden) {
        nextSlide();
      }
    }, slideDuration);
  }

  function stopSlider() {
    if (sliderInterval) {
      window.clearInterval(sliderInterval);
    }
  }

  function restartSlider() {
    startSlider();
  }

  // Previous and next buttons
  nextButton?.addEventListener("click", () => {
    nextSlide();
    restartSlider();
  });

  previousButton?.addEventListener("click", () => {
    previousSlide();
    restartSlider();
  });

  // Preview card clicks
  previews.forEach((preview) => {
    preview.addEventListener("click", () => {
      const index = Number(preview.dataset.slide);

      if (Number.isInteger(index) && index >= 0 && index < slides.length) {
        showSlide(index);
        restartSlider();
      }
    });
  });

  // Dot clicks
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.slide);

      if (Number.isInteger(index) && index >= 0 && index < slides.length) {
        showSlide(index);
        restartSlider();
      }
    });
  });

  // Pause when the mouse is over the hero
  hero.addEventListener("mouseenter", stopSlider);
  hero.addEventListener("mouseleave", startSlider);

  // Pause while the page is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopSlider();
    } else {
      startSlider();
    }
  });

  // Respect reduced-motion preferences
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  if (!prefersReducedMotion.matches) {
    startSlider();
  }

  // Show the first slide
  showSlide(0);
});

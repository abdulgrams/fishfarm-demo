document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // FOOTER YEAR
  // =========================

  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // =========================
  // MOBILE NAVIGATION
  // =========================

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });

    // Close navigation after selecting a link
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    // Close navigation when clicking outside
    document.addEventListener("click", (event) => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });

    // Reset navigation when returning to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 650) {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // =========================
  // CATEGORY NAVIGATION
  // =========================

  const categoryNav = document.querySelector(".category-nav");
  const categoryLinks = [...document.querySelectorAll(".category-nav a")];

  const menuSections = [...document.querySelectorAll(".menu-group")];

  // Smooth category navigation
  categoryLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // Keep the selected category visible on mobile
      if (categoryNav && window.innerWidth < 760) {
        categoryNav.scrollTo({
          left:
            link.offsetLeft -
            categoryNav.offsetLeft -
            categoryNav.clientWidth / 2 +
            link.clientWidth / 2,
          behavior: "smooth",
        });
      }
    });
  });

  // Highlight the category currently being viewed
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;

            categoryLinks.forEach((link) => {
              const isActive = link.getAttribute("href") === `#${activeId}`;

              link.classList.toggle("active", isActive);

              if (isActive && categoryNav && window.innerWidth < 760) {
                categoryNav.scrollTo({
                  left:
                    link.offsetLeft -
                    categoryNav.offsetLeft -
                    categoryNav.clientWidth / 2 +
                    link.clientWidth / 2,
                  behavior: "smooth",
                });
              }
            });
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
      },
    );

    menuSections.forEach((section) => observer.observe(section));
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("menuSearch");
  const clearButton = document.getElementById("clearMenuSearch");
  const status = document.getElementById("menuSearchStatus");
  const emptyState = document.getElementById("menuSearchEmpty");
  const layout = document.querySelector(".menu-layout");
  const groups = [...document.querySelectorAll(".menu-group")];
  const items = groups.flatMap((group) => [
    ...group.querySelectorAll(".menu-item"),
  ]);

  // Make matching forgiving of upper/lower case and accented characters.
  const normalize = (value) =>
    value
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  function filterMenu() {
    const query = normalize(input.value);
    let matches = 0;

    items.forEach((item) => {
      const searchableText = normalize(item.textContent);
      const isMatch = !query || searchableText.includes(query);
      item.hidden = !isMatch;
      if (isMatch) matches++;
    });

    groups.forEach((group) => {
      const hasVisibleItem =
        group.querySelector(".menu-item:not([hidden])") !== null;
      group.hidden = query !== "" && !hasVisibleItem;
    });

    const searching = query.length > 0;
    layout.classList.toggle("is-searching", searching);
    emptyState.hidden = !searching || matches > 0;
    clearButton.hidden = !searching;

    if (!searching) {
      status.textContent = "Search across all 14 menu categories.";
    } else {
      status.textContent = `${matches} matching ${matches === 1 ? "item" : "items"} found`;
    }
  }

  input.addEventListener("input", filterMenu);
  clearButton.addEventListener("click", () => {
    input.value = "";
    filterMenu();
    input.focus();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      filterMenu();
    }
  });
});

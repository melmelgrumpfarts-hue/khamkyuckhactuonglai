document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* 1. Scroll reveal */
  const revealElements = document.querySelectorAll(".scroll-reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("active"));
  }

  /* 2. Hero zoom */
  const heroBg = document.querySelector(".zoom-effect");
  if (heroBg) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollPos = window.scrollY;
        if (scrollPos < window.innerHeight) {
          heroBg.style.transform = `scale(${1 + scrollPos * 0.0005})`;
        }
      },
      { passive: true },
    );
  }

  /* 3. Blog filter */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resourceCards = document.querySelectorAll(".resource-card");

  if (filterButtons.length && resourceCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.dataset.filter;
        resourceCards.forEach((card) => {
          const shouldShow =
            filterValue === "all" || card.dataset.category === filterValue;

          if (shouldShow) {
            card.style.display = "block";
            window.setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
            }, 50);
          } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.8)";
            window.setTimeout(() => {
              card.style.display = "none";
            }, 300);
          }
        });
      });
    });
  }

  /* 4. Mobile / tablet navigation shared by Index and Story */
  document.querySelectorAll(".main-header").forEach((header) => {
    const toggle = header.querySelector("[data-nav-toggle]");
    const navigation = header.querySelector(".navigation");

    if (!toggle || !navigation) return;

    const updateToggleLabel = (isOpen) => {
      const isEnglish = document.documentElement.lang === "en";
      toggle.setAttribute(
        "aria-label",
        isOpen
          ? isEnglish
            ? "Close menu"
            : "Đóng menu"
          : isEnglish
            ? "Open menu"
            : "Mở menu",
      );
    };

    const setMenuState = (isOpen) => {
      header.classList.toggle("nav-open", isOpen);
      document.body.classList.toggle("site-menu-open", isOpen);
      document.body.classList.toggle("home-menu-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      updateToggleLabel(isOpen);
    };

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenuState(!header.classList.contains("nav-open"));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuState(false);
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) setMenuState(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100) setMenuState(false);
    });

    const languageObserver = new MutationObserver(() => {
      updateToggleLabel(header.classList.contains("nav-open"));
    });
    languageObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    updateToggleLabel(false);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // --- 1. Hiệu ứng Scroll Reveal (Cuộn đến đâu hiện đến đó) ---
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Ngừng theo dõi sau khi đã hiện ra để tránh giật lag
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.15, // Hiện ra khi cuộn được 15% khối
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // --- 2. Hiệu ứng Zoom nhẹ ảnh nền Hero khi cuộn trang ---
  const heroBg = document.querySelector(".zoom-effect");
  window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY;
    if (heroBg && scrollPos < window.innerHeight) {
      heroBg.style.transform = `scale(${1 + scrollPos * 0.0005})`;
    }
  });

  // --- 3. BỘ LỌC BLOG (FILTER) ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const resourceCards = document.querySelectorAll(".resource-card");

  if (filterBtns.length > 0 && resourceCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Đổi màu nút active
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // Lọc card
        const filterValue = btn.getAttribute("data-filter");
        resourceCards.forEach((card) => {
          if (
            filterValue === "all" ||
            card.getAttribute("data-category") === filterValue
          ) {
            card.style.display = "block";
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
            }, 50);
          } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.8)";
            setTimeout(() => {
              card.style.display = "none";
            }, 300); // 300ms khớp với transition trong CSS
          }
        });
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // Chỉ chạy hiệu ứng một lần
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
});
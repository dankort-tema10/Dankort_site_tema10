// Slide-menu JavaScript
(function () {
  // Tager headerens højde i beregning
  const header = document.querySelector(".menu");

  if (header) {
    document.documentElement.style.setProperty(
      "--menu-height",
      header.offsetHeight + "px",
    );
  }

  // Finder elementer der skal styres
  const slideNav = document.getElementById("site-slide-nav");
  const btn = document.querySelector(".burgermenu-knap");
  const bg = document.querySelector(".slide-nav .overlay-bg");
  const closeBtn = document.querySelector(".close-menu");

  // Åbner menu
  function openNav() {
    slideNav.classList.add("active");
    slideNav.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  // Lukker menu
  function closeNav() {
    slideNav.classList.remove("active");
    slideNav.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  // Åbn/luk menu
  function toggleNav() {
    if (slideNav.classList.contains("active")) {
      closeNav();
    } else {
      openNav();
    }
  }

  // Burger-knap
  if (btn) {
    btn.addEventListener("click", toggleNav);
  }

  // Overlay
  if (bg) {
    bg.addEventListener("click", closeNav);
  }

  // Luk-knap (kryds)
  if (closeBtn) {
    closeBtn.addEventListener("click", closeNav);
  }

  // Luk menu når der klikkes på et link
  slideNav.querySelectorAll(".slidemenu-content a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });
})();

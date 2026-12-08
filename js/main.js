const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#menu");
const year = document.querySelector("#year");
const lightbox = document.querySelector("#lightbox");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (lightbox) {
  const lbImg = lightbox.querySelector("img");
  const lbCap = lightbox.querySelector(".lightbox-caption");
  const closeLb = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".diploma").forEach((btn) => {
    btn.addEventListener("click", () => {
      lbImg.src = btn.dataset.full;
      lbImg.alt = btn.querySelector("img").alt;
      lbCap.textContent = btn.dataset.title;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLb);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLb();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLb();
  });
}

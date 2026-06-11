// ═══ Scroll Reveal ═══
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-visible");
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

// ═══ Nav Active State ═══
const navLinks = document.querySelectorAll(".nav__links a");
const sections = [];

navLinks.forEach((link) => {
  const id = link.getAttribute("href")?.replace("#", "");
  if (id) {
    const section = document.getElementById(id);
    if (section) sections.push({ id, link, section });
  }
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.setAttribute("aria-current", "page");
    }
  });
}, { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" });

sections.forEach(({ section }) => navObserver.observe(section));

// Fallback: click handler
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "page");
  });
});

// ═══ Lightbox ═══
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector("[data-lightbox-img]");

document.querySelectorAll(".case-card img, .feature img").forEach((image) => {
  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightbox.hidden = false;
  });
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") image.click();
  });
});

document.querySelector("[data-lightbox-close]")?.addEventListener("click", () => {
  if (lightbox) lightbox.hidden = true;
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    lightbox.hidden = true;
  }
});

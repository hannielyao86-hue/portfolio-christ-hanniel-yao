const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress span");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function updatePageUI() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("scrolled", scrollTop > 12);
  progress.style.width = `${scrollable > 0 ? (scrollTop / scrollable) * 100 : 0}%`;
}

window.addEventListener("scroll", updatePageUI, { passive: true });
updatePageUI();

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Ouvrir le menu" : "Fermer le menu");
  navLinks.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const navigationItems = [...document.querySelectorAll(".nav-links a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navigationItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const filterButtons = [...document.querySelectorAll(".filter")];
const projectCards = [...document.querySelectorAll(".project-card")];

function filterProjects(category) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === category);
  });
  projectCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    card.classList.toggle("hidden", category !== "all" && !categories.includes(category));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterProjects(button.dataset.filter));
});

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => filterProjects(link.dataset.categoryLink));
});

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Message préparé. Ajoutez votre adresse e-mail ou un service d'envoi avant activation.";
});

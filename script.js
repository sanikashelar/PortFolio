const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

const closeNavigation = () => {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    menuToggle.focus();
  }
});

const sectionLinks = Array.from(document.querySelectorAll('.site-header a[href^="#"]'))
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter((item) => item.section);
const header = document.querySelector(".site-header");
let activeSectionFrame = 0;

const updateActiveSection = () => {
  activeSectionFrame = 0;
  const marker = window.scrollY + header.offsetHeight + 12;
  let activeSection = sectionLinks[0].section;

  sectionLinks.forEach(({ section }) => {
    if (section.getBoundingClientRect().top + window.scrollY <= marker) activeSection = section;
  });

  sectionLinks.forEach(({ link, section }) => {
    if (section === activeSection) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
};

const scheduleActiveSectionUpdate = () => {
  if (!activeSectionFrame) activeSectionFrame = window.requestAnimationFrame(updateActiveSection);
};

window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleActiveSectionUpdate);
updateActiveSection();

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});
navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "☰";
  });
});
const current = location.pathname.split("/").pop() || "index.html";
const currentPage = current === "index.html" ? "home" : current.replace(".html", "");
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.dataset.page === currentPage) link.classList.add("active");
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

document.querySelector("#print-cv")?.addEventListener("click",()=>window.print());


/* Theme switch and restrained scroll reveals */
const themeButton = document.createElement("button");
themeButton.className = "theme-toggle";
themeButton.type = "button";
themeButton.setAttribute("aria-label", "Switch to dark mode");
themeButton.title = "Toggle color theme";
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
const syncThemeButton = () => {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.textContent = dark ? "☼" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
};
syncThemeButton();
document.querySelector(".topbar")?.append(themeButton);
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  if (dark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  syncThemeButton();
});
const revealTargets = document.querySelectorAll(".content-section, .research-band, .skills-section, .contact-section, .project-row, .timeline-item");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}


/* Keep case studies inside the Projects section of the main navigation. */
const isCaseStudy = current.startsWith("case-study-");
if (isCaseStudy) {
  document.querySelector('.nav-links a[data-page="projects"]')?.classList.add("active");
}

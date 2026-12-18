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

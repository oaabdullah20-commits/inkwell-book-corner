// =========================================================
// main.js, used on every page
// 1. Shows the current year in the footer
// 2. Opens and closes the menu on small screens
// =========================================================

// 1. Put the current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 2. Mobile menu button
const menuButton = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

if (menuButton && nav) {
  menuButton.addEventListener("click", function () {
    // toggle adds the "open" class if it is missing, and removes it if it is there
    nav.classList.toggle("open");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

/* ======================
   MOBILE NAV
====================== */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", (e) => {
    e.preventDefault();
    nav.classList.toggle("visible");
    menuToggle.classList.toggle("open");
  });
}

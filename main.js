document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuIcon = menuBtn?.querySelector("i");

  menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuIcon.classList.toggle("ri-menu-4-line");
    menuIcon.classList.toggle("ri-close-line");
  });

  navLinks?.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuIcon.className = "ri-menu-4-line";
  });

  window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    nav.classList.toggle("scrolled", window.scrollY > 20);
  });
});


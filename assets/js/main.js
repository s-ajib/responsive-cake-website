/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
    navToggle.setAttribute("aria-expanded", "true");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
    navToggle.setAttribute("aria-expanded", "false");
  });
}

/*=============== REMOVE MOBILE MENU ===============*/
const navList = document.querySelector(".nav__list");

function removeMenu(e) {
  if (e.target.tagName === "A") {
    navMenu.classList.remove("show-menu");
    navToggle.setAttribute("aria-expanded", "false");
  }
}

navList.addEventListener("click", (e) => {
  removeMenu(e);
});

/*=============== HOME SWIPER ===============*/

/*=============== CHANGE HEADER STYLES ===============*/

/*=============== PRODUCTS SWIPER ===============*/

/*=============== NEW SWIPER ===============*/

/*=============== SHOW SCROLL UP ===============*/

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

/*=============== SCROLL REVEAL ANIMATION ===============*/

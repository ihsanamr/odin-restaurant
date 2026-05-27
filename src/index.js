import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");

function setActiveButton(activeButton) {
  homeBtn.classList.remove("active");
  menuBtn.classList.remove("active");
  contactBtn.classList.remove("active");

  activeButton.classList.add("active");
}

function initHomeBtn() {
  const viewMenuBtn = document.querySelector("#view-menu-btn");

  viewMenuBtn.addEventListener("click", () => {
    loadMenu();
    setActiveButton(menuBtn);
  });
}

loadHome();
setActiveButton(homeBtn);
initHomeBtn();

homeBtn.addEventListener("click", () => {
  loadHome();
  setActiveButton(homeBtn);
  initHomeBtn();
});

menuBtn.addEventListener("click", () => {
  loadMenu();
  setActiveButton(menuBtn);
});

contactBtn.addEventListener("click", () => {
  loadContact();
  setActiveButton(contactBtn);
});

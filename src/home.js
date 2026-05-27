export default function loadHome() {
  const content = document.querySelector("#content");
  content.innerHTML = "";
  content.classList.add("home-page"); // Tambahkan class

  const hero = document.createElement("section");
  hero.classList.add("hero");

  const title = document.createElement("h1");
  title.textContent = "Odin's Restaurant";

  const description = document.createElement("p");
  description.textContent = "The best homemade food in town.";

  const viewMenuButton = document.createElement("button");
  viewMenuButton.textContent = "View Our Menu";
  viewMenuButton.id = "view-menu-btn";

  hero.appendChild(title);
  hero.appendChild(description);
  content.appendChild(hero);
  hero.appendChild(viewMenuButton);
}

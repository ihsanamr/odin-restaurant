export default function loadMenu() {
  const content = document.querySelector("#content");

  content.innerHTML = "";

  content.classList.add("menu-page");

  const menuSection = document.createElement("section");
  menuSection.classList.add("menu-section");

  const menuTitle = document.createElement("h2");
  menuTitle.textContent = "Our Menu";

  const firstMenuBox = document.createElement("div");
  firstMenuBox.classList.add("menu-box");

  const firstMenu = document.createElement("h2");
  firstMenu.textContent = "Fried Rice";

  const firstMenuDescription = document.createElement("p");
  firstMenuDescription.textContent =
    "Delicious fried rice with vegetables and your choice of protein.";

  const firstMenuImage = document.createElement("img");
  firstMenuImage.classList.add("menu-image");
  firstMenuImage.src =
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=70";
  firstMenuImage.alt = "Fried Rice";

  const firstMenuPrice = document.createElement("p");
  firstMenuPrice.textContent = "$10.99";
  firstMenuPrice.classList.add("menu-price");

  const buyButton = document.createElement("button");
  buyButton.textContent = "Buy Now";
  buyButton.classList.add("buy-button");

  const secondMenuBox = document.createElement("div");
  secondMenuBox.classList.add("menu-box");

  const secondMenu = document.createElement("h2");
  secondMenu.textContent = "Fried Chicken";

  const secondMenuDescription = document.createElement("p");
  secondMenuDescription.textContent =
    "Crispy fried chicken served with your choice of sides.";

  const secondMenuImage = document.createElement("img");
  secondMenuImage.classList.add("menu-image");
  secondMenuImage.src =
    "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&h=300&fit=crop&q=70";
  secondMenuImage.alt = "Fried Chicken";
  secondMenuImage.loading = "lazy";

  const secondMenuPrice = document.createElement("p");
  secondMenuPrice.textContent = "$12.99";
  secondMenuPrice.classList.add("menu-price");

  const secondBuyButton = document.createElement("button");
  secondBuyButton.textContent = "Buy Now";
  secondBuyButton.classList.add("buy-button");

  menuSection.appendChild(firstMenuBox);
  menuSection.appendChild(secondMenuBox);

  firstMenuBox.appendChild(firstMenu);
  firstMenuBox.appendChild(firstMenuImage);
  firstMenuBox.appendChild(firstMenuDescription);
  firstMenuBox.appendChild(firstMenuPrice);
  firstMenuBox.appendChild(buyButton);

  secondMenuBox.appendChild(secondMenu);
  secondMenuBox.appendChild(secondMenuImage);
  secondMenuBox.appendChild(secondMenuDescription);
  secondMenuBox.appendChild(secondMenuPrice);
  secondMenuBox.appendChild(secondBuyButton);

  content.appendChild(menuTitle);
  content.appendChild(menuSection);
}

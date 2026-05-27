export default function loadContact() {
  const content = document.querySelector("#content");

  content.innerHTML = "";

  content.classList.add("contact-page");

  const contactSection = document.createElement("section");
  contactSection.classList.add("contact-section");

  const contactTitle = document.createElement("h2");
  contactTitle.textContent = "Contact Us";

  const line = document.createElement("hr");

  const infoSection = document.createElement("div");
  infoSection.classList.add("info-section");
  const contactInfo = document.createElement("p");
  contactInfo.textContent =
    "Phone: (123) 456-7890 | Email: info@restaurant.com";
  const addressInfo = document.createElement("p");
  addressInfo.textContent = "123 Main St, Anytown, USA";
  addressInfo.classList.add("address-info");
  infoSection.appendChild(contactInfo);
  infoSection.appendChild(addressInfo);

  const contactForm = document.createElement("form");
  contactForm.classList.add("contact-form");

  const nameLabel = document.createElement("label");
  nameLabel.textContent = "Name:";
  nameLabel.htmlFor = "name";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.name = "name";
  nameInput.id = "name";

  const emailLabel = document.createElement("label");
  emailLabel.textContent = "Email:";
  emailLabel.htmlFor = "email";

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.name = "email";
  emailInput.id = "email";

  const messageLabel = document.createElement("label");
  messageLabel.textContent = "Message:";
  messageLabel.htmlFor = "message";

  const messageInput = document.createElement("textarea");
  messageInput.name = "message";
  messageInput.id = "message";

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Send";

  contactForm.appendChild(nameLabel);
  contactForm.appendChild(nameInput);
  contactForm.appendChild(emailLabel);
  contactForm.appendChild(emailInput);
  contactForm.appendChild(messageLabel);
  contactForm.appendChild(messageInput);
  contactForm.appendChild(submitButton);

  contactSection.appendChild(contactTitle);
  contactSection.appendChild(line);
  contactSection.appendChild(infoSection);
  contactSection.appendChild(contactForm);
  content.appendChild(contactSection);
}

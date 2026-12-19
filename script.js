const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Hello BellagioDMC Group, I would like to enquire about a trip.",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Email: ${form.get("email") || "Not provided"}`,
    `Destination: ${form.get("destination") || "Not decided"}`,
    `Travel type: ${form.get("type")}`,
    `Message: ${form.get("message") || "Please contact me."}`
  ].join("\\n");
  // Replace the number below with the official WhatsApp number (country code + number, digits only).
  const whatsappNumber = "91XXXXXXXXXX";
  if (whatsappNumber.includes("X")) {
    alert("Demo enquiry form. Add your official WhatsApp number in script.js to activate enquiries.");
    return;
  }
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
});

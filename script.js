// Business contact details for Bhushan Variety Store.
const FOUNDER_PHONE = "919416642255";
const COFOUNDER_PHONE = "917027543255";

// Main call button offers the founder's number.
// Both direct numbers and WhatsApp links are also listed in the Contact section.
const callButton = document.getElementById("callButton");
const whatsappButton = document.getElementById("whatsappButton");
const floatingWhatsapp = document.getElementById("floatingWhatsapp");

callButton.href = `tel:+${FOUNDER_PHONE}`;
whatsappButton.href = `https://wa.me/${FOUNDER_PHONE}?text=${encodeURIComponent("Hello Bhushan Variety Store, I would like to enquire about your wholesale products.")}`;
whatsappButton.target = "_blank";
floatingWhatsapp.href = `https://wa.me/${FOUNDER_PHONE}?text=${encodeURIComponent("Hello Bhushan Variety Store, I would like to enquire about your wholesale products.")}`;
floatingWhatsapp.target = "_blank";

document.querySelectorAll(".enquire-link").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.product;
    link.href = `https://wa.me/${FOUNDER_PHONE}?text=${encodeURIComponent(`Hello, I would like to enquire about ${category} wholesale products and rates.`)}`;
    link.target = "_blank";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

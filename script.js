const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  // IMPORTANT: Replace this placeholder with your official business email before publishing.
  const businessEmail = "YOUR_EMAIL@example.com";
  const subject = encodeURIComponent("Website enquiry - " + form.get("service"));
  const body = encodeURIComponent(
    "Name: " + form.get("name") + "\n" +
    "Email: " + form.get("email") + "\n" +
    "Service: " + form.get("service") + "\n\n" +
    "Message:\n" + form.get("message")
  );
  window.location.href = "mailto:" + businessEmail + "?subject=" + subject + "&body=" + body;
});

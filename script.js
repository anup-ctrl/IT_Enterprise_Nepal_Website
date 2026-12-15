JavaScript

const BUSINESS_EMAIL = "itenterprise.nepal@yahoo.com";

// Mobile menu
const menuButton = document.querySelector(".mobile-menu");
const nav = document.querySelector(".header-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Product search
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");

let activeFilter = "all";

function filterProducts() {
  if (!productGrid) return;

  const search = (searchInput?.value || "").toLowerCase().trim();
  const category = categorySelect?.value || "all";
  const cards = productGrid.querySelectorAll(".product-card");
  let visible = 0;

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const cardCategory = card.dataset.category || "all";

    const matchesSearch = text.includes(search);
    const matchesCategory =
      category === "all" || cardCategory === category;
    const matchesFilter =
      activeFilter === "all" ||
      cardCategory === activeFilter ||
      (activeFilter === "popular" && card.dataset.popular === "true");

    const show = matchesSearch && matchesCategory && matchesFilter;
    card.hidden = !show;
    if (show) visible++;
  });

  if (resultCount) {
    resultCount.textContent = visible + " products found";
  }
}

if (searchForm) {
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    filterProducts();
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

searchInput?.addEventListener("input", filterProducts);
categorySelect?.addEventListener("change", filterProducts);

// Category links
document.querySelectorAll("[data-category]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const category = link.dataset.category;
    if (categorySelect) categorySelect.value = category;
    activeFilter = "all";
    filterProducts();
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Product filter buttons
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    filterProducts();
  });
});

// Demo shopping cart
let cartCount = 0;
const cartCountElement = document.getElementById("cartCount");

function updateCart() {
  if (cartCountElement) cartCountElement.textContent = cartCount;
}

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    updateCart();

    const oldText = button.textContent;
    button.textContent = "Added!";
    setTimeout(() => {
      button.textContent = oldText;
    }, 1200);
  });
});

// Cart button
document.getElementById("cartButton")?.addEventListener("click", () => {
  alert(
    "Your demo cart contains " + cartCount +
    " item(s). Online checkout is not enabled yet."
  );
});

// Booking form
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const form = new FormData(bookingForm);
    const subject = encodeURIComponent("IT Service Booking Request");
    const body = encodeURIComponent(
      "New service booking request\n\n" +
      "Name: " + (form.get("name") || "") + "\n" +
      "Email: " + (form.get("email") || "") + "\n" +
      "Phone: " + (form.get("phone") || "") + "\n" +
      "Service: " + (form.get("service") || "") + "\n" +
      "Date: " + (form.get("date") || "") + "\n\n" +
      "Message: " + (form.get("message") || "")
    );

    window.location.href =
      "mailto:" + BUSINESS_EMAIL +
      "?subject=" + subject + "&body=" + body;
  });
}

// Used product selling form
const sellForm = document.getElementById("sellForm");

if (sellForm) {
  sellForm.addEventListener("submit", event => {
    event.preventDefault();

    const form = new FormData(sellForm);
    const subject = encodeURIComponent("Used IT Product Listing");
    const body = encodeURIComponent(
      "Used product submission\n\n" +
      "Seller name: " + (form.get("name") || "") + "\n" +
      "Email: " + (form.get("email") || "") + "\n" +
      "Phone: " + (form.get("phone") || "") + "\n" +
      "Product: " + (form.get("product") || "") + "\n" +
      "Price: " + (form.get("price") || "") + "\n\n" +
      "Details: " + (form.get("details") || "")
    );

    window.location.href =
      "mailto:" + BUSINESS_EMAIL +
      "?subject=" + subject + "&body=" + body;
  });
}

// Initial product display
filterProducts();
updateCart();

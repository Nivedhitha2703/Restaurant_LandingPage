const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Menu filtering works without hiding the page if JavaScript is unavailable.
const filterButtons = document.querySelectorAll(".filter-button");
const dishCards = document.querySelectorAll(".dish-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    dishCards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

// Set the date field's minimum to today.
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  dateInput.min = localDate;
}

// This front-end demo validates the form but does not send bookings to a server.
const reservationForm = document.querySelector("#reservation-form");
const formMessage = document.querySelector("#form-message");

if (reservationForm && formMessage) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;
    const formData = new FormData(reservationForm);
    const guestName = String(formData.get("name") || "").trim();
    formMessage.textContent = `Thank you, ${guestName}! Your request is ready. Please contact the restaurant to confirm your booking.`;
    reservationForm.reset();
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
  });
}

// Replace a failed remote image with a graceful neutral visual instead of a broken icon.
document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
    const parent = image.parentElement;
    if (parent) parent.classList.add("image-fallback");
  }, { once: true });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Fade-in + Bounce on scroll
const fadeEls = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  fadeEls.forEach((el) => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.classList.add("bounce");
    }
  });
});

// Popup form elements
const popup = document.getElementById("popupForm");
const bookBtn = document.getElementById("bookBtn");
const closeBtn = document.querySelector(".close");
const form = popup.querySelector("form");

// Thank you popup
const thankYouPopup = document.createElement("div");
thankYouPopup.classList.add("popup");
thankYouPopup.innerHTML = `
  <div class="popup-content">
    <span class="close-thanks">&times;</span>
    <h2>Thank You!</h2>
    <p>Your appointment request has been received. We'll get in touch soon.</p>
  </div>
`;
document.body.appendChild(thankYouPopup);

// Open booking form
bookBtn.addEventListener("click", () => (popup.style.display = "flex"));

// Close booking form
closeBtn.addEventListener("click", () => (popup.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
  if (e.target === thankYouPopup) thankYouPopup.style.display = "none";
});

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  popup.style.display = "none";
  form.reset();

  // Show thank-you popup
  thankYouPopup.style.display = "flex";

  // Auto close after 4 seconds
  setTimeout(() => {
    thankYouPopup.style.display = "none";
  }, 4000);
});

// Close thank-you popup manually
document.querySelector(".close-thanks").addEventListener("click", () => {
  thankYouPopup.style.display = "none";
});

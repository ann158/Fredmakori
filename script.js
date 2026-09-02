// Fade-in on scroll using IntersectionObserver
const fadeEls = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeEls.forEach((el) => observer.observe(el));

// Popup form elements
const popup = document.getElementById("popupForm");
const bookBtn = document.getElementById("bookBtn");
const bookBtn2 = document.getElementById("bookBtn2");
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
function openPopup() {
  popup.style.display = "flex";
}
bookBtn.addEventListener("click", openPopup);
if (bookBtn2) bookBtn2.addEventListener("click", openPopup);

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
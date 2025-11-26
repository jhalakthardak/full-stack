// Set year
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact form
const form = document.getElementById("contactForm");
const result = document.getElementById("formResult");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  result.style.color = "green";
  result.textContent = "Message Sent! (Demo - Backend not connected)";
  form.reset();
});

// Resume download
function downloadResume() {
  window.location.href = "resume.pdf";
}

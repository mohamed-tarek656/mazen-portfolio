// Typing Effect
let headerName = document.getElementById("typing-name");
let text = headerName.innerText;
headerName.innerText = "";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    headerName.innerText += text.charAt(i);
    i++;
    setTimeout(typingEffect, 100);
  }
}
typingEffect();

// Smooth Scroll
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Fade-in on Scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// Animate Skills Progress Bars
window.addEventListener("scroll", () => {
  document.querySelectorAll(".progress-bar").forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      bar.style.width = bar.getAttribute("data-width");
    }
  });
});

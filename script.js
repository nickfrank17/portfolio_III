/* ===== FOOTER YEAR ===== */
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

/* ===== SCROLL REVEAL ANIMATION ===== */
const revealElements = document.querySelectorAll(
  ".hero-content, .hero-socials, .section"
);

// Initial hidden state
revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < triggerBottom) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

// Run on load & scroll
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


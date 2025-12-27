// ==========================
// LINK SHOPEE (1 KALI SET)
// ==========================
const shopeeLink = "https://id.shp.ee/amZrnUE";

document.querySelectorAll(".shopee").forEach(btn => {
  btn.href = shopeeLink;
});

// ==========================
// SMOOTH SCROLL
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// ==========================
// FADE IN ON SCROLL
// ==========================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".card, .section, .cta").forEach(el => {
  el.classList.add("fade");
  observer.observe(el);
});

const root = document.documentElement;
let targetMx = 0;
let targetMy = 0;
let currentMx = 0;
let currentMy = 0;

function updateParallax() {
  currentMx += (targetMx - currentMx) * 0.08;
  currentMy += (targetMy - currentMy) * 0.08;

  root.style.setProperty("--mx", currentMx.toFixed(4));
  root.style.setProperty("--my", currentMy.toFixed(4));

  const scrollRatio = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
  root.style.setProperty("--p", scrollRatio.toFixed(4));

  requestAnimationFrame(updateParallax);
}

window.addEventListener(
  "pointermove",
  (e) => {
    targetMx = (e.clientX / window.innerWidth) * 2 - 1;
    targetMy = (e.clientY / window.innerHeight) * 2 - 1;
  },
  { passive: true }
);

updateParallax();

// Fade-in e Fade-out bidirecional no scroll
const revealTargets = document.querySelectorAll(
  ".section-head, .service-card, .work-card, .step-card, .about-copy, .about-meta, .faq-item"
);

revealTargets.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${(i % 3) * 70}ms`;
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// Carrossel das obras com 2 fotos
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".work-track");
  const slides = track ? [...track.children] : [];
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  const dots = [...carousel.querySelectorAll(".work-dots span")];
  if (slides.length <= 1) return;

  let index = 0;
  const goTo = (i) => {
    index = (i + slides.length) % slides.length;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === index));
  };

  prevBtn?.addEventListener("click", () => goTo(index - 1));
  nextBtn?.addEventListener("click", () => goTo(index + 1));

  track.addEventListener(
    "scroll",
    () => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (i !== index) {
        index = i;
        dots.forEach((d, idx) => d.classList.toggle("is-active", idx === index));
      }
    },
    { passive: true }
  );
});
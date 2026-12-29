// Orçamento guiado
const form = document.getElementById("quote-form");
const send = document.getElementById("q-send");
const preview = document.getElementById("q-preview");
const hint = document.getElementById("q-hint");
const cidade = document.getElementById("q-cidade");
const uf = document.getElementById("q-uf");
const phone = "558694959715";

function updateQuote() {
  const servico = form.querySelector("input[name=servico]:checked")?.value;
  const local = cidade.value.trim();
  let msg = "Olá, Eng° Nathanael! Gostaria de um orçamento";
  if (servico) msg += ` de ${servico === "EMUC" ? servico : servico.toLowerCase()}`;
  if (local) msg += ` em ${local} - ${uf.value}`;
  msg += ".";
  preview.textContent = msg;
  send.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  if (servico) hint.hidden = true;
}

form.addEventListener("input", updateQuote);
form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
send.addEventListener("click", (e) => {
  if (!form.querySelector("input[name=servico]:checked")) {
    e.preventDefault();
    hint.hidden = false;
  }
});
updateQuote();

// Mapa: destaca a obra escolhida
const pins = document.querySelectorAll(".map-pin");
const items = document.querySelectorAll(".map-item");
function selectCity(city) {
  pins.forEach((p) => p.classList.toggle("is-on", p.dataset.city === city));
  items.forEach((b) => {
    const on = b.dataset.city === city;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on);
  });
}
[...pins, ...items].forEach((el) => {
  el.addEventListener("click", () => selectCity(el.dataset.city));
  el.addEventListener("pointerenter", () => selectCity(el.dataset.city));
});
selectCity("parnaiba");

// Linha de energia: energiza as etapas conforme a rolagem
const flow = document.querySelector(".flow");
const line = flow.querySelector(".power-line");
const nodes = line.querySelectorAll("i");
const steps = flow.querySelectorAll(".step-card");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

function energize() {
  const r = line.getBoundingClientRect();
  const vh = window.innerHeight;
  const horizontal = r.width > r.height;
  let e = horizontal
    ? (vh * 0.88 - r.top) / (vh * 0.5)
    : (vh * 0.72 - r.top) / r.height;
  e = reduce.matches ? 1 : Math.min(1, Math.max(0, e));
  flow.style.setProperty("--e", e.toFixed(3));
  [0.1666, 0.5, 0.8333].forEach((at, i) => {
    nodes[i].classList.toggle("is-live", e >= at);
    steps[i].classList.toggle("is-live", e >= at);
  });
}
window.addEventListener("scroll", energize, { passive: true });
window.addEventListener("resize", energize);
energize();

// Carrosséis no celular (áreas de atuação e obras)
const phoneView = window.matchMedia("(max-width: 639px)");
document.querySelectorAll(".services-grid, .works-grid").forEach((grid) => {
  const cards = [...grid.children];
  const nav = document.createElement("div");
  nav.className = "swipe-dots";
  const dots = cards.map((card, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver item ${i + 1} de ${cards.length}`);
    dot.addEventListener("click", () =>
      grid.scrollTo({ left: card.offsetLeft - (grid.clientWidth - card.offsetWidth) / 2 - grid.offsetLeft, behavior: "smooth" })
    );
    nav.append(dot);
    return dot;
  });
  if (phoneView.matches) {
    grid.tabIndex = 0;
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Arraste para o lado para ver mais");
  }
  grid.after(nav);

  const mark = () => {
    const box = grid.getBoundingClientRect();
    const middle = box.left + box.width / 2;
    const distance = (c) => Math.abs(c.getBoundingClientRect().left + c.offsetWidth / 2 - middle);
    let active = cards.reduce((best, c, i) => (distance(c) < distance(cards[best]) ? i : best), 0);
    if (grid.scrollLeft <= 2) active = 0;
    else if (grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 2) active = cards.length - 1;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
  };
  grid.addEventListener("scroll", mark, { passive: true });
  mark();

  if (phoneView.matches && "IntersectionObserver" in window) {
    grid.classList.add("reveal");
    new IntersectionObserver(
      ([entry]) => grid.classList.toggle("is-visible", entry.isIntersecting),
      { threshold: 0.08 }
    ).observe(grid);
  }
});

// No celular, tocar na foto da obra mostra a próxima
document.querySelectorAll(".works-grid [data-carousel]").forEach((carousel) => {
  carousel.querySelector(".work-track").addEventListener("click", () => {
    if (phoneView.matches) carousel.querySelector(".next").click();
  });
});

// Barra de ações no celular: sai da frente no orçamento e no rodapé
const actionBar = document.querySelector(".action-bar");
if (actionBar && "IntersectionObserver" in window) {
  const covering = new Set();
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((x) => (x.isIntersecting ? covering.add(x.target) : covering.delete(x.target)));
      actionBar.classList.toggle("is-hidden", covering.size > 0);
    },
    { threshold: 0, rootMargin: "0px 0px -25% 0px" }
  );
  document.querySelectorAll("#quote-form, .footer, .hero-actions").forEach((el) => watcher.observe(el));
}

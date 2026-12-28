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

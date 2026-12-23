# Soares-Engenharia
# Soares Engenharia — Portfólio Web

Site institucional e portfólio técnico da **Soares Engenharia** (Eng° Nathanael Soares), construído com HTML, CSS e JavaScript puros, com foco em desempenho, estética *dark mode* e leitura *mobile-first*.

## Escopo e arquitetura

- **Hero (3 colunas):** título/CTA, composição central com máscara e anel técnico/raio em SVG com parallax (`--mx`, `--my`, `--p`) e cartões *Liquid Glass*.
- **Áreas de atuação (`#atuacao`):** projetos elétricos, subestações, energia solar, EMUC, laudos técnicos e consultorias.
- **Projetos executados (`#obras`):**
  1. **TRT 22ª Região (Parnaíba - PI)** — Obra pública, média/baixa tensão e laudo de aterramento (carrossel com 2 fotos).
  2. **Ampliação Fotovoltaica — Parnauto (Chapadinha - MA)** — Expansão de 68 para 130 módulos (card fixo com 1 foto).
  3. **Subestação Aérea 75 kVA — Supermercado (Porto - PI)** — Projeto, execução e homologação (carrossel com 2 fotos).
- **Processo, engenheiro, FAQ e rodapé:** fluxo de atendimento, metadados de responsabilidade técnica (ART), acordeão de dúvidas e CTA direto para WhatsApp.
- **Interações (`js/script.js`):** interpolação suave de parallax, `IntersectionObserver` para *fade-in/fade-out* bidirecional e controle de carrosséis com `scroll-snap`, setas e indicadores.

## Estrutura de pastas

```text
soares-engenharia/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── nathanael.png
    ├── trt-capa.jpg
    ├── trt-transformador.jpg
    ├── parnauto-capa.jpg
    ├── porto-75kva-capa.jpg
    └── porto-75kva-quadro.jpg

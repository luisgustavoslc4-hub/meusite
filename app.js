// ===== Recursos da biblioteca =====
// Para adicionar um recurso, copie um bloco abaixo e preencha os campos.
// category: "Scripts", "HUDs", "Mapas" ou "Outros"
// coverUrl: link de imagem (https://...) ou null
// file: caminho do arquivo para download (ex.: "downloads/meu-script.zip") ou null
const RESOURCES = [
  {
    id: "teste",
    title: "teste",
    category: "Scripts",
    description: "teste",
    size: 1100345,
    coverUrl: "https://i.pinimg.com/1200x/e1/12/5e/e1125eac2bd293fb5124174622f80d41.jpg",
    file: null,
    createdAt: "2026-12-05T01:42:53.660Z"
  }
];

const $ = s => document.querySelector(s);
const grid = $("#resourceGrid");
let currentFilter = "Todos";

function escapeHtml(v = "") {
  return String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function sizeLabel(n = 0) {
  return n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function renderResources() {
  const term = ($("#searchInput").value || "").toLowerCase();
  const filtered = RESOURCES
    .filter(x => (currentFilter === "Todos" || x.category === currentFilter) &&
      `${x.title} ${x.description} ${x.category}`.toLowerCase().includes(term))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">Nenhum recurso encontrado. Volte em breve para conferir novidades!</div>';
    return;
  }

  grid.innerHTML = filtered.map(x => `
    <article class="resource-card">
      ${x.coverUrl ? `<img class="resource-cover" src="${escapeHtml(x.coverUrl)}" alt="Capa de ${escapeHtml(x.title)}" loading="lazy" onerror="this.style.display='none'">` : ""}
      <div class="resource-card-content">
        <div class="resource-top"><span class="resource-category">${escapeHtml(x.category)}</span></div>
        <h3>${escapeHtml(x.title)}</h3>
        <p>${escapeHtml(x.description || "Recurso disponibilizado pela Hyper Community.")}</p>
        <div class="resource-bottom">
          <small>${sizeLabel(x.size)} • ${new Date(x.createdAt).toLocaleDateString("pt-BR")}</small>
          ${x.file
            ? `<a class="download-btn" href="${escapeHtml(x.file)}" download>↓ Baixar</a>`
            : `<button class="download-btn" disabled style="opacity:.5;cursor:not-allowed">Em breve</button>`}
        </div>
      </div>
    </article>`).join("");
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll("#filters button").forEach(b =>
    b.classList.toggle("selected", b.dataset.filter === filter));
  renderResources();
}

// Filtros da biblioteca
$("#filters").addEventListener("click", e => {
  const btn = e.target.closest("[data-filter]");
  if (btn) setFilter(btn.dataset.filter);
});

// Atalhos de categoria (cards, menu e destaques)
document.querySelectorAll("a[data-filter]").forEach(el => {
  el.addEventListener("click", () => setFilter(el.dataset.filter));
});

// Busca
$("#searchInput").addEventListener("input", renderResources);
$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#biblioteca").scrollIntoView({ behavior: "smooth" });
  renderResources();
});

// Menu mobile
$("#mobileMenu").addEventListener("click", () => $("#nav").classList.toggle("open"));
$("#nav").querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => $("#nav").classList.remove("open")));

// Música natalina (arquivo em music/natal.mp3)
$("#musicBtn").addEventListener("click", async () => {
  const audio = $("#music"), btn = $("#musicBtn");
  try {
    if (audio.paused) {
      await audio.play();
      btn.classList.add("playing");
      btn.innerHTML = "♫ <span>Desativar</span>";
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.innerHTML = "♫ <span>Música</span>";
    }
  } catch {
    alert("Adicione o arquivo music/natal.mp3 na pasta do site para ativar esta opção.");
  }
});

// Neve leve, sem bibliotecas externas
(() => {
  const canvas = $("#snow"), ctx = canvas.getContext("2d");
  let flakes = [];
  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    flakes = Array.from({ length: Math.min(90, Math.floor(innerWidth / 13)) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2 + 0.5, s: Math.random() * 0.8 + 0.25, w: Math.random() * 0.5 - 0.25
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(255,255,255,.72)";
    for (const f of flakes) {
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      f.y += f.s; f.x += f.w;
      if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
      if (f.x > innerWidth) f.x = 0;
      if (f.x < 0) f.x = innerWidth;
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  draw();
})();

renderResources();

const lista = document.querySelector("#lista-parques");
const filtro = document.querySelector("#filtro-regiao");
const soFav = document.querySelector("#so-favoritos");
const contador = document.querySelector("#contador");
const modal = document.querySelector("#modal");
let parques = [];
let favoritos = JSON.parse(localStorage.getItem("favoritos-sp") || "[]");

console.log("parques.mjs CARGADO - lista:", lista);

async function carregarParques() {
    try {
        const response = await fetch("data/parques.json");
        console.log("fetch status:", response.status);
        if (!response.ok) throw new Error("Erro ao carregar dados - status " + response.status);
        parques = await response.json();
        console.log("parques cargados:", parques.length);
        exibirParques(parques);
    } catch (error) {
        console.error(error);
        lista.innerHTML = `<p style="color:red">Não foi possível carregar os parques. Erro: ${error.message}<br>¿Estás con Live Server? La URL debe ser http://127.0.0.1:5500 y no file://</p>`;
    }
}

function exibirParques(dados) {
    let filtrados = dados.filter(p => filtro.value === "todas" || p.regiao === filtro.value);
    if (soFav.checked) filtrados = filtrados.filter(p => favoritos.includes(p.id));
    contador.textContent = `${filtrados.length} parques encontrados`;
    lista.innerHTML = filtrados.map(p => `
    <article class="card">
      <img src="${p.imagem}" alt="Foto do ${p.nome}" loading="lazy" width="400" height="250" onerror="this.onerror=null; this.src='https://picsum.photos/400/250?random=${p.id}'">
      <h2>${p.nome}</h2>
      <p><strong>Região:</strong> ${p.regiao}</p>
      <p><strong>Área:</strong> ${p.area}</p>
      <p><strong>Avaliação:</strong> ⭐ ${p.avaliacao}</p>
      <p>${p.atividades.join(", ")}</p>
      <button data-detalhes="${p.id}">Ver detalhes</button>
      <button data-fav="${p.id}">${favoritos.includes(p.id) ? "❤️ Favorito" : "🤍 Favoritar"}</button>
    </article>
  `).join("");
    document.querySelectorAll("[data-detalhes]").forEach(btn => {
        btn.addEventListener("click", () => abrirModal(Number(btn.dataset.detalhes)));
    });
    document.querySelectorAll("[data-fav]").forEach(btn => {
        btn.addEventListener("click", () => toggleFav(Number(btn.dataset.fav)));
    });
}

function toggleFav(id) {
    favoritos = favoritos.includes(id) ? favoritos.filter(f => f !== id) : [...favoritos, id];
    localStorage.setItem("favoritos-sp", JSON.stringify(favoritos));
    exibirParques(parques);
}

function abrirModal(id) {
    const p = parques.find(x => x.id === id);
    modal.innerHTML = `
    <img src="${p.imagem}" alt="Foto do ${p.nome}" width="600" height="350" onerror="this.onerror=null; this.src='https://picsum.photos/600/350?random=${p.id}'">
    <h2>${p.nome}</h2>
    <p>${p.descricao}</p>
    <p><strong>Região:</strong> ${p.regiao} | <strong>Área:</strong> ${p.area} | <strong>Nota:</strong> ${p.avaliacao}</p>
    <p><strong>Atividades:</strong> ${p.atividades.join(", ")}</p>
    <button id="fechar-modal">Fechar</button>
  `;
    modal.showModal();
    document.querySelector("#fechar-modal").addEventListener("click", () => modal.close());
}

if (filtro) filtro.addEventListener("change", () => exibirParques(parques));
if (soFav) soFav.addEventListener("change", () => exibirParques(parques));
const menuBtn = document.querySelector("#menu-btn");
if (menuBtn) menuBtn.addEventListener("click", () => document.querySelector("#main-nav").classList.toggle("open"));
const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const lastEl = document.querySelector("#lastModified");
if (lastEl) lastEl.textContent = document.lastModified;
carregarParques();
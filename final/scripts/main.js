// Menu
document.querySelector("#menu-btn").addEventListener("click", () => document.querySelector("#main-nav").classList.toggle("open"));

// Footer
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;

// Contador de visitas - localStorage
let visitas = Number(localStorage.getItem("visitas-viva-sp") || 0) + 1;
localStorage.setItem("visitas-viva-sp", visitas);
document.querySelector("#visitas").textContent = `Você já visitou esta página ${visitas} vez(es). Obrigado por voltar!`;

// Destaques - pega os 3 melhores avaliados do JSON
async function carregarDestaques() {
    try {
        const response = await fetch("data/parques.json");
        const parques = await response.json();
        const top3 = [...parques].sort((a, b) => b.avaliacao - a.avaliacao).slice(0, 3);
        document.querySelector("#destaques").innerHTML = top3.map(p => `
            <article class="card">
                <img src="${p.imagem}" alt="Foto do ${p.nome}" loading="lazy" width="400" height="250">
                <h2>${p.nome}</h2>
                <p><strong>Região:</strong> ${p.regiao} | ⭐ ${p.avaliacao}</p>
                <p>${p.descricao}</p>
                <a class="btn" href="parques.html">Ver todos</a>
            </article>
        `).join("");
    } catch (e) {
        document.querySelector("#destaques").innerHTML = "<p>Não foi possível carregar os destaques.</p>";
    }
}
carregarDestaques();
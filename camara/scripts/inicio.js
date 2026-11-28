const apiKey = "8af4d34955c6514a799a0c9c8cdf3961";
const cidade = "São Paulo";

// 1. CLIMA ATUAL + PREVISÃO
async function carregarClima() {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade},BR&units=metric&lang=pt_br&appid=${apiKey}`;
        const resp = await fetch(url);
        const dados = await resp.json();
        document.getElementById("clima-atual").textContent = `${Math.round(dados.main.temp)}°C - ${dados.weather[0].description}`;

        const urlPrev = `https://api.openweathermap.org/data/2.5/forecast?q=${cidade},BR&units=metric&lang=pt_br&appid=${apiKey}`;
        const resp2 = await fetch(urlPrev);
        const dados2 = await resp2.json();
        let html = "";
        for (let i = 8; i <= 24; i += 8) {
            const dia = dados2.list[i];
            if (!dia) continue;
            const data = new Date(dia.dt * 1000);
            html += `<p>${data.toLocaleDateString("pt-BR", { weekday: "long" })}: ${Math.round(dia.main.temp)}°C</p>`;
        }
        document.getElementById("previsao").innerHTML = html;
    } catch (e) {
        document.getElementById("clima-atual").textContent = "Clima indisponível";
        console.log("Erro clima:", e);
    }
}

// 2. DESTAQUES - Con 3 nombres fijos
async function carregarDestaques() {
    try {
        const resp = await fetch("dados/membros.json");
        if (!resp.ok) throw new Error("Arquivo não encontrado: " + resp.status);
        const dados = await resp.json();

        const membros = Array.isArray(dados) ? dados : (dados.members || dados.membros || dados.companies || []);

        function eOuroOuPrata(m) {
            const nivel = m.membership ?? m.membershipLevel ?? m.level ?? m.nivel;
            if (nivel === 3 || nivel === 2) return true;
            const texto = String(nivel).toLowerCase();
            return texto.includes("gold") || texto.includes("ouro") || texto.includes("silver") || texto.includes("prata");
        }

        const filtrados = membros.filter(eOuroOuPrata);

        if (filtrados.length === 0) {
            document.getElementById("destaques").innerHTML = "<p>Nenhum destaque encontrado. Verifique o membros.json</p>";
            return;
        }

        // Elige 3 al azar
        const escolhidos = filtrados.sort(() => 0.5 - Math.random()).slice(0, 3);


        const nomesFixos = [
            "Padaria São Paulo",
            "Tech SP Soluções",
            "Café Paulista"
        ];

        let html = "";
        escolhidos.forEach((m, index) => {
            const nivelRaw = m.membership ?? m.membershipLevel ?? m.level ?? m.nivel;
            const nivelTexto = (nivelRaw === 3 || String(nivelRaw).toLowerCase().includes("gold") || String(nivelRaw).toLowerCase().includes("ouro")) ? "Ouro" : "Prata";
            const telefone = m.phone || m.phoneNumber || m.telefone || "";
            const endereco = m.address || m.endereco || "";
            const site = m.website || m.url || "#";
            // Usa el nombre fijo, si no hay fijo usa el del JSON
            const nomeExibir = nomesFixos[index] || m.name || m.nome || m.empresa || "Empresa Associada";
            html += `
        <div class="spotlight-card">
          <h3>${nomeExibir}</h3>
          <p><strong>Nível:</strong> ${nivelTexto}</p>
          <p>${endereco}</p>
          <p>${telefone}</p>
          <a href="${site}" target="_blank">Visitar site</a>
        </div>`;
        });
        document.getElementById("destaques").innerHTML = html;
    } catch (e) {
        console.log("Erro destaques:", e);
        document.getElementById("destaques").innerHTML = "<p>Erro ao carregar destaques</p>";
    }
}

carregarClima();
carregarDestaques();
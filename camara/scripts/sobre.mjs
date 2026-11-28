import { locais } from '../dados/locais.mjs';

const grid = document.querySelector('#locais-grid');

locais.forEach((local, index) => {
    const card = document.createElement('section');
    card.classList.add('card');
    card.classList.add(`card${index + 1}`);

    const titulo = document.createElement('h2');
    titulo.textContent = local.nome;

    const figura = document.createElement('figure');
    const img = document.createElement('img');
    img.src = local.imagem;
    img.alt = local.alt;
    img.loading = 'lazy';
    img.width = 300;
    img.height = 200;
    figura.appendChild(img);

    const endereco = document.createElement('address');
    endereco.textContent = local.endereco;

    const descricao = document.createElement('p');
    descricao.textContent = local.descricao;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Saiba Mais';
    botao.addEventListener('click', () => {
        alert(`${local.nome}\n${local.endereco}`);
    });

    card.appendChild(titulo);
    card.appendChild(figura);
    card.appendChild(endereco);
    card.appendChild(descricao);
    card.appendChild(botao);

    grid.appendChild(card);
});

const visitEl = document.querySelector('#visit-message');
const lastVisit = localStorage.getItem('sobre-last-visit');
const now = Date.now();

if (!lastVisit) {
    visitEl.textContent = 'Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.';
} else {
    const diffMs = now - Number(lastVisit);
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffMs < 1000 * 60 * 60 * 24) {
        visitEl.textContent = 'Já voltou? Que legal!';
    } else if (diffDays === 1) {
        visitEl.textContent = 'Seu último acesso foi há 1 dia.';
    } else {
        visitEl.textContent = `Seu último acesso foi há ${diffDays} dias.`;
    }
}

localStorage.setItem('sobre-last-visit', now.toString());
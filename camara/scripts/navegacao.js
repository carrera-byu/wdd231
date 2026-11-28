const menuBtn = document.getElementById('menu');

const nav = document.getElementById('nav-principal') || document.getElementById('navegacao');


const yearSpan = document.getElementById('year') || document.getElementById('currentyear') || document.getElementById('ano-atual');
// Última modificación - acepta los 2 nombres
const lastMod = document.getElementById('lastModified') || document.getElementById('ultima-modificacao');

if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {

        nav.classList.toggle('open');
        nav.classList.toggle('aberto');
        menuBtn.classList.toggle('open');
        const estaAberto = nav.classList.contains('open') || nav.classList.contains('aberto');
        menuBtn.textContent = estaAberto ? '✕' : '☰';
        menuBtn.setAttribute('aria-expanded', estaAberto);
    });

    // Al dar clic en un link, cierra el menú en el teléfono
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open', 'aberto');
            menuBtn.classList.remove('open');
            menuBtn.textContent = '☰';
        });
    });
}

if (yearSpan) yearSpan.textContent = new Date().getFullYear();
if (lastMod) lastMod.textContent = document.lastModified;
function criarCardSistema(sistema) {
    const container = document.createElement('div');
    container.className = "card-detalhe";
    container.id = sistema.id;

    container.innerHTML = `
        <img src="${sistema.imagem}">
        <h3>${sistema.nome}</h3>
        <div class="card-text">
            ${sistema.descricao}
        </div>
        <button onclick="voltar()">Voltar</button>
    `;

    document.body.appendChild(container);
}// ================== NAVEGAÇÃO REAL POR TELAS ==================
const menuLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('section');

function mostrarSecao(id) {
    sections.forEach(sec => {
        sec.style.display = 'none';
    });

    const alvo = document.getElementById(id);
    if (alvo) alvo.style.display = 'block';
}

menuLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        menuLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        mostrarSecao(link.dataset.section);
    });
});

// Inicialização
mostrarSecao('hero');

// ================== CLÃS ==================
const clansContainer = document.getElementById('clans-container');

clans.forEach(clan => {
    const card = document.createElement('div');
    card.className = 'clan-card';
    card.innerHTML = `
        <img src="${clan.imagem}">
        <h3>${clan.nome}</h3>
        <button onclick="abrirSistema('${clan.id}')">Ver detalhes</button>
    `;
    clansContainer.appendChild(card);
});

// --- Criação dos cards de SISTEMA ---
const sistemasContainer = document.getElementById('sistemas-container');

if (sistemasContainer) {
    sistemas.forEach(sistema => {
        const card = document.createElement('div');
        card.className = 'clan-card'; // reaproveita o visual
        card.innerHTML = `
            <img src="${sistema.imagem}" alt="${sistema.nome}">
            <h3>${sistema.nome}</h3>
            <button onclick="abrirSistema('${sistema.id}')">Ver detalhes</button>
        `;
        sistemasContainer.appendChild(card);
    });

    sistemas.forEach(sistema => criarCardSistema(sistema));
}

function abrirSistema(id) {
    document.querySelectorAll('.card-detalhe').forEach(c => c.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function voltar() {
    document.querySelectorAll('.card-detalhe').forEach(c => c.style.display = 'none');
}
function criarCardSistema(sistema) {
    const container = document.createElement('div');
    container.className = "card-detalhe";
    container.id = sistema.id;

    container.innerHTML = `
        <img src="${sistema.imagem}">
        <h3>${sistema.nome}</h3>
        <div class="card-text">
            ${sistema.descricao}
        </div>
        <button onclick="voltar()">Voltar</button>
    `;

    document.body.appendChild(container);
}

// app.js
document.addEventListener("DOMContentLoaded", () => {
    const statusContainer = document.getElementById("status-container");

    status.forEach(attr => {
        // Cria o card
        const card = document.createElement("div");
        card.classList.add("status-card");

        // Conteúdo do card
        card.innerHTML = `
            <h3>${attr.nome}</h3>
            <p>Valor: ${attr.valor}</p>
        `;

        // Adiciona ao container
        statusContainer.appendChild(card);
    });
});
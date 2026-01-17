const sistemas = [
    {
        id: "hp",
        nome: "HP ❤️",
        imagem: "imagens/hp.jpg",
        conteudo: `
        <p>HP representa a capacidade de um personagem de suportar danos físicos e continuar atuando em combate. Ele é afetado por raça 🧬, nível 🆙, atributos físicos e gravidade dos ferimentos. O HP não é regenerável, e ao chegar a 0 💀, o personagem morre imediatamente.</p>
        <ul>
            <li>HP base por raça</li>
            <li>HP aditivo por status</li>
            <li>Evolução: +250 HP a cada 5 níveis</li>
        </ul>
        `
    },
    {
        id: "ferimentos",
        nome: "Ferimentos 🩸",
        imagem: "imagens/ferimentos.jpg",
        conteudo: `
        <p>O sistema de ferimentos define como os danos físicos impactam o desempenho do personagem em combate. Diferente do HP, os ferimentos podem causar efeitos imediatos e prolongados, mesmo sem zerar a vida.</p>
        <ul>
            <li>Leve 🟢: arranhões superficiais. Penalidade mínima. Recuperação: 6 turnos.</li>
            <li>Moderado 🟡: cortes profundos, torções ou contusões. Redução de movimentos precisos. Recuperação: 10 turnos.</li>
            <li>Grave 🟠: fraturas, ferimentos internos ou perda parcial de membros. Redução severa de mobilidade e força. Recuperação: 15 turnos.</li>
            <li>Fatal 🔴: danos a órgãos vitais ou hemorragia intensa. Incapacidade imediata se HP=0. Recuperação: apenas em etapas avançadas de regeneração.</li>
        </ul>
        `
    },
    {
        id: "warflux",
        nome: "Warflux ⚡",
        imagem: "imagens/warflux.jpg",
        conteudo: `
        <p>Warflux é a energia primordial do universo do RPG, representando força de vontade, determinação e poder espiritual. Permite habilidades extraordinárias e manipulação de poderes especiais.</p>
        <ul>
            <li>Todos os players começam com 100 Warflux</li>
            <li>+100 Warflux a cada 5 níveis</li>
            <li>Eventos especiais podem aumentar temporária ou permanentemente</li>
            <li>Não se recupera automaticamente em combate</li>
        </ul>

        <p>Uso em combate:</p>
        <ul>
            <li>Permite técnicas avançadas, ataques potentes ou defesas</li>
            <li>Excesso causa: exaustão 🥵, danos internos 💀 ou morte</li>
        </ul>

        <p>Estratégia:</p>
        <ul>
            <li>Administrar Warflux é essencial: gastar tudo pode ser letal</li>
            <li>Warflux elevado permite feitos impossíveis, mas com risco se não controlado</li>
        </ul>
        `
    },
    {
        id: "regeneracao",
        nome: "Regeneração 🩸",
        imagem: "imagens/regeneracao.jpg",
        conteudo: `
        <p><strong>PRINCÍPIO FUNDAMENTAL:</strong> A regeneração não restaura HP. Ela cura ferimentos. HP representa desgaste geral. Ferimentos representam dano estrutural real. Não impede Ferimento Fatal 💀, Execução ou Morte imediata.</p>
        <ul>
            <li>Tipos de ferimento: 🟢 Leve, 🟡 Moderado, 🟠 Grave, 💀 Fatal</li>
            <li>Cargas de Regeneração ⚡ limitam a regeneração em combate</li>
        </ul>

        <p>Etapas (1–9):</p>
        <ul>
            <li>1–2: recuperação biológica fora de combate</li>
            <li>3: 1 carga — cura 1 Moderado 🟡</li>
            <li>4: 2 cargas — cura 1 Moderado ou 1 Leve instantaneamente</li>
            <li>5: 3 cargas — cura 1 Moderado ou reduz tempo de cura de 1 Grave 🟠</li>
            <li>6: 4 cargas — cura 1 Grave ou 2 Moderados</li>
            <li>7: 5 cargas — cura 1 Grave 🟠; não impede Fatal</li>
            <li>8: 6 cargas — cura 1 Grave instantaneamente ou regenera membro ✂️</li>
            <li>9: 8 cargas — cura qualquer ferimento não fatal; conversão excepcional de 1 Fatal 💀 em Grave 🟠</li>
        </ul>
        `
    },
    {
        id: "luta",
        nome: "Sistema de Luta 🗡️",
        imagem: "imagens/luta.jpg",
        conteudo: `
        <p>O sistema define como personagens interagem em combate. Cada ação consome recursos (HP, Warflux, stamina ou cargas) e pode causar ferimentos ou efeitos especiais.</p>
        <ul>
            <li>Ataque Básico ⚔️: ação padrão, dano limitado pelo nível/atributos</li>
            <li>Ataque Avançado 💥: consome Warflux ou recurso especial, pode causar ferimentos graves</li>
            <li>Defesa 🛡️: reduz dano, pode consumir Warflux ou stamina</li>
            <li>Manobra Tática 🎯: esquiva, posicionamento ou preparação de ataques</li>
        </ul>

        <p>Ordem de turno, danos e estratégias:</p>
        <ul>
            <li>Turnos baseados em Velocidade + modificadores</li>
            <li>HP e Warflux devem ser monitorados</li>
            <li>Ferimentos: Leve 🟢, Moderado 🟡, Grave 🟠, Fatal 💀</li>
            <li>Estratégia é essencial para sobreviver e vencer</li>
        </ul>
        `
    }
];

// ====== CRIAÇÃO AUTOMÁTICA ======
const container = document.getElementById("sistema-container");

sistemas.forEach(s => {
    const card = document.createElement("div");
    card.className = "clan-card";
    card.innerHTML = `
        <img src="${s.imagem}">
        <h3>${s.nome}</h3>
        <button onclick="abrirSistema('${s.id}')">Ver detalhes</button>
    `;
    container.appendChild(card);

    const detalhe = document.createElement("div");
    detalhe.className = "card-detalhe";
    detalhe.id = s.id;
    detalhe.innerHTML = `
        <img src="${s.imagem}">
        <h3>${s.nome}</h3>
        <div class="card-text">${s.conteudo}</div>
        <button onclick="voltar()">Voltar</button>
    `;
    document.body.appendChild(detalhe);
});
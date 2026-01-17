// ===================== CARDS DE ANIMES =====================
const animes = [
  {
    nome: "Naruto",
    imagem: "imagens/naruto.jpg",
    arquivo: "js/tecnicas/naruto.js",
    var: "naruto"
  },
  {
    nome: "Jujutsu Kaisen",
    imagem: "imagens/jujutsukaisen.jpg",
    arquivo: "js/tecnicas/jujutsu.js",
    var: "jujutsu"
  }
];

const containerAnimes = document.getElementById("animes-container");
let animeAtual = null;

// ===================== RENDER ANIMES =====================
function renderAnimes() {
  containerAnimes.innerHTML = "";
  animes.forEach(anime => {
    const card = document.createElement("div");
    card.className = "raca-card";
    card.innerHTML = `
      <img src="${anime.imagem}">
      <h3>${anime.nome}</h3>
    `;
    card.onclick = () => carregarAnime(anime);
    containerAnimes.appendChild(card);
  });
}

// ===================== CARREGAR ANIME =====================
function carregarAnime(anime) {
  if (window[anime.var]) {
    animeAtual = window[anime.var];
    abrirCategorias(animeAtual);
    return;
  }

  const script = document.createElement("script");
  script.src = anime.arquivo;

  script.onload = () => {
    animeAtual = window[anime.var];
    abrirCategorias(animeAtual);
  };

  document.body.appendChild(script);
}

// ===================== CATEGORIAS =====================
function abrirCategorias(animeData) {
  const modal = document.getElementById("tecnica-modal");
  const body = document.getElementById("tecnica-modal-body");

  body.innerHTML = `<h2>${animeData.anime}</h2>`;

  animeData.categorias.forEach(cat => {
    const card = document.createElement("div");
    card.className = "raca-card";
    card.innerHTML = `
      <img src="${cat.imagem}">
      <h3>${cat.nome}</h3>
    `;

    card.onclick = () => abrirTecnicas(cat);
    body.appendChild(card);
  });

  modal.style.display = "block";
}

// ===================== LISTA DE TÉCNICAS =====================
function abrirTecnicas(categoria) {
  const body = document.getElementById("tecnica-modal-body");

  body.innerHTML = `<h2>${categoria.nome}</h2><div class="tecnicas-grid"></div>`;
  const grid = body.querySelector(".tecnicas-grid");

  categoria.tecnicas.forEach(tecnica => {
    const card = document.createElement("div");
    card.className = "raca-card";
    card.innerHTML = `
      <img src="${tecnica.imagem}">
      <h3>${tecnica.nome}</h3>
    `;
    card.onclick = () => abrirTecnicaComShikigamis(tecnica);
    grid.appendChild(card);
  });

  botaoVoltar(() => abrirCategorias(animeAtual));
}

function abrirTecnicaComShikigamis(tecnica) {
  const body = document.getElementById("tecnica-modal-body");

  body.innerHTML = `
    <div class="tecnica-header">
      <h2>${tecnica.nome}</h2>
      <img src="${tecnica.imagem}">
      <pre class="tecnica-desc">${tecnica.descricao}</pre>
    </div>
  `;

  // ===================== HABILIDADES =====================
  if (tecnica.habilidades && tecnica.habilidades.length > 0) {
    const habilidadesSection = document.createElement("div");
    habilidadesSection.innerHTML = `
      <h3 class="shikigami-title">Habilidades</h3>
      <div class="shikigami-grid"></div>
    `;
    body.appendChild(habilidadesSection);

    const grid = habilidadesSection.querySelector(".shikigami-grid");

    tecnica.habilidades.forEach(h => {
      const card = document.createElement("div");
      card.className = "shikigami-card";
      card.innerHTML = `
        <img src="${h.imagem}">
        <h4>${h.nome}</h4>
        <pre>${h.descricao}</pre>
      `;
      grid.appendChild(card);
    });
  }

  // ===================== SHIKIGAMIS =====================
  if (tecnica.shikigamis && tecnica.shikigamis.length > 0) {
    const shikigamiSection = document.createElement("div");
    shikigamiSection.innerHTML = `
      <h3 class="shikigami-title">Shikigamis</h3>
      <div class="shikigami-grid"></div>
    `;
    body.appendChild(shikigamiSection);

    const grid = shikigamiSection.querySelector(".shikigami-grid");

    tecnica.shikigamis.forEach(s => {
      const card = document.createElement("div");
      card.className = "shikigami-card";
      card.innerHTML = `
        <img src="${s.imagem}">
        <h4>${s.nome}</h4>
        <pre>${s.descricao}</pre>
      `;
      grid.appendChild(card);
    });
  }

  botaoVoltar(() => abrirTecnicas(animeAtual.categorias[0]));
}

// ===================== BOTÃO VOLTAR =====================
function botaoVoltar(acao) {
  const btn = document.createElement("button");
  btn.innerText = "Voltar";
  btn.onclick = acao;
  document.getElementById("tecnica-modal-body").appendChild(btn);
}

// ===================== FECHAR MODAL =====================
document.getElementById("close-tecnica-modal").onclick = () => {
  document.getElementById("tecnica-modal").style.display = "none";
  document.getElementById("tecnica-modal-body").innerHTML = "";
};

// ===================== START =====================
renderAnimes();
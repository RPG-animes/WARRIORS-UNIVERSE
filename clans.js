// Array de clãs
const clans = [
  {id:"clan1", nome:"Nerfetari", imagem:"imagens/clan1.jpg", descricao:"Clã político e econômico. Não focam em combate direto, mas possuem grande influência e recursos financeiros.", buffs:["100k de dinheiro inicial","+2 Inteligência"]},
  {id:"clan2", nome:"Brando", imagem:"imagens/clan2.jpg", descricao:"Membros deste clã têm um forte ódio dos Joestar, com forte ligação ao vampirismo, focam em força e regeneração.", buffs:["+10 regeneração extra se vampiro","+2 Força"]},
  {id:"clan3", nome:"Ishida", imagem:"imagens/clan3.jpg", descricao:"Clã de atiradores espirituais. Herdam armas Quincy, focando em ataques à distância e energia.", buffs:["Herança de armas Quincy","+2 Energia"]},
  {id:"clan4", nome:"Kocho", imagem:"imagens/clan4.jpg", descricao:"Clã técnico e ágil. Especialistas na Respiração do Inseto, focam em precisão e ataques venenosos.", buffs:["+5 na aprendizagem da Respiração do Inseto","+2 Esgrima"]},
  {id:"clan5", nome:"Hoshigaki", imagem:"imagens/clan5.jpg", descricao:"Clã aquático e brutal. Especialistas em suiton, com grande afinidade energética em ambientes aquáticos.", buffs:["+5 na aprendizagem de técnicas Suiton","+2 Energia"]},
  {id:"clan6", nome:"Nara", imagem:"imagens/clan6.jpg", descricao:"Clã de estrategistas. Especialistas em controle de sombras, focam em tática, contenção e suporte inteligente.", buffs:["Kekkei Genkai de controle de sombras","+5 Inteligência"]},
  {id:"clan7", nome:"Yamanaka", imagem:"imagens/clan7.jpg", descricao:"Clã psíquico. Mestres da transferência de mente, atuam no controle e manipulação mental do campo de batalha.", buffs:["Kekkei Genkai de transferência de mente","+5 Energia"]},
  {id:"clan8", nome:"Akimichi", imagem:"imagens/clan8.jpg", descricao:"Clã de força corporal. Especialistas em expansão física, focam em impacto direto e resistência bruta.", buffs:["Expansão corporal","+5 Força"]},
  {id:"clan9", nome:"Hatake", imagem:"imagens/clan9.jpg", descricao:"Clã técnico e versátil. Afinidade natural com raiton, equilibram inteligência e técnicas rápidas.", buffs:["Afinidade com raiton","+5 na aprendizagem de raiton","+5 Inteligência"]},
  {id:"clan10", nome:"Hyuuga", imagem:"imagens/clan10.jpg", descricao:"Clã de precisão absoluta. Usuários do Byakugan, focam em visão avançada, leitura de movimentos e ataques cirúrgicos.", buffs:["Byakugan garantido","+10 Precisão"]},
  {id:"clan11", nome:"Kamo", imagem:"imagens/clan11.jpg", descricao:"Clã técnico e cruel. Mestres da manipulação de sangue, lutam com controle preciso e técnicas estratégicas de médio alcance.", buffs:["Manipulação de sangue garantida","+10 Precisão"]},
  {id:"clan12", nome:"Joestar", imagem:"imagens/clan12.jpg", descricao:"Clã de lutadores determinados. Usuários de Hamon, combinam inteligência e força de vontade para enfrentar inimigos sobrenaturais.", buffs:["Hamon garantido","+10 Inteligência"]},
  {id:"clan13", nome:"Itadori", imagem:"imagens/clan13.jpg", descricao:"Clã de resistência anormal. Especialistas em combate direto, têm grande afinidade com Black Flash e são únicos na interação segura com maldições extremas.", buffs:["Afinidade com Black Flash","Acerto +2 Black Flash garantido se falhar no dado","Sem risco de morte ao digerir dedo amaldiçoado do Sukuna","+10 Resistência"]},
  {id:"clan14", nome:"Inumaki", imagem:"imagens/clan14.jpg", descricao:"Clã de controle verbal. Usuários da fala amaldiçoada, focam em técnicas de comando e suporte ofensivo.", buffs:["Fala amaldiçoada garantida","+10 Energia"]},
  {id:"clan15", nome:"Yeager", imagem:"imagens/clan15.jpg", descricao:"Clã marcado pelo destino. Portadores do Titã de Attack, possuem grande capacidade estratégica e impacto em guerras de larga escala.", buffs:["Titã de Attack garantido","+10 Inteligência"]},
  {id:"clan16", nome:"Uchiha", imagem:"imagens/clan16.jpg", descricao:"Clã de prodígios do chakra elemental. Especialistas em katon e raiton, unem agilidade e inteligência, sendo conhecidos por seu estilo ofensivo e técnicas de alto impacto.", buffs:["Garantido Sharingan","+5 na aprendizagem de chakra tipo Katon e Raiton","+20 Inteligência","+20 Agilidade"]},
  {id:"clan17", nome:"Reiss", imagem:"imagens/clan17.jpg", descricao:"Clã da realeza absoluta. Portadores do Titã Fundador e sangue real, possuem grande capacidade energética e mental, sendo peças centrais em conflitos de grande escala.", buffs:["Titã Fundador e sangue real garantido","+20 Inteligência","+20 Energia"]},
  {id:"clan18", nome:"Ryomen", imagem:"imagens/clan18.jpg", descricao:"Clã focado em domínios e expansões. Extremamente perigosos, dominam áreas inteiras de batalha, podendo manifestar expansões sem barreira, tornando o confronto injusto para o inimigo.", buffs:["+10 na aprendizagem de expansões","Expansão sem barreira caso haja monumento central","+20 Força","+20 Energia"]},
  {id:"clan19", nome:"Zenin", imagem:"imagens/clan19.jpg", descricao:"Clã de combatentes extremos. Podem seguir caminhos completamente diferentes — técnicas herdadas, restrição celestial ou invocações — sendo versáteis, resistentes e letais no combate físico.", buffs:["Rolar 1d100: 71-100 pega 10 sombras, 51-70 Restrição Celestial, 1-50 Projeção (3 chances de giro)","+20 Inteligência","+20 Resistência"]},
  {id:"clan20", nome:"D.", imagem:"imagens/clan20.jpg", descricao:"Clã misterioso e poderoso. Especialistas em técnicas ocultas e manipulação de energia, permanecendo como um enigma para o campo de batalha.", buffs:["+20 Força","+20 Energia"]},
  {id:"clan21", nome:"Uzumaki", imagem:"imagens/clan21.jpg", descricao:"Clã de reservas absurdas de energia. Especialistas em chakra e técnicas de fôlego prolongado, são conhecidos por resistência, vitalidade e uso massivo de energia.", buffs:["+5 na aprendizagem de chakra futon","+20 Energia","+200 Chakra"]},
  {id:"clan22", nome:"Kamado", imagem:"imagens/clan22.jpg", descricao:"Clã de espadachins solares. Focados na resistência e técnica com espada, carregam o legado da Respiração do Sol, sendo caçadores extremamente eficientes.", buffs:["Resistência a sol caso seja oni","+5 na aprendizagem da Respiração do Sol","+20 Esgrima","+20 Resistência"]},
  {id:"clan23", nome:"Kibitsuji", imagem:"imagens/clan23.jpg", descricao:"Clã monstruoso e dominante. Especialistas em kekkijutsus, combinam força e inteligência, com regeneração absurda quando em forma oni, tornando-se difíceis de eliminar.", buffs:["+5 na aprendizagem de kekkijutsus","+20 Inteligência","+20 Força","Regeneração +20 se Oni"]},
  {id:"clan24", nome:"Okkotsu", imagem:"imagens/clan24.jpg", descricao:"Clã de prodígios da energia amaldiçoada. Extremamente versáteis, possuem grande potencial com esgrima e técnicas copiadas, sendo ameaças imprevisíveis em combate.", buffs:["+5 na aprendizagem de energia amaldiçoada","Rolar 1d100: +70 pega cópia + Rika","+20 Esgrima","+20 Energia"]},
  {id:"clan25", nome:"Aizen", imagem:"imagens/clan25.jpg", descricao:"Clã de estrategistas absolutos e mestres do engano. Extremamente inteligentes, dominam técnicas de Shinigami com facilidade absurda, usando esgrima refinada e energia em nível elevado para manipular o campo de batalha e o inimigo.", buffs:["+5 na aprendizagem de técnicas de Shinigami","+30 Inteligência","+30 Esgrima","+30 Energia"]},
  {id:"clan26", nome:"Gojo", imagem:"imagens/clan26.jpg", descricao:"Clã supremo do jujutsu. Nascem com talento natural para técnicas amaldiçoadas e percepção sobre-humana graças ao Rokugan. São gênios táticos, com reflexos altíssimos e um fluxo de energia (WARFLUX) incomparável.", buffs:["+5 na aprendizagem de técnicas amaldiçoadas","Rokugan (Six Eyes) garantido","+30 Inteligência","+300 de WARFLUX","+30 Reflexo"]},
  {id:"clan27", nome:"Kurosaki", imagem:"imagens/clan27.jpg", descricao:"Clã híbrido e imprevisível. Especialistas em despertar e evoluir suas zanpakutou, com potencial raro de unir raças diferentes. Versáteis, equilibram força, energia e esgrima em combates intensos.", buffs:["+5 no dado para despertar formas das zanpakutou","Chance de rolar 1d100 para ter 3 raças (Vizard, Quincy, Shinigami)","+30 Energia","+30 Força","+30 Esgrima"]},
  {id:"clan28", nome:"Tempest", imagem:"imagens/clan28.jpg", descricao:"Clã voltado ao domínio elemental. Usuários natos de magias, combinam poder bruto e inteligência para controlar forças da natureza, sendo ótimos tanto no ataque direto quanto em técnicas de larga escala.", buffs:["+5 na aprendizagem de magias elementais","+30 Inteligência","+30 Energia","+30 Força"]},
  {id:"clan29", nome:"Otsutsuki", imagem:"imagens/clan29.jpg", descricao:"Clã de entidades quase divinas. Focados em energia, inteligência e resistência, despertam doujutsus e karmas com extrema facilidade, tornando-se ameaças constantes mesmo em níveis elevados.", buffs:["+5 no dado para despertar doujutsus ou karmas","+30 Energia","+30 Inteligência","+30 Resistência"]},
  {id:"clan30", nome:"Tsugikuni", imagem:"imagens/clan30.jpg", descricao:"Clã lendário de espadachins supremos. Mestres das respirações mais fortes, representam o auge do combate corpo a corpo com espada, combinando força, velocidade e técnica em nível histórico.", buffs:["Afinidade com respirações fortes (lua/sol)","Rolar 1d100 para determinar respiração","+30 Esgrima","+30 Força","+30 Agilidade"]},
  {id:"clan31", nome:"Zoldyck", imagem:"imagens/clan31.jpg", descricao:"Clã de assassinos de elite. Extremamente rápidos, inteligentes e precisos, dominam técnicas de Nen com eficiência brutal, sendo especialistas em eliminações rápidas e combates estratégicos.", buffs:["+5 na aprendizagem de técnicas de Nen","+30 Reflexo","+30 Inteligência","+30 Agilidade"]}
];

// Função para criar o card detalhado no HTML
function criarCardDetalhe(clan) {
    const container = document.createElement('div');
    container.className = "card-detalhe";
    container.id = clan.id;

    container.innerHTML = `
        <img src="${clan.imagem}">
        <h3>${clan.nome}</h3>
        <div class="card-text">
            <p>${clan.descricao}</p>
            <ul>
                ${clan.buffs.map(buff => `<li>${buff}</li>`).join('')}
            </ul>
        </div>
        <button onclick="voltar()">Voltar</button>
    `;
    document.body.appendChild(container);
}

// Função para abrir a visualização de um clã
function abrirSistema(clanId) {
    document.querySelectorAll('.card-detalhe').forEach(cd => cd.style.display = 'none');
    document.getElementById(clanId).style.display = 'block';
}

// Função para voltar à visualização principal
function voltar() {
    document.querySelectorAll('.card-detalhe').forEach(cd => cd.style.display = 'none');
}
 
// Inicializa todos os cards detalhados no DOM
clans.forEach(clan => criarCardDetalhe(clan));

// Esconde todos os cards ao carregar
voltar();
window.jujutsu = {
  anime: "Jujutsu Kaisen",
  categorias: [
    {
      nome: "Técnicas Inatas",
      imagem: "imagens/tecnicas_inatas.jpg",
      tecnicas: [
        {
          nome: "TÉCNICA DAS DEZ SOMBRAS",
          imagem: "imagens/dez_sombras.jpg",
          descricao: `O usuário manipula sombras como um meio de invocação, armazenamento e combate. As sombras funcionam como um espaço intermediário onde Shikigamis existem, podendo ser invocados, fundidos ou destruídos. Cada Shikigami é único, e sua perda é permanente, mas seu poder pode ser herdado.

Manifestação das Sombras
Custo: 5 WARFLUX
Permite criar e expandir sombras físicas em superfícies, servindo para invocação, ocultação ou mobilidade.

Invocação de Shikigami
Custo: variável
Invoca um Shikigami específico através das sombras, exigindo o gesto de mão apropriado.

Dissipação Sombria
Custo: 0
Desinvoca voluntariamente um Shikigami ativo, encerrando o gasto contínuo de WARFLUX.

Herança das Sombras
Custo: Passivo
Quando um Shikigami é destruído, seus atributos e habilidades são parcialmente herdados por outro compatível.

Totalidade
Custo: 25 WARFLUX (invocação) 
Permite fundir Shikigamis, criando uma forma híbrida muito mais poderosa.

Armazenamento Sombrio
Custo: 10 WARFLUX
Permite guardar armas, objetos ou criaturas temporariamente dentro das sombras.`,

          shikigamis: [
            {
              nome: "CÃES DIVINOS (Branco e Preto)",
              imagem: "imagens/caes_divinos.jpg",
              descricao: `Custo: 10 WARFLUX 
Força: 25
Velocidade: 35
Agilidade: 40
Resistência: 20
Habilidade Especial: Quando ambos estão ativos, recebem +10 em Velocidade e Agilidade.`
            },
            {
              nome: "COELHOS",
              imagem: "imagens/coelhos.jpg",
              descricao: `Custo: 5 WARFLUX
Força: 5
Velocidade: 30
Agilidade: 35
Resistência: 5`
            },
            {
              nome: "NUE",
              imagem: "imagens/nue.jpg",
              descricao: `Custo: 15 WARFLUX
Força: 20
Velocidade: 35
Agilidade: 40
Resistência: 25
Habilidade Especial: Nue voa livremente, e com ataques de investida de eletricidade.`
            },
            {
              nome: "TOURO PERFURANTE",
              imagem: "imagens/touro_perfurante.jpg",
              descricao: `Custo: 20 WARFLUX
Força: 45
Velocidade: 40
Agilidade: 15
Resistência: 40`
            },
            {
              nome: "SERPENTE GIGANTE",
              imagem: "imagens/serpente_gigante.jpg",
              descricao: `Custo: 15 WARFLUX 
Força: 35
Velocidade: 20
Agilidade: 15
Resistência: 30`
            },
            {
              nome: "GAMMA",
              imagem: "imagens/gamma.jpg",
              descricao: `Custo: 10 WARFLUX 
Força: 15
Velocidade: 20
Agilidade: 30
Resistência: 20`
            },
            {
              nome: "ELEFANTE MAX",
              imagem: "imagens/elefante_max.jpg",
              descricao: `Custo: 25 WARFLUX 
Força: 50
Velocidade: 10
Agilidade: 5
Resistência: 60`
            },
            {
              nome: "CÉRVO REDONDO",
              imagem: "imagens/cervo_redondo.jpg",
              descricao: `Custo: 20 WARFLUX
Força: 15
Velocidade: 20
Agilidade: 25
Resistência: 35`
            },
            {
              nome: "MAHORAGA",
              imagem: "imagens/mahoraga.jpg",
              descricao: `Custo: 180 Warflux
Força: 150
Velocidade: 100
Agilidade: 80
Resistência: 150`
            },
            {
  nome: "CÃO DIVINO (TOTALIDADE)",
  imagem: "imagens/cao_divino_totalidade.jpg",
  descricao: `CÃO DIVINO (TOTALIDADE)
Fusão de: Cão Branco + Cão Preto
Custo: 30 WARFLUX 
Força: 45
Velocidade: 40
Agilidade: 35
Resistência: 35`
},
{
  nome: "AGITO (Totalidade)",
  imagem: "imagens/agito.jpg",
  descricao: `AGITO (Totalidade)
Fusão de: Nue + Serpente Gigante + Cervo Redondo 
Custo: 95 WARFLUX 
Força: 50
Velocidade: 45
Agilidade: 40
Resistência: 45
Habilidade Especial; Agito voa em alta velocidade enquanto libera eletricidade em suas mãos. Pode usa o veneno da serpente e a energia positiva do Cervo Redondo.`
},
{
  nome: "NUE (Totalidade)",
  imagem: "imagens/nue_totalidade.jpg",
  descricao: `NUE (Totalidade)
Fusão de: Nue + Serpente Gigante
Custo: 35 WARFLUX
Força: 35
Velocidade: 50
Agilidade: 30
Resistência: 60
Habilidade Especial: Invocação de trovões gigantes.`
},
{
  nome: "SAPO (TOTALIDADE)",
  imagem: "imagens/sapo_totalidade.jpg",
  descricao: `SAPO (TOTALIDADE)
Fusão de: Nue + Sapo
Custo: 25 WARFLUX | 
Força: 30
Velocidade: 45
Agilidade: 50
Resistência: 30
Habilidade Especial: Ganha mobilidade extrema e ataques em mergulho. Pode capturar inimigos com a língua sombria enquanto eletrocuta o alvo simultaneamente.`
}
          ]
        },
    
    {
  nome: "MANIPULAÇÃO DE MASSA — STAR RAGE",
  imagem: "imagens/manipulacao_massa.jpg",
  descricao: `Está técnica permite alterar a massa conceitual de seu corpo e de seu shikigami, ignorando limitações físicas comuns. O aumento de massa não afeta sua velocidade ou mobilidade, apenas o impacto e a força aplicada.

Alteração de Massa
Custo: Variável
Descrição: O usuário vai usar a técnica no seu corpo ou no seu Shikigami "Garuda" podendo aumentar o peso ou força através da técnica. Ela pode chegar no limite de +100 de força com a técnica tanto no Shikigami Garuda quanto nela.

Técnica Máxima: Buraco negro
Custo: 190 WARFLUX
Descrição: O usuário aplica muita massa, tanto no Shikigami quanto no próprio usuário, formulando um buraco negro. Porém há um sacrifício: custa a vida do usuário.`
  },
  
{
  nome: "COPY RIKA",
  imagem: "imagens/copy_rika.jpg",
  descricao: `COPY RIKA

A técnica de é baseada em ligação com a Rika, sua enorme reserva de energia e a capacidade única de copiar técnicas amaldiçoadas, lutando como um verdadeiro arsenal vivo.`,
  habilidades: [
    {
      nome: "Rika – Manifestação Parcial",
      imagem: "imagens/rika_parcial.jpg",
      descricao: `Rika – Manifestação Parcial
Custo: 50 WARFLUX

Força: 40
Velocidade: 30
Agilidade: 25
Resistência: 45
Obs: A manifestação parcial e só braços ou a cabeça de rika.`
    },
    {
      nome: "Rika – Manifestação Completa",
      imagem: "imagens/rika_completa.jpg",
      descricao: `Rika – Manifestação Completa
Custo: 150 WARFLUX 
Força: 130
Velocidade: 125
Agilidade: 90
Resistência: 140
Habilidade Especial – Rainha das Maldições
Enquanto Rika estiver totalmente manifestada:
• Rika age de forma independente no mesmo turno buscando proteger e ajudar o usuário.
• O usuário pode armazenar e usar técnicas copiadas sem preparo prévio
Ao fim da duração, o usuário a entra em estado de exaustão.`
    },
    {
      nome: "Cópia de Técnica Amaldiçoada",
      imagem: "imagens/copia_tecnica.jpg",
      descricao: `Cópia de Técnica Amaldiçoada
Custo: Variável 
Descrição:
O usuário  pode copiar técnicas amaldiçoadas após observá-las claramente ou ter contato direto com o usuário original. As técnicas mantêm suas funções centrais, mas não evoluções únicas do dono original.
Limitações:
• Técnicas copiadas ocupam “espaços” de arsenal, o usuário so pode copiar até 4 skills de técnica.
• Técnicas complexas consomem mais WARFLUX
• Técnicas de linhagem extremamente raras podem ter restrições. A única técnica q o usuário n pode copiar é o mugen.`
    },
    {
      nome: "Arsenal Amaldiçoado",
      imagem: "imagens/arsenal_rika.jpg",
      descricao: `Arsenal Amaldiçoado
Passivo
Descrição:
Yuta pode materializar armas amaldiçoadas armazenadas por Rika.`
    },
    {
      nome: "Feixe de energia amaldiçoada",
      imagem: "imagens/feixe_rika.jpg",
      descricao: `Feixe de energia amaldiçoada 
Custo: 180 de WARFLUX
Descrição: O usuário junto com sua maldição, entram no ápice de sua lealdade e parceria, onde através de um beijo, suas energias amaldiçoadas juntam em uma grande determinação para derrotar o inimigo, efetuando um grande feixe, a explosão e gigantesca trazendo queimaduras a queima roupa, e ate se acerta em cheio sem interrupções pode desintegrar o inimigo. O usuário faz um voto vinculativo com a Rika, girando um dado de 1d50 caso caia +25 consegue fazer a rajada e só pode usa isso uma vez por batalha. Vc n perde a rika, vc ficará apenas 3 dias sem poder usar após o uso.`
    }
  ]
},

{
  nome: "MANIPULAÇÃO DE SANGUE",
  imagem: "imagens/manipulacao_sangue.jpg",
  descricao: `Uma técnica de manipulação sanguínea que comprime o sangue até um estado extremamente denso e o dispara em altíssima velocidade, criando um ataque perfurante comparável a um projétil supersônico. O poder da técnica está na compressão, precisão e velocidade absurdas.`,
  habilidades: [
    {
      nome: "Sangue Perfurante",
      imagem: "imagens/sangue_perfurante.jpg",
      descricao: `Custo: 60 WARFLUX
Descrição: O sangue comprimido é disparado em linha reta em velocidade extrema. Pode ser usado de forma contínua, com múltiplos disparos tendo até 3 disparos consecutivos.`
    },
    {
      nome: "Sangue Endurecido",
      imagem: "imagens/sangue_endurecido.jpg",
      descricao: `Custo: 40 de WARFLUX
O sangue do usuário possui densidade superior. O usuário consegue cria uma espécie de camada de sangue endurecida sobre seu corpo ganhando +20 de resistência na parte endurecida.`
    },
    {
      nome: "Convergência",
      imagem: "imagens/convergencia.jpg",
      descricao: `Custo: 30 WARFLUX
Descrição: Uma técnica que comprime e condensa o sangue do usuário ao limite. O orbe de sangue é usado para realizar outras técnicas. Com convergência as técnicas aumenta +80 de dano.`
    },
    {
      nome: "Supernova",
      imagem: "imagens/supernova.jpg",
      descricao: `Custo: 90 de WARFLUX
Descrição: Após usar Convergência para criar vários orbes pequenos do sangue comprimido, o usuário faz os orbes atirarem em todas as direções como uma espingarda.`
    },
    {
      nome: "Fluxo das Escamas Vermelhas",
      imagem: "imagens/fluxo_escamas.jpg",
      descricao: `Custo: 70 de WARFLUX
Descrição: Aumenta a temperatura corporal, pulsação e número de células sanguíneas vermelhas do usuário para dar energia e capacidades físicas grandemente aumentadas. +20 força, resistência, velocidade e agilidade.`
    },
    {
      nome: "Amarração Carmesim",
      imagem: "imagens/amaracao_carmesim.jpg",
      descricao: `Custo: 60 de Warflux
Descrição: O usuário manipula seu sangue na forma de uma rede que restringe seu alvo. O alvo fica preso durante 2 turnos.`
    },
    {
      nome: "Armas de Sangue",
      imagem: "imagens/armas_sangue.jpg",
      descricao: `Custo: 25 de WARFLUX
Descrição: O usuário pode criar armas brancas como facas, espadas e entre outros.`
    },
    {
      nome: "Meteorito de Sangue",
      imagem: "imagens/meteorito_sangue.jpg",
      descricao: `Custo: 50 de warflux
Descrição: O usuário endurece o sangue antes de jogá-lo no alvo. A velocidade e poder é inferior ao Sangue Perfurante`
    },
    {
      nome: "Exorcismo de Corte",
      imagem: "imagens/exorcismo_corte.jpg",
      descricao: `Custo: 70 de WARFLUX
Descrição: Um ataque de longo-alcance que permite ao usuário cortar seu oponente. Pode tomar a forma de um disco giratório de sangue ou uma corrente longa de sangue.`
    }
  ]
},
    {
  nome: "MANIPULAÇÃO DE MALDIÇÃO",
  imagem: "imagens/manipulacao_maldicao.jpg",
  descricao: `Esta técnica permite o usuário a manipular maldições após as exorcizar.

Controle e Invocação
Custo: Variável
Descrição: Antes de usar uma maldição, terá que fazer o processo de exorcizá-la, transformando-a em uma orbe e acrescentando sua maldição para invocá-la.

Técnica máxima: Namikaze
Custo: 150 de Warflux + Todas maldições que não são grau especial, ou usa 1 de grau especial para fazer
Descrição: Uma formulação de grande disparo de feixe de maldições que o usuário dispara contra o alvo. Pode causar graves danos dependendo do acerto e, dependendo da maldição especial usada, a técnica dela pode ser acertada junto além da explosão do feixe.`
},
    
    {
  nome: "FALA AMALDIÇOADA",
  imagem: "imagens/fala_amaldicoada.jpg",
  descricao: `A Fala Amaldiçoada permite impor ordens diretamente através da voz. Quanto mais poderosa e absoluta a ordem, maior o custo em WARFLUX e maior o desgaste do usuário.

Comandos 
Custo: Variável e pouco da perda de sua voz temporariamente 
Descrição: Dependendo do comando do usuário, o usuário pode sofrer sangramento na garganta. Comandos que finalizam diretamente tipo: "Morra" ou "exploda" não funcionam, apenas em npc's fracos como maldições de grau 4 a 2, ou humanos normais e entre outros.`
},

{
  nome: "RAZÃO 7:3",
  imagem: "imagens/razao_73.jpg",
  descricao: `Divisão Imaginária: O usuário traça mentalmente linhas sobre seu alvo, dividindo-o em segmentos de dez partes. Por exemplo, ele pode dividir o torso, um braço ou o corpo inteiro.

Ponto Fraco Forçado: O ponto exato onde a linha atinge a proporção de 7:3 torna-se um ponto fraco crítico, independentemente da durabilidade natural ou da defesa do alvo.

Dano Crítico: Um golpe certeiro nesse ponto fraco inflige uma quantidade esmagadora de dano, permitindo que o usuário cause ferimentos significativos em adversários poderosos ou extermine maldições mais fracas instantaneamente.

Corte proporção 
Custo: 70 de WARFLUX 
Descrição: O usuário canaliza os pontos mais fracos e os pontos mais fortes onde se acerta. Separando uma região de cortes onde essa parte forte significaria uma taxa de 70% e a fraca 30%. O usuário causa danos críticos ignorando -100 de resistência do alvo, dilacerando a parte sucedida.`
},
    
        {
          nome: "BOOGIE WOOGIE",
          imagem: "imagens/boogie_woogie.jpg",
          descricao: `Uma técnica de troca instantânea baseada em palmas, permitindo ao usuário alterar posições no campo de batalha de forma imprevisível. Extremamente versátil em combate ofensivo e tático.

Troca
Custo: 50 WARFLUX
Descrição: Ao bater palmas, o usuário pode trocar de lugar com outra pessoa, trocar a posição entre duas pessoas diferentes, ou até mesmo trocar com objetos que estejam imbuídos com sua energia amaldiçoada.  

A ativação exige um som de palma válido, seja entre as duas mãos, palma com cotovelo ou outras variações físicas que produzam o gatilho da técnica.`
        }

      ]
    }
  ]
};
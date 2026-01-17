// status.js

// Lista de todos os status
const statusList = [
{
  nome: "ENERGIA",
  imagem: "imagens/energia.jpg",
  descricao: `Esse atributo é responsável por mensurar a afinidade, habilidade, força e velocidade do jogador ao utilizar qualquer tipo de energia. Isso inclui ataques de Ki, magias de grimório, habilidades de Reiatsu (como Ceros e alguns Hado/Kido), energia amaldiçoada, Nen (como um todo), utilizações de Mana, cosmo, chakra, além das próprias técnicas de warflux, entre outros sistemas energéticos. O status de Energia não define apenas a potência de ataques já existentes, mas também determina se determinadas técnicas podem ou não ser executadas, de acordo com o nível energético do usuário.`,
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste estágio, o usuário ainda está no início de sua trajetória no uso de energia, possuindo um potencial destrutivo relativamente baixo. Técnicas fracas são capazes de causar pequenas rachaduras no solo, ataques de potência média conseguem derrubar árvores, enquanto ataques mais fortes já podem destruir veículos comuns, como carros."
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "A partir deste estágio, as habilidades energéticas do usuário se tornam visivelmente mais destrutivas, embora ainda estejam em um patamar intermediário. Ataques fracos passam a derrubar árvores com facilidade, algo que antes exigia técnicas médias. Ataques médios já são capazes de destruir carros, enquanto ataques fortes conseguem arremessar caminhões pelo ar. A escala de poder continua variando conforme a técnica, tipo de energia e forma de uso, servindo como uma base geral. A área de efeito aumenta de forma perceptível, mas normalmente ainda não ultrapassa muito o tamanho de um caminhão.",
      passiva: "+100 de warflux total"
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "Neste estágio, o poder energético do usuário já alcança um nível claramente superior. Rochas e minerais comuns podem ser destruídos com extrema facilidade, e o aumento de potência permite abrir grandes crateras no solo quando toda a força é empregada. Técnicas que antes eram inofensivas passam a causar danos significativos em inimigos com baixa resistência, tornando o usuário uma ameaça real mesmo com ataques que não sejam seu máximo ofensivo."
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "O poder ofensivo do usuário continua aumentando de forma expressiva. Destruir uma casa inteira com um único ataque já é algo possível, desde que a técnica utilizada seja naturalmente forte. Receber um ataque direto nesse estágio torna-se extremamente perigoso para indivíduos com baixa resistência. Em casos de técnicas mais poderosas, o impacto pode causar danos severos ao corpo do alvo, chegando até a destruí-lo parcialmente."
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Neste estágio, o usuário já é capaz de destruir grandes estruturas e gerar crateras de proporções elevadas. A partir daqui, o tamanho e a escala dos ataques começam a crescer drasticamente. Técnicas com dimensões maiores que casas deixam de ser algo raro, e explosões podem atingir áreas amplas com facilidade. Técnicas defensivas também evoluem consideravelmente, sendo capazes de suportar impactos extremamente poderosos sem grandes dificuldades.",
      passiva: "+200 de warflux total (acumulativo)"
    },
    {
      etapa: "ETAPA 6",
      pontos: 150,
      descricao: "Neste estágio, o usuário se torna oficialmente um mago de elite. No início de sua progressão, ataques fortes eram necessários para destruir carros, porém agora até mesmo técnicas fracas já conseguem fazê-lo sem qualquer dificuldade aparente. Ataques fortes atravessam múltiplas camadas de metal como se não oferecessem resistência alguma, enquanto a área de efeito das técnicas passa a alcançar proporções muito superiores às etapas anteriores. Mesmo técnicas de nível médio já representam um perigo extremo para lutadores inferiores."
    },
    {
      etapa: "ETAPA 7",
      pontos: 200,
      descricao: "Ao alcançar este nível, qualquer tipo de magia se torna perigosa até mesmo em demonstrações básicas. Ataques fortes e técnicas supremas passam a cobrir áreas extensas, sendo capazes de destruir prédios inteiros. Defender-se contra esse nível de poder torna-se extremamente difícil, e mesmo técnicas defensivas avançadas dificilmente conseguem evitar danos relevantes quando atingidas diretamente.",
      passiva: "+200 de warflux total (acumulativo)"
    },
    {
      etapa: "ETAPA SEMI-FINAL",
      pontos: 250,
      descricao: "Um ataque poderoso do usuário pode ser avistado a grandes distâncias, sendo capaz de afetar ruas ou quarteirões inteiros. Para alcançar esse nível de alcance, o usuário pode optar por sacrificar parte do potencial ofensivo em troca de uma área de efeito massiva. Mesmo os materiais mais resistentes dificilmente suportam uma técnica forte nesse nível. Ataques fracos já são suficientes para arremessar caminhões, enquanto ataques médios conseguem dizimar casas inteiras sem dificuldade aparente.",
      passiva: "+100 de warflux total (acumulativo)"
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 300,
      descricao: "No auge absoluto da Energia, até mesmo uma barreira defensiva simples do usuário é capaz de parar um trem em movimento com extrema facilidade. Técnicas focadas exclusivamente em alcance e área de efeito podem ser percebidas por todos em uma ilha inteira. A velocidade das técnicas, quando direcionadas para esse propósito, torna-se extraordinária, sendo praticamente impossível de acompanhar sem reflexos extremamente avançados. A capacidade ofensiva e defensiva do usuário beira a perfeição, permitindo destruir casas inteiras utilizando técnicas básicas.",
      passiva: "+100 de warflux total (acumulativo)"
    }
  ]
},

{
  nome: "REFLEXOS",
  imagem: "imagens/reflexos.jpg",
  descricao: `Este atributo representa a qualidade e rapidez de reação do jogador. Ele determina a capacidade de perceber e reagir a ataques que se aproximam rapidamente, desde golpes físicos de indivíduos fortes e velozes até ataques extremamente ágeis a curta distância. Quando maximizado, o jogador consegue detectar e desviar de ataques que superam sua própria velocidade, usando apenas dedução, antecipação e leitura do movimento do oponente, tornando sua reação quase instintiva e extremamente eficiente.`,
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste estágio, o usuário consegue reagir e se esquivar de socos de lutadores profissionais, desde que seu estado corporal permita. Ataques mais rápidos, como disparos de armas de fogo ou técnicas energéticas de alta velocidade, tornam-se mais difíceis de reagir. É possível percebê-los, mas a precisão nas defesas ainda é limitada."
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "Neste estágio, socos e golpes de lutadores profissionais já são fáceis de acompanhar, permitindo esquivas eficientes. Projéteis como flechas ou ataques com velocidade similar às suas capacidades também não oferecem grandes dificuldades, embora ainda dependam de seu estado corporal. Disparos de arma de fogo podem ser acompanhados, mas, dependendo da distância, o tempo para reagir pode ser mínimo.",
      passiva: "+5 de Agilidade"
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "A partir deste estágio, golpes consideravelmente rápidos ou acima de sua capacidade corporal podem ser evitados, desde que haja um tempo mínimo de reação. Socos de combatentes ágeis, técnicas de energia velozes e disparos de armas de fogo comuns já não representam grande desafio, embora distância, agilidade e tempo de reação continuem sendo fatores cruciais para lidar com os ataques.",
      passiva: "+5 de Agilidade"
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "Neste estágio, até golpes de lutadores profissionais são percebidos quase em câmera lenta. Técnicas de energia velozes podem ser acompanhadas desde o início, dependendo apenas dos limites do seu corpo para serem evitadas. Seu tempo de reação se torna extremamente aguçado, permitindo perceber ataques que a maioria nem notaria chegando.",
      passiva: "+5 de Agilidade"
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Neste estágio, disparos de rifles modernos, técnicas velozes como “sangue perfurante” e golpes de pessoas extremamente ágeis já não representam grande desafio, desde que você consiga percebê-los a tempo. Embora a distância ainda possa tornar a reação mais difícil, poucos ataques conseguem superar seu tempo de reação neste nível.",
      passiva: "+10 de Agilidade"
    },
    {
      etapa: "ETAPA SEMI-FINAL",
      pontos: 150,
      descricao: "Neste estágio, até projéteis à queima-roupa podem ser percebidos, dependendo apenas da sua agilidade para reagir. Sua capacidade de reação é tão avançada que você consegue agir imediatamente em situações de contato ou perigo iminente, tomando decisões quase instantaneamente mesmo com pouco tempo para avaliar."
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 200,
      descricao: "Neste estágio, seu corpo reage de forma quase sobrenatural. Até ataques imprevisíveis ou que excedam suas expectativas, como socos que se teletransportam ou cortes aleatórios, podem ser evitados graças à sua capacidade de reação absurda. Flechas e disparos de armas comuns parecem se mover em câmera lenta, e você consegue processar múltiplas possibilidades em questão de milissegundos."
    }
  ]
},

{
  nome: "RESISTÊNCIA",
  imagem: "imagens/resistencia.jpg",
  descricao: "Este atributo representa a durabilidade física do corpo do jogador, sendo fundamental para reduzir danos recebidos que seriam letais para pessoas comuns. Quanto maior a Resistência, maior a capacidade de suportar impactos, ferimentos e traumas extremos sem perder a capacidade de lutar. Além do aspecto físico, a Resistência também influencia a tolerância à dor e a estabilidade mental, permitindo que o personagem continue agindo mesmo sob grande sofrimento. Esses fatores, porém, podem variar de acordo com a natureza, personalidade e histórico do personagem.",
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste estágio, o corpo já apresenta uma durabilidade acima do normal. Golpes desferidos por pessoas comuns causam pouco ou quase nenhum dano, e situações que seriam fatais para a maioria já deixam de representar morte imediata. Impactos como disparos de armas de fogo não são mais letais por padrão, embora ainda possam causar danos médios. Essa resistência, no entanto, não se aplica a acertos em áreas vitais ou ao uso de munições reforçadas, que continuam sendo extremamente perigosas."
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "Neste estágio, o indivíduo já ultrapassou completamente os limites humanos. Disparos de armas comuns deixam de ser uma ameaça real, sendo possível bloqueá-los com os próprios braços, ainda que isso resulte em ferimentos superficiais.",
      passiva: "+5 Força"
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "A partir deste estágio, a durabilidade corporal atinge um nível claramente sobre-humano. Mesmo armas modernas e atualizadas têm dificuldade real em causar danos significativos, exceto quando atingem áreas vitais ou pontos frágeis. Impactos extremos, como ser atingido por um carro em alta velocidade, resultam em poucos danos diretos além do arremesso do corpo. Cortes realizados por indivíduos sem técnica adequada mal conseguem atravessar a pele, dando a sensação de que existe uma camada metálica natural protegendo o corpo — efeito que não se aplica contra armas de nível elevado. Golpes de energia fracos quase não produzem efeito perceptível. Neste nível, o usuário já consegue interagir fisicamente com ataques energéticos, sendo capaz de redirecioná-los ou dissipá-los, dependendo da diferença entre a potência do ataque e sua própria Resistência."
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "Neste estágio, a resistência física atinge um nível extremamente elevado. Disparos de armas de fogo comuns já não perfuram o corpo, causando no máximo arranhões superficiais. Ataques simples tornam-se pouco eficazes, enquanto ofensivas fracas só causam dano real se atingirem pontos críticos. Mesmo golpes acima de sua resistência raramente o derrubam de imediato, permitindo suportar ataques muito poderosos e continuar lutando. Cortes de espadachins de nível semelhante dificilmente são fatais no primeiro golpe, exceto em áreas vitais. O corpo também apresenta alta tolerância a temperaturas extremas, resistindo bem tanto ao fogo intenso quanto ao frio extremo por longos períodos.",
      passiva: "+10 Força, acumulativo"
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Neste estágio, até ataques com valores superiores à sua Resistência deixam de ser decisivos. Embora ainda causem dano, geralmente são necessários vários golpes consecutivos para te derrubar, tornando extremamente difícil ser derrotado com apenas um ataque direto. Cortes de armas de boa qualidade, quando não utilizados por espadachins à altura, podem ser defendidos com danos mínimos, desde que haja um pouco de concentração. Contra usuários de energia que não se destacam em poder, é possível receber ataques diretamente no corpo sem que isso afete sua postura ou estabilidade, exigindo grande esforço do oponente para causar ferimentos reais. Mesmo a parte interna do corpo já apresenta uma resistência considerável, embora ainda inferior à durabilidade externa, garantindo maior proteção contra impactos internos e ataques penetrantes."
    },
    {
      etapa: "ETAPA 6",
      pontos: 150,
      descricao: "Neste nível, a resistência corporal alcança um patamar extremo. Mesmo parado, um impacto direto com um carro em velocidade máxima resulta na destruição total do veículo, enquanto seu corpo permanece praticamente imóvel. Descargas elétricas naturais, como raios, causam apenas queimaduras superficiais, sem danos graves. Armas de alto nível, como espadas de Rank A, quando empunhadas por usuários inexperientes, mal conseguem ferir sua pele. Apenas espadachins muito habilidosos ou indivíduos com força extrema conseguem causar danos relevantes. Mesmo oponentes com força ou energia equivalentes à sua Resistência normalmente precisam de múltiplos ataques para deixá-lo gravemente ferido. Além disso, sua parte interna supera a resistência de diversas placas metálicas, oferecendo alta durabilidade mesmo contra ataques que causam danos internos severos.",
      passiva: "+10 Força, acumulativo"
    },
    {
      etapa: "ETAPA 7",
      pontos: 200,
      descricao: "Neste estágio, o corpo atinge um nível monstruoso de durabilidade. Até os órgãos internos possuem resistência comparável à de materiais extremamente densos. Disparos de armas comuns simplesmente ricocheteiam, sem causar qualquer dano real. Golpes físicos que não sejam extremamente poderosos causam apenas dor leve, sendo necessários muitos impactos para gerar danos relevantes. Ataques energéticos muito abaixo da sua Resistência praticamente não surtem efeito, permitindo até avançar através deles. Mesmo armas de altíssimo nível exigem grande habilidade ou força do portador para causar ferimentos significativos; nas mãos de um amador, sequer atravessam sua pele. Dependendo da diferença de poder, ataques de energia também podem ser suportados ou dissipados com facilidade."
    },
    {
      etapa: "ETAPA SEMI-FINAL",
      pontos: 250,
      descricao: "Neste estágio, a resistência atinge um nível absurdo. Mesmo sendo lançado dentro de um vulcão, o corpo suportaria por um bom tempo antes de sofrer danos realmente relevantes. Para causar ferimentos significativos por meios convencionais, seriam necessários impactos extremos, como um avião colidindo diretamente com você. Armas pesadas, como balas de canhão, disparos de tanques ou bombas comuns, provocam apenas arranhões e pequenos sangramentos. Golpes físicos de indivíduos consideravelmente fortes mal são percebidos. A resistência interna do corpo iguala a externa, eliminando praticamente qualquer fraqueza estrutural. Ataques supremos de energia vindos de oponentes de nível semelhante raramente são suficientes para derrotá-lo, sendo que uma defesa simples já costuma evitar danos graves. Mesmo sob ataques simultâneos de vários usuários de energia medianos, derrubá-lo é extremamente difícil. Espadachins precisam de habilidade extrema — e preferência por armas de alta qualidade — para sequer conseguir cortar sua pele."
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 300,
      descricao: "Neste estágio, a durabilidade corporal alcança um nível quase absoluto. Explosões capazes de devastar dezenas de metros não provocam alterações relevantes em seu estado físico. Mesmo o impacto direto de um meteoro não é suficiente para te nocautear. Tentativas de corte com armas de alta qualidade, quando feitas sem técnica excepcional, resultam apenas na quebra da lâmina. O corpo suporta choques intensos, temperaturas extremas, golpes físicos e ataques de energia extremamente poderosos sem sofrer danos graves. Ferir você de forma significativa exige um esforço enorme e prolongado, independentemente do método utilizado. Magos, espadachins, atiradores ou lutadores físicos precisam atingir níveis extremos de poder, técnica e força para sequer ter chances reais de derrotá-lo."
    }
  ]
},

{
  nome: "ESGRIMA",
  imagem: "imagens/esgrima.jpg",
  descricao: "Este atributo mede o nível de domínio do jogador no uso da espada, abrangendo desde aplicações básicas até técnicas avançadas em confrontos diretos entre espadachins. Ele define a precisão dos golpes, o controle da lâmina e a eficiência geral do usuário em combates com armas brancas. Conforme a Esgrima evolui, o personagem adquire maior capacidade para criar, adaptar e aperfeiçoar habilidades próprias, além de potencializar estilos já existentes, como Santoryuu e Moon Light Sword Style, que passam a apresentar ganhos significativos a partir de determinados níveis do atributo. Embora a Esgrima represente principalmente a técnica e o poder de corte, seu funcionamento está diretamente ligado ao domínio corporal e ao controle da arma, sendo essencial em situações como choques diretos entre lâminas, disputas técnicas e a execução de movimentos complexos ou estilos específicos, incluindo técnicas avançadas como a oitava forma da Respiração da Água.",
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste nível, o usuário já alcançou um alto domínio no uso de lâminas, superando com facilidade a maioria das pessoas comuns. Seus movimentos são mais precisos, controlados e eficientes, permitindo bom desempenho tanto no ataque quanto na defesa. A força aplicada aos golpes é bem distribuída pela técnica, tornando possível cortar materiais resistentes, como pedras grossas, mesmo utilizando uma espada comum, sem grande dificuldade."
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "Neste estágio, o domínio sobre lâminas se torna extremamente refinado. Os movimentos são precisos e eficientes a ponto de permitir defesa contra múltiplos ataques simultâneos, mesmo vindos de direções diferentes, sem perda significativa de controle. Feitos antes considerados impressionantes passam a ser rotineiros. Cortar pedra com uma espada comum já não representa desafio, e o usuário é capaz de cortar metal, inclusive materiais mais resistentes do que a própria lâmina, confiando na técnica e no controle absoluto do golpe."
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "Nesse estágio, a técnica com lâminas atinge um nível impressionante, onde a qualidade da arma deixa de ser um fator decisivo. Mesmo empunhando equipamentos comuns, o usuário é capaz de ferir e cortar inimigos altamente resistentes com extrema facilidade. Com movimentos suaves e precisos, placas de aço são fatiadas como papel, demonstrando controle absoluto do corte. A precisão também se eleva drasticamente, permitindo feitos avançados, como dividir projéteis em pleno trajeto ou até interceptar e cortar golpes de energia, desde que a potência do ataque seja compatível com o nível de habilidade do espadachim."
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "O espadachim passa a se especializar em uma arma branca específica que possua lâmina. Com isso, sua maestria com esse tipo de arma se torna praticamente perfeita, alcançando um nível de precisão extremo. Mesmo objetos improvisados, como uma lâmina de brinquedo, podem ser utilizados como se fossem armas reais em suas mãos. Fatiar inimigos altamente resistentes com um único movimento aparente torna-se algo comum. Ainda que utilize uma arma comum ou de qualidade duvidosa, pouquíssimos materiais no mundo são capazes de resistir aos seus cortes, tamanha é a técnica aplicada.",
      passiva: "+15 em Força ou +15 em Agilidade(VOCÊ ESCOLHE)"
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Praticamente nenhum material conhecido representa um desafio real. Seus cortes atravessam obstáculos com a mesma facilidade que papel, independentemente da resistência do material ou da qualidade da lâmina utilizada. A escala de seus ataques se eleva drasticamente. Com concentração total e técnica refinada, seus golpes tornam-se capazes de fatiar estruturas imensas, algo que normalmente exigiria armas de altíssimo nível. O que outros só alcançariam com lâminas de categoria extrema, você executa com uma simples espada comum, adquirida sem qualquer refinamento especial."
    },
    {
      etapa: "ETAPA SEMI FINAL",
      pontos: 150,
      descricao: "A esgrima alcança um nível verdadeiramente absurdo. Com técnicas avançadas e domínio absoluto da lâmina, o usuário é capaz de partir montes ao meio com seus golpes, elevando seus ataques a uma escala devastadora. A capacidade ofensiva e defensiva se torna excepcional. Golpes de energia extremamente poderosos podem ser interceptados e cortados em pleno movimento, transformando o espadachim em uma ameaça constante tanto no ataque quanto na defesa. Cortar rochas imensas deixa de exigir esforço, tornando-se uma ação trivial.",
      passiva: "+15 em Força ou +15 em Agilidade(VOCÊ ESCOLHE)"
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 200,
      descricao: "A habilidade com lâminas atinge um patamar extraordinário, beirando o impossível. Diante de ameaças colossais, como um meteoro em queda, o espadachim é capaz de cortá-lo, desde que utilize técnica extremamente avançada, uma arma de qualidade adequada e força suficiente para sustentar o golpe. Inimigos dotados de resistências absurdas ainda podem ser feridos e cortados por ataques diretos, embora isso exija certo esforço e precisão absoluta. Mesmo quando o corte não atinge diretamente o alvo, as próprias rajadas de vento geradas pela lâmina são capazes de atravessar casas como se fossem nada, evidenciando o nível absurdo de domínio alcançado."
    }
  ]
},

{
  nome: "INTELIGÊNCIA",
  imagem: "imagens/inteligencia.jpg",
  descricao: `O atributo de Inteligência representa a capacidade cognitiva do jogador, incluindo raciocínio lógico, dedução, aprendizado e análise de situações complexas. Quanto maior este atributo, mais rápido o indivíduo consegue compreender técnicas, habilidades, estratégias e padrões, além de antecipar ações de oponentes ou resolver problemas complicados. Inteligência elevada permite ao jogador aprender habilidades apenas observando, criar estratégias detalhadas, identificar fraquezas de inimigos e utilizar seu conhecimento de forma prática em combate ou situações complexas fora de batalha. Também influencia a capacidade de memorização, interpretação e resolução de enigmas ou testes mentais.`,
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste estágio, o jogador já demonstra uma inteligência acima da média, conseguindo compreender técnicas e poderes mais complexos que outras pessoas demorariam bastante para entender.",
      bonus: "+2 no dado de aprendizado de técnicas físicas e energéticas"
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "Aqui, você já se destaca consideravelmente. Habilidades complexas ou difíceis de entender para outras pessoas, como técnicas de manipulação temporal, tornam-se mais fáceis de analisar e compreender. Personagens nesse nível também conseguem identificar armadilhas rapidamente, caso estejam atentos, e têm capacidade de montá-las com eficiência.",
      bonus: "+5 no dado de aprendizado de técnicas físicas e energéticas"
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "Neste estágio, tarefas que levariam minutos para outras pessoas são concluídas em segundos. Sua lógica, dedução e percepção se tornam extremamente avançadas, permitindo, por exemplo, identificar quando está preso em um Genjutsu ou detectar atiradores de elite apenas pelo ângulo de disparo.",
      bonus: "+8 no dado de aprendizado de técnicas físicas e energéticas. Redução pela metade de todos os tempos de espera de aprendizado. Pode, uma única vez, pular o tempo de espera de aprendizado diário.",
      passiva: "Pode escolher entre +10 em Reflexos ou Precisão"
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "Neste estágio, você alcança o nível de gênio. Consegue compreender habilidades e poderes apenas observando uma vez, identificar fraquezas de inimigos sem dificuldade e mapear completamente qualquer local com análise rápida. Sua inteligência permite simular resultados de ações antes de executá-las, baseando-se no conhecimento que possui sobre habilidades, energia e outros fatores. Por exemplo: ao ver uma rajada de energia do oponente, você pode determinar se uma barreira seria eficaz antes de usá-la, contanto que compreenda totalmente as capacidades do inimigo e suas próprias.",
      bonus: "+12 no dado de aprendizado de técnicas físicas e energéticas",
      passiva: "+10 em Reflexos"
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Sua mente atingiu um nível extraordinário. Você consegue dominar um terceiro estilo de luta apenas observando, assim como aprender múltiplas habilidades e técnicas somente assistindo alguém utilizá-las. Sua análise se estende não apenas a técnicas, mas também às capacidades físicas de outras pessoas, embora seja um pouco menos precisa quando elas não estão usando todo seu potencial. Além disso, você pode criar até 3 itens novos baseados em uma área à sua escolha (como medicina, mecânica, tecnologia etc.). Esses itens devem fazer sentido, não podem ser excessivamente poderosos e a quantidade aumenta em 1 a cada 50 pontos adicionais em Inteligência.",
      bonus: "+18 no dado de aprendizado de técnicas físicas e energéticas",
      passiva: "Aprendizagem visual: você pode aprender técnicas, estilos de luta, respirações (exceto do Sol e da Lua), Nen (básico e avançado), Ki, Chakra, Poder Mágico, Kaioken, Hamon, Spin e seus aprimoramentos apenas observando, além de qualquer poder que possa ser ensinado por maestria, desde que cumpra os requisitos"
    },
    {
      etapa: "ETAPA SEMI-FINAL",
      pontos: 150,
      descricao: "Neste estágio, sua inteligência é quase sobrenatural. Você pode criar estratégias complexas em tempo real, antecipar movimentos de oponentes com facilidade e identificar padrões ocultos em qualquer situação. Sua capacidade de aprendizado é tão grande que você pode dominar habilidades avançadas em minutos.",
      bonus: "+25 no dado de aprendizado de técnicas físicas e energéticas",
      passiva: "+15 em Reflexos e +15 em Precisão"
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 200,
      descricao: "Sua mente é uma verdadeira máquina de processamento de informações. Você pode aprender qualquer habilidade ou técnica instantaneamente, independentemente da complexidade. Sua inteligência é tão avançada que você pode criar soluções para problemas que ainda não existem.",
      bonus: "+30 no dado de aprendizado de técnicas físicas e energéticas",
      passiva: "+20 em Reflexos e +20 em Precisão"
    }
  ]
},

{
  nome: "FORÇA",
  imagem: "imagens/forca.jpg",
  descricao: `Este atributo representa exclusivamente a capacidade física bruta do jogador. Ele define o impacto de golpes corporais, a distância que um objeto pode ser arremessado, o peso máximo que pode ser erguido e o nível de dano causado por ataques físicos diretos. Para usuários de armas, também pode influenciar a possibilidade de atravessar ou romper certos alvos, embora esse resultado dependa majoritariamente do atributo de esgrima, e não da força em si.`,
  etapas: [
    {
      etapa: "ETAPA 1",
      pontos: 10,
      descricao: "Neste estágio, o indivíduo já ultrapassa com folga os limites de um ser humano comum. Sua força física é suficiente para colocá-lo acima praticamente de qualquer pessoa normal, tanto em impacto quanto em potência bruta. Um soco ou chute direto é capaz de amassar carros ou caminhões, além de causar rachaduras no chão com relativa facilidade, demonstrando um controle sólido sobre a própria força e um alto poder destrutivo em combates físicos."
    },
    {
      etapa: "ETAPA 2",
      pontos: 30,
      descricao: "Neste patamar, a força física alcança um nível absurdo quando comparada a padrões comuns, sendo suficiente para que, em alguns universos, o indivíduo seja considerado um dos mais fortes — ou até o mais forte entre os existentes. Levantar carros apenas com as mãos torna-se possível, ainda que com certo esforço. Seus golpes não apenas amassam metal: eles deformam superfícies além do formato do punho, podendo inclusive arremessar objetos ou inimigos dependendo de seu tamanho e peso.",
      passiva: "Concede +5 de Resistência"
    },
    {
      etapa: "ETAPA 3",
      pontos: 50,
      descricao: "Neste estágio, a força física já ultrapassou com folga a resistência de diversos materiais sólidos. Metais como ferro ou ouro podem ser destroçados com socos diretos, sem grande dificuldade, embora a espessura e a densidade do material ainda influenciem o esforço necessário. Se antes levantar objetos como um carro exigia concentração e dificuldade, agora isso se torna muito mais trivial. Com foco suficiente, o usuário é capaz até mesmo de arremessar esses objetos contra outras pessoas, utilizando a força bruta de forma ofensiva em larga escala.",
      passiva: "Concede +10 de Resistência"
    },
    {
      etapa: "ETAPA 4",
      pontos: 70,
      descricao: "Neste estágio, a força física atinge um nível avassalador. Levantar um caminhão sem demonstrar esforço torna-se algo natural, e um soco direto em uma estrutura é capaz de fazê-la tremer violentamente, ou até desabar, caso não seja grande o suficiente. O impacto dos golpes é extremamente alto. Um acerto limpo pode nocautear lutadores instantaneamente, no exato momento do contato. Armaduras comuns tornam-se praticamente inúteis, já que a maior parte da força do golpe atravessa a proteção, restando apenas uma pequena mitigação em equipamentos de altíssimo nível. A pressão gerada pelos socos começa a se manifestar no ambiente, criando ventanias à frente do punho, ainda sem aplicação prática, mas já indicando o potencial destrutivo. Um golpe em cheio é capaz de arremessar o alvo a grandes distâncias, causando danos adicionais por colisões sucessivas."
    },
    {
      etapa: "ETAPA 5",
      pontos: 100,
      descricao: "Neste estágio, feitos de grande escala passam a ser plenamente possíveis. Derrubar um prédio com um soco já não é algo fora de alcance, exigindo apenas foco e aplicação correta da força. Um único golpe contra o solo é capaz de criar uma cratera maior que o próprio corpo, abrindo diversas possibilidades de uso: gerar ondas de ar por pura pressão, arremessar placas do chão contra inimigos, ou alterar o terreno de forma ofensiva. Quando aplicado com precisão, um acerto direto pode perfurar alvos de baixa resistência com extrema facilidade.",
      passiva: "Concede +10 de Resistência"
    },
    {
      etapa: "ETAPA 6",
      pontos: 150,
      descricao: "Neste estágio, a força física alcança um estado avançado, onde até movimentos aparentemente simples já provocam impactos ambientais significativos. Cada ação carrega um peso absurdo, refletido diretamente no espaço ao redor. Um soco no ar é capaz de gerar rajadas de vento extremamente poderosas, suficientes para amassar veículos e arremessá-los a grandes distâncias. Quando direcionada ao solo, essa força provoca rachaduras que se estendem por dezenas de metros, alterando drasticamente o terreno com um único golpe."
    },
    {
      etapa: "ETAPA 7",
      pontos: 200,
      descricao: "Neste estágio, a força física atinge um patamar extremo. Um soco despretensioso, mesmo sem grande esforço, já é suficiente para derrubar prédios inteiros, demonstrando o nível absurdo de poder bruto alcançado. As rajadas de vento geradas pelos golpes evoluem drasticamente: o que antes amassava veículos agora é capaz de arremessar casas pelos ares, desde que haja concentração adequada. Até ações simples carregam impacto massivo — um bater de palmas pode ser ouvido a centenas de metros, evidenciando a pressão física envolvida. Mesmo sem qualquer reforço energético adicional, o usuário já é capaz de atingir e socar ataques de energia diretamente, interagindo com eles de forma natural graças à pura força física."
    },
    {
      etapa: "ETAPA SEMI-FINAL",
      pontos: 250,
      descricao: "Neste estágio, a força física alcança um nível assustador. Até mesmo seus passos são suficientes para provocar rachaduras e tremores no solo, afetando a área ao redor de forma constante. Um gesto casual, como um peteleco sem controle total, já é capaz de arremessar inimigos de resistência média por dezenas de metros, causando um impacto superior ao soco de muitos combatentes experientes. As rajadas de vento geradas por seus golpes percorrem grandes distâncias sem perder força, e mesmo não igualando o poder de um acerto direto, deixam rastros visíveis de destruição pelo terreno e por tudo o que atravessam."
    },
    {
      etapa: "ETAPA FINAL",
      pontos: 300,
      descricao: "Neste estágio, a força física atinge um nível absoluto. Mesmo um soco simples, sem qualquer preparo especial, é capaz de abrir um buraco nas nuvens, evidenciando o impacto colossal gerado a cada golpe. As rajadas de ar tornam-se imensas, embora ainda não representem o principal meio ofensivo — afinal, este atributo é voltado ao combate direto. Um acerto frontal, mesmo contra um oponente extremamente resistente, é suficiente para arremessá-lo por centenas de metros, transformando o impacto em uma arma por si só. Até os materiais mais resistentes do mundo falham ao tentar suportar um golpe sério nesse nível. Uma pisada forte contra o solo já é capaz de abrir crateras de grande porte e gerar tremores semelhantes a terremotos em uma ampla área ao redor."
    }
  ]
},

{
    nome: "Precisão",
    imagem: "imagens/precisao.jpg",
    descricao: "O atributo de Precisão (também chamado de Mira) tem a função de mensurar o desempenho do jogador em combates de média e longa distância. Ele influencia diretamente o uso de armas de fogo, arremessos, projéteis energéticos e qualquer ataque que dependa de cálculo de trajetória. Além disso, a Precisão auxilia na detecção de ataques inimigos, leitura de movimentos e previsão de trajetória, tornando o usuário mais eficiente ao antecipar deslocamentos e ações do oponente.",
    etapas: [
        {
            etapa: "ETAPA 1",
            pontos: 10,
            descricao: "Nesse estágio, o usuário já possui uma mira consideravelmente boa. Arremessos ainda não são totalmente precisos, exceto em curtas distâncias. Disparos com armas de fogo costumam atingir o alvo com consistência em distâncias curtas e médias, porém, em longos alcances, a precisão ainda não é totalmente confiável."
        },
        {
            etapa: "ETAPA 2",
            pontos: 30,
            descricao: "Esse estágio só pode ser alcançado por atiradores minimamente especializados. O usuário passa a atingir com maior facilidade alvos em movimento, principalmente aqueles que se deslocam de forma linear. Movimentos irregulares, como zigue-zague, ainda apresentam certa dificuldade. Atingir inimigos a dezenas de metros torna-se algo trivial com armas adequadas. Arremessos também ganham boa eficiência, embora continuem mais limitados em alcance quando comparados a disparos.",
            passiva: "O jogador recebe +5 em Reflexos."
        },
        {
            etapa: "ETAPA 3",
            pontos: 50,
            descricao: "Nesse estágio, o usuário já consegue atingir alvos a mais de 100 metros. Contudo, há facilidade maior apenas se o alvo estiver parado. Atingir inimigos em movimento nessa distância ainda é difícil, a menos que a arma utilizada seja adequada para longo alcance. Em distâncias médias, acertar oponentes em alta velocidade se torna uma tarefa bem mais viável. Mesmo que se movimentem de forma imprevisível, como em zigue-zague, ainda é possível atingi-los, dependendo da arma utilizada, embora com maior grau de dificuldade."
        },
        {
            etapa: "ETAPA 4",
            pontos: 70,
            descricao: "Atingir múltiplos alvos pequenos, como pássaros, a centenas de metros de distância, utilizando uma arma potente, torna-se algo possível. A capacidade de acertar alvos em movimento a longo alcance passa a ser consideravelmente aprimorada, permitindo atingir inimigos em velocidade média mesmo a grandes distâncias com boa precisão. Em distâncias médias, sua eficácia se torna extrema, sendo capaz de acertar objetos muito pequenos — como uma bolinha de gude a mais de 30 metros — sem dificuldade, mesmo com armas de qualidade inferior. Alvos extremamente rápidos deixam de representar um grande desafio para sua mira.",
            passiva: "O jogador recebe +10 em Reflexos, acumulativo com bônus anteriores."
        },
        {
            etapa: "ETAPA 5",
            pontos: 100,
            descricao: "Sua precisão atinge um patamar de quilômetros. Atingir inimigos em movimento torna-se algo extremamente fácil, mesmo que sejam rápidos e ágeis, sofrendo pouca influência da arma utilizada. Em distâncias médias, acertar uma mosca em pleno movimento é tão trivial quanto respirar. Desde que consiga acompanhar a velocidade do alvo, suas chances de acerto são altíssimas, independentemente do tipo de arma ou projétil empregado.",
            passiva: "O jogador recebe +10 em Inteligência e +5 em Reflexos."
        },
        {
            etapa: "ETAPA SEMI-FINAL",
            pontos: 150,
            descricao: "Apenas conhecer a coordenada de um alvo já é suficiente para atingi-lo. Sua área efetiva de combate alcança cerca de 5 quilômetros, variando conforme sua visão e o armamento utilizado. Mesmo um carro esportivo em velocidade máxima, a quilômetros de distância, pode ser atingido caso você concentre sua mira. Em distâncias médias, errar um disparo torna-se algo praticamente impossível, exceto se o oponente realizar uma esquiva precisa após o disparo ser efetuado. Além disso, você é capaz de calcular trajetórias de armas e projéteis que nem está utilizando, garantindo uma percepção extremamente elevada contra ataques à distância.",
            passiva: "O jogador recebe +10 em Reflexos, acumulativo com bônus anteriores."
        },
        {
            etapa: "ETAPA FINAL",
            pontos: 200,
            descricao: "Este é o último estágio possível para o atributo de Precisão. Sua mira alcança um nível completamente sobre-humano, permitindo acertar alvos a mais de 15 quilômetros de distância com extrema confiabilidade, inclusive objetos milimétricos. Mesmo em longas distâncias, você é capaz de atingir uma flecha em pleno trajeto, calculando com exatidão sua velocidade, ângulo e ponto futuro. Em distâncias médias, praticamente não existe nada que você não consiga acertar, independentemente de movimento, tamanho ou complexidade do alvo. Sua percepção balística e intuitiva é tão refinada que você sempre sabe onde um corpo em movimento estará no exato momento em que decidir atacar, baseando-se apenas em cálculos mentais, leitura de padrões e pura intuição.",
            passiva: "O jogador recebe +10 em Reflexos, acumulativo com todos os bônus anteriores."
        }
    ]
},

{
    nome: "Agilidade",
    imagem: "imagens/agilidade.jpg",
    descricao: "Este atributo representa o quão bem um indivíduo controla o próprio corpo em movimentos complexos, avaliando sua maestria, leveza, destreza e precisão. A Agilidade influencia diretamente ações que exigem coordenação total, como manter equilíbrio em superfícies estreitas, escalar e se agarrar a pontos elevados, desviar de múltiplos ataques ou executar movimentos fluidos com eficiência. Quanto maior a Agilidade, mais naturais e precisas se tornam essas ações, permitindo respostas rápidas, melhor controle corporal e execução refinada até mesmo em situações caóticas ou de alta pressão.",
    etapas: [
        {
            etapa: "ETAPA 1",
            pontos: 10,
            descricao: "Neste estágio, o usuário já demonstra maior destreza corporal em comparação à maioria das pessoas. Movimentos das mãos e coordenação motora tornam-se mais precisos, permitindo agarrar objetos pequenos em pleno ar. Além disso, é possível desviar de socos e golpes de espadas que seriam impossíveis de evitar para indivíduos comuns, mostrando reflexos e controle corporal acima do normal."
        },
        {
            etapa: "ETAPA 2",
            pontos: 30,
            descricao: "Neste estágio, a agilidade do jogador já é consideravelmente elevada. Movimentos suaves e precisos permitem esquivar-se de ataques rápidos, como flechas, exigindo ainda um nível mínimo de reflexo e percepção. Com atenção adequada, até projéteis de alta velocidade, como balas, podem ser desviados com relativa facilidade, destacando seu controle corporal avançado.",
            passiva: "Você também ganha +5 de Velocidade."
        },
        {
            etapa: "ETAPA 3",
            pontos: 50,
            descricao: "Neste estágio, os movimentos tornam-se extremamente rápidos, executados em questão de milissegundos, superando em muito as capacidades humanas. O usuário é capaz de realizar dezenas de socos em poucos segundos ou executar várias cambalhotas em pouquíssimo tempo, demonstrando controle corporal e velocidade de reação excepcionais."
        },
        {
            etapa: "ETAPA 4",
            pontos: 70,
            descricao: "Neste estágio, esquivar-se de disparos de armas de fogo torna-se algo natural, embora ainda exija atenção e percepção para reagir corretamente. Seus movimentos passam a confundir a visão de observadores, tornando extremamente difícil para outros acompanharem sua posição ou preverem suas ações."
        },
        {
            etapa: "ETAPA 5",
            pontos: 100,
            descricao: "Neste nível, seus movimentos tornam-se rápidos demais para serem percebidos pelo olho humano comum. É possível desferir múltiplos golpes com velocidade e precisão que passam despercebidos em detalhes por observadores normais. Além disso, sua habilidade de confundir a visão de oponentes se torna ainda mais eficaz, dificultando qualquer tentativa de reação direta.",
            passiva: "Você também ganha +10 de Velocidade, acumulativo com os buffs das passivas dos estágios anteriores."
        },
        {
            etapa: "ETAPA 6",
            pontos: 150,
            descricao: "Neste estágio, até disparos de armas modernas e de alta qualidade não representam grande desafio, desde que seus reflexos permitam reagir a tempo. Em curtas distâncias, você é capaz de feitos que parecem impossíveis, como desferir um soco em um oponente sem que sua mão aparente se mover, do ponto de vista de alguém sem reflexos apurados.",
            passiva: "+10 em Reflexos."
        },
        {
            etapa: "ETAPA 7",
            pontos: 200,
            descricao: "Neste estágio, sua agilidade e destreza atingem proporções inimagináveis. Movimentos e combates se tornam tão rápidos que observadores comuns mal conseguem acompanhar o que está acontecendo. Apenas indivíduos com reflexos extraordinários conseguem acompanhar suas ações com precisão, tornando seus deslocamentos e ataques quase impossíveis de prever."
        },
        {
            etapa: "ETAPA SEMI-FINAL",
            pontos: 250,
            descricao: "Neste estágio, um simples piscar de olhos pode ser suficiente para que adversários sem reflexos avançados sejam atingidos. Pequenas falhas de concentração se tornam brechas imediatas para seus golpes, muitas vezes sem que o oponente perceba. Além disso, a força de seus ataques é intensificada pela velocidade com que são executados, aumentando significativamente o impacto de cada golpe.",
            passiva: "Ao realizar golpes, você ganha +15 em Força."
        },
        {
            etapa: "ETAPA FINAL",
            pontos: 300,
            descricao: "Neste estágio, movimentos complexos realizados “parado” tornam-se fáceis para você, mesmo sob a perspectiva de alguém sem reflexos avançados. Com velocidade extrema, você pode aparentar estar em vários lugares ao mesmo tempo, confundindo completamente aqueles que não conseguem acompanhar seus deslocamentos e dificultando qualquer reação adequada.",
            passiva: "+10 em Velocidade."
        }
    ]
},

{
    nome: "Velocidade",
    imagem: "imagens/velocidade.jpg",
    descricao: "Este atributo representa a capacidade de deslocamento do jogador, indicando o quão rápido ele consegue se mover de um ponto a outro. As descrições dos estágios geralmente consideram o personagem em sua velocidade máxima, porém alcançá-la exige um tempo mínimo de aceleração. Quanto maior o valor de Velocidade, maior é a facilidade em atingir e manter esse pico. Ainda assim, outros atributos influenciam diretamente esse processo: Agilidade tem papel principal em movimentos contínuos e situações comuns, enquanto Força interfere nos impulsos diretos, como arrancadas, saltos e mudanças bruscas de direção.",
    etapas: [
        {
            etapa: "ETAPA 1",
            pontos: 10,
            descricao: "Neste estágio, a velocidade ainda não ultrapassa de forma extrema os limites humanos, porém já supera com folga atletas altamente treinados. Em velocidade máxima, o personagem é capaz de competir diretamente com cavalos em corrida, demonstrando um deslocamento muito acima do comum, útil em situações que exigem perseguição ou deslocamento rápido em campo aberto."
        },
        {
            etapa: "ETAPA 2",
            pontos: 30,
            descricao: "Neste estágio, sua velocidade já é vista como uma verdadeira anomalia para qualquer pessoa comum. Cavalos, que antes competiam de igual para igual, passam a ficar para trás com extrema facilidade assim que você acelera. Em meio a multidões, seu deslocamento é tão rápido que civis enxergam apenas um vulto atravessando o espaço. A partir desse ponto, sua velocidade começa a rivalizar diretamente com tecnologias humanas de transporte e reação, superando limites considerados naturais."
        },
        {
            etapa: "ETAPA 3",
            pontos: 50,
            descricao: "Neste estágio, a velocidade já supera a de carros em máxima aceleração. Em impulsos mais intensos, pessoas comuns são incapazes de acompanhar seus movimentos sequer com os olhos. Reduzir a distância até um inimigo leva apenas instantes, mesmo partindo de um espaço considerável. A partir daqui, reflexos minimamente elevados tornam-se necessários para reagir adequadamente aos seus deslocamentos.",
            passiva: "Você também ganha um aumento de +5 em Agilidade."
        },
        {
            etapa: "ETAPA 4",
            pontos: 70,
            descricao: "A partir deste nível, praticamente nenhum veículo moderno consegue competir com seu deslocamento. Em alta velocidade, você desaparece do campo de visão antes mesmo que um carro consiga se aproximar. Se antes civis ainda percebiam um vulto em movimento, agora eles sequer conseguem enxergar sua passagem, dando a impressão de que você simplesmente desaparece por instantes enquanto se move."
        },
        {
            etapa: "ETAPA 5",
            pontos: 100,
            descricao: "Neste estágio, a própria velocidade, mesmo sem apoio direto de força física, já é suficiente para atravessar paredes, destruindo-as com facilidade. O deslocamento gera explosões de ar visíveis, evidenciando um nível extremamente elevado de movimentação. Em poucos segundos, você percorre distâncias que pessoas atléticas ou quase sobre-humanas levariam vários minutos para completar. Mesmo indivíduos com reflexos avançados precisam manter atenção total, já que seus movimentos podem causar grandes estragos em um intervalo mínimo de tempo.",
            passiva: "Você também ganha um aumento de +10 em Agilidade, acumulativo com o aumento anterior."
        },
        {
            etapa: "ETAPA 6",
            pontos: 150,
            descricao: "Neste estágio, correr sobre a água ou escalar paredes utilizando apenas a velocidade torna-se algo trivial, não exigindo esforço real. Mesmo indivíduos com reflexos elevados podem perder completamente sua movimentação se vacilarem por um instante, dando a impressão de que você se teletransportou. Ainda que possua pouca força física, golpes impulsionados por sua velocidade são capazes de causar danos significativos a oponentes resistentes, especialmente após percorrer grandes distâncias. Disputar corrida com flechas deixa de ser um desafio, fazendo projéteis parecerem extremamente lentos diante de você.",
            passiva: "Você também ganha um aumento de +10 em Agilidade."
        },
        {
            etapa: "ETAPA 7",
            pontos: 200,
            descricao: "Neste estágio, ao se impulsionar em velocidade máxima, atravessar um oponente com resistência mínima deixa de ser algo absurdo. Projéteis como flechas e até aeronaves passam a parecer em câmera lenta quando comparados ao seu deslocamento. Mesmo adversários com reflexos extremamente elevados podem se confundir, enxergando múltiplas pós-imagens conforme você se move. Um simples piscar de olhos é suficiente para você se reposicionar e desaparecer do campo de visão inimigo. Percorrer cidades inteiras em pouco tempo torna-se algo trivial, e nem mesmo é necessário atingir sua velocidade máxima para surgir e reaparecer quase instantaneamente, tornando seus limites difíceis de mensurar.",
            passiva: "Você também ganha um aumento de +10 em Agilidade."
        },
        {
            etapa: "ETAPA SEMI-FINAL",
            pontos: 250,
            descricao: "Neste estágio, sua movimentação se assemelha a um disparo ou até a um teletransporte, dependendo do ponto de vista. Mesmo adversários com reflexos extremamente elevados têm dificuldade em acompanhar seus deslocamentos. Em certas situações, você consegue se reposicionar antes mesmo que inimigos muito ágeis iniciem um movimento. Grandes distâncias tornam-se equivalentes a um simples passo, enquanto deslocamentos curtos praticamente deixam de existir. Poucas tecnologias servem como comparação real para sua velocidade, embora aeronaves militares modernas ainda possam oferecer algum desafio. Nesse nível, você se torna uma verdadeira bala humana, capaz de atravessar barreiras poderosas apenas com a força da aceleração, desde que possua resistência suficiente para suportar o impacto."
        },
        {
            etapa: "ETAPA FINAL",
            pontos: 300,
            descricao: "Neste estágio, sua velocidade ultrapassa até o próprio som. Em aceleração máxima, você é capaz de superar disparos de rifles de precisão extremamente potentes mesmo quando já estão em pleno movimento. Acompanhar seus deslocamentos sem técnicas sensoriais, ainda que possuindo reflexos muito elevados, torna-se praticamente impossível e extremamente arriscado. A única chance real de reação é agir antes que você comece a se mover, pois no instante em que sua aceleração se inicia, o nível do combate muda completamente. Sua movimentação permite avançar até o oponente, atingi-lo e retornar à posição original antes mesmo que percebam que você se moveu, encerrando confrontos em um único e breve instante."
        }
    ]
}
];
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("status-container");
    const modal = document.getElementById("status-modal");
    const modalBody = document.getElementById("modal-body");
    const closeModal = document.getElementById("close-modal");
    const backBtn = document.getElementById("back-btn");

    statusList.forEach(status => {
        const card = document.createElement("div");
        card.classList.add("status-card");

        // Imagem do status
        const img = document.createElement("img");
        img.src = status.imagem; 
        card.appendChild(img);

        // Nome do status
        const title = document.createElement("h3");
        title.textContent = status.nome;
        card.appendChild(title);

        // Ao clicar, abrir modal
        card.addEventListener("click", () => {
            modalBody.innerHTML = ""; // limpa modal

            // Adiciona imagem e descrição no modal
            const modalImg = document.createElement("img");
            modalImg.src = status.imagem;
            modalBody.appendChild(modalImg);

            const desc = document.createElement("p");
            desc.textContent = status.descricao;
            modalBody.appendChild(desc);

status.etapas.forEach(etapa => {
    const etapaDiv = document.createElement("div");
    etapaDiv.classList.add("etapa");

    const etapaTitle = document.createElement("h4");
    etapaTitle.textContent = `${etapa.etapa} (${etapa.pontos} PONTOS)`;

    const etapaText = document.createElement("p");
    etapaText.textContent = etapa.descricao;

    etapaDiv.appendChild(etapaTitle);
    etapaDiv.appendChild(etapaText);

    // 👉 PASSIVA (SE EXISTIR)
    if (etapa.passiva) {
        const passiva = document.createElement("p");
        passiva.classList.add("passiva");
        passiva.textContent = `🔷 Passiva: ${etapa.passiva}`;
        etapaDiv.appendChild(passiva);
    }
    
    etapa.bonus && etapaDiv.insertAdjacentHTML("beforeend", `<p class="bonus">🔷 Bônus: ${etapa.bonus}</p>`);
    

    modalBody.appendChild(etapaDiv);
});
            
            // Adicionar botão de voltar no modal
const backBtn = document.createElement("div");
backBtn.classList.add("back-btn");
backBtn.textContent = "Voltar";
backBtn.addEventListener("click", () => {
    modal.style.display = "none";
});
modalBody.appendChild(backBtn);

            modal.style.display = "block"; // mostra modal
        });

        container.appendChild(card);
    });

    // Fechar modal
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Botão de voltar
    backBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Fechar modal clicando fora
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});
/* Esta lista é a única autoridade para os endereços. O navegador guarda lembranças, nunca rotas. */
(() => {
  'use strict'
  if (typeof document === 'undefined') return
  const obras = new Map(Object.entries({"semente-primeiro-pedido":["A primeira coisa que pediu à Morte","Kaṭha Upaniṣad · I.1, 1–4 e 9–11","leituras/nachiketa-o-primeiro-pedido/"],"semente-cheiro":["O que ficou no pano","Khemaka e os anciãos · discurso budista SN 22.89","leituras/khemaka-o-cheiro-do-pano/"],"semente-joaozinho":["Com quem ficou sozinho","Machado de Assis · O espelho","leituras/machado-de-assis-o-espelho/"],"voz-cha":["Quem começa a beber","Memórias do subsolo · segunda parte, IX","leituras/dostoievski-o-cha-de-liza/"],"l01-corrente":["A mesma corrente","Sêneca · Cartas a Lucílio, V","leituras/seneca-a-mesma-corrente/"],"l01-folhas":["Um graveto cai","Medo e terror · discurso budista MN 4","leituras/buda-um-graveto-cai/"],"l01-musica":["Pobre velha música!","Fernando Pessoa · revista Athena, 1924","leituras/fernando-pessoa-pobre-velha-musica/"],"l02-raia":["A raia elétrica","Platão · Mênon, 80a–e","leituras/platao-menon-raia-eletrica/"],"l02-peras":["Sozinho, eu não faria","Agostinho · Confissões, livro II","leituras/agostinho-as-peras/"],"l02-priamo":["O pai de Aquiles","Homero · Ilíada, canto XXIV","leituras/homero-priamo-e-aquiles/"],"l03-musico":["Um homem na plateia","Epicteto · Discursos, II, 13","leituras/epicteto-o-musico/"],"l03-iona":["O fôlego nas mãos","Anton Tchékhov · Angústia, 1886","leituras/tchekhov-angustia/"],"l03-vinha":["Depois das uvas","Marco Aurélio · Meditações, V, 6","leituras/marco-aurelio-a-videira/"],"l04-pena":["Doze horas mais cedo","Jane Austen · Persuasão · XXIII","leituras/jane-austen-persuasao/"],"l04-chuva":["Uma hora em Walden","Henry David Thoreau · Walden · Solidão","leituras/thoreau-solidao-em-walden/"],"l04-riso":["Do que se pode rir","Aristóteles · Retórica · II, 2","leituras/aristoteles-riso-e-raiva/"],"l05-cartao":["O céu mais azul","W. E. B. Du Bois · As almas do povo negro · I","leituras/du-bois-dupla-consciencia/"],"l05-tear":["De que cor era?","Hans Christian Andersen · A roupa nova do imperador","leituras/andersen-a-roupa-nova-do-imperador/"],"l05-tiro":["Até Tiro","Michel de Montaigne · Ensaios · Do medo","leituras/montaigne-do-medo/"],"l06-casa":["A casa do Engenho Novo","Machado de Assis · Dom Casmurro · II","leituras/machado-de-assis-dom-casmurro/"],"l06-olhar":["Quando os olhos se encontram","Tradição budista · Diálogo com Caṅkī · MN 95","leituras/buda-o-jovem-e-os-hinos/"],"l06-orvalho":["Orvalho","Kobayashi Issa · Oraga haru · 1819","leituras/issa-mundo-de-orvalho/"],"l07-gavetas":["Uma gaveta para cada mês","Emily Dickinson · If you were coming in the fall","leituras/emily-dickinson-a-espera/"],"l07-joelhos":["O que os joelhos dizem","William Shakespeare · Hamlet · ato III, cena 3","leituras/shakespeare-hamlet-oracao-de-claudio/"],"l07-telhados":["Chora no meu coração","Paul Verlaine · Romances sans paroles · Ariettes oubliées, III","leituras/verlaine-chora-no-meu-coracao/"],"l08-cordas":["O assento no chão","Rabindranath Tagore · Gitanjali · 13","leituras/tagore-gitanjali-cancao/"],"l08-pegada":["O tamanho do pé","Daniel Defoe · Robinson Crusoé · capítulo XI","leituras/robinson-crusoe-a-pegada/"],"l08-labao":["Os outros sete anos","Luís de Camões · Sete anos de pastor Jacob servia","leituras/camoes-sete-anos-de-pastor/"],"l09-geada":["Luz no chão","Li Bai · 靜夜思 · Pensamento numa noite quieta","leituras/li-bai-noite-quieta/"],"l09-carvalho":["Um ramo no quarto","Walt Whitman · Folhas de relva · Calamus","leituras/whitman-o-carvalho/"],"l09-carta":["Na segunda leitura","Jane Austen · Orgulho e preconceito · capítulo 36","leituras/jane-austen-orgulho-e-preconceito/"],"l10-bacia":["Dois barbeiros e uma bacia","Miguel de Cervantes · Dom Quixote · primeira parte, XLIV e XLV","leituras/dom-quixote-a-bacia/"],"l10-marfim":["Giz e marfim","Charlotte Brontë · Jane Eyre · capítulo 16","leituras/jane-eyre-dois-retratos/"],"l10-visita":["De quem é a comida?","Tradição budista · Saṃyutta Nikāya · SN 7.2","leituras/buda-insulto-e-recusa/"],"l11-sete":["Somos sete","William Wordsworth · We Are Seven · Baladas líricas","leituras/wordsworth-somos-sete/"],"l11-carroca":["O caminho mais curto","Machado de Assis · A cartomante · Várias histórias","leituras/machado-de-assis-a-cartomante/"],"l11-tanques":["A parte que me coube","Eclesiastes · Capítulo 2 · os trabalhos de Qohelet","leituras/eclesiastes-o-trabalho/"],"l12-amendoa":["Domingos de amêndoa","Katherine Mansfield · Miss Brill · A festa no jardim e outros contos","leituras/katherine-mansfield-miss-brill/"],"l12-fita":["Uma fita cor-de-rosa e prata","Jean-Jacques Rousseau · Confissões · livro II","leituras/rousseau-a-fita/"],"l12-metal":["O trabalho do ferreiro","Platão · O banquete · Aristófanes e Diotima","leituras/platao-o-banquete-as-metades/"],"l13-penumbra":["A vizinha da sombra","Zhuangzi · Capítulo 2 · 齊物論","leituras/zhuangzi-sombra-e-penumbra/"],"l13-peixinhos":["Um balde de peixinhos","Irmãos Grimm · O rapaz que saiu para aprender a arrepiar-se","leituras/grimm-o-rapaz-que-queria-sentir-medo/"],"l13-botao":["O primeiro botão","Marcel Proust · Sodoma e Gomorra · As intermitências do coração","leituras/proust-a-botina/"],"l14-lenha":["A lenha de amanhã","Mary Shelley · Frankenstein · capítulo 12","leituras/mary-shelley-frankenstein/"],"l14-cancao":["Como se chama o nome?","Lewis Carroll · Através do espelho · capítulo VIII","leituras/lewis-carroll-a-cancao-do-cavaleiro/"],"l14-assobio":["Dois assobios na Rua do Aterrado","Machado de Assis · Um homem célebre · Várias histórias","leituras/machado-de-assis-um-homem-celebre/"],"l15-pomar":["A árvore venenosa","William Blake · A Poison Tree · Canções de experiência","leituras/william-blake-a-arvore-venenosa/"],"l15-flores":["A terra que nos viu passar","Machado de Assis · A Carolina · Relíquias de casa velha","leituras/machado-de-assis-a-carolina/"],"l15-dorothea":["O que mais poderia ter feito?","George Eliot · Middlemarch · Finale","leituras/george-eliot-middlemarch/"],"l16-amanha":["A pessoa que serei","Tradição budista · Majjhima Nikāya · MN 131","leituras/buda-uma-noite-bem-vivida/"],"l16-passo":["O passo dela","William Shakespeare · Soneto 130","leituras/shakespeare-soneto-130/"],"l16-muda":["Na próxima troca de cavalos","Charles Dickens · Grandes esperanças · capítulo 19","leituras/dickens-grandes-esperancas/"],"l17-espelho":["Quando o gesto já acabou","Tradição budista · Conversa com Rāhula · MN 61","leituras/buda-o-espelho-de-rahula/"],"l17-aves":["As aves daqui","Gonçalves Dias · Canção do exílio · Primeiros cantos","leituras/goncalves-dias-cancao-do-exilio/"],"l17-retrato":["Um retrato que precisa de hora","Michel de Montaigne · Ensaios · III, 2, Do arrependimento","leituras/montaigne-pinto-a-passagem/"],"l18-porteiro":["O banco ao lado da porta","Franz Kafka · Diante da lei","leituras/kafka-diante-da-lei/"],"l18-letras":["Passar da primeira à terceira pessoa","Nikolai Gógol · O capote","leituras/gogol-o-capote/"],"l18-jangada":["Duas maneiras de segurar","Tradição budista · Majjhima Nikāya · MN 22","leituras/buda-a-jangada/"],"l19-soleira":["O imperador no capacho","Emily Dickinson · The soul selects her own society","leituras/emily-dickinson-a-alma-escolhe/"],"l19-roupas":["As roupas de Artur","William Shakespeare · Rei João · ato III, cena 4","leituras/shakespeare-rei-joao-constanca/"],"l19-tenda":["Quem está à mesa","Homero · Ilíada · canto IX","leituras/homero-ajax-e-aquiles/"],"l20-recado":["A viagem do bilhete","Marcel Proust · No caminho de Swann · Combray","leituras/proust-o-beijo-de-boa-noite/"],"l20-moeda":["Um pé sobre quarenta soldos","Victor Hugo · Os miseráveis · Petit-Gervais","leituras/victor-hugo-jean-valjean-e-a-moeda/"],"l20-canteiros":["Os canteiros do eremita","Liev Tolstói · Três perguntas","leituras/tolstoi-tres-perguntas/"],"l21-relogio":["A hora, cem vezes por dia","O. Henry · O presente dos magos","leituras/o-henry-o-presente-dos-magos/"],"l21-marfim":["A superfície do lago","Florbela Espanca · Lágrimas ocultas · Livro de mágoas","leituras/florbela-espanca-lagrimas-ocultas/"],"l21-prata":["O papel de prata","Álvaro de Campos · Fernando Pessoa · Tabacaria","leituras/alvaro-de-campos-tabacaria/"],"l22-escada":["Meio minuto na escada","Jane Austen · Razão e sensibilidade · capítulo 26","leituras/jane-austen-razao-e-sensibilidade/"],"l22-testamento":["Os juros da consciência","Machado de Assis · O enfermeiro · Várias histórias","leituras/machado-de-assis-o-enfermeiro/"],"l22-grampo":["O peso de um grampo","Du Fu · 春望 · Vista na primavera","leituras/du-fu-vista-na-primavera/"],"sonho":["O sonho da borboleta","Zhuangzi · Capítulo II","#sonho"],"canto":["Oito sílabas","Agostinho · Confissões","#canto"],"caverna":["A caverna de Platão","Platão · A República","#caverna"],"aquilo":["Eu Sou Aquilo","Nisargadatta Maharaj · Diálogos 1 e 37","#aquilo"],"bonde":["O passageiro","Franz Kafka · Contemplação","#bonde"],"louvor":["A senhora de pouca fé","Fiódor Dostoiévski · Os irmãos Karamázov","#louvor"],"ensaio":["Quem está olhando?","Jiddu Krishnamurti · Saanen, 1968","#ensaio"],"olhos":["Os olhos de Starbuck","Herman Melville · Moby-Dick","#olhos"],"pregao":["Um doce ausente","Machado de Assis · Dom Casmurro","#pregao"],"oceano":["O oceano de ouvido","Agostinho · Confissões","#oceano"],"macbeth":["Um pouco de água","William Shakespeare · Macbeth","#macbeth"],"fio":["O fio vermelho","Entre Sábios · Baudelaire e Zhuangzi","#fio"],"patinho":["O patinho feio","Reconto de Hans Christian Andersen","#patinho"],"serpente":["A parte da serpente","Reconto de uma história da Geórgia","#serpente"],"amigos":["O lugar do outro","Ramakrishna · Parábola bengali","#amigos"],"aurora":["Debaixo da aurora","Friedrich Nietzsche · Aurora","#aurora"],"carta":["Quase uma semana","George Eliot · Carta de 25 de julho de 1871","encontro/#carta"],"escavacao":["O homem que cava","Friedrich Nietzsche · Aurora","encontro/#escavacao"],"mallika":["A pergunta de Mallikā","Udāna 5.1 · O rei","encontro/#mallika"],"cavalo":["A parte de trás do cavalo","Entre Sábios · Conto de carnaval","cavalo/"],"mares":["O maestro das marés","Entre Sábios · Conto musical","mares/"],"circo":["Circo do Avesso","Entre Sábios · Três números e um segredo","circo/"],"tale:flecha-envenenada":["A Flecha Envenenada","Adaptação editorial do Cūḷamāluṅkya Sutta (MN 63)","contos/flecha-envenenada/","As perguntas do ferido não são inúteis; apenas não têm a mesma urgência da flecha. O conto põe lado a lado duas necessidades legítimas — compreender o ataque e preservar a vida — e mostra o perigo de tratá-las como se devessem ser satisfeitas na ordem errada."],"tale:mito-da-caverna":["O Mito da Caverna","Adaptação editorial de Platão, A República, livro VII","contos/mito-da-caverna/","Um homem volta a se sentar entre os companheiros. Como explicar que agora enxergue tão mal?"],"tale:mito-de-narciso":["O Mito de Narciso","Adaptação editorial de Ovídio, Metamorfoses, livro III","contos/mito-de-narciso/","O reflexo oferece a Narciso uma presença sem alteridade: acompanha cada gesto, nunca discorda e nunca chega de fato. Eco, ao contrário, deseja encontrá-lo, mas sua voz depende das palavras dele. Entre os dois, o mito aproxima formas diferentes de uma relação que não consegue acontecer."],"tale:agricultor-e-o-cavalo":["O Agricultor e o Cavalo","Adaptação editorial do Huainanzi, capítulo 18 (塞翁失馬)","contos/agricultor-e-o-cavalo/","A resposta do agricultor não transforma dor em bênção nem perigo em promessa. Ela apenas recusa um veredito antes que as consequências tenham terminado de se formar. Enquanto os vizinhos nomeiam cada mudança, ele atende ao que está diante dele: a cerca, o ferimento, a comida, a noite."],"tale:dois-monges-e-a-mulher":["Os Dois Monges e a Mulher","Adaptação editorial de “Muddy Road”, história associada a Tanzan e Ekido","contos/dois-monges-e-a-mulher/","Tanzan responde à dificuldade que encontra; Ekido permanece fiel à regra, mas transforma a espera por uma explicação em acusação. O conto não resolve de forma abstrata a tensão entre disciplina e compaixão. Deixa que os dois modos de agir caminhem lado a lado até o portão."],"tale:caixa-de-pandora":["A Caixa de Pandora","Adaptação editorial de Hesíodo, Os Trabalhos e os Dias, vv. 90–105","contos/caixa-de-pandora/","A força do mito está na ambiguidade do que permanece. O sofrimento não é desfeito, e a esperança tampouco é apresentada como solução pronta. Entre o que escapou e o que ficou, o jarro recusa uma leitura simples da condição humana."],"tale:sonho-da-borboleta":["O Sonho da Borboleta","Adaptação editorial de Zhuangzi, capítulo 2 (齐物论)","contos/sonho-da-borboleta/","A brevidade do sonho é parte de sua força. Ele não prova que a identidade seja ilusória; interrompe a pressa de tratá-la como uma coisa imóvel e inteiramente dominada pelo pensamento."],"tale:nachiketa-e-yama":["Nachiketa e Yama","Adaptação editorial da Kaṭha Upaniṣad, 1.1–1.2","contos/nachiketa-e-yama/","Yama oferece a Nachiketa tudo o que poderia fazer a terceira pergunta desaparecer sem respondê-la. A escolha do jovem não opõe prazer e virtude de maneira simples; distingue o que passa depressa daquilo que pode orientar uma vida submetida ao tempo."],"tale:patinho-feio":["O Patinho Feio","Adaptação editorial de Hans Christian Andersen, O Patinho Feio (1843)","contos/patinho-feio/","O desfecho não torna necessária a crueldade sofrida, nem prova que toda exclusão esconda uma identidade excepcional. Ele altera o peso do julgamento inicial: o quintal chamou de defeito aquilo que só sabia medir por semelhança."],"tale:davi-e-golias":["Davi e Golias","Adaptação editorial de 1 Samuel 17","contos/davi-e-golias/","A cena desloca a medida do confronto. Davi não vence por se tornar parecido com Golias; entra no vale com os instrumentos que conhece e recusa uma proteção que o impede de se mover."],"tale:anel-de-giges":["O Anel de Giges","Adaptação editorial de Platão, A República, livro II, 359b–360b","contos/anel-de-giges/","Glauco apresenta o anel como um teste contra a ideia de que a justiça seja desejada por si mesma. A invisibilidade não prova automaticamente que todo ser humano agiria como Giges; ela retira reputação e punição da cena para tornar visível o que sustentava cada escolha."],"tale:mito-de-er":["O Mito de Er","Adaptação editorial de Platão, A República, livro X, 614b–621d","contos/mito-de-er/","O sorteio define a ordem, não a vida escolhida. Platão combina acaso, responsabilidade e formação: a liberdade existe, mas pode ser mal usada por uma alma que não aprendeu a examinar o brilho de cada destino."],"tale:sisifo":["Sísifo","Adaptação editorial do mito grego de Sísifo, com referência a Albert Camus, O Mito de Sísifo","contos/sisifo/","O mito oferece a punição; Camus concentra sua leitura na descida, quando Sísifo conhece por inteiro a repetição que o espera. A interpretação não torna o castigo bom nem a pedra desejável. Pergunta o que a consciência modifica quando não consegue modificar a tarefa."],"tale:icaro":["Ícaro","Adaptação editorial de Ovídio, Metamorfoses, livro VIII","contos/icaro/","As asas são ao mesmo tempo solução e fragilidade. Dédalo não aconselha imobilidade: pede uma rota entre o mar e o sol. A tragédia nasce dentro de uma fuga bem-sucedida, quando a experiência do voo deixa de conservar memória dos materiais que a tornam possível."],"tale:prometeu":["Prometeu","Adaptação editorial de Hesíodo, Teogonia e Os Trabalhos e os Dias","contos/prometeu/","As fontes antigas não apresentam apenas uma celebração do conhecimento. O fogo roubado pertence a uma disputa entre Prometeu e Zeus e vem acompanhado por punições dirigidas ao titã e aos humanos. Dádiva, transgressão e poder permanecem entrelaçados."],"tale:navio-de-teseu":["O Navio de Teseu","Adaptação editorial de Plutarco, Vida de Teseu, 23, com a variante de Thomas Hobbes, De Corpore, 11.7","contos/navio-de-teseu/","As duas embarcações concentram critérios diferentes de identidade. Uma conserva a continuidade do nome, do lugar e do cuidado; a outra reúne a matéria antiga. O paradoxo permanece porque cada resposta protege algo que parece essencial e abandona outra parte da história."],"tale:xicara-de-cha":["A Xícara de Chá","Adaptação editorial de história zen de circulação moderna, associada a Nan-in","contos/xicara-de-cha/","A demonstração não condena conhecimento. Ela expõe uma forma de escuta na qual cada palavra nova é imediatamente usada para confirmar o que já estava decidido. A xícara torna concreto o limite de uma conversa sem espaço para surpresa."],"tale:barco-vazio":["O Barco Vazio","Adaptação editorial de Zhuangzi, capítulo 20, “A árvore na montanha”","contos/barco-vazio/","A imagem desloca a atenção do culpado para a presença do eu que se sente atingido. O vazio não apaga o choque nem oferece regra para toda injustiça; mostra como a mesma colisão adquire outra intensidade quando se torna afronta pessoal."],"tale:kisa-gotami":["A Mostarda de Kisa Gotami","Adaptação editorial da tradição comentarial theravāda sobre Kisā Gotamī","contos/kisa-gotami/","A condição ligada à mostarda transforma uma busca por remédio em encontro com outras casas. A compreensão não chega como argumento capaz de resolver o luto, mas como conhecimento adquirido de porta em porta: nenhuma família está fora da perda."],"tale:arvore-inutil":["A Árvore Inútil","Adaptação editorial de motivos da “árvore inútil” em Zhuangzi, capítulos 1 e 4","contos/arvore-inutil/","Esta adaptação reúne imagens próximas de Zhuangzi: a árvore que o carpinteiro descarta e a madeira tortuosa que não se presta aos usos comuns. A inutilidade não vira uma essência superior; é uma relação entre a forma da árvore e os projetos de quem pretende cortá-la."],"tale:carruagem-da-mente":["A Carruagem da Mente","Adaptação editorial da Kaṭha Upaniṣad, 1.3.3–9","contos/carruagem-da-mente/","A imagem distribui a direção entre funções diferentes. A mente não é o condutor nem os cavalos são emoções em geral: no texto, ela liga o discernimento aos sentidos. Confundir as partes simplifica uma metáfora construída justamente sobre coordenação."],"tale:filho-prodigo":["O Filho Pródigo","Adaptação editorial do Evangelho de Lucas 15:11–32","contos/filho-prodigo/","A história contém dois movimentos do pai para fora de casa: ele corre ao encontro de quem retorna e vai procurar quem se recusa a entrar. O acolhimento do filho mais novo não resolve a comparação do mais velho; abre um segundo conflito que o texto deixa sem resposta."],"tale:bom-samaritano":["O Bom Samaritano","Adaptação editorial do Evangelho de Lucas 10:25–37","contos/bom-samaritano/","A pergunta inicial procura delimitar quem conta como próximo. A parábola responde mudando o verbo: o samaritano não é identificado previamente como membro do grupo certo; torna-se próximo por uma sequência concreta de aproximação, cuidado e compromisso."],"tale:os-talentos":["Os Talentos","Adaptação editorial do Evangelho de Mateus 25:14–30","contos/os-talentos/","No texto, talento é uma grande soma de dinheiro, não uma habilidade pessoal. A leitura moderna sobre capacidades é uma interpretação posterior. No centro da parábola estão confiança, risco, medo e prestação de contas sob a autoridade de um senhor descrito como severo."],"tale:elefante-no-escuro":["O Elefante no Escuro","Adaptação editorial de Rumi, Masnavi, livro III, vv. 1259–1268","contos/elefante-no-escuro/","O erro não está nas mãos: cada descrição conserva algo verdadeiro. Ele começa quando uma experiência parcial exige o lugar do conjunto. A vela representa uma condição comum de observação, não a vitória de uma pessoa sobre as outras."],"tale:nasrudin-chave":["Nasrudin e a Chave Perdida","Adaptação editorial de anedota de circulação moderna atribuída a Nasrudin","contos/nasrudin-chave/","A anedota separa intensidade de pertinência. Nasrudin procura de verdade, aceita ajuda e examina cada pedra — mas escolhe o lugar segundo a facilidade de ver, não segundo a possibilidade de encontrar."],"tale:cachorro-amarrado-carroca":["O Cachorro Amarrado à Carroça","Adaptação editorial de fragmento estoico atribuído a Zenão e Crisipo, preservado por Hipólito","contos/cachorro-amarrado-carroca/","O fragmento tenta conciliar destino e vontade: o cachorro não escolhe a direção geral, mas pode acompanhar o que ocorrerá de qualquer modo. Essa imagem não decide quais acontecimentos são de fato inevitáveis, questão indispensável antes de aplicá-la a uma situação humana."],"tale:taca-quebrada":["A Taça Quebrada","Adaptação editorial de Epicteto, Manual, 3, e Discursos, 3.24","contos/taca-quebrada/","O exercício estoico desloca a descrição possessiva — “minha taça” — para a classe de coisas a que o objeto pertence. Essa mudança pode preparar para a perda, mas não demonstra que todos os vínculos devam ser sentidos como equivalentes a objetos quebráveis."],"tale:grande-inquisidor":["O Grande Inquisidor","Adaptação editorial de Fiódor Dostoiévski, Os Irmãos Karamázov, livro V, capítulo 5","contos/grande-inquisidor/","O Inquisidor não se apresenta como inimigo da humanidade, mas como alguém que decidiu poupá-la do peso da liberdade. É isso que torna sua defesa perturbadora: a dominação aparece vestida de cuidado, e a obediência, de alívio."],"tale:o-espelho-machado":["O Espelho","Machado de Assis","contos/o-espelho-machado/","Quatro ou cinco homens conversam à luz de velas. Em O Espelho, de Machado de Assis, já é difícil saber quantos há na sala. Perguntam ao mais calado o que ele pensa."],"tale:morte-de-ivan-ilitch":["A Morte de Ivan Ilitch","Adaptação editorial de Liev Tolstói, A Morte de Ivan Ilitch (1886)","contos/morte-de-ivan-ilitch/","A novela não reduz a vida de Ivan a uma máscara facilmente removida. Sua respeitabilidade organizou escolhas, relações e hábitos durante anos. A doença desfaz essa ordem aos poucos, enquanto o gesto de Guerássim e a presença do filho introduzem outra medida de verdade."],"tale:jornada-do-heroi":["A Jornada do Herói","Síntese editorial do monomito em Joseph Campbell, O Herói de Mil Faces (1949)","contos/jornada-do-heroi/","O monomito torna comparáveis movimentos de muitas narrativas, mas essa capacidade também é seu limite. Quando o mapa parece universal demais, diferenças culturais, personagens que não retornam e histórias sem triunfo podem ser forçadas a caber no mesmo percurso."],"tale:a-sombra-jung":["A Sombra","Alegoria editorial baseada no conceito de sombra em C. G. Jung","contos/a-sombra-jung/","Esta alegoria não é uma história escrita por Jung. Ela traduz editorialmente a tensão entre a imagem consciente e aspectos recusados da personalidade. Virar o quadro significa reconhecer material ocultado, não tratá-lo como verdade superior nem obedecer a tudo o que aparece."],"tale:cigarra-e-a-formiga":["A Cigarra e a Formiga","Adaptação editorial livre da fábula atribuída a Esopo, “A Cigarra e as Formigas” (Perry 373)","contos/cigarra-e-a-formiga/","A fábula costuma distribuir com rapidez os papéis de prudência e imprudência. Nesta adaptação, a reserva da formiga continua necessária e a fome da cigarra continua real, mas o encontro deixa de caber numa sentença. Trabalho, arte e cuidado coletivo possuem valores diferentes; nenhum deles produz sozinho uma resposta suficiente para quem bate à porta."],"tale:onde-estamos-verdadeiramente":["Onde Estamos Verdadeiramente","Adaptação editorial de uma parábola narrada por Sri Ramakrishna em The Gospel of Sri Ramakrishna, capítulo 28","contos/onde-estamos-verdadeiramente/","A parábola usa um julgamento sobrenatural para inverter o valor das aparências. Sua força não depende de tomar esse destino como descrição literal: o contraste mostra como lugar, reputação e presença interior podem divergir. Também evita concluir que qualquer pensamento isolado defina uma pessoa inteira."],"tale:serpente-e-o-campones":["A Serpente e o Camponês","Adaptação editorial de “The Serpent and the Peasant”, em Georgian Folk Tales, de Marjory Wardrop (1894)","contos/serpente-e-o-campones/","O conto desloca a explicação dos sonhos para o comportamento de quem os interpreta. O camponês acompanha a fraude, a violência e a conciliação que circulam no reino. Essa influência torna sua mudança compreensível, mas a cicatriz da serpente impede que o ambiente funcione como absolvição completa."],"ensaio:buda-e-o-apego":["Por que queremos tornar permanente aquilo que amamos?","Entre Sábios · Ensaio","ensaios/buda-e-o-apego/"],"ensaio:chogyam-trungpa-e-o-ego":["Quando até a espiritualidade alimenta o ego","Entre Sábios · Ensaio","ensaios/chogyam-trungpa-e-o-ego/"],"ensaio:dostoievski-e-a-culpa":["É possível fugir do próprio julgamento?","Entre Sábios · Ensaio","ensaios/dostoievski-e-a-culpa/"],"ensaio:jung-e-a-sombra":["Aquilo que você condena também mora em você?","Entre Sábios · Ensaio","ensaios/jung-e-a-sombra/"],"ensaio:kabir-e-a-busca":["Por que procuramos tão longe aquilo que dizemos estar dentro?","Entre Sábios · Ensaio","ensaios/kabir-e-a-busca/"],"ensaio:khalil-gibran-e-o-amor":["Amar é possuir ou permitir distância?","Entre Sábios · Ensaio","ensaios/khalil-gibran-e-o-amor/"],"ensaio:krishnamurti-e-o-medo":["O medo nasce do pensamento?","Entre Sábios · Ensaio","ensaios/krishnamurti-e-o-medo/"],"ensaio:marco-aurelio-e-a-ansiedade":["Quanto da sua dor pertence ao futuro?","Entre Sábios · Ensaio","ensaios/marco-aurelio-e-a-ansiedade/"],"ensaio:nietzsche-e-a-falta-de-proposito":["E se ninguém puder lhe entregar um sentido?","Entre Sábios · Ensaio","ensaios/nietzsche-e-a-falta-de-proposito/"],"ensaio:nisargadatta-maharaj-e-a-identidade":["Quem é você antes da sua história?","Entre Sábios · Ensaio","ensaios/nisargadatta-maharaj-e-a-identidade/"],"ensaio:rumi-e-a-solidao":["O silêncio é vazio ou presença?","Entre Sábios · Ensaio","ensaios/rumi-e-a-solidao/"],"ensaio:tilopa-e-a-identidade":["O que resta quando você para de se examinar pelo passado?","Entre Sábios · Ensaio","ensaios/tilopa-e-a-identidade/"],"v2-rai-004-melville":["A parede de Ahab","Herman Melville · Moby-Dick · XXXVI","leituras/melville-a-parede/"],"v2-aut-004-nietzsche":["Se ela me abandonar","Friedrich Nietzsche · Assim falou Zaratustra · Prólogo, § 10","leituras/nietzsche-o-voo/"],"v2-cul-004-shakespeare":["A cor do mar","William Shakespeare · Macbeth · II, 2","leituras/macbeth-o-oceano/"],"v2-amo-004-woolf":["O tempo amanhã","Virginia Woolf · Ao farol · A janela, XIX","leituras/woolf-amanha/"],"v2-sau-004-proust":["Uma cidade na xícara","Marcel Proust · No caminho de Swann · Combray, I","leituras/proust-a-xicara/"],"v2-ans-001-seneca":["Antes da hora","Sêneca · Cartas a Lucílio · XIII","leituras/seneca-antes-da-hora/"],"v2-aut-002-seneca":["A carga do navio","Sêneca · Cartas a Lucílio · XXVIII","leituras/seneca-a-carga/"],"v2-rai-001-seneca":["E o teu amigo?","Sêneca · Sobre a ira · II, 29","leituras/seneca-o-julgamento/"],"v2-amo-002-gibran":["Um mundo sem estações","Khalil Gibran · O Profeta · Do amor","leituras/gibran-o-amor/"],"v2-tri-004-gibran":["Quem dorme na sua cama","Khalil Gibran · O Profeta · Da alegria e da tristeza","leituras/gibran-alegria-e-tristeza/"],"v2-sau-001-garrett":["Um ramo para Pepita","Almeida Garrett · Folhas Caídas · Saudades","leituras/garrett-saudades/"],"v2-sau-002-machado":["O sangue era da mesma opinião","Machado de Assis · Dom Casmurro · XXXIV","leituras/machado-reminiscencias/"],"v2-sau-003-camoes":["Mudam-se os tempos","Luís de Camões · Rimas · Soneto","leituras/camoes-mudam-se-os-tempos/"],"v2-con-001-rilke":["Livros numa língua estranha","Rainer Maria Rilke · Cartas a um jovem poeta · 16 de julho de 1903","leituras/rilke-as-perguntas/"],"v2-med-004-rilke-dragoes":["No último instante","Rainer Maria Rilke · Cartas a um jovem poeta · 12 de agosto de 1904","leituras/rilke-os-dragoes/"],"v2-tri-001-rilke":["Por onde passou?","Rainer Maria Rilke · Cartas a um jovem poeta · 12 de agosto de 1904","leituras/rilke-uma-tristeza-passa/"],"v2-con-002-gita":["E se vencermos?","Bhagavad Gita · Arjuna · II, 6–8","leituras/gita-a-vitoria/"],"v2-ans-003-gita":["O fruto e a mão","Bhagavad Gita · Krishna · II, 47–48","leituras/gita-os-frutos/"],"v2-rai-003-gita":["O que se esquece na ira","Bhagavad Gita · Krishna · II, 62–63","leituras/gita-o-que-se-esquece/"],"v2-ans-004-sallatha":["Onde caiu a segunda flecha","Sallatha Sutta · Os discursos reunidos · 36.6","leituras/as-duas-flechas/"],"v2-cul-001-dhammapada":["A mesma lua duas vezes","Dhammapada · O mundo · 172–173","leituras/dhammapada-a-lua/"],"v2-med-007-dhammapada":["O que nos é caro","Dhammapada · O que é querido · 212 e 216","leituras/dhammapada-o-que-nos-e-caro/"],"v2-aut-003-agostinho":["Onde coube o oceano","Agostinho · Confissões · X, 8, 15","leituras/agostinho-o-tamanho-da-memoria/"],"v2-con-004-agostinho":["De onde veio o ferro","Agostinho · Confissões · VIII, 5, 10","leituras/agostinho-dois-quereres/"],"v2-cul-002-nietzsche":["Entre duas peles","Friedrich Nietzsche · Genealogia da moral · II, 16","leituras/nietzsche-a-ma-consciencia/"],"v2-med-006-nietzsche":["Para que servem as garras","Friedrich Nietzsche · Assim falou Zaratustra · Do homem superior, 4","leituras/nietzsche-a-coragem-da-aguia/"],"v2-ins-003-marco-aurelio":["Um dia pensando em voz alta","Marco Aurélio · Meditações · XII, 4","leituras/marco-aurelio-em-voz-alta/"],"v2-rai-002-aristoteles":["O mel da raiva","Aristóteles · Retórica · II, 2","leituras/aristoteles-o-mel-da-raiva/"],"v2-ins-001-epicteto":["A reputação de saber","Epicteto · Manual · 13","leituras/epicteto-parecer-tolo/"],"v2-med-003-epicteto":["A última linha do mestre","Epicteto · Manual · 5","leituras/epicteto-a-ultima-licao/"],"v2-med-005-epicuro":["Dois que nunca se encontram","Epicuro · Carta a Meneceu · 124–125","leituras/epicuro-o-encontro-impossivel/"],"v2-ins-002-dostoievski":["Até para ser um inseto","Fiódor Dostoiévski · Memórias do subsolo · I, 2","leituras/dostoievski-senhores/"],"v2-ins-004-emerson":["Onde caiu um raio de luz","Ralph Waldo Emerson · Confiança em si mesmo","leituras/emerson-o-raio/"],"v2-med-001-montaigne":["Trezentos passos de bravura","Michel de Montaigne · Ensaios · Do medo","leituras/montaigne-o-alferes/"],"v2-esp-001-dickinson":["A coisa de penas","Emily Dickinson · Esperança","leituras/dickinson-esperanca/"],"v2-sol-001-pessoa":["Respostas rápidas ao que ninguém disse","Fernando Pessoa · Livro do desassossego · Bernardo Soares","leituras/pessoa-os-amigos-espectrais/"],"v2-sol-003-rilke":["Uma casa no meio dos outros","Rainer Maria Rilke · Cartas a um jovem poeta · 16 de julho de 1903","leituras/rilke-o-oficio/"],"v2-sol-004-pascal":["A lebre que ninguém compraria","Blaise Pascal · Pensamentos · Divertimento","leituras/pascal-a-lebre/"],"v2-tri-002-tagore":["Em que hora reconheço a tua mão","Rabindranath Tagore · Colheita de frutos · LXXIX","leituras/tagore-a-mao/"],"leitura-shantideva-o-couro":["Quanto couro há no mundo?","Śāntideva · Bodhicaryāvatāra · V, 12–14","leituras/shantideva-o-couro/"],"leitura-george-herbert-amor-iii":["Um lugar à mesa","George Herbert · Amor (III) · O templo","leituras/george-herbert-amor-iii/"],"leitura-sor-juana-o-piao":["Um punhado de farinha","Sor Juana Inés de la Cruz · Resposta a Sóror Filoteia da Cruz","leituras/sor-juana-o-piao/"],"leitura-simone-weil-o-exercicio":["Um olhar de lado","Simone Weil · À espera de Deus · Sobre o bom uso dos estudos","leituras/simone-weil-o-exercicio/"],"leitura-sei-shonagon-as-estacoes":["Três pássaros, quatro, dois","Sei Shōnagon · O livro do travesseiro · Abertura","leituras/sei-shonagon-as-estacoes/"],"leitura-safo-fragmento-31":["Do outro lado da conversa","Safo · Fragmento 31","leituras/safo-fragmento-31/"],"leitura-lima-barreto-enquanto-a-planta-cresce":["Enquanto a planta cresce","Lima Barreto · Triste fim de Policarpo Quaresma · II, 3","leituras/lima-barreto-enquanto-a-planta-cresce/"],"leitura-maria-firmina-a-memoria-de-susana":["As conchinhas da praia","Maria Firmina dos Reis · Úrsula · IX","leituras/maria-firmina-a-memoria-de-susana/"],"tale:a-sexta-noite":["A sexta noite","Natsume Sōseki","contos/a-sexta-noite/","Na sexta noite de Sōseki, um escultor trabalha no alto de um portão. Cá embaixo, um desconhecido explica como se faz. Parece fácil."],"tale:uma-pequena-coisa":["Uma pequena coisa","Lu Xun","contos/uma-pequena-coisa/","Uma mulher cai na rua. O passageiro tem pressa e viu muito bem o que aconteceu. Em Uma pequena coisa, de Lu Xun, o homem que puxa o carro para."],"tale:diante-da-lei":["Diante da Lei","Franz Kafka","contos/diante-da-lei/","Em Diante da Lei, de Franz Kafka, um homem do campo pede licença para entrar. O porteiro diz que agora não. A porta está aberta."],"tale:um-homem-celebre":["Um homem célebre","Machado de Assis","contos/um-homem-celebre/","No conto Um homem célebre, de Machado de Assis, pedem a Pestana que toque uma polca. A sala inteira se alegra. Quem faz uma careta é o compositor."],"tale:o-vendedor-de-cabul":["O vendedor de Cabul","Rabindranath Tagore","contos/o-vendedor-de-cabul/","Em Kabuliwala, de Tagore, Mini tem cinco anos e fala pelos cotovelos. Há uma pergunta que só o vendedor de Cabul sabe a hora de fazer."],"tale:o-homem-que-sabia-javanes":["O homem que sabia javanês","Lima Barreto","contos/o-homem-que-sabia-javanes/","Em O homem que sabia javanês, de Lima Barreto, Castelo lê um anúncio de emprego. Precisam de um professor de uma língua que ele nunca estudou."],"tale:o-lobo-e-o-cordeiro":["O Lobo e o Cordeiro","Jean de La Fontaine","contos/o-lobo-e-o-cordeiro/","Na fábula de La Fontaine, o Lobo acusa o Cordeiro de turvar a água que ele bebe. O Cordeiro pede a Sua Majestade que observe para onde o rio corre."],"tale:a-cartomante":["A cartomante","Machado de Assis","contos/a-cartomante/","Camilo ri de Rita por ter consultado uma cartomante. No conto de Machado de Assis, uma carroça caída no meio da rua dá a ele cinco minutos para pensar."],"tale:o-enfermeiro":["O enfermeiro","Machado de Assis","contos/o-enfermeiro/","Procópio aceita contar o que se passou no quarto de um doente. Em O enfermeiro, de Machado de Assis, a primeira coisa que ele negocia é quando poderemos ler."],"julho:v2-tri-001-rilke":["O que parece imóvel","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/tristeza/#v2-tri-001-rilke"],"julho:v2-tri-002-tagore":["Uma oração de Tagore","Rabindranath Tagore · Fruit-Gathering","sentimentos/tristeza/#v2-tri-002-tagore"],"julho:v2-tri-003-nietzsche":["A manhã de quem escava","Friedrich Nietzsche · Aurora — pensamentos sobre os preconceitos morais","sentimentos/tristeza/#v2-tri-003-nietzsche"],"julho:v2-sol-002-krishnamurti":["No meio da multidão","Jiddu Krishnamurti · What is right relationship?","sentimentos/solidao/#v2-sol-002-krishnamurti"],"julho:v2-sol-003-rilke":["Uma morada","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/solidao/#v2-sol-003-rilke"],"julho:v2-ans-001-seneca":["Antes da hora","Sêneca · Cartas morais a Lucílio","sentimentos/ansiedade/#v2-ans-001-seneca"],"julho:v2-ans-002-krishnamurti":["Um futuro que ainda não chegou","Jiddu Krishnamurti · Fear, thought and love","sentimentos/ansiedade/#v2-ans-002-krishnamurti"],"julho:v2-med-001-montaigne":["O que Montaigne mais teme","Michel de Montaigne · Ensaios","sentimentos/medo/#v2-med-001-montaigne"],"julho:v2-med-002-krishnamurti":["A fuga","Jiddu Krishnamurti · The Ending of Fear","sentimentos/medo/#v2-med-002-krishnamurti"],"julho:v2-med-003-epicteto":["Entre a coisa e o juízo","Epicteto · Encheirídion","sentimentos/medo/#v2-med-003-epicteto"],"julho:v2-med-004-rilke-dragoes":["Os dragões de Rilke","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/medo/#v2-med-004-rilke-dragoes"],"julho:v2-med-005-epicuro":["O encontro impossível","Epicuro · Carta a Meneceu","sentimentos/medo/#v2-med-005-epicuro"],"julho:v2-med-006-nietzsche":["Quem vê o abismo","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/medo/#v2-med-006-nietzsche"],"julho:v2-ins-001-epicteto":["A possibilidade de parecer tolo","Epicteto · Encheirídion","sentimentos/inseguranca/#v2-ins-001-epicteto"],"julho:v2-ins-002-dostoievski":["A voz do homem do subsolo","Homem do Subsolo, narrador fictício de Fiódor Dostoiévski · Memórias do Subsolo","sentimentos/inseguranca/#v2-ins-002-dostoievski"],"julho:v2-ins-003-marco-aurelio":["O peso da opinião alheia","Marco Aurélio · Meditações","sentimentos/inseguranca/#v2-ins-003-marco-aurelio"],"julho:v2-con-001-rilke":["Viver as perguntas","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/confusao/#v2-con-001-rilke"],"julho:v2-con-003-krishnamurti":["Perdido na floresta","Jiddu Krishnamurti · How do you know you are confused?","sentimentos/confusao/#v2-con-003-krishnamurti"],"julho:v2-cul-002-nietzsche":["O que se volta para dentro","Friedrich Nietzsche · Genealogia da Moral","sentimentos/culpa/#v2-cul-002-nietzsche"],"julho:v2-cul-003-arendt":["Depois de um único ato","Hannah Arendt · A condição humana","sentimentos/culpa/#v2-cul-003-arendt"],"julho:v2-rai-001-seneca":["O intervalo","Sêneca · Sobre a Ira","sentimentos/raiva/#v2-rai-001-seneca"],"julho:v2-rai-002-aristoteles":["A dor do desprezo","Aristóteles · Retórica","sentimentos/raiva/#v2-rai-002-aristoteles"],"julho:v2-amo-001-krishnamurti":["O medo de perder","Jiddu Krishnamurti · Is there such a thing as love?","sentimentos/amor/#v2-amo-001-krishnamurti"],"julho:v2-amo-002-gibran":["O que o amor possui","Khalil Gibran · O Profeta","sentimentos/amor/#v2-amo-002-gibran"],"julho:v2-amo-003-dostoievski":["Amar em sonhos","Starets Zóssima, personagem de Fiódor Dostoiévski · Os irmãos Karamázov","sentimentos/amor/#v2-amo-003-dostoievski"],"julho:v2-esp-001-dickinson":["Uma melodia sem palavras","Emily Dickinson · Poesia completa, vol. 1 — Os fascículos","sentimentos/esperanca/#v2-esp-001-dickinson"],"julho:v2-esp-002-havel":["O que faz sentido","Václav Havel · Entrevista à distância","sentimentos/esperanca/#v2-esp-002-havel"],"julho:v2-esp-003-camus":["De volta a Tipasa","Albert Camus · O verão; reunido no Brasil em Bodas em Tipasa","sentimentos/esperanca/#v2-esp-003-camus"],"julho:v2-aut-001-krishnamurti":["O que um livro não pode dar","Jiddu Krishnamurti · Conversa pública","sentimentos/autoconhecimento/#v2-aut-001-krishnamurti"],"julho:v2-aut-002-seneca":["O passageiro que não desembarca","Sêneca · Cartas a Lucílio","sentimentos/autoconhecimento/#v2-aut-002-seneca"],"julho:v2-aut-003-agostinho":["A extensão da memória","Santo Agostinho · Confissões","sentimentos/autoconhecimento/#v2-aut-003-agostinho"],"julho:v2-fdp-001-marco-aurelio":["Ao despertar","Marco Aurélio · Meditações","sentimentos/falta-de-proposito/#v2-fdp-001-marco-aurelio"],"julho:v2-fdp-002-frankl":["O sentido de uma hora","Viktor E. Frankl · Em busca de sentido","sentimentos/falta-de-proposito/#v2-fdp-002-frankl"],"julho:v2-fdp-003-tolstoi":["O que ficará de amanhã?","Liev Tolstói · Uma confissão","sentimentos/falta-de-proposito/#v2-fdp-003-tolstoi"],"julho:v2-lut-001-cs-lewis":["Parecia medo","C. S. Lewis · A Grief Observed","sentimentos/luto/#v2-lut-001-cs-lewis"],"julho:v2-lut-002-george-eliot":["Nos primeiros dias","George Eliot · Carta à Mrs. Robert Lytton","sentimentos/luto/#v2-lut-002-george-eliot"],"julho:v2-lut-003-joan-didion":["A parte de nós que espera","Joan Didion · The Year of Magical Thinking","sentimentos/luto/#v2-lut-003-joan-didion"],"julho:v2-tri-004-gibran":["A profundidade do poço","Khalil Gibran · O Profeta","sentimentos/tristeza/#v2-tri-004-gibran"],"julho:v2-sol-004-pascal":["Um quarto em silêncio","Blaise Pascal · Pensamentos","sentimentos/solidao/#v2-sol-004-pascal"],"julho:v2-ans-004-sallatha":["A segunda flecha","Sallatha Sutta — tradição do budismo antigo","sentimentos/ansiedade/#v2-ans-004-sallatha"],"julho:v2-med-007-dhammapada":["Aquilo que nos é querido","Dhammapada — tradição do budismo antigo","sentimentos/medo/#v2-med-007-dhammapada"],"julho:v2-ins-004-emerson":["O que se perde na imitação","Ralph Waldo Emerson · Self-Reliance","sentimentos/inseguranca/#v2-ins-004-emerson"],"julho:v2-con-004-agostinho":["Duas vontades","Santo Agostinho · Confissões","sentimentos/confusao/#v2-con-004-agostinho"],"julho:v2-fdp-004-george-eliot":["As vidas quase invisíveis","George Eliot · Middlemarch","sentimentos/falta-de-proposito/#v2-fdp-004-george-eliot"],"julho:v2-aut-004-nietzsche":["A sabedoria da serpente","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/autoconhecimento/#v2-aut-004-nietzsche"],"julho:v2-cul-004-shakespeare":["A cor do mar","Macbeth, personagem de William Shakespeare · Macbeth","sentimentos/culpa/#v2-cul-004-shakespeare"],"julho:v2-rai-004-melville":["A parede de Ahab","Capitão Ahab, personagem de Herman Melville · Moby Dick","sentimentos/raiva/#v2-rai-004-melville"],"julho:v2-amo-004-woolf":["Sem dizer que o amava","Virginia Woolf · To the Lighthouse","sentimentos/amor/#v2-amo-004-woolf"],"julho:v2-sau-004-proust":["Uma cidade na xícara","Marcel Proust · Du côté de chez Swann","sentimentos/saudade/#v2-sau-004-proust"],"003:sol":["Eu golpearia o próprio sol","Herman Melville · Moby-Dick","sentimentos/raiva/#es3-sol"],"003:maos":["As mãos que mataram meu filho","Homero · Ilíada","sentimentos/luto/#es3-maos"],"003:domingo":["O sabor de uma manhã de domingo","Marcel Proust · No caminho de Swann","sentimentos/saudade/#es3-domingo"],"003:garca":["O segredo da menina","Sarah Orne Jewett · Uma garça branca","sentimentos/solidao/#es3-garca"],"003:altivez":["A sabedoria da serpente","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/autoconhecimento/#es3-altivez"],"003:chuva":["O que ela não disse","Virginia Woolf · Ao farol","sentimentos/amor/#es3-chuva"],"003:oceano":["Um pouco de água","William Shakespeare · Macbeth","sentimentos/culpa/#es3-oceano"],"003:rio":["Por onde passou o rio","George Eliot · Middlemarch","sentimentos/falta-de-proposito/#es3-rio"],"003:teatro":["Um homem na plateia","Epicteto · Discursos","sentimentos/inseguranca/#es3-teatro"],"003:graveto":["Um graveto estala","Tradição budista · Medo e terror","sentimentos/medo/#es3-graveto"],"003:raia":["A raia elétrica","Platão · Mênon","sentimentos/confusao/#es3-raia"],"003:egua":["O fôlego nas mãos","Anton Tchékhov · Angústia","sentimentos/tristeza/#es3-egua"],"003:gavetas":["Uma gaveta para cada mês","Emily Dickinson · Se viesses no outono","sentimentos/ansiedade/#es3-gavetas"],"003:dragao":["O dragão das escamas de ouro","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/autoconhecimento/#es3-dragao"],"003:penas":["Nem uma migalha","Emily Dickinson · A esperança é a coisa com penas","sentimentos/esperanca/#es3-penas"],"003:fita":["A fita de Marion","Jean-Jacques Rousseau · Confissões","sentimentos/culpa/#es3-fita"],"003:mesa":["A quem pertence a comida?","Tradição budista · O insulto","sentimentos/raiva/#es3-mesa"],"003:carolina":["Um mundo inteiro","Machado de Assis · A Carolina","sentimentos/luto/#es3-carolina"],"003:primeiro":["A primeira coisa que pediu à Morte","Tradição indiana · Kaṭha Upaniṣad","sentimentos/amor/#es3-primeiro"],"003:casa":["O homem que faltava à casa","Machado de Assis · Dom Casmurro","sentimentos/saudade/#es3-casa"],"003:poeira":["A poeira no horizonte","Sêneca · Cartas a Lucílio","sentimentos/ansiedade/#es3-poeira"],"003:colete":["O colete","Bolesław Prus · O colete","sentimentos/amor/#es3-colete"],"003:sete":["A conta da menina","William Wordsworth · Somos sete","sentimentos/luto/#es3-sete"],"003:sapatos":["Couro para cobrir a Terra","Śāntideva · O caminho do bodisatva","sentimentos/raiva/#es3-sapatos"],"003:sino":["O animal que o rei não viu","Mêncio","sentimentos/autoconhecimento/#es3-sino"],"003:peras":["Sozinho, eu não faria","Agostinho de Hipona · Confissões","sentimentos/culpa/#es3-peras"],"003:lanterna":["Por dentro do casaco","Robert Louis Stevenson · Os meninos das lanternas","sentimentos/falta-de-proposito/#es3-lanterna"],"003:dragao-carta":["O lugar junto à janela","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/medo/#es3-dragao-carta"],"003:jangada":["Depois da travessia","Tradição budista · A comparação com a cobra-d’água","sentimentos/confusao/#es3-jangada"],"003:amendoa":["Domingos de amêndoa","Katherine Mansfield · Miss Brill","sentimentos/tristeza/#es3-amendoa"],"003:batida":["Meio minuto na escada","Jane Austen · Razão e sensibilidade","sentimentos/ansiedade/#es3-batida"],"003:marfim":["Giz e marfim","Charlotte Brontë · Jane Eyre","sentimentos/inseguranca/#es3-marfim"],"003:lenha":["A lenha de amanhã","Mary Shelley · Frankenstein","sentimentos/solidao/#es3-lenha"],"003:teares":["De que cor era?","Hans Christian Andersen · A roupa nova do imperador","sentimentos/inseguranca/#es3-teares"],"003:polca":["Dois assobios na Rua do Aterrado","Machado de Assis · Um homem célebre","sentimentos/falta-de-proposito/#es3-polca"],"003:telhados":["Chora no meu coração","Paul Verlaine · Romances sem palavras","sentimentos/tristeza/#es3-telhados"],"003:pegada":["O tamanho do pé","Daniel Defoe · Robinson Crusoé","sentimentos/medo/#es3-pegada"],"003:porta":["O banco ao lado da porta","Franz Kafka · Diante da lei","sentimentos/medo/#es3-porta"],"003:peixes":["O que havia no balde","Irmãos Grimm · O rapaz que saiu para aprender a arrepiar-se","sentimentos/medo/#es3-peixes"],"003:botina":["O primeiro botão","Marcel Proust · Sodoma e Gomorra","sentimentos/luto/#es3-botina"],"003:roupas":["As roupas de Artur","William Shakespeare · Rei João","sentimentos/luto/#es3-roupas"],"003:cavalos":["Na próxima troca de cavalos","Charles Dickens · Grandes esperanças","sentimentos/tristeza/#es3-cavalos"],"003:recado":["Antes da resposta","Marcel Proust · No caminho de Swann","sentimentos/ansiedade/#es3-recado"],"003:carvalho":["Um ramo no quarto","Walt Whitman · Folhas de relva","sentimentos/solidao/#es3-carvalho"],"003:grampo":["O peso de um grampo","Du Fu · Vista na primavera","sentimentos/saudade/#es3-grampo"],"003:ferreiro":["A proposta do ferreiro","Platão · O banquete","sentimentos/amor/#es3-ferreiro"],"003:corrente":["Cem vezes por dia","O. Henry · O presente dos magos","sentimentos/amor/#es3-corrente"],"003:labao":["Para tão longo amor","Luís de Camões · Sete anos de pastor Jacob servia","sentimentos/amor/#es3-labao"],"003:juiz":["O julgamento de um amigo","Sêneca · Sobre a ira","sentimentos/raiva/#es3-juiz"],"003:hospedes":["Os homens à sua mesa","Homero · Ilíada","sentimentos/raiva/#es3-hospedes"],"003:macieira":["A árvore venenosa","William Blake · Uma árvore venenosa","sentimentos/raiva/#es3-macieira"],"003:cobra":["A mordida da víbora","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/raiva/#es3-cobra"],"003:cha":["Quem começa a beber","Fiódor Dostoiévski · Memórias do subsolo","sentimentos/raiva/#es3-cha"],"003:riso":["A brincadeira que ofende","Aristóteles · Retórica","sentimentos/raiva/#es3-riso"],"003:ninguem":["O nome que o salvou","Homero · Odisseia","sentimentos/raiva/#es3-ninguem"],"003:vinho":["O gosto que ficou","Charlotte Brontë · Jane Eyre","sentimentos/raiva/#es3-vinho"],"003:vento":["O vento e o barco","Bhagavad Gita","sentimentos/raiva/#es3-vento"],"003:chuvisco":["Uma hora em Walden","Henry David Thoreau · Walden","sentimentos/solidao/#es3-chuvisco"],"003:lebre":["O preço de uma lebre","Blaise Pascal · Pensamentos","sentimentos/solidao/#es3-lebre"],"003:cartao":["O céu mais azul","W. E. B. Du Bois · As almas do povo negro","sentimentos/autoconhecimento/#es3-cartao"],"003:margem":["A margem que se move","Eihei Dōgen · Genjōkōan","sentimentos/confusao/#es3-margem"],"003:sombra":["A vizinha da sombra","Zhuangzi · A igualdade das coisas","sentimentos/confusao/#es3-sombra"],"003:gazelas":["O caminho dos camelos","Ibn Arabi · O intérprete dos desejos","sentimentos/amor/#es3-gazelas"],"003:bacia":["Dois barbeiros e uma bacia","Miguel de Cervantes · Dom Quixote","sentimentos/confusao/#es3-bacia"],"003:cancao":["Como se chama o nome?","Lewis Carroll · Através do espelho","sentimentos/confusao/#es3-cancao"],"003:marca":["Acima da lareira","Virginia Woolf · A marca na parede","sentimentos/confusao/#es3-marca"],"003:minuto":["Um minuto inteiro de felicidade","Fiódor Dostoiévski · Noites brancas","sentimentos/solidao/#es3-minuto"],"003:pesqueiro":["Os sinais no caminho","Tao Yuanming · A nascente dos pessegueiros em flor","sentimentos/confusao/#es3-pesqueiro"],"003:quartos":["Os quartos fechados","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/confusao/#es3-quartos"],"003:lotus":["O cheiro da roupa limpa","Tradição budista · Khemaka e os anciãos","sentimentos/autoconhecimento/#es3-lotus"],"003:carta":["A preferência de um, o descaso do outro","Jane Austen · Orgulho e preconceito","sentimentos/autoconhecimento/#es3-carta"],"003:retrato":["Acertar minha história pela hora","Michel de Montaigne · Ensaios","sentimentos/autoconhecimento/#es3-retrato"],"003:lirio":["A contagem dos sóis","Natsume Sōseki · Dez noites de sonhos","sentimentos/luto/#es3-lirio"],"003:semana":["O tempo que uma carta leva","George Eliot · Carta a Edith Lytton","sentimentos/luto/#es3-semana"],"003:argos":["O cão à porta","Homero · Odisseia","sentimentos/luto/#es3-argos"],"003:beijo":["Ainda agora tenho o eco","Machado de Assis · Dom Casmurro","sentimentos/saudade/#es3-beijo"],"003:casuarina":["Debaixo dela brincamos","Toru Dutt · Nossa casuarina","sentimentos/saudade/#es3-casuarina"],"003:neve":["O que muda até na mudança","Luís de Camões · Mudam-se os tempos, mudam-se as vontades","sentimentos/saudade/#es3-neve"],"003:farda":["Duas ou três horas por dia","Machado de Assis · O espelho","sentimentos/inseguranca/#es3-farda"],"003:vizinho":["O que o vizinho vai pensar","Marco Aurélio · Meditações","sentimentos/inseguranca/#es3-vizinho"],"003:madeira":["O que estava dentro da madeira","Natsume Sōseki · Dez noites de sonhos","sentimentos/inseguranca/#es3-madeira"],"003:album":["O livro de cima","Mary E. Wilkins Freeman · Uma freira da Nova Inglaterra","sentimentos/solidao/#es3-album"],"003:sofa":["A marca no sofá","Herman Melville · Bartleby, o escrivão","sentimentos/solidao/#es3-sofa"],"003:portao":["De uma nação inteira","Emily Dickinson · A alma escolhe sua companhia","sentimentos/solidao/#es3-portao"],"003:mao":["A palma de uma mão","Rabindranath Tagore · O vendedor de Cabul","sentimentos/saudade/#es3-mao"],"003:templo":["Uma noite de distância","Matsuo Bashō e Kawai Sora · O estreito caminho do Norte","sentimentos/saudade/#es3-templo"],"003:geada":["Diante da cama","Li Bai · Pensamento numa noite quieta","sentimentos/saudade/#es3-geada"],"003:moeda":["Quarenta soldos","Victor Hugo · Os miseráveis","sentimentos/culpa/#es3-moeda"],"003:arco":["A mão direita","Sófocles · Filoctetes","sentimentos/culpa/#es3-arco"],"003:coroa":["O que o rei quer conservar","William Shakespeare · Hamlet","sentimentos/culpa/#es3-coroa"],"003:pergunta":["Para que serve um espelho?","Tradição budista · Instruções a Rāhula","sentimentos/culpa/#es3-pergunta"],"003:cobres":["Um punhado de moedas","Lu Xun · Um pequeno incidente","sentimentos/culpa/#es3-cobres"],"003:papel":["O pecado de Huck Finn","Mark Twain · As aventuras de Huckleberry Finn","sentimentos/culpa/#es3-papel"],"003:anel":["Dois anéis iguais","Platão · A República","sentimentos/culpa/#es3-anel"],"003:pele":["Entre duas peles","Friedrich Nietzsche · Genealogia da moral","sentimentos/culpa/#es3-pele"],"003:vara":["Do outro lado da sala","Machado de Assis · O caso da vara","sentimentos/culpa/#es3-vara"],"003:sorte":["A última escolha de Odisseu","Platão · A República","sentimentos/falta-de-proposito/#es3-sorte"],"003:cama":["Ainda está quente","Marco Aurélio · Meditações","sentimentos/falta-de-proposito/#es3-cama"],"003:crescer":["Quando eu ainda crescia","Liev Tolstói · Uma confissão","sentimentos/falta-de-proposito/#es3-crescer"],"003:trem":["Entre um lançamento e outro","Luigi Pirandello · O trem apitou","sentimentos/falta-de-proposito/#es3-trem"],"003:canteiros":["O médico do rei","Liev Tolstói · Três perguntas","sentimentos/falta-de-proposito/#es3-canteiros"],"003:pedras":["Onde se quebram as pedras","Rabindranath Tagore · Gitanjali","sentimentos/falta-de-proposito/#es3-pedras"],"003:cajado":["As aparas de madeira","Henry David Thoreau · Walden","sentimentos/falta-de-proposito/#es3-cajado"],"003:cordao":["Para quem trabalho tanto?","Eclesiastes","sentimentos/falta-de-proposito/#es3-cordao"],"003:chocolate":["O papel de prata","Álvaro de Campos · Tabacaria","sentimentos/falta-de-proposito/#es3-chocolate"],"003:entre":["No meio dos dois exércitos","Bhagavad Gita","sentimentos/confusao/#es3-entre"],"003:vontades":["Por que a mão obedece?","Agostinho de Hipona · Confissões","sentimentos/confusao/#es3-vontades"],"003:verdade":["Até onde se pode dizer a verdade","Tradição budista · O discurso a Caṅkī","sentimentos/confusao/#es3-verdade"],"003:elmo":["O que assustou o menino","Homero · Ilíada","sentimentos/medo/#es3-elmo"],"003:bandeira":["Trezentos passos","Michel de Montaigne · Ensaios","sentimentos/medo/#es3-bandeira"],"003:grade":["As duas mãos de Eveline","James Joyce · Eveline","sentimentos/medo/#es3-grade"],"003:junho":["A idade de uma tarde de junho","Oscar Wilde · O retrato de Dorian Gray","sentimentos/medo/#es3-junho"],"003:abismo":["Sem testemunhas","Friedrich Nietzsche · Assim falou Zaratustra","sentimentos/medo/#es3-abismo"],"003:saida":["Uma possibilidade de escapar","Aristóteles · Retórica","sentimentos/medo/#es3-saida"],"003:relogio":["O trem das sete","Franz Kafka · A metamorfose","sentimentos/ansiedade/#es3-relogio"],"003:elos":["A corrente do soldado","Sêneca · Cartas a Lucílio","sentimentos/ansiedade/#es3-elos"],"003:incenso":["Coisas que fazem o coração bater mais depressa","Sei Shōnagon · O livro do travesseiro","sentimentos/ansiedade/#es3-incenso"],"003:copia":["As letras preferidas","Nikolai Gógol · O capote","sentimentos/inseguranca/#es3-copia"],"003:estojo":["O estojo fechado","Guy de Maupassant · O colar","sentimentos/inseguranca/#es3-estojo"],"003:mapa":["A parte de Cordélia","William Shakespeare · Rei Lear","sentimentos/inseguranca/#es3-mapa"],"003:amanha":["O que vai acontecer e o que pode acontecer","Charles Dickens · Um conto de Natal","sentimentos/medo/#es3-amanha"],"003:mastro":["O sono do grumete","William Shakespeare · Henrique IV, segunda parte","sentimentos/ansiedade/#es3-mastro"],"003:aposta":["O tamanho da aposta","Zhuangzi · A compreensão da vida","sentimentos/ansiedade/#es3-aposta"],"003:valsa":["A música já parecia uma lembrança","Liev Tolstói · Guerra e paz","sentimentos/ansiedade/#es3-valsa"],"003:fruto":["O fruto e a ação","Bhagavad Gita","sentimentos/ansiedade/#es3-fruto"],"003:flechas":["Quantas vezes a flecha atingiu o homem?","Sallatha Sutta · O discurso da flecha","sentimentos/ansiedade/#es3-flechas"],"003:giz":["O que o giz escreveu","Liev Tolstói · Anna Kariênina","sentimentos/amor/#es3-giz"],"003:lenco":["Dois dias no mesmo quarto","Fiódor Dostoiévski · Os irmãos Karamázov","sentimentos/amor/#es3-lenco"],"003:oliveira":["A cama que não se podia mudar","Homero · Odisseia","sentimentos/amor/#es3-oliveira"],"003:luvas":["Quem tinha a pena na mão","Jane Austen · Persuasão","sentimentos/amor/#es3-luvas"],"003:chao":["Quando ela anda","William Shakespeare · Soneto 130","sentimentos/amor/#es3-chao"],"003:leque":["O leque do verão passado","Sei Shōnagon · O livro do travesseiro","sentimentos/saudade/#es3-leque"],"003:lampada":["Onde procurar o que a memória perdeu?","Agostinho de Hipona · Confissões","sentimentos/autoconhecimento/#es3-lampada"],"003:carga":["Quem desembarca","Sêneca · Cartas a Lucílio","sentimentos/autoconhecimento/#es3-carga"],"003:oraculo":["O primeiro inimigo","Platão · Apologia de Sócrates","sentimentos/autoconhecimento/#es3-oraculo"],"003:troco":["O remorso de Brás Cubas","Machado de Assis · Memórias póstumas de Brás Cubas","sentimentos/autoconhecimento/#es3-troco"],"003:videira":["Depois de fazer um favor","Marco Aurélio · Meditações","sentimentos/autoconhecimento/#es3-videira"],"003:heranca":["Os que ficaram perto","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/solidao/#es3-heranca"],"003:asas":["O grito que ele não conhecia","Hans Christian Andersen · O patinho feio","sentimentos/inseguranca/#es3-asas"],"003:ombro":["O espaço de um ombro","Fiódor Dostoiévski · Memórias do subsolo","sentimentos/inseguranca/#es3-ombro"],"003:la":["O que as ovelhas mostram","Epicteto · Manual","sentimentos/inseguranca/#es3-la"],"003:orvalho":["E no entanto","Kobayashi Issa · Minha primavera","sentimentos/luto/#es3-orvalho"],"003:amigo":["Quando ainda se podia dizer que ele vinha","Agostinho de Hipona · Confissões","sentimentos/luto/#es3-amigo"],"003:pedrasmar":["O som de uma voz","Alfred Tennyson · Quebra, quebra, quebra","sentimentos/luto/#es3-pedrasmar"],"003:tigela":["A visita de Huizi","Zhuangzi · A alegria perfeita","sentimentos/luto/#es3-tigela"],"003:fotografia":["Entre dois vagões","Anton Tchékhov · A professora","sentimentos/saudade/#es3-fotografia"],"003:vestido":["O piano no vestido preto","Willa Cather · Uma matinê de Wagner","sentimentos/saudade/#es3-vestido"],"003:papagaio":["Os sons que Loulou guardava","Gustave Flaubert · Um coração simples","sentimentos/solidao/#es3-papagaio"],"003:correio":["A família de Ratan","Rabindranath Tagore · O chefe dos correios","sentimentos/solidao/#es3-correio"],"003:endereco":["O endereço da carta","Anton Tchékhov · Vanka","sentimentos/tristeza/#es3-endereco"],"003:hospede":["Uma casa depois que alguém entra","Rainer Maria Rilke · Cartas a um jovem poeta","sentimentos/tristeza/#es3-hospede"],"003:rubi":["Chuva sem nuvens","Oscar Wilde · O príncipe feliz","sentimentos/tristeza/#es3-rubi"],"003:marfimrosto":["Dentro de mim","Florbela Espanca · Lágrimas ocultas","sentimentos/tristeza/#es3-marfimrosto"],"003:banhados":["O preço de um pôr do sol","Willa Cather · O funeral do escultor","sentimentos/tristeza/#es3-banhados"],"003:bosque":["De onde se ouve o canto","Frederick Douglass · Narrativa da vida de Frederick Douglass","sentimentos/tristeza/#es3-bosque"],"003:pinheiro":["O que os camundongos ouviram","Hans Christian Andersen · O abeto","sentimentos/tristeza/#es3-pinheiro"],"003:cordas":["A canção que vim cantar","Rabindranath Tagore · Gitanjali","sentimentos/tristeza/#es3-cordas"],"003:tordo":["Uma coisa que o pássaro sabia","Thomas Hardy · O tordo ao anoitecer","sentimentos/esperanca/#es3-tordo"],"003:escritura":["O que guardar num vaso de barro","Jeremias · Livro de Jeremias","sentimentos/esperanca/#es3-escritura"]}))
  const raiz = new URL('../', document.currentScript.src)
  const salvas = 'caixaSabedoriaFavoritas'
  const vistos = 'entreSabiosContosVistos'
  const indisponivel = 'Não foi possível acessar as leituras salvas neste navegador.'
  const incompleto = 'O navegador não conseguiu guardar a mudança. As leituras anteriores foram preservadas.'
  const texto = v => typeof v === 'string' ? v.trim() : ''
  const criar = (tag, classe, conteudo) => {
    const el = document.createElement(tag)
    if (classe) el.className = classe
    if (conteudo) el.textContent = conteudo
    return el
  }
  const botao = (nome, acao, classe = 'es-botao') => {
    const b = criar('button', classe, nome)
    b.type = 'button'
    b.onclick = acao
    return b
  }
  function link(id, nome) {
    const a = criar('a', 'es-botao', nome)
    a.href = new URL(obras.get(id)[2], raiz)
    if (window !== top) {
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.textContent += ' ↗'
    } else {
      a.addEventListener('click', () => estante.close())
    }
    return a
  }
  function ler(chave) {
    // Falhas de leitura e formatos inesperados nunca viram uma lista vazia gravável.
    try {
      const itens = JSON.parse(localStorage.getItem(chave) ?? '[]')
      return Array.isArray(itens) ? itens : null
    } catch { return null }
  }
  const conto = id => id.startsWith('tale:')
  function chave(item) {
    if (item?.type === 'tale' && texto(item.taleId)) return 'tale:' + item.taleId
    if (item?.type === 'reading' && texto(item.key).startsWith('es:')) return item.key.slice(3)
    return ''
  }
  function criarFicha(id) {
    const [titulo, autor,, resumo] = obras.get(id)
    const savedAt = new Date().toISOString()
    if (conto(id)) {
      return {type:'tale', key:id, taleId:id.slice(5), title:titulo, origin:autor, summary:resumo, savedAt}
    }
    // A edição anterior também sabe mostrar o título e a rubrica na reversão.
    return {type:'reading', key:'es:' + id, quote:titulo, attribution:autor, source:'', savedAt}
  }
  function atualizar() {
    const lista = ler(salvas)
    document.querySelectorAll('[data-es-salvar]').forEach(b => {
      const ativo = Boolean(lista?.some(item => chave(item) === b.dataset.esSalvar))
      b.setAttribute('aria-pressed', String(ativo))
      b.setAttribute('aria-label', ativo ? 'Remover leitura salva' : 'Salvar leitura')
      b.title = b.getAttribute('aria-label')
      b.lastChild.textContent = ativo ? 'Salva' : 'Salvar'
    })
  }
  function mudar(acao, estado) {
    const itens = ler(salvas)
    if (!itens) { estado.textContent = indisponivel; return false }
    const aviso = acao(itens)
    if (!aviso) { estado.textContent = 'A estante mudou em outra aba. Confira a lista.'; return false }
    try { localStorage.setItem(salvas, JSON.stringify(itens)) }
    catch { estado.textContent = incompleto; return false }
    atualizar()
    estado.textContent = aviso
    return true
  }
  function trocar(id, b, estado) {
    const estavaSalva = b.getAttribute('aria-pressed') === 'true'
    mudar(itens => {
      const indice = itens.findIndex(item => chave(item) === id)
      if (estavaSalva !== (indice >= 0)) { atualizar(); return }
      if (indice < 0) {
        itens.unshift(criarFicha(id))
        return 'Leitura salva neste navegador.'
      }
      itens.splice(indice, 1)
      return 'Leitura removida da estante.'
    }, estado)
  }
  function marcar(id, alvo) {
    if (!conto(id) || !obras.has(id) || !alvo.isConnected || document.visibilityState === 'prerender') return
    const lidos = ler(vistos)
    if (!lidos) return
    const marca = 'read::' + id.slice(5)
    if (lidos.includes(marca)) {
      alvo.prepend(criar('span', 'es-lido', 'Lido'))
    } else {
      try { localStorage.setItem(vistos, JSON.stringify([...lidos, marca])) }
      catch { /* A leitura continua mesmo em um navegador sem armazenamento. */ }
    }
  }
  function estadoLocal() {
    const s = criar('div', 'es-estado')
    s.setAttribute('role', 'status')
    return s
  }
  function acoes(alvo, id, naEstante = false) {
    if (!alvo || !obras.has(id) || alvo.querySelector('.es-acoes')) return
    const barra = criar('div', 'es-acoes')
    const estado = estadoLocal()
    const salvar = botao('', () => trocar(id, salvar, estado))
    salvar.dataset.esSalvar = id
    salvar.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 2 3 6.3 7 .9-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 7-.9Z"/></svg><span>Salvar</span>'
    const enviar = botao('', () => compartilhar(id, enviar))
    enviar.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9H4v12h16V9h-2M12 14V2m-5 5 5-5 5 5"/></svg><span>Compartilhar</span>'
    enviar.setAttribute('aria-haspopup', 'dialog')
    if(!/^(003|julho):/.test(id)||location.origin==='https://entresabios.com')barra.append(enviar)
    barra.append(salvar)
    if (!naEstante) {
      const abrir = botao('Leituras salvas', () => mostrar(abrir), 'es-atalho')
      abrir.setAttribute('aria-haspopup', 'dialog')
      barra.append(abrir)
    }
    barra.append(estado)
    const proximo = alvo.querySelector(':scope > nav:last-child')
    alvo.insertBefore(barra, proximo)
    atualizar()
    marcar(id, barra)
  }
  function dialogo(titulo, id) {
    const d = criar('dialog', 'es-janela')
    const cab = criar('div', 'es-cabecalho')
    const h = criar('h2', '', titulo)
    h.id = id
    d.setAttribute('aria-labelledby', id)
    const fechar = botao('×', () => d.close(), 'es-fechar')
    fechar.setAttribute('aria-label', 'Fechar ' + titulo.toLowerCase())
    fechar.autofocus = true
    cab.append(h, fechar)
    d.append(cab)
    // Uma tecla deve devolver apenas um nível. Há navegadores que emitem
    // cancel não cancelável para todos os diálogos abertos de uma vez.
    d.addEventListener('keydown', e => {
      e.stopPropagation()
      if (e.key !== 'Escape') return
      e.preventDefault()
      if (e.repeat) return
      if (d === estante && !detalhe.hidden) voltarLista()
      else d.close()
    })
    document.body.append(d)
    return d
  }
  const estante = dialogo('Leituras salvas', 'es-estante')
  const miolo = criar('div', 'es-miolo')
  const lista = criar('div', 'es-lista')
  const aviso = estadoLocal()
  const local = criar('p', 'es-discreto', 'Nesta estante ficam as leituras que você salvou neste navegador.')
  const detalhe = criar('div', 'es-conto')
  const voltar = botao('← Leituras salvas', voltarLista)
  const corpo = criar('div', 'es-corpo')
  detalhe.append(voltar, corpo)
  miolo.append(local, aviso, lista)
  estante.append(miolo, detalhe)
  let origem, anterior, posicao, pedido
let terminarGravura = null
  let oficina = null
  function tirarGravura() {
    terminarGravura?.()
    terminarGravura = null
  }
  function pedirArquivo(arquivo, folha) {
    const url = new URL('edicao/'+arquivo, raiz).href
    const el = document.createElement(folha ? 'link' : 'script')
    if (folha) {
      if (Array.from(document.styleSheets).some(f => f.href === url)) return Promise.resolve()
      el.rel = 'stylesheet'
      el.href = url
    } else {
      el.src = url
    }
    return new Promise((resolve, reject) => {
      el.onload = resolve
      el.onerror = () => { el.remove(); reject(new Error(arquivo)) }
      document.head.append(el)
    })
  }
  async function gravuraNaEstante(id, solicitacao) {
    try {
      if (!oficina) {
        oficina = Promise.all([
          pedirArquivo('gravuras.css', true),
          pedirArquivo('noite.css', true),
          window.GravurasEntreSabios || pedirArquivo('gravuras.js'),
          window.NoiteEntreSabios || pedirArquivo('noite.js')
        ])
      }
      await oficina
      if (solicitacao !== pedido || !estante.open || detalhe.hidden) return
      terminarGravura = window.GravurasEntreSabios(corpo, id.slice(5), estante)
    } catch {
      // O corpo completo permanece disponível se a ilustração não chegar.
      oficina = null
    }
  }
  function voltarLista() {
    tirarGravura()
    pedido?.abort()
    pedido = null
    detalhe.hidden = true
    corpo.replaceChildren()
    miolo.hidden = false
    const indice = anterior
    preencher()
    estante.scrollTop = posicao
    const foco = lista.children[indice]?.querySelector('.es-abrir') || estante.querySelector('.es-fechar')
    foco.focus({preventScroll:true})
  }
  function abrirJanela(d, quem) {
    d.showModal()
    d.scrollTop = 0
    d.addEventListener('close', () => {
      if (quem?.isConnected) quem.focus({preventScroll:true})
    }, {once:true})
  }
  function mostrar(quem) {
    if (estante.open) return
    origem = quem
    detalhe.hidden = true
    miolo.hidden = false
    aviso.replaceChildren()
    preencher()
    abrirJanela(estante, origem)
  }
  estante.addEventListener('cancel', e => {
    if (!detalhe.hidden && e.cancelable) { e.preventDefault(); voltarLista() }
  })
  estante.addEventListener('close', () => {
    tirarGravura()
    pedido?.abort()
    pedido = null
    lista.replaceChildren()
    corpo.replaceChildren()
    if (location.hash === '#salvas') history.replaceState(history.state, '', location.pathname + location.search)
  })
  // Na janela de leitura, recriar apenas a tipografia conhecida. Nenhum HTML importado.
  function textoDoConto(alvo, origem) {
    for (const no of origem.childNodes) {
      if (no.nodeType === Node.TEXT_NODE) {
        alvo.append(no.data)
      } else if (no.tagName === 'BR') {
        alvo.append(criar('br'))
      } else if (no.tagName === 'SMALL' || no.tagName === 'I') {
        alvo.append(criar(no.localName, '', no.textContent))
      } else if (no.tagName === 'A' && /^https:\/\//i.test(no.getAttribute('href') || '')) {
        const a = criar('a', '', no.textContent)
        a.href = no.getAttribute('href')
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
        alvo.append(a)
      } else if (no.nodeType === Node.ELEMENT_NODE) {
        alvo.append(no.textContent)
      }
    }
  }
  function paginaDoConto(alvo, secao) {
    for (const no of secao.children) {
      if (no.matches('div.trecho')) {
        paginaDoConto(alvo, no)
        continue
      }
      if (no.tagName === 'DETAILS') {
        const margem = criar('details')
        paginaDoConto(margem, no)
        alvo.append(margem)
        continue
      }
      const tag = { H2:'h4', DIV:'p', SPAN:'p', P:'p', BLOCKQUOTE:'blockquote', SUMMARY:'summary' }[no.tagName]
      if (!tag) continue
      const bloco = criar(tag, no.matches('div.assinatura,span') ? 'es-discreto' : '')
      textoDoConto(bloco, no)
      alvo.append(bloco)
    }
  }
  async function abrirConto(id, indice) {
    anterior = indice
    posicao = estante.scrollTop
    miolo.hidden = true
    detalhe.hidden = false
    estante.scrollTop = 0
    voltar.focus({preventScroll:true})
    const [titulo, autor, caminho] = obras.get(id)
    const carregando = estadoLocal()
    carregando.textContent = 'Abrindo o conto…'
    corpo.replaceChildren(criar('h3', '', titulo), criar('p','es-discreto', autor), carregando)
    const solicitacao = new AbortController()
    pedido = solicitacao
    try {
      const r = await fetch(new URL(caminho, raiz), {signal:pedido.signal, mode:'same-origin', redirect:'error'})
      if (!r.ok) throw Error('conto')
      const doc = new DOMParser().parseFromString(await r.text(), 'text/html')
      if (pedido !== solicitacao || !estante.open) return
      const blocos = doc.querySelectorAll('main > article > section[data-es-conto]')
      const dialogo = id === 'tale:mito-da-caverna' && blocos.length === 1 &&
        blocos[0].querySelector('#regresso') && blocos[0].querySelectorAll('blockquote').length === 2
      if ((!dialogo && blocos.length !== 4) || doc.querySelector('h1')?.textContent.trim() !== titulo) throw Error('edição')
      carregando.remove()
      for (const secao of blocos) {
        if (dialogo) {
          paginaDoConto(corpo, secao)
          continue
        }
        for (const p of secao.querySelectorAll('h2,p')) {
          const bloco = criar(p.tagName === 'H2' ? 'h4' : 'p')
          if (p.querySelector('br')) textoDoConto(bloco, p)
          else bloco.textContent = p.textContent
          corpo.append(bloco)
        }
      }
      acoes(corpo, id, true)
      corpo.append(link(id, 'Ler na página do conto'))
      if (blocos[0].hasAttribute('data-gravuras')) gravuraNaEstante(id, solicitacao)
    } catch {
      if (pedido !== solicitacao) return
      carregando.textContent = 'Não foi possível abrir o conto aqui.'
      corpo.append(link(id, 'Abrir a página do conto'))
    }
  }
  function retirar(item, indice) {
    const igual = candidato => JSON.stringify(candidato) === JSON.stringify(item)
    if (!mudar(itens => {
      const i = itens.findIndex(igual)
      if (i < 0) return
      itens.splice(i, 1)
      return 'Leitura removida. '
    }, aviso)) return
    preencher()
    const desfazer = botao('Desfazer', () => {
      if (mudar(itens => {
        if (itens.some(v => igual(v) || (chave(item) && chave(item) === chave(v)))) return
        itens.splice(indice, 0, item)
        return 'Leitura de volta à estante.'
      }, aviso)) preencher()
      estante.querySelector('.es-fechar').focus({preventScroll:true})
    }, 'es-atalho')
    aviso.append(desfazer)
    desfazer.focus()
  }
  function fonte(v) {
    if (typeof v === 'string') return v
    return [v?.title, v?.section, v?.translator].map(texto).filter(Boolean).join(' · ')
  }
  function preencher() {
    const itens = ler(salvas)
    lista.replaceChildren()
    if (!itens) { lista.append(criar('p', '', indisponivel)); return }
    if (!itens.length) {
      lista.append(criar('p', 'es-vazia', 'Ao encontrar uma leitura que deseja rever, toque na estrela para guardá-la aqui.'))
      return
    }
    const lidos = ler(vistos) || []
    itens.forEach((item, indice) => {
      const id = chave(item)
      const obra = obras.get(id)
      const historia = conto(id)
      const caixa = criar('div', 'es-ficha')
      const titulo = texto(historia ? item.title : item?.quote) || obra?.[0] || texto(item?.title)
      const autor = historia ? texto(item.origin) : [texto(item?.attribution), fonte(item?.source)].filter(Boolean).join(' · ')
      if (historia && lidos.includes('read::' + item.taleId)) caixa.append(criar('span','es-lido','Lido'))
      if (titulo) caixa.append(criar(obra || historia ? 'h3' : 'p', 'es-titulo', titulo))
      if (autor || obra) caixa.append(criar('p','es-discreto', autor || obra[1]))
      if (historia && texto(item.summary)) caixa.append(criar('p','es-resumo', item.summary))
      if (!titulo || (id && !obra)) {
        caixa.append(criar('p','es-discreto','Esta leitura foi guardada em outra edição. O registro original continua salvo.'))
      }
      if (titulo) {
        const opcoes = criar('div', 'es-opcoes')
        if (obra) {
          const abrir = historia ? botao('Abrir conto', () => abrirConto(id, indice)) : link(id, 'Abrir leitura')
          abrir.classList.add('es-abrir')
          opcoes.append(abrir)
        }
        opcoes.append(botao('Remover', () => retirar(item, indice), 'es-atalho'))
        caixa.append(opcoes)
      }
      lista.append(caixa)
    })
  }
  const atualizarAbas = () => {
    atualizar()
    if (estante.open && detalhe.hidden) preencher()
  }
  window.addEventListener('storage', e => {
    if (e.key === salvas || e.key === vistos || e.key === null) atualizarAbas()
  })
  window.addEventListener('pageshow', atualizarAbas)
  document.querySelectorAll('[data-es-estante]').forEach(a => {
    a.hidden = false
    a.setAttribute('aria-haspopup', 'dialog')
    a.addEventListener('click', e => {
      e.preventDefault()
      e.stopPropagation()
      mostrar(a)
    })
  })
  document.querySelectorAll('[data-es-obra]').forEach(el => acoes(el, el.dataset.esObra))
  function destino() {
    const id = location.hash.slice(1)
    const pagina = document.querySelector('#livro')
    if (!pagina) return false
    if (['salvas','favoritesBtn','favoritesCount','favoritesDialog','favoritesTitle','favoritesList','closeFavoritesBtn','favoriteBtn','taleFavoriteBtn'].includes(id)) {
      history.replaceState(history.state, '', location.pathname + location.search + '#salvas')
      mostrar(document.getElementById('atalhos'))
      return true
    }
    const antigo = new Map(Object.entries({"aboutBtn":"sobre/","aboutDialog":"sobre/","aboutTitle":"sobre/","closeAboutBtn":"sobre/","sobre":"sobre/","privacy":"privacidade/","privacidade":"privacidade/","talesTitle":"contos/","openTaleBtn":"contos/","taleDialog":"contos/","taleDialogTitle":"contos/","taleTitle":"contos/","taleText":"contos/","taleHint":"contos/","taleOrigin":"contos/","taleLesson":"contos/","taleQuestion":"contos/","taleRelation":"contos/","nextTaleBtn":"contos/","taleImage":"contos/","contos":"contos/","taleCycleNotice":"contos/","taleImageFrame":"contos/","taleReadStatus":"contos/","taleReadingTime":"contos/","closeTaleBtn":"contos/","closeTaleTopBtn":"contos/","exploreTitle":"ensaios/","ensaios":"ensaios/","pensadores":"pensadores/","feelingsGrid":"encontro/","primaryFeelingControl":"encontro/","primaryFeelingLabel":"encontro/","generateBtn":"encontro/","secondaryFeelingActions":"encontro/","selectionHint":"encontro/","backBtn":"encontro/","newBtn":"encontro/","escolha":"encontro/","emotionalSynthesisSummary":"encontro/","primaryFeelingAnnouncement":"encontro/","synthesisHumanSummary":"encontro/","synthesisSecondaryFeelings":"encontro/","tagsRow":"encontro/","sharePanelTitle":"leituras/","whatsShareBtn":"leituras/","quoteShareBtn":"leituras/","likeBtn":"leituras/","quoteText":"leituras/","quoteAuthor":"leituras/","quoteSource":"leituras/","explanationBlock":"leituras/","reflectionText":"leituras/","philosophyBlock":"leituras/","adviceBlock":"leituras/","bookRecommendation":"leituras/","dailyQuoteText":"leituras/","leituras":"leituras/","shareStatus":"leituras/","adviceText":"leituras/","adviceTitle":"leituras/","bookReason":"leituras/","bookRecommendationTitle":"leituras/","bookText":"leituras/","dailyQuoteTextClone":"leituras/","explanationTitle":"leituras/","philosophyText":"leituras/","philosophyTitle":"leituras/","preferenceNote":"privacidade/","amor":"sentimentos/amor/","ansiedade":"sentimentos/ansiedade/","autoconhecimento":"sentimentos/autoconhecimento/","confusao":"sentimentos/confusao/","culpa":"sentimentos/culpa/","esperanca":"sentimentos/esperanca/","falta-de-proposito":"sentimentos/falta-de-proposito/","falta_de_proposito":"sentimentos/falta-de-proposito/","inseguranca":"sentimentos/inseguranca/","luto":"sentimentos/luto/","medo":"sentimentos/medo/","raiva":"sentimentos/raiva/","saudade":"sentimentos/saudade/","solidao":"sentimentos/solidao/","tristeza":"sentimentos/tristeza/"})).get(id)
    if (!antigo) return false
    location.replace(new URL(antigo, raiz))
    return true
  }
  if (!document.getElementById('livro')) {
    const abrirSalvas = () => {
      if (location.hash === '#salvas') mostrar(document.querySelector('[data-es-estante]'))
    }
    window.addEventListener('hashchange', abrirSalvas)
    abrirSalvas()
  }
  // O cartão é um convite à obra. Só título, crédito e endereço público deixam a página.
const paletas = {"cream":{"name":"Creme","page":"#fbf8ef","top":"#f8efd7","bottom":"#e9dfbd","glow":"rgba(255, 255, 235, 0.7)","leaf":"rgba(125, 150, 91, 0.26)","leafDark":"rgba(88, 119, 74, 0.2)","ink":"#282217","muted":"rgba(40, 34, 23, 0.68)","stroke":"rgba(68, 57, 37, 0.15)"},"sage":{"name":"Verde","page":"#f5f7ec","top":"#e3ebcb","bottom":"#adbd7c","glow":"rgba(255, 255, 227, 0.72)","leaf":"rgba(75, 112, 68, 0.28)","leafDark":"rgba(54, 84, 52, 0.22)","ink":"#292219","muted":"rgba(41, 34, 25, 0.66)","stroke":"rgba(54, 75, 42, 0.17)"},"blue":{"name":"Azul","page":"#f3f7f4","top":"#dce9df","bottom":"#a5bec1","glow":"rgba(245, 252, 237, 0.64)","leaf":"rgba(70, 103, 99, 0.24)","leafDark":"rgba(45, 76, 76, 0.2)","ink":"#25231d","muted":"rgba(37, 35, 29, 0.65)","stroke":"rgba(45, 76, 76, 0.17)"}}
const gravuras = new Map(Object.entries({"sonho":"encontro/arte/capa.webp","aquilo":"encontro/arte/sala.webp","canto":"margem/arte/ouvido.webp","caverna":"margem/arte/caverna/faixa0.webp","bonde":"margem/arte/bonde.webp","louvor":"margem/arte/louvor.webp","ensaio":"margem/arte/quarto.webp","olhos":"margem/arte/olhos.webp","pregao":"edicao/arte/rua.webp","oceano":"mares/arte/baia.webp","macbeth":"margem/arte/macbeth.webp","fio":"margem/arte/asa.webp","patinho":"margem/arte/outono.webp","serpente":"margem/arte/estrada.webp","amigos":"margem/arte/ponte.webp","aurora":"margem/arte/aurora.webp","escavacao":"margem/arte/aurora.webp","cavalo":"cavalo/arte/capa.webp","mares":"mares/arte/capa.webp","circo":"circo/arte/baia.webp","tale:mito-da-caverna":"margem/arte/caverna/faixa0.webp","tale:serpente-e-o-campones":"margem/arte/estrada.webp","v2-rai-004-melville":"margem/arte/olhos.webp","v2-cul-004-shakespeare":"margem/arte/macbeth.webp"}))
const enderecos = [...obras.keys()]
const carregar = caminho => new Promise((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = new URL(caminho, raiz)
})
function compor(ctx, trecho, familia, limite, largura, altura) {
  for (let tam = limite; tam >= 22; tam -= 1) {
    ctx.font = tam + 'px ' + familia
    let linhas = ['']
    for (const palavra of trecho.split(/\s+/)) {
      const atual = linhas.length - 1
      const linha = (linhas[atual] + ' ' + palavra).trim()
      if (ctx.measureText(linha).width <= largura) linhas[atual] = linha
      else linhas.push(palavra)
    }
    const passo = Math.ceil(tam * 1.17)
    if (linhas.length * passo > altura || linhas.some(t => ctx.measureText(t).width > largura)) continue
    // Evita uma linha solitária de uma só palavra quando a anterior pode ceder uma.
    if (linhas.length > 1 && !linhas.at(-1).includes(' ')) {
      const penultima = linhas.at(-2).split(' ')
      const alternativa = penultima.at(-1) + ' ' + linhas.at(-1)
      if (penultima.length > 2 && ctx.measureText(alternativa).width <= largura) {
        linhas[linhas.length - 2] = penultima.slice(0,-1).join(' ')
        linhas[linhas.length - 1] = alternativa
      }
    }
    return {linhas, passo, fonte:ctx.font, altura:linhas.length * passo}
  }
  throw Error('Texto extenso demais para o cartão.')
}
async function desenhar(id, nome, url) {
  const [titulo, autor] = obras.get(id)
  const paleta = paletas[nome]
  const [arte, codigos] = await Promise.all([
    carregar(gravuras.get(id) || 'miniaturas/entrada.webp'),
    carregar(enderecos.indexOf(id)>=140?'edicao/convites.png?v=leituras-003':'edicao/caminhos.png'),
    document.fonts.load('52px ESFraunces'), document.fonts.load('38px ESDM')
  ])
  const tela = document.createElement('canvas')
  tela.width = 1080
  tela.height = 1350
  const ctx = tela.getContext('2d')
  const fundo = ctx.createLinearGradient(0, 80, 0, tela.height)
  fundo.addColorStop(0, paleta.top)
  fundo.addColorStop(.68, paleta.page)
  fundo.addColorStop(1, paleta.bottom)
  ctx.fillStyle = fundo
  ctx.fillRect(0,0,1080,1350)
  ctx.strokeStyle = paleta.muted
  ctx.lineWidth = 1.5
  ctx.strokeRect(40,40,1000,1270)
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(76,556)
  ctx.lineTo(76,305)
  ctx.ellipse(540,305,464,228,0,Math.PI,2*Math.PI)
  ctx.lineTo(1004,556)
  ctx.closePath()
  ctx.clip()
  const escala = Math.max(928/arte.naturalWidth,480/arte.naturalHeight)
  const w = arte.naturalWidth*escala, h = arte.naturalHeight*escala
  ctx.drawImage(arte, 540-w/2, 77-(h-479)*.45,w,h)
  ctx.restore()
  ctx.fillStyle = paleta.ink
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  const principal = compor(ctx, titulo, 'ESFraunces,serif', 88, 888, 292)
  const assinatura = compor(ctx, autor, 'ESDM,sans-serif', 39, 864, 144)
  let y = 798 - (principal.altura + assinatura.altura + 24)/2
  function bloco(b, x) {
    ctx.font = b.fonte
    for (const linha of b.linhas) {
      ctx.fillText(linha, x, y + b.passo/2)
      y += b.passo
    }
  }
  bloco(principal, 540)
  y += 24
  ctx.fillStyle = paleta.muted
  bloco(assinatura, 540)
  ctx.fillStyle = paleta.ink
  ctx.fillRect(84,1037,912,1)
  ctx.textAlign = 'left'
  ctx.font = '52px ESFraunces,serif'
  ctx.fillText('Entre Sábios', 92, 1112)
  const caminho = url.slice('https://'.length)
  const partes = caminho.split('/')
  let linhas = [partes[0] + '/']
  if (partes.length > 2) linhas.push(partes.slice(1).join('/'))
  else linhas[0] += partes[1]
  for (let tam = 31; tam >= 20; tam--) {
    ctx.font = tam + 'px ESDM,sans-serif'
    if (linhas.every(t => ctx.measureText(t).width < 630)) break
  }
  if (linhas.some(t => ctx.measureText(t).width >= 630)) throw Error('Endereço longo demais.')
  linhas.forEach((t,i) => ctx.fillText(t, 94, 1192 + i*37))
  const posicao = enderecos.indexOf(id)
  const numero = posicao<140?posicao:posicao-140
  const lado = codigos.naturalWidth / 10
  const largura = 4 * lado
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(codigos, (numero%10)*lado, Math.floor(numero/10)*lado, lado, lado,
    993-largura, 1159-largura/2, largura, largura)
  return new Promise((resolve,reject) => tela.toBlob(
    blob => blob ? resolve(blob) : reject(Error('PNG')), 'image/png'))
}
let painel, arquivoLocal, sequencia = 0
function soltar() {
  if (arquivoLocal) URL.revokeObjectURL(arquivoLocal)
  arquivoLocal = null
}
function compartilhar(id, quem) {
  if (painel?.open) return
  if (!painel) {
    painel = dialogo('Compartilhar', 'es-compartilhar')
    painel.classList.add('es-partilha')
    painel.addEventListener('close', () => {
      sequencia++
      soltar()
      painel.querySelector('.es-miolo')?.remove()
    })
  }
  const [titulo, autor, caminho] = obras.get(id)
  const url = new URL(caminho, 'https://entresabios.com/').href
  const dados = {title:titulo + ' · Entre Sábios', text:titulo + ' — ' + autor, url}
  const enviar = botao('Compartilhar link', compartilharAgora)
  const baixar = criar('a','es-botao','Baixar cartão')
  baixar.download = 'Entre-Sabios-' + id.replace(':','-') + '.png'
  const aviso = estadoLocal()
  const opcoes = criar('div','es-opcoes')
  const amostra = criar('div','es-amostra')
  const miniatura = criar('img')
  miniatura.alt = ''
  miniatura.width = 1080
  miniatura.height = 1350
  const ampliar = botao('', () => {
    const grande = amostra.classList.toggle('es-ampliada')
    ampliar.setAttribute('aria-expanded', String(grande))
    ampliar.setAttribute('aria-label', grande ? 'Reduzir cartão' : 'Ampliar cartão')
    ampliar.scrollIntoView({block:'nearest'})
  }, 'es-zoom')
  ampliar.hidden = true
  ampliar.setAttribute('aria-expanded', 'false')
  ampliar.setAttribute('aria-label', 'Ampliar cartão')
  ampliar.append(miniatura)
  const ficha = criar('div')
  ficha.append(criar('h3','',titulo), criar('p','es-discreto',autor))
  amostra.append(ampliar, ficha)
  const cores = criar('div','es-cores')
  cores.setAttribute('role','group')
  cores.setAttribute('aria-label','Cor do cartão')
  let arquivo
  async function compartilharAgora() {
    const dadosAtuais = arquivo ? {...dados, files:[arquivo]} : dados
    aviso.textContent = ''
    try {
      await navigator.share(dadosAtuais)
    } catch (erro) {
      if (erro.name === 'AbortError') return
      if (arquivo) {
        arquivo = null
        enviar.textContent = 'Compartilhar link'
        aviso.textContent = 'O aparelho não recebeu a imagem. Você pode baixar o cartão ou enviar o link.'
      } else aviso.textContent = 'O compartilhamento não abriu. Use o cartão ou o endereço da leitura.'
    }
  }
  async function preparar(cor) {
    const vez = ++sequencia
    soltar()
    arquivo = null
    baixar.hidden = true
    baixar.removeAttribute('href')
    enviar.textContent = 'Compartilhar link'
    enviar.disabled = true
    for (const b of cores.children) b.setAttribute('aria-pressed', String(cor === b.dataset.cor))
    aviso.textContent = 'Preparando o cartão…'
    try {
      const blob = await desenhar(id, cor, url)
      if (!painel.open || vez !== sequencia) return
      arquivoLocal = URL.createObjectURL(blob)
      miniatura.src = arquivoLocal
      ampliar.hidden = false
      baixar.href = arquivoLocal
      baixar.hidden = false
      aviso.textContent = ''
      if (navigator.share && navigator.canShare && typeof File === 'function') {
        const png = new File([blob], baixar.download, {type:'image/png'})
        if (navigator.canShare({...dados, files:[png]})) {
          arquivo = png
          enviar.textContent = 'Compartilhar cartão'
        }
      }
    } catch {
      if (vez === sequencia && !arquivoLocal) {
        ampliar.hidden = true
        miniatura.removeAttribute('src')
        aviso.textContent = 'O cartão não pôde ser criado. O endereço da leitura está abaixo.'
      }
    } finally {
      if (vez === sequencia) enviar.disabled = false
    }
  }
  for (const [cor, p] of Object.entries(paletas)) {
    const b = botao(p.name, () => preparar(cor))
    b.dataset.cor = cor
    b.style.setProperty('--pigmento', p.bottom)
    cores.append(b)
  }
  const conteudo = criar('div','es-miolo')
  const endereco = link(id, url)
  endereco.className = 'es-endereco'
  endereco.addEventListener('click', () => painel.close())
  if (navigator.share) opcoes.append(enviar)
  opcoes.append(baixar)
  conteudo.append(amostra,
    criar('p','es-resumo','O cartão leva à obra. Suas escolhas ficam de fora.'),
    cores, opcoes, aviso, endereco)
  if (location.origin !== new URL(url).origin) {
    conteudo.append(criar('p','es-discreto','Nesta prévia, o link abre aqui. O QR e o envio usam o endereço da estreia.'))
  }
  painel.append(conteudo)
  abrirJanela(painel, quem)
  const opcoesDeCor = Object.keys(paletas)
  preparar(opcoesDeCor[Math.floor(Math.random()*opcoesDeCor.length)])
}

  window.Estante = Object.freeze({acoes, destino})
})()

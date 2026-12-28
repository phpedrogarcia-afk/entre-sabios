'use strict'
const el=id=>document.getElementById(id)
const esc=v=>String(v||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const texto=v=>'<p>'+esc(v)+'</p>'
el('conto').innerHTML='<small>O sonho da borboleta · Adaptação do Entre Sábios, Zhuangzi, cap. 2</small>'+[
      'Zhuang Zhou sonhou que era uma borboleta. Voava contente, seguindo o próprio movimento, sem saber que era Zhou.',
      'No sonho, não havia filósofo, biografia ou pergunta. Havia apenas a borboleta, inteira em seu voo.',
      'Quando acordou, Zhou estava ali outra vez. Mas a certeza de ter voltado a si já não era tão simples. Teria Zhou sonhado que era borboleta? Ou uma borboleta sonhava agora que era Zhou?',
      'O relato termina nessa passagem entre uma forma e outra. Em vez de fixar qual delas é a verdadeira, chama esse deslocamento de transformação das coisas.'
    ].map(texto).join('')
const simbolos=[
'M2 8Q6 3 11 8T22 8M2 13Q6 8 11 13T22 13M2 18Q6 13 11 18T22 18',
'M18 3C6 1 1 15 11 20Q17 23 22 16C11 18 10 7 18 3Z',
'M12 21C9 18 0 12 3 6Q7 1 12 7Q18 1 21 6C24 12 15 18 12 21Z',
'M3 18Q12 22 21 18M12 4V16L4 16ZM15 8L20 16H15Z',
'M2 16H22M5 20H19M6 16A6 6 0 0 1 18 16M12 3V7M4 6L7 9M20 6L17 9',
'M3 20H21M12 18V8M8 14L12 11L16 14M12 2Q1 14 6 16H18Q23 14 12 2Z',
'M1 12Q12 -2 23 12Q12 26 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
'M3 20C25 18 23 2 11 4S3 24 14 17S8 4 10 12L12 13',
'M4 19L7 7L12 4L18 7L21 19M3 20H22M9 20L12 10L15 20',
'M13 2C16 10 25 13 16 21Q12 22 10 20Q5 19 5 12L9 14Q8 9 13 2ZM12 20Q9 18 13 13Q17 17 12 20Z',
'M12 2V21M6 21H18M3 7H21M5 7L1 15Q5 19 9 15ZM19 7L15 15Q19 19 23 15Z',
'M5 21H19M8 18H16V10H8ZM12 2Q6 8 12 8Q16 8 12 2Z',
'M12 2C10 6 5 11 5 15A7 7 0 1 0 19 15C19 11 14 6 12 2ZM8 15Q8 18 11 18',
'M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10ZM5 4L7 6M17 18L19 20M5 20L7 18M17 6L19 4']
if(typeof recortes==='function'&&typeof compor==='function'&&typeof lume==='function'){
const labels=Object.fromEntries(feelingsCatalog.map(f=>[f.id,f.label]))
let ids=[],leu=false,anterior='inicio',origemY=0
const publicos=feelingsCatalog.filter(f=>f.id!=='esperanca')
const focos=publicos.map(f=>{
 const i=feelingsCatalog.indexOf(f)
 const b=document.createElement('button')
 b.setAttribute('data-sentimento',f.id)
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="'+simbolos[i]+'"/></svg>'+esc(f.label)+'<b aria-hidden="true"></b>'
 b.onclick=()=>{
  if(ids.includes(f.id))ids=ids.filter(id=>id!==f.id)
  else if(ids.length<=MAX_SECONDARY_FEELINGS)ids.push(f.id)
  else{el('estado').textContent='Para trocar, desmarque um dos três.';return}
  atualizar()
  if(ids.includes(f.id)){
   lume(b,ids.indexOf(f.id))
   const barra=el('ler').parentElement
   if(getComputedStyle(barra).position==='sticky' && b.getBoundingClientRect().bottom>barra.getBoundingClientRect().top)
    b.scrollIntoView({block:'nearest'})
  }
 }
 return b
})
const entradaEmFoco=document.querySelector('#lista a:focus')?.hash.slice(1)
el('lista').replaceChildren(...focos)
el('sala').hidden=true
function atualizar(){
 focos.forEach((b,i)=>{
  const id=publicos[i].id,n=ids.indexOf(id)
  b.classList.toggle('principal',n===0)
  b.setAttribute('aria-pressed',String(n>=0))
  b.querySelector('b').textContent=n>=0?String(n+1):''
  b.setAttribute('aria-label',labels[id]+(n===0?', principal':n>0?', secundário':''))
 })
 el('estado').textContent=ids.length?'Primeiro, '+labels[ids[0]]:'Escolha um sentimento'
 el('limpa').hidden=!ids.length;el('ler').disabled=!ids.length
}
function sec(t,c){return c?'<details><summary>'+esc(t)+'</summary>'+c+'</details>':''}
function link(u,t){if(u.startsWith('../margem.html#')){
  if(window!==window.top)return '<a target="_parent" href="'+esc(u)+'">'+esc(t)+'</a>'
  t+=' (abre em outra aba)'
 }
 return '<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+esc(t)+'</a>'}
function abrir(v,y=0){
 apagarLuz()
 document.body.className=v==='sala'?'lendo':v==='leitura'?'resultado':''
 for(const k of ['inicio','leitura','sala'])el(k).hidden=k!==v
 document.querySelector('main').focus({preventScroll:true})
 scrollTo(0,y)
 el('sala').querySelectorAll('.voltar').forEach(a=>{a.textContent=anterior!=='inicio'?'Voltar à passagem':'Voltar aos sentimentos';a.href='#'+anterior})
}
function sala(e){
 if(e)e.preventDefault()
 anterior=el('leitura').hidden?'inicio':location.hash.slice(1);origemY=scrollY
 if(location.hash!=='#sala')history.pushState(null,'','#sala')
 abrir('sala')
}
function navegar(){
 document.title=edicoes[location.hash.slice(1)]?.titulo||"Sentimentos \u00b7 Encontre uma leitura | Entre S\u00e1bios"
 const h=location.hash.slice(1)
 if(h==='mallika'||Object.hasOwn(edicoes,h)){avulsaAntiga();return}
 if(['sala','sono','prazer','fontes'].includes(h)){
  if(el('sala').hidden)abrir('sala')
  if(h!=='sala')el(h).scrollIntoView()
  else scrollTo(0,0)
 }else abrir(h==='passagem'&&leu?'leitura':'inicio',h==='passagem'?origemY:0)
}
window.onhashchange=navegar
document.querySelectorAll('a[href="#sala"]').forEach(a=>a.onclick=sala)
el('limpa').onclick=()=>{ids=[];atualizar()}
el('esquece').onclick=()=>{recentes.length=0;apagar();history.replaceState(null,'','#inicio');leu=false;el('leitura').replaceChildren();el('limpa').click();el('estado').textContent='Escolhas e leituras esquecidas.';scrollTo(0,0)}
const tipo={exact_quote:'Citação',translated_quote:'Tradução em revisão',traditional:'Texto de tradição',paraphrase:'Paráfrase editorial'}
const paginasDeLeitura={"semente-primeiro-pedido":"../leituras/nachiketa-o-primeiro-pedido/","semente-cheiro":"../leituras/khemaka-o-cheiro-do-pano/","semente-joaozinho":"../leituras/machado-de-assis-o-espelho/","voz-cha":"../leituras/dostoievski-o-cha-de-liza/","l01-corrente":"../leituras/seneca-a-mesma-corrente/","l01-folhas":"../leituras/buda-um-graveto-cai/","l01-musica":"../leituras/fernando-pessoa-pobre-velha-musica/","l02-raia":"../leituras/platao-menon-raia-eletrica/","l02-peras":"../leituras/agostinho-as-peras/","l02-priamo":"../leituras/homero-priamo-e-aquiles/","l03-musico":"../leituras/epicteto-o-musico/","l03-iona":"../leituras/tchekhov-angustia/","l03-vinha":"../leituras/marco-aurelio-a-videira/","l04-pena":"../leituras/jane-austen-persuasao/","l04-chuva":"../leituras/thoreau-solidao-em-walden/","l04-riso":"../leituras/aristoteles-riso-e-raiva/","l05-cartao":"../leituras/du-bois-dupla-consciencia/","l05-tear":"../leituras/andersen-a-roupa-nova-do-imperador/","l05-tiro":"../leituras/montaigne-do-medo/","l06-casa":"../leituras/machado-de-assis-dom-casmurro/","l06-olhar":"../leituras/buda-o-jovem-e-os-hinos/","l06-orvalho":"../leituras/issa-mundo-de-orvalho/","l07-gavetas":"../leituras/emily-dickinson-a-espera/","l07-joelhos":"../leituras/shakespeare-hamlet-oracao-de-claudio/","l07-telhados":"../leituras/verlaine-chora-no-meu-coracao/","l08-cordas":"../leituras/tagore-gitanjali-cancao/","l08-pegada":"../leituras/robinson-crusoe-a-pegada/","l08-labao":"../leituras/camoes-sete-anos-de-pastor/","l09-geada":"../leituras/li-bai-noite-quieta/","l09-carvalho":"../leituras/whitman-o-carvalho/","l09-carta":"../leituras/jane-austen-orgulho-e-preconceito/","l10-bacia":"../leituras/dom-quixote-a-bacia/","l10-marfim":"../leituras/jane-eyre-dois-retratos/","l10-visita":"../leituras/buda-insulto-e-recusa/","l11-sete":"../leituras/wordsworth-somos-sete/","l11-carroca":"../leituras/machado-de-assis-a-cartomante/","l11-tanques":"../leituras/eclesiastes-o-trabalho/","l12-amendoa":"../leituras/katherine-mansfield-miss-brill/","l12-fita":"../leituras/rousseau-a-fita/","l12-metal":"../leituras/platao-o-banquete-as-metades/","l13-penumbra":"../leituras/zhuangzi-sombra-e-penumbra/","l13-peixinhos":"../leituras/grimm-o-rapaz-que-queria-sentir-medo/","l13-botao":"../leituras/proust-a-botina/","l14-lenha":"../leituras/mary-shelley-frankenstein/","l14-cancao":"../leituras/lewis-carroll-a-cancao-do-cavaleiro/","l14-assobio":"../leituras/machado-de-assis-um-homem-celebre/","l15-pomar":"../leituras/william-blake-a-arvore-venenosa/","l15-flores":"../leituras/machado-de-assis-a-carolina/","l15-dorothea":"../leituras/george-eliot-middlemarch/","l16-amanha":"../leituras/buda-uma-noite-bem-vivida/","l16-passo":"../leituras/shakespeare-soneto-130/","l16-muda":"../leituras/dickens-grandes-esperancas/","l17-espelho":"../leituras/buda-o-espelho-de-rahula/","l17-aves":"../leituras/goncalves-dias-cancao-do-exilio/","l17-retrato":"../leituras/montaigne-pinto-a-passagem/","l18-porteiro":"../leituras/kafka-diante-da-lei/","l18-letras":"../leituras/gogol-o-capote/","l18-jangada":"../leituras/buda-a-jangada/","l19-soleira":"../leituras/emily-dickinson-a-alma-escolhe/","l19-roupas":"../leituras/shakespeare-rei-joao-constanca/","l19-tenda":"../leituras/homero-ajax-e-aquiles/","l20-recado":"../leituras/proust-o-beijo-de-boa-noite/","l20-moeda":"../leituras/victor-hugo-jean-valjean-e-a-moeda/","l20-canteiros":"../leituras/tolstoi-tres-perguntas/","l21-relogio":"../leituras/o-henry-o-presente-dos-magos/","l21-marfim":"../leituras/florbela-espanca-lagrimas-ocultas/","l21-prata":"../leituras/alvaro-de-campos-tabacaria/","l22-escada":"../leituras/jane-austen-razao-e-sensibilidade/","l22-testamento":"../leituras/machado-de-assis-o-enfermeiro/","l22-grampo":"../leituras/du-fu-vista-na-primavera/","v2-rai-004-melville":"../leituras/melville-a-parede/","v2-aut-004-nietzsche":"../leituras/nietzsche-o-voo/","v2-cul-004-shakespeare":"../leituras/macbeth-o-oceano/","v2-amo-004-woolf":"../leituras/woolf-amanha/","v2-sau-004-proust":"../leituras/proust-a-xicara/"}
function permissao(c){
 if(c.id==='l06-orvalho')return '<p>'+link('https://ocw.u-tokyo.ac.jp/lecture_files/gf_04/4/notes/ja/GFK2006wb04.pdf#page=22','A revista da associação (março de 2026) escreve ハ. Veja também a grafia は no material da Universidade de Tóquio, p. 22 (PDF).')+'</p>'
 if(c.links.some(([,u])=>u.startsWith('https://www.dhammatalks.org/')))return '<p>'+link('https://creativecommons.org/licenses/by-nc/4.0/deed.pt','Tradução inglesa de Ṭhānissaro Bhikkhu · CC BY-NC 4.0')+'</p>'
 if(c.links.some(([,u])=>u.startsWith('https://suttacentral.net/')))return '<p>'+link('https://creativecommons.org/publicdomain/zero/1.0/deed.pt','Tradução inglesa de Bhikkhu Sujato · CC0')+'</p>'
 return ''
}
const porEscolha={"raiva":{"id":"v2-rai-004-melville","autor":"Herman Melville","primaryFeeling":"raiva","titulo":"A parede de Ahab","rubrica":"Herman Melville · Moby-Dick · XXXVI","antes":"Starbuck embarcou para caçar baleias. Só agora, no convés, descobre que o capitão quer que a tripulação inteira o ajude a se vingar de uma delas. Foi a baleia branca que arrancou a perna de Ahab. Mas como, pergunta o imediato, pode um homem querer vingança de um animal que agiu por instinto?","legenda":"Ahab responde a Starbuck · tradução interpretativa do inglês, com cortes","finalText":"Todas as coisas visíveis, homem, não passam de máscaras de papelão. Mas, em cada acontecimento — no ato vivo, no feito indubitável — alguma coisa desconhecida, embora pensante, projeta de trás da máscara irracional os contornos de suas feições.\n\nSe o homem há de golpear, que golpeie através da máscara! Como poderá o prisioneiro alcançar o que está do lado de fora, senão atravessando a parede? Para mim, a baleia branca é essa parede, empurrada contra mim. Às vezes penso que nada existe além dela. Mas isso basta.\n\n[…]\n\nNão me fale de blasfêmia, homem. Eu golpearia o próprio sol, se ele me insultasse.","olhar":"Se a baleia fosse apenas uma parede, talvez valesse a pena perguntar o que há do outro lado. Ahab chega a fazer essa pergunta. Por um instante, admite a possibilidade de não haver nada. A caçada poderia acabar ali. O que ele diz em seguida é que isso basta.","pergunta":"O que mudaria para Ahab se Starbuck tivesse razão sobre a baleia?","fonte":"Herman Melville, Moby-Dick, capítulo 36, The Quarter-Deck. A objeção de Starbuck é recontada na abertura. A fala do capitão foi vertida pelo Entre Sábios. Entre a parede e o sol, Ahab diz que fará recair seu ódio sobre a baleia, seja ela a causa ou o instrumento.","links":[["Consultar a obra","https://www.gutenberg.org/files/2701/2701-h/2701-h.htm"]],"motivo":"No convés do Pequod, Starbuck faz uma objeção à vingança do capitão. Ahab lhe pede que imagine um prisioneiro diante de uma parede."},"autoconhecimento":{"id":"v2-aut-004-nietzsche","autor":"Friedrich Nietzsche","primaryFeeling":"autoconhecimento","titulo":"Se ela me abandonar","rubrica":"Friedrich Nietzsche · Assim falou Zaratustra · Prólogo, § 10","antes":"É meio-dia. Zaratustra ouve um grito e olha para o alto. Uma águia descreve grandes círculos no ar. Traz uma serpente enroscada no pescoço. Pelo modo como se enrosca, a serpente parece ir com a águia como uma amiga. Zaratustra reconhece seus dois animais, o mais orgulhoso e o mais sábio. Pede que o guiem.","legenda":"Zaratustra · tradução interpretativa do alemão","finalText":"Quem me dera ser mais sábio! Quem me dera possuir a sabedoria profunda da serpente!\n\nMas estou pedindo o impossível. Por isso, peço à minha altivez que acompanhe sempre a minha sabedoria.\n\nE, se um dia minha sabedoria me abandonar — ah, ela gosta de voar para longe! — que minha altivez ainda voe ao lado de minha insensatez.","olhar":"O pedido muda três vezes. Primeiro, ser sábio como a serpente. Depois, que a altivez e a sabedoria viajem juntas. Por fim, se a sabedoria levantar voo sozinha, ele ainda quer companhia. Agora, para a sua insensatez. Que espécie de orgulho aceitaria voar ao lado dela?","pergunta":"Se você se descobrisse inteiramente enganado, o que o seu orgulho faria naquele instante?","fonte":"Friedrich Nietzsche, Also sprach Zarathustra, fim do prólogo, § 10. A abertura reconta a cena. Na tradução do Entre Sábios, Klugheit é sabedoria, Stolz é altivez e Thorheit é insensatez. A palavra também admite a leitura de loucura no sentido de tolice ou desatino. A imagem do voo pertence à fala.","links":[["Consultar a obra","https://www.gutenberg.org/files/7205/7205-h/7205-h.htm"]],"motivo":"Zaratustra vê uma serpente voar com uma águia. Começa pedindo sabedoria e termina imaginando o dia em que ela o abandonar."},"culpa":{"id":"v2-cul-004-shakespeare","autor":"William Shakespeare","primaryFeeling":"culpa","titulo":"A cor do mar","rubrica":"William Shakespeare · Macbeth · II, 2","antes":"Batem à porta. Macbeth acabou de matar Duncan, o rei que dormia como hóspede em sua casa. A mulher lhe disse que fosse buscar água. Agora ele está sozinho e olha para as mãos.","legenda":"Macbeth · tradução do inglês pelo Entre Sábios","finalText":"Será que todo o oceano do grande Netuno lavará este sangue da minha mão? Não. Antes esta mão tingirá de vermelho os mares sem conta, tornando rubro o verde das águas.","olhar":"Na pergunta de Macbeth, a mão cabe no oceano. Na resposta, o oceano cabe na mão. Pouco depois, Lady Macbeth volta com as mãos da mesma cor. Calcula que um pouco de água será suficiente para os dois.","pergunta":"O que cada um dos dois espera que a água leve embora?","fonte":"William Shakespeare, Macbeth, ato II, cena 2. Netuno é o deus romano do mar. O trecho começa na pergunta sobre o oceano. A resposta de Lady Macbeth está resumida no comentário.","links":[["Consultar a obra","https://www.folger.edu/explore/shakespeares-works/macbeth/read/2/2/"]],"motivo":"Alguém bate à porta do castelo. Macbeth olha para a mão e imagina que cor teria o oceano se tentasse lavá-la nele."},"amor":{"id":"v2-amo-004-woolf","autor":"Virginia Woolf","primaryFeeling":"amor","titulo":"O tempo amanhã","rubrica":"Virginia Woolf · Ao farol · A janela, XIX","antes":"O pequeno James queria ir ao farol no dia seguinte. A mãe deixou aberta a possibilidade. O pai disse que o tempo estaria ruim. Os dois discutiram. Agora é noite. A sra. Ramsay tem nas mãos a meia que vinha tricotando. O marido a observa. Desta vez é ele quem espera ouvir alguma coisa.","legenda":"Cena recontada e condensada do inglês pelo Entre Sábios","finalText":"Ele queria que ela lhe dissesse que o amava. Mas ela não conseguia; nunca soubera dizer o que sentia.\n\nEntão se voltou para ele e sorriu. Embora não tivesse pronunciado uma palavra, ele sabia — é claro que sabia — que ela o amava.\n\nSorrindo, olhou pela janela.\n\n— É, você tinha razão. Amanhã vai chover. Vocês não vão poder ir.\n\nE olhou para ele, sorrindo. Tinha triunfado outra vez. Não o dissera. Ainda assim, ele sabia.","olhar":"Ela lhe dá razão a respeito do tempo. Pouco antes, ele desejava que ela dissesse que o amava. É ela quem se sente vitoriosa ao fim da cena. A vitória depende de uma coisa delicada. Só temos a certeza dela de que ele entendeu.","pergunta":"Se ele tivesse dito “eu sei”, de qual das duas coisas estariam falando?","fonte":"Virginia Woolf, To the Lighthouse, I, The Window, seção XIX. A abertura volta também à seção I. O trecho é uma condensação da narração, em terceira pessoa. Mantivemos no fim a conversa sobre o tempo, em tradução de trabalho do Entre Sábios.","links":[["Consultar a obra","https://www.gutenberg.net.au/ebooks01/0100101h.html"]],"motivo":"Ela sabe o que o marido espera ouvi-la dizer. Com o tricô na mão, olha para ele e fala do tempo que fará amanhã."},"saudade":{"id":"v2-sau-004-proust","autor":"Marcel Proust","primaryFeeling":"saudade","titulo":"Uma cidade na xícara","rubrica":"Marcel Proust · No caminho de Swann · Combray, I","antes":"Ele chega em casa com frio. A mãe oferece chá. Primeiro recusa, depois aceita. Leva à boca uma colherada em que deixou amolecer um pedacinho de bolo. Sente uma alegria enorme, sem saber por quê. Bebe uma segunda vez. Na terceira, o efeito já é menor. Pousa a xícara.","legenda":"Narração de Proust · tradução condensada do francês pelo Entre Sábios","finalText":"E, de repente, a lembrança apareceu. Aquele gosto era o do pequeno pedaço de madeleine que, nas manhãs de domingo em Combray, minha tia Léonie me oferecia depois de mergulhá-lo em sua infusão de chá ou de tília.\n\nAssim que reconheci esse sabor, a velha casa cinzenta voltada para a rua veio juntar-se ao pequeno pavilhão do jardim. Com a casa retornaram a cidade, as ruas, a praça, os caminhos, as flores e as pessoas.\n\nToda Combray e seus arredores — tudo aquilo que adquiria forma e solidez — saiu, cidade e jardins, da minha xícara de chá.","olhar":"Havia anos que ele via aqueles bolinhos nas vitrines. Podia reconhecê-los, comprá-los, dizer como se chamavam. Para que a casa da tia aparecesse, faltava uma coisa que não se podia ver na vitrine. E, quando ela veio, trouxe consigo até as ruas por onde se chegava à casa.","pergunta":"Você se lembra de alguma vez em que a alegria ou a tristeza chegou antes da lembrança?","fonte":"Marcel Proust, Du côté de chez Swann, primeira parte, Combray, I. A madeleine é um pequeno bolo em forma de concha. O trecho reúne, em versão condensada do Entre Sábios, o reconhecimento do sabor e o fim da passagem. No intervalo, o narrador se pergunta por que ver o bolo tantas vezes não bastou.","links":[["Consultar a obra","https://fr.wikisource.org/wiki/Du_c%C3%B4t%C3%A9_de_chez_Swann/Texte_entier"]],"motivo":"Uma colherada de chá com migalhas de bolo traz alegria a um homem que ainda não consegue se lembrar de nada."}}
const aoLado={"l09-carta":["autoconhecimento","../leituras/seneca-a-carga/","A carga do navio · Sêneca"],"l15-pomar":["raiva","../leituras/seneca-o-julgamento/","E o teu amigo? · Sêneca"],"l09-geada":["saudade","../leituras/garrett-saudades/","Um ramo para Pepita · Almeida Garrett"],"l02-raia":["confusao","../leituras/rilke-as-perguntas/","Livros numa língua estranha · Rainer Maria Rilke"],"l07-telhados":["tristeza","../leituras/rilke-uma-tristeza-passa/","Por onde passou? · Rainer Maria Rilke"],"l19-roupas":["luto","../leituras/george-eliot-carta-a-lytton/","Quase uma semana · George Eliot"],"l03-musico":["inseguranca","../leituras/marco-aurelio-em-voz-alta/","Um dia pensando em voz alta · Marco Aurélio"],"l05-tiro":["medo","../leituras/montaigne-o-alferes/","Trezentos passos de bravura · Michel de Montaigne"],"semente-joaozinho":["solidao","../leituras/pessoa-os-amigos-espectrais/","Respostas rápidas ao que ninguém disse · Fernando Pessoa"],"l09-carvalho":["solidao","../leituras/rilke-o-oficio/","Uma casa no meio dos outros · Rainer Maria Rilke"],"l12-fita":["culpa","../leituras/george-herbert-amor-iii/","Um lugar à mesa · George Herbert"],"l13-penumbra":["autoconhecimento","../leituras/sor-juana-o-piao/","Um punhado de farinha · Sor Juana Inés de la Cruz"],"l17-aves":["saudade","../leituras/sei-shonagon-as-estacoes/","Três pássaros, quatro, dois · Sei Shōnagon"],"l16-passo":["amor","../leituras/safo-fragmento-31/","Do outro lado da conversa · Safo"],"l11-tanques":["falta_de_proposito","../leituras/lima-barreto-enquanto-a-planta-cresce/","Enquanto a planta cresce · Lima Barreto"]}
const completos={"semente-joaozinho":["../contos/o-espelho-machado/","O Espelho"],"l18-porteiro":["../contos/diante-da-lei/","Diante da Lei"],"l14-assobio":["../contos/um-homem-celebre/","Um homem célebre"],"l11-carroca":["../contos/a-cartomante/","A cartomante"],"l22-testamento":["../contos/o-enfermeiro/","O enfermeiro"]}
function ler(rota=ids,livre=null,primeira=null){
 const parcial=rota.length<ids.length
 const nomes=r=>r.map(id=>labels[id]).join(' e ')
 const caminhos=recortes(ids)

 if(!ids.length)return
 const area=el('leitura'), resultado=livre?{content:livre,alternativas:0,motivo:livre.motivo}:(primeira||passagem(rota,ids)), c=resultado?.content
 const marca=ids.map(id=>esc(labels[id])).join(' · ')
 let html='<a href="#inicio" class="voltar">Escolher sentimentos</a><small>'+marca+'</small>'
 if(c){
  if(parcial)html+='<p class="recorte">Esta leitura vem de '+esc(nomes(rota))+'. <button class="texto" id="retomar">Voltar à escolha completa</button></p>'
  html+='<article class="rainha pagina"><h1>'+esc(c.titulo)+'</h1><small>'+esc(c.rubrica)+'</small>'+
   '<p class="situacao">'+esc(c.antes)+'</p><small class="credito">'+esc(c.legenda)+'</small>'+'<blockquote class="'+(c.poema?'poema':c.id==='semente-joaozinho'?'frase':'longo')+'">'+(c.poema?esc(c.finalText).split('\n').map(v=>'<span>'+v+'</span>').join('\n'):esc(c.finalText))+'</blockquote>'+
   (c.nota&&!c.abrirNota?'<div class="depois"><small>Depois · resumo do Entre Sábios</small>'+texto(c.nota)+'</div>':'')+'</article>'
  if(c.abrirNota)html+=sec(c.abrirNota,'<div data-nosnippet><small>Depois · resumo do Entre Sábios</small>'+texto(c.nota)+'</div>')
  html+=sec('Uma leitura possível · Entre Sábios',c.olhar&&texto(c.olhar))+sec('Uma pergunta',c.pergunta&&texto(c.pergunta))+
   sec('Obra e fonte',texto(c.fonte)+c.links.map(([t,u])=>'<p>'+link(u,t)+'</p>').join('')+permissao(c))+
   sec('Como chegou até aqui?',livre?texto('Você escolheu continuar a leitura de '+nomes(rota)+' com esta obra.'):texto(resultado.motivo)+texto('Na seleção de '+esc(nomes(rota))+', '+(resultado.alternativas>1?'há outras leituras. Damos preferência às que ainda não apareceram nesta visita.':'esta é a única leitura por enquanto.')))
 }else{
  html+='<article class="rainha pagina"><h1>Por enquanto</h1>'+texto('Ainda não temos uma leitura para '+(ids.length>1?'essa combinação.':'esse sentimento.'))+
   (caminhos.length?texto('Se quiser, pode ler por uma parte do que escolheu. Sua escolha continua a mesma.')+
   '<div class="caminhos">'+caminhos.map((r,i)=>'<button class="forte" data-recorte="'+i+'">Ler por '+esc(nomes(r))+'</button>').join('')+'</div>':'')+
   texto('Também pode visitar um conto.')+'</article><div class="obra">'+
   link('../margem.html#cavalo','A parte de trás do cavalo · um conto de carnaval')+
   link('../margem.html#fio','O fio vermelho · dois contos entre Baudelaire e Zhuangzi')+'</div>'
 }
 // Um convite só depois da passagem integral e só para a escolha singular.
 const extra=ids.length===1 && c && !parcial && !livre && (porEscolha[ids[0]] ||
  (ids[0]==='falta_de_proposito' && c.id!=='l15-dorothea' && colecao.find(x=>x.id==='l15-dorothea')))
 if(extra)html+='<div class="obra"><small>Se quiser continuar</small><button class="texto" id="ir-obra">'+esc(extra.titulo)+' · '+esc(extra.autor)+' →</button></div>'
 if(ids.length===1 && c && !parcial && !livre){
  const vizinha=aoLado[c.id], conto=completos[c.id]
  if(conto)html+='<div class="obra">'+link(conto[0],'Ler o conto inteiro · '+conto[1]+' ↗')+'</div>'
  if(vizinha && ids[0]===vizinha[0])html+='<div class="obra">'+link(vizinha[1],vizinha[2]+' ↗')+'</div>'
 }
 if(livre)html+='<p><button class="texto" id="voltar-obra">← Voltar a '+esc(primeira.content.titulo)+'</button></p>'
 if(c)html+='<p class="indice"><a href="'+esc(paginasDeLeitura[c.id])+'" target="_blank" rel="noopener noreferrer">Abrir esta leitura em outra aba ↗</a></p>'
 if(c?.id==='l05-tear')html+='<div class="obra">'+link('../margem.html#patinho','Outra história de Andersen · O patinho feio')+'</div>'
 if(c && ids.length===1 && !parcial && !livre)html+='<p class="indice">'+link('../leituras/','Escolher pelo índice de leituras ↗')+'</p>'
 if(resultado?.alternativas>1)html+='<div class="acoes"><button id="outra" class="forte">Outra leitura</button></div>'
 area.innerHTML=html+'<div class="acoes"><a href="#inicio">Mudar a escolha</a></div>'
 if(extra)el('ir-obra').onclick=()=>ler(rota,extra,resultado)
 if(livre)el('voltar-obra').onclick=()=>{
  ler(rota,null,primeira)
  const b=el('ir-obra')
  if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'center'})}
 }
 if(c)window.Estante?.acoes(area.querySelector('article'),c.id)
 area.querySelectorAll('[data-recorte]').forEach(b=>b.onclick=()=>ler(caminhos[Number(b.dataset.recorte)]))
 if(parcial&&c)el('retomar').onclick=()=>ler()
 if(resultado?.alternativas>1){
  const escolha=ids.slice()
  el('outra').onclick=()=>{ids=escolha.slice();atualizar();ler(rota)}
 }
 leu=true;origemY=0
 if(location.hash!=='#passagem')history.pushState(null,'','#passagem')
 abrir('leitura')
 const q=area.querySelector('blockquote')
 if(q)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(q.offsetHeight&&scrollY<3)lume(q.getBoundingClientRect().top>innerHeight-74?area.querySelector('.situacao'):(q.querySelector('span')||q),-1)}))
}

function avulsaAntiga(){
 const ed=edicoes[location.hash.slice(1)],c=ed?catalogo.find(x=>x.id===ed.id):mallika
 const area=el('leitura'),f=c.source||{},perfil=ed?ed.voz:c.profile
 const inicio='<a class="voltar" target="_parent" href="../margem.html#sentimentos">Explorar Sentimentos</a>'
 let html=inicio+'<small>Leitura avulsa</small>'+(ed?compor(ed):paginaDaRainha(c))
 let ficha=texto(f.title||'Obra não indicada')+(f.section?texto(f.section):'')+(f.translator?texto(f.translator):c.attributionType==='translated_quote'?texto('Tradutor não identificado.'):'')+texto('Referência registrada pelo Entre Sábios.')+(/^https:\/\//i.test(f.url)?link(f.url,'Consultar referência'):'')
 if(c===mallika)ficha+=link('https://www.dhammatalks.org/suttas/KN/Ud/ud5_1.html','Cotejar a versão de Ṭhānissaro Bhikkhu')+'<p>'+link('https://creativecommons.org/licenses/by-nc/4.0/deed.pt','Licença CC BY-NC 4.0')+'</p>'

 if(ed)ficha=texto(ed.fonte)+link(ed.url,ed.link)
 if(ed===edicoes.escavacao)html+='<div class="obra">'+link('../margem.html#aurora','Debaixo da aurora · o que ele foi fazer lá embaixo?')+'</div>'
 html+=sec('Uma leitura possível · Entre Sábios',texto(ed?.explicacao||c.editorialExplanation))+sec('Uma pergunta',texto(ed?.pergunta||c.editorialQuestion))+sec('Quem fala aqui?',texto(perfil))+sec('Obra e fonte',ficha)
 area.innerHTML=html+'<div class="acoes">'+inicio+'</div>'
 window.Estante?.acoes(area.querySelector('article'),location.hash.slice(1))
 leu=false;origemY=0;abrir('leitura')
}
function paginaDaRainha(c){
 const partes=c.finalText.split('\n\n')
 const versos=partes.pop()
 return '<article class="rainha"><h1>A pergunta de <em>Mallikā</em></h1><small>Udāna 5.1 · Tradução de trabalho</small>'+
 '<blockquote class="longo">'+esc(partes.slice(0,5).join('\n\n'))+'</blockquote>'+
 '<svg class="espelho" aria-hidden="true" viewBox="0 0 180 26"><path d="M0 13 Q48 13 66 6 C94 -6 110 32 86 22 C64 13 91 -6 114 6 Q132 13 180 13" fill="none" stroke="currentColor"/><circle cx="90" cy="13" r="2.5" fill="currentColor"/></svg>'+
 '<blockquote class="longo relato">'+esc(partes.slice(5).join('\n\n'))+'</blockquote>'+
 '<blockquote class="versos">'+esc(versos)+'</blockquote>'+
 '<p class="nota">Udāna 5.1 · O rei. O título desta leitura é editorial.</p></article>'
}

el('ler').onclick=()=>ler()
atualizar();navegar()
if(entradaEmFoco&&!el('inicio').hidden)
 focos.find(b=>b.dataset.sentimento===entradaEmFoco)?.focus()
}

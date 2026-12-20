// A ficha selecionada conserva seu ID e suas condições. A edição só atua na leitura.
const edicoes={
 carta:{
  id:'v2-lut-002-george-eliot',nome:'George Eliot',sentimento:'Luto',
  titulo:'Quase uma semana',rubrica:'George Eliot a Mrs. Robert Lytton · 25 de julho de 1871',
  trecho:'Esta manhã chegou a carta de seu marido. Se eu não soubesse que minhas palavras levariam quase uma semana para chegar até a senhora, por ora me absteria de escrever, pois sinto que nos primeiros dias da dor é melhor guardar silêncio. Por muito tempo depois de uma grande perda, nossa única companhia é a pessoa que perdemos.\n\nAinda assim, espero que lhe faça algum bem receber sinais do amor de seus amigos e lembrar-se de que tem morada no afeto deles, uma morada que o seu sofrimento torna maior. Há semanas meu pensamento vai ao seu encontro, e a falta de notícias me encheu de tamanho receio que sofri o luto de antemão. Sentia que a senhora provavelmente atravessava a dor mais amarga que já conhecera.',
  fim:'[…]\n\nMas nunca me escreva, a não ser para satisfazer um desejo seu. Que toda ajuda verdadeira a cerque, querida Mrs. Lytton, e, quando puder pensar em mim, creia-me sua, com sincera afeição.',
  legenda:'Tradução de trabalho do inglês · início e fecho da carta, com um corte.',
  nota:'Na edição organizada por J. W. Cross, a nota 15 situa a carta pouco antes da morte do filho mais velho da destinatária. A datação é do editor. Eliot escreve sobre o que temeu na ausência de notícias.',
  explicacao:'Se a carta chegasse hoje, Eliot não a escreveria. O que lhe permite sentar-se à mesa e escrever é a demora do correio.\n\nHá outra demora que ela aceita correr o risco de enfrentar. A falta de notícias já a fez sofrer e, ainda assim, no fim da carta, ela abre mão de cobrar uma resposta.',
  pergunta:'O que muda entre receber uma carta e ficar devendo uma carta?',
  motivo:'Eliot quer fazer companhia sem ocupar o lugar de quem faz falta. Até o tempo que uma carta leva para chegar entra nessa escolha.',
  voz:'George Eliot era o nome literário de Marian Evans. Nesta carta, o tempo de viagem das palavras faz parte do que ela tem a dizer.',
  fonte:'George Eliot’s Life as Related in Her Letters and Journals · organização de J. W. Cross, vol. III, pp. 99–100, nota 15. Trechos em tradução de trabalho do Entre Sábios. O título é editorial.',
  url:'https://www.gutenberg.org/files/43045/43045-h/43045-h.htm',link:'Ler em inglês · procure “25th July, 1871”'
 },
 escavacao:{
  id:'v2-tri-003-nietzsche',nome:'Friedrich Nietzsche',sentimento:'Tristeza',
  titulo:'O homem que cava',rubrica:'Friedrich Nietzsche · Aurora, prefácio, § 1',
  trecho:"Neste livro encontra-se um “subterrâneo” a trabalhar. Alguém que perfura, que escava, que solapa.\n\nVê-se, supondo que se tenham olhos para semelhante trabalho das profundezas, como ele avança devagar, ponderado, com suave inexorabilidade, sem deixar transparecer muito a aflição que toda longa privação de luz e ar traz consigo. Poderíamos até dizer que está contente com seu trabalho às escuras.\n\nNão parece que alguma fé o guia, que um consolo o compensa?\n\nQue talvez ele queira ter a sua própria e longa escuridão, o que nele é incompreensível, oculto, enigmático, porque sabe o que também há de ter: sua própria manhã, sua própria redenção, sua própria aurora?…\n\nDecerto, ele voltará. Não lhe perguntem o que quer lá embaixo. Ele mesmo lhes dirá, esse aparente Trofônio e subterrâneo, assim que tiver voltado a “ser homem”.",
  legenda:'Tradução de trabalho do alemão · início do prefácio.',
  explicacao:'O homem que cava parece saber que terá sua manhã. Já quem o observa tenta adivinhar por que ele quis descer. É possível que os dois tenham certezas diferentes.\n\nQuando o homem enfim toma a palavra, não convida os amigos a segui-lo. Conta que foi escavar o chão em que os filósofos costumavam confiar. Esse chão era a moral.',
  pergunta:'De fora, o que permitiria distinguir alguém perdido no escuro de alguém absorto em seu trabalho?',
  motivo:'A falta de luz e o gosto pelo trabalho aparecem juntos. Quem vê apenas um dos dois pode se enganar a respeito de quem está lá embaixo.',
  voz:'No primeiro parágrafo do prefácio, Nietzsche olha o investigador de fora. No segundo, o próprio investigador se dirige aos amigos.',
  fonte:'Friedrich Nietzsche, Morgenröthe, prefácio da edição de 1887, § 1. Tradução de trabalho do Entre Sábios. O título desta leitura é editorial.',
  url:'https://www.textlog.de/nietzsche/schriften/morgenroete/vorrede',link:'Conferir o prefácio em alemão'
 }
}

function compor(e){
 return '<article class="rainha pagina"><h1>'+esc(e.titulo)+'</h1><small>'+esc(e.rubrica)+'</small>'+
 '<blockquote class="longo">'+esc(e.trecho)+'</blockquote>'+
 (e.fim?'<blockquote class="longo relato">'+esc(e.fim)+'</blockquote>':'')+
 '<p class="nota">'+esc(e.legenda)+'</p>'+(e.nota?'<details class="nota margemCarta"><summary>Nota da edição sobre a família de Mrs. Lytton</summary><p>'+esc(e.nota)+'</p></details>':'')+'</article>'
}

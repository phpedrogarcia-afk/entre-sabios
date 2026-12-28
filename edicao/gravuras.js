// Caderno de leitura. O parágrafo permanece intacto. A última letra da
// expressão escolhida é o sinal para a próxima gravura, inclusive ao voltar.
(() => {
  'use strict'
  if (window.GravurasEntreSabios) return
  const acervo = {"a-cartomante":[[-1,"","cartomante-1","Rita fala de frente para Camilo. Ele ri, de perfil contra a janela.",47,33,"@cartasp-1"],[14,"estendendo-lhe a mão","cartomante-2","A bordo, Rita estende a mão a Camilo. Vilela, de barba escura, acompanha o gesto.",58,39,"@cartasp-2"],[17,"e jogavam às noites","cartomante-3","Sobre o tabuleiro de xadrez, os dois trocam um olhar à luz de um lampião.",48,39,"@cartasp-3"],[19,"uma carta anônima","cartomante-4","Camilo lê uma folha dobrada. Há um envelope sobre a mesa.",54,41,"@cartasp-4"],[29,"uma carroça, que caíra","cartomante2-1","Do tílburi, Camilo vê uma carroça tombada. Vários homens tentam erguê-la.",69,51,"@encontrop-1"],[34,"Voltou três cartas sobre a mesa","cartomante2-2","A mulher olha para Camilo por baixo das sobrancelhas. Três cartas sobre a mesa.",40,50],[45,"começou a despencá-las e comê-las","cartomante2-3","Sobre o prato, os dedos destacam uma passa do cacho.",46,55],[55,"empurrou a porta de ferro do jardim","cartomante2-4","A mão de Camilo no portão de ferro. Do outro lado dos degraus, a porta da casa.",58,49,"@encontrop-2"]],"a-sexta-noite":[[-1,"","sexta-1","Um pinheiro se inclina sobre o portão vermelho. Entre a gente reunida, veem-se as rodas dos riquixás.",44,46],[11,"pequeno barrete de corte","sexta-2","De costas para os curiosos, no alto do andaime, Unkei ergue o malho contra a madeira.",53,41],[16,"de ventas escancaradas","sexta-3","Do pedaço de madeira saem o perfil de um nariz e uma lasca ainda suspensa no ar.",52,53],[21,"uma pilha deles ali","sexta-4","Num quintal, o formão e o martelo descansam num toco, ao lado da lenha cortada.",57,75]],"diante-da-lei":[[-1,"","lei-1","Um homem se curva na direção da entrada aberta. Ao lado dele o porteiro está ereto.",51,34,"@portasp-1"],[5,"dias e anos.","lei-2","Um banquinho junto ao portal imenso. O homem já tem os cabelos grisalhos.",76,61],[10,"um clarão que irrompe","lei-3","Um clarão atravessa a porta e toca a palma de uma mão junto ao casaco de peles.",36,36],[11,"tem de se inclinar muito","lei-4","Agora é o porteiro que se curva, o rosto junto ao ouvido do velho.",65,35]],"o-enfermeiro":[[-1,"","enfermeiro-1","Ao lado da cama, uma mão envelhecida detém a pena sobre o papel.",53,49,"@procopiop-1"],[6,"dous olhos de gato que observa","enfermeiro-2","Reclinado numa cadeira de palhinha, o coronel ergue os olhos. O sol bate na varanda.",43,31,"@procopiop-2"],[11,"fui aprontar a mala","enfermeiro-3","Procópio interrompe o gesto de dobrar a roupa. O coronel está à porta do quarto.",53,38,"@procopiop-3"],[22,"adormeci também","enfermeiro-4","Um romance aberto no colo de Procópio. A mão dele pende do braço da cadeira.",39,43,"@procopiop-4"],[26,"as estrelas fulguravam","enfermeiro2-1","De costas, Procópio abre a janela para uma noite estrelada.",42,38],[31,"Meti os olhos no chão","enfermeiro3-2","Ao sol, Procópio aperta o chapéu contra o peito. Os homens de preto descem a rua.",48,37],[35,"fui a meu irmão","enfermeiro3-3","Dois rostos inclinados sobre a mesma carta.",54,38],[49,"todo de mármore","enfermeiro2-4","A sombra dos galhos atravessa o mármore novo. Ao redor do túmulo cresce o mato.",68,49]],"o-espelho-machado":[[-1,"","espelho-1","Cavalheiros à luz das velas em Santa Teresa. As janelas dão para a baía enluarada.",46,37,"@encontrop-3"],[11,"que concerta a ponta do charuto","espelho-2","Jacobina tem os olhos baixos, as duas mãos no charuto.",57,52],[12,"Chamava-me o seu alferes.","espelho-3","O rapaz de farda, cercado pela família. Uma senhora pousa a mão sobre o peito dele.",46,38],[12,"uns delfins esculpidos","espelho-4","Num quarto simples, dois golfinhos dourados no alto do espelho. No vidro, uma janela azul.",54,31,"@portasp-3"],[22,"Galos e galinhas tão-somente","espelho2-1","Pela porta aberta, o terreiro vazio. Duas galinhas ciscam ao sol.",62,52,"@portasp-4"],[22,"no velho relógio da sala","espelho2-2","Uma réstia de luz no pêndulo de latão.",65,66],[28,"vaga, esfumada, difusa","espelho2-3","No vidro do espelho, as feições se desfazem. Mal se distingue um vulto.",50,42],[32,"o vidro reproduziu então a figura integral","espelho2-4","A moldura permanece no mesmo lugar. O rosto do alferes e os botões da farda têm contornos nítidos.",50,42]],"o-homem-que-sabia-javanes":[[-1,"","javanes-1","Na confeitaria, Castelo se inclina para o amigo. Entre os dois há dois copos de cerveja.",55,42],[14,"escrevia estes calungas na areia","javanes-2","Com uma folha na mão, Castelo risca a areia com a ponta de um graveto.",42,68],[30,"tiririca e o carrapicho","javanes-3","O mato sobe pelo jardim da velha casa. Junto à porta azul um homem tira o chapéu.",63,50],[32,"o lenço de alcobaça na mão","javanes-4","O barão segura um lenço estampado diante dos grandes retratos da sala.",66,36],[54,"papel amarelado e grosso","javanes2-1","A mão de anel pousa no livro. A lombada de couro está gasta.",40,49,"@castelop-1"],[61,"como se estivesse a ouvir palavras de um anjo","javanes2-2","Ao lado do livro aberto, o velho olha para cima embevecido. Castelo sorri de soslaio.",42,32,"@castelop-2"],[68,"concertou o pince-nez no nariz","javanes2-3","De mãos na cintura, o homem de pince-nez interroga Castelo. Os demais se espremem para ouvir.",46,40,"@castelop-3"],[79,"recebi uma ovação","javanes2-4","De chapéu erguido, Castelo desembarca entre lenços brancos. Ao fundo, a baía.",50,45,"@castelop-4"]],"o-lobo-e-o-cordeiro":[[-1,"","lobo-1","O focinho de um cordeiro abre círculos na superfície da água.",35,58],[2,"Quem te dá tamanha ousadia","lobo-2","Um lobo se debruça na margem de pedra.",46,42],[3,"mais de vinte passos abaixo","lobo-3","Lá no alto está o lobo. A corrente desce pelas pedras até o cordeiro, bem mais abaixo.",50,49,"inteira","@portasp-2"],[7,"sem mais forma de processo.","lobo-4","O riacho continua correndo. Um pouco de lã ficou preso às raízes.",76,58]],"o-vendedor-de-cabul":[[-1,"","cabul-1","Mini se debruça sobre a mesa do pai. Ele para de escrever e se vira para escutá-la.",56,32,"@cabulp-1"],[12,"caixas de uvas na mão","cabul-2","De turbante vermelho e sacola ao ombro, o vendedor de uvas olha da rua para a janela.",51,25,"@cabulp-2"],[19,"escutava sorrindo","cabul-3","Mini fala com a mão no ar. Sentado à altura dela, Rahmat sorri.",51,36,"@cabulp-3"],[44,"uma fileira de camelos carregados","cabul-4","Uma caravana quase desaparece entre duas montanhas avermelhadas.",66,72,"@cabulp-4"],[55,"o rosto de Rahmat se iluminou","cabul3-1","Entre os dois guardas, Rahmat olha para trás com um sorriso.",49,29],[69,"não tinha mais os cabelos compridos","cabul2-2","Sem turbante e sem a sacola, Rahmat surge à porta. No pátio, o toldo da festa.",74,28],[85,"a impressão de uma mão pequenina","cabul2-3","Uma folha muito dobrada sobre a mesa. Uma mão pequena deixou nela a marca de cinco dedos.",45,48],[86,"Mini, vestida de noiva","cabul2-4","Ao lado do pai, Mini baixa os olhos. A luz passa pela seda vermelha.",61,30,"@encontrop-4"]],"um-homem-celebre":[[-1,"","celebre-1","No meio do baile, Pestana enxuga o rosto enquanto uma moça lhe fala.",51,40,"@musicop-1"],[10,"uns dez retratos que pendiam da parede","celebre-2","Pestana ao piano, de camisa branca. Do alto da parede os retratos parecem olhá-lo.",50,39,"@musicop-2"],[15,"a inspiração não vinha","celebre-3","Uma mão parada junto ao teclado. Ao lado, uma xícara de café.",53,57,"@musicop-3"],[24,"uma polca buliçosa","celebre-4","A luz da manhã entra pela janela. Pestana joga a cabeça para trás ao piano.",49,37,"@musicop-4"],[34,"esgotou-se logo a primeira edição","celebre2-1","Uma mulher estende a mão para receber a partitura. Na rua, a fila continua.",57,49,"@musicop2-1"],[49,"Maria assentou-se ao piano","celebre2-2","Maria toca. De pé, atrás dela, Pestana fecha os olhos.",32,40,"@musicop2-2"],[53,"na vizinhança havia um baile","celebre2-3","No quarto escuro, o perfil do músico. Do outro lado da rua há pares dançando à luz dos lustres.",59,47,"@musicop2-3"],[68,"quando lhe apareceu o editor","celebre2-4","O editor segura o chapéu nas mãos. Pestana lhe sorri, recostado nos travesseiros.",56,45,"@musicop2-4"]],"uma-pequena-coisa":[[-1,"","pequena2-1","Numa avenida quase vazia, o homem de azul puxa o riquixá. Um portão se ergue ao longe.",34,47],[3,"se enganchar na vara","pequena2-2","Um pedaço da roupa está preso na madeira. A mão da mulher se apoia no chão.",61,72],[11,"Era precisamente para aquela porta","pequena2-3","Vistos de costas, o puxador e a mulher caminham juntos em direção à porta vazia.",50,42],[16,"um grande punhado de moedas de cobre","pequena2-4","Moedas na palma da mão do passageiro. À frente dele, o policial.",50,43]]}
  const base = new URL('../contos/gravuras/', document.currentScript.src)
  const endereco = nome => new URL(nome+'.webp',base).href
  const el = (tipo, classe) => {
    const n = document.createElement(tipo)
    n.className = classe
    return n
  }

  function ultimaLetra(p, fim) {
    if (!p) return null
    const inicio = p.textContent.indexOf(fim)
    if (inicio < 0) return null
    let resto = inicio + fim.length
    const nos = document.createTreeWalker(p, NodeFilter.SHOW_TEXT)
    for (let no; (no = nos.nextNode()); resto -= no.length) {
      if (resto > no.length) continue
      const r = document.createRange()
      r.setStart(no, resto-1)
      r.setEnd(no, resto)
      return r
    }
    return null
  }

  function instalar(host, slug, janela) {
    const cenas = acervo[slug]
    if (!Array.isArray(cenas) || host.classList.contains('es-ilustrada')) return
    const artigo = janela ? host : host.querySelector('article')
    const ps = artigo.querySelectorAll(janela ? ':scope > p:not(.es-discreto)' : 'section[data-es-conto]:first-of-type > p')
    const marcas = cenas.map(([pos,fim]) => pos < 0 ? artigo : ultimaLetra(ps[pos], fim))
    if (marcas.some(m => !m)) return
    const cab = janela?.querySelector('.es-cabecalho')
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)')
    const vida = new AbortController()
    const opt = {signal:vida.signal}
    const rolo = janela || window
    const cache = new Map()
    const figura = el('div','es-prancha')
    const barra = el('div','es-gestos')
    barra.setAttribute('role','group')
    barra.setAttribute('aria-label','Opções de leitura')
    // A prancha fixa muda com a rolagem, mas a leitura linear precisa
    // encontrar as descrições no lugar de cada descoberta. Sem avisos ao vivo.
    const tela = el('figure','es-cena')
    tela.setAttribute('aria-hidden','true')
    const descricoes = cenas.map(([pos,,,alt]) => {
      const desc = el('span','es-descricao')
      desc.setAttribute('role','img')
      desc.setAttribute('aria-label',alt)
      return desc
    })
    for (let i=cenas.length-1;i>=0;i--) {
      const pos = cenas[i][0]
      if (pos < 0) (ps[0].previousElementSibling || ps[0]).before(descricoes[i])
      else ps[pos].after(descricoes[i])
    }
    figura.append(barra,tela)
    host.prepend(figura)
    host.classList.add('es-ilustrada')
    let fase = -1, pedido = 0, raf = 0, alvo = '', ampliada = null
    let animar = !reduzir.matches && !document.querySelector('#mov[aria-pressed=false]')
    let soTexto = false

    function botao(classe, texto, nome, acao) {
      const b = el('button',classe)
      b.setAttribute('aria-label',nome)
      b.title = nome
      b.type = 'button'
      b.textContent = texto
      b.addEventListener('click',acao,opt)
      barra.append(b)
      return b
    }
    const som = window.NoiteEntreSabios?.criar()
    if (som && !som.disabled) barra.append(som)
    const so = botao('es-so','Só texto','Só texto', () => {
      reter(() => {
        soTexto = !soTexto
        host.classList.toggle('es-sem-cena',soTexto)
        so.textContent = soTexto ? 'Ver gravuras' : 'Só texto'
        so.title = so.textContent
        so.setAttribute('aria-label',so.textContent)
        ver.hidden = movimento.hidden = tela.hidden = soTexto
        if (soTexto) {
          ++pedido
          alvo = ''
          fase = -1
          tela.replaceChildren()
        }
      })
    })
    const movimento = botao('es-gesto','', 'Movimento das gravuras', () => {
      animar = !animar
      preferencia()
    })
    const letra = botao('es-letra','Aa','Letras maiores', () => {
      reter(() => letra.setAttribute('aria-pressed', String(host.classList.toggle('es-maior'))))
    })
    letra.setAttribute('aria-pressed','false')
    const ver = botao('es-ver','', 'Ampliar gravura', () => {
      if (ampliada || fase < 0 || ver.getAttribute('aria-disabled') === 'true') return
      const origem = document.activeElement
      const d = ampliada = el('dialog','es-ampliada')
      d.setAttribute('aria-label','Gravura inteira')
      const grande = new Image()
      grande.src = endereco(cenas[fase][2])
      grande.alt = cenas[fase][3]
      const fechar = el('button','es-sair')
      fechar.type = 'button'
      fechar.textContent = '×'
      fechar.setAttribute('aria-label','Fechar gravura')
      d.append(grande,fechar)
      document.body.append(d)
      d.onclick = e => { if (e.target !== grande) d.close() }
      d.onclose = () => {
        d.remove()
        ampliada = null
        // WebKit pode entregar close depois que o leitor já seguiu adiante.
        const foco = document.activeElement
        if (!vida.signal.aborted && (!foco || foco === origem || foco === document.body)) ver.focus({preventScroll:true})
      }
      d.showModal()
    })
    ver.setAttribute('aria-disabled','true')
    ver.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>'

    function preferencia() {
      movimento.setAttribute('aria-pressed',String(animar))
      movimento.title = animar ? 'Pausar movimento' : 'Ativar movimento'
      movimento.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(animar ? 'M9 7v10m6-10v10' : 'M9 7l8 5-8 5Z')+'"/><circle cx="12" cy="12" r="10"/></svg>'
      if (!animar) tela.firstElementChild?.getAnimations().forEach(a => a.cancel())
      atualizar()
    }

    function preparar(url) {
      if (!cache.has(url)) {
        const im = new Image()
        im.decoding = 'async'
        const pronta = new Promise(resolve => {
          im.onload = () => resolve(im)
          im.onerror = () => resolve(null)
        })
        im.src = url
        cache.set(url,pronta)
      }
      return cache.get(url)
    }
    function fonte(i, retrato) {
      const c = cenas[i]
      const outra = retrato && c.slice(6).find(t => t.startsWith('@'))
      return endereco(outra ? outra.slice(1) : c[2])
    }
    async function trocar(i, url, ida, retrato) {
      const meu = ++pedido
      alvo = url
      const descricao = cenas[i][3]
      ver.setAttribute('aria-disabled','true')
      if (!ida || !animar) tela.replaceChildren()
      const im = await preparar(url)
      if (pedido !== meu || vida.signal.aborted || !host.isConnected) return
      if (!im) {
        tela.textContent = descricao
        cache.delete(url)
        return
      }
      im.alt = descricao
      im.getAnimations().forEach(a => a.cancel())
      tela.replaceChildren(im)
      ver.setAttribute('aria-disabled','false')
      if (ida && animar && im.animate) im.animate([{opacity:.54},{opacity:1}],{duration:370,easing:'ease-out'})
      if (i+1 < cenas.length && !navigator.connection?.saveData) preparar(fonte(i+1,retrato))
    }

    function alturaUtil() {
      const topo = cab ? cab.getBoundingClientRect().bottom : 0
      const fundo = janela ? janela.getBoundingClientRect().bottom : innerHeight
      const lateral = figura.offsetWidth < host.clientWidth*.8
      const alto = topo + (lateral ? 0 : figura.offsetHeight)
      return [alto, alto + (fundo-alto)*(lateral ? .38 : .34)]
    }
    function reter(mudar) {
      // Ao mudar o corpo da letra ou esconder a figura, conservar uma
      // linha da leitura no mesmo lugar dentro da área livre.
      const [alto, meio] = alturaUtil()
      const p = Array.from(ps).find(p => p.getBoundingClientRect().bottom >= meio)
      let r
      if (p && p.getBoundingClientRect().top <= meio) {
        const letras = document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
        for (let no; (no = letras.nextNode());) {
          if (!no.length) continue
          const sel = document.createRange()
          sel.selectNodeContents(no)
          if (sel.getBoundingClientRect().bottom < meio) continue
          let a=0, b=no.length-1
          while (a<b) {
            const m=(a+b)>>1
            sel.setStart(no,m)
            sel.setEnd(no,m+1)
            if (sel.getBoundingClientRect().bottom < meio) a=m+1
            else b=m
          }
          sel.setStart(no,a)
          sel.setEnd(no,a+1)
          r = sel
          break
        }
      }
      const antes = r?.getBoundingClientRect().bottom
      mudar()
      if (r) rolo.scrollBy({top:r.getBoundingClientRect().bottom-antes+alto-alturaUtil()[0],behavior:'instant'})
      atualizar()
    }
    function atualizar() {
      if (!host.isConnected || !host.clientHeight || vida.signal.aborted) return
      if (cab) host.style.setProperty('--es-cab',cab.offsetHeight+'px')
      if (soTexto) return
      const limite = alturaUtil()[1]
      const r = tela.getBoundingClientRect()
      const aspecto = r.width / Math.max(1,r.height)
      const retrato = aspecto < 1.03
      const pos = marcas.map((m,i) => m.getBoundingClientRect()[i ? 'bottom' : 'top'])
      let i = 0
      while (i+1 < pos.length && pos[i+1] <= limite) i++
      const fim = pos[i+1] ?? (pos[i]+(janela?.clientHeight || innerHeight)*.95)
      const passo = Math.min(1,Math.max(0,(limite-pos[i])/Math.max(1,fim-pos[i])))
      const ida = i === fase+1 && fase >= 0
      const [, , , , x, y, ...opcoes] = cenas[i]
      const url = fonte(i,retrato)
      const alternativa = retrato && opcoes.some(t => t.startsWith('@'))
      tela.classList.toggle('es-inteira',aspecto>2.65 || (opcoes.includes('inteira') && (!alternativa || aspecto < .60 || aspecto > .87)))
      if (alvo !== url) {
        fase = i
        figura.dataset.quadro = String(i)
        tela.style.setProperty('--es-foco',alternativa ? '50% 50%' : x+'% '+y+'%')
        trocar(i,url,ida,retrato)
      }
      tela.style.setProperty('--es-zoom',animar ? 1+.037*passo : 1)
      tela.style.setProperty('--es-luz',animar ? .98+.035*passo : 1)
    }
    function rolar() {
      if (!raf) raf = requestAnimationFrame(() => { raf=0; atualizar() })
    }
    const medir = new ResizeObserver(rolar)
    for (const n of [artigo, figura, janela, cab]) if (n) medir.observe(n)
    rolo.addEventListener('scroll',rolar,{...opt,passive:true})
    window.addEventListener('resize',rolar,opt)
    window.addEventListener('pageshow',rolar,opt)
    reduzir.addEventListener('change',() => { animar = !reduzir.matches; preferencia() },opt)
    preferencia()
    return () => {
      vida.abort()
      medir.disconnect()
      cancelAnimationFrame(raf)
      ampliada?.close()
      figura.remove()
      descricoes.forEach(d => d.remove())
      host.classList.remove('es-ilustrada','es-maior','es-sem-cena')
      host.style.removeProperty('--es-cab')
      cache.clear()
    }
  }

  window.GravurasEntreSabios = instalar
  const pagina = document.querySelector('main[data-gravuras]')
  if (pagina) instalar(pagina,pagina.dataset.gravuras)
})()

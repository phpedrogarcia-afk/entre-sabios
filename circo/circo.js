import {seed,clamp,TAU,makeAnimal,star} from './bicho.js'
import {banda} from './partitura.js'
import {flightScreen} from './memoria.js'
import {lensScreen,ticket} from './oficina.js'
const $=s=>document.querySelector(s),main=$('#main'),dialog=$('#dialog'),book=$('#book')
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
let animal,ctrl,dispose,loop
const band=banda()
const state={
  reset(){Object.assign(this,{angle:0,pin:null,original:null,demo:false,mode:'tempo',gen:0,found:new Set(),turned:false})}
}
state.reset()
const icons={
  off:'<path d="M3 9v6h4l5 4V5L7 9zM16 10l5 5m0-5-5 5"/>',
  on:'<path d="M3 9v6h4l5 4V5L7 9zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  play:'<path d="M6.5 4v16l13-8z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  ticket:'<g transform="rotate(-19 12 12)"><path d="M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6zM15 5v2m0 4v2m0 4v2"/><path d="m9 9 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="currentColor" stroke="none"/></g>',
  star:'<path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2Z"/>',
  save:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  turn:'<path d="M4 9c4-5 17-3 17 3 0 5-10 8-17 4M8 13l-5 3 4 4"/>'
}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>'}
function setSound(on){
  const actual=band.set(on)
  const el=$('#sound');el.innerHTML=icon(actual?'on':'off')
  el.title=on&&!actual?'Som indisponível neste navegador':actual?'Desligar som':'Ligar som'
  el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',String(actual))
}
setSound(false)
$('#sound').onclick=()=>{setSound(!band.on)}
$('#program').onclick=()=>program()
dialog.onclick=e=>{
  if(e.target===dialog){dialog.close();return}
  const b=e.target.closest('button,a')
  if(!b)return
  if(b.id==='sources')program(true)
  else if(b.id==='contents')program()
  else if(b.id==='close'||b.classList.contains('playbill')||b.hash==='#capa')dialog.close()
}
function program(sources=false){
  let pages=[
    ['escamas','picadeiro','Um bicho de perfil','Uma escultura que cabe em dois depoimentos.'],
    ['voo','baia','A memória dos peixes','Uma partitura para um dedo e doze peixes.'],
    ['avesso','aplauso','Quem faz a onda?','Uma gravura que se escuta pelo avesso.']
  ]
  book.innerHTML='<button id="close" aria-label="Fechar" class="round">'+icon('close')+'</button><span class="cap">Entre Sábios</span><h2 id="dialogTitle">'+(sources?'Por trás do circo':'Programa da noite')+'</h2>'+
    (sources?`<p>Em cada número há uma pergunta emprestada. Os artistas, o bicho e a família de Lia são invenções desta noite.</p>
     <details><summary>Um bicho de perfil · Rumi</summary><p>Em <i>O elefante no escuro</i>, cada mão conhece uma parte. Uma vela poderia reunir as testemunhas. Aqui, mesmo com todas as luzes acesas, a plateia não tem como ocupar os dois lugares de uma vez.</p>
     <p>A escultura tem ${(animal??=makeAnimal()).particles.length.toLocaleString('pt-BR')} pontos fixos no espaço. Cada um tem duas faces coloridas. Marque um deles e siga-o. Qual das vistas seria uma fotografia mais fiel?</p><p>Partimos da adaptação editorial do Entre Sábios para o conto do <i>Masnavi</i>. O peixe, as duas projeções e a objeção à vela são nossos.</p></details>
     <details><summary>A memória dos peixes · Machado de Assis</summary><p>Em <a href="https://pt.wikisource.org/wiki/Dom_Casmurro/XXXIV" target="_blank" rel="noopener noreferrer">Dom Casmurro, XXXIV</a>, o narrador Bento Santiago diz “Mas a saudade é isto mesmo; é o passar e repassar das memórias antigas.”</p><p>Na lembrança de Bento, o que retorna é o beijo de Capitu. Aqui, cada peixe recebe o caminho do anterior e o altera.</p>
<p>Cada peixe retém oito pontos do anterior, por tempo ou por desvio da linha. A altura dá as notas. É uma regra inventada, sem pretensão de reproduzir a memória de peixes ou pessoas.</p><p>Machado de Assis, <i>Dom Casmurro</i>. Grafia atualizada. Outra leitura na origem da partitura foi <a target="_blank" rel="noreferrer" href="https://www.gutenberg.org/ebooks/2944">Self-Reliance</a>, de Ralph Waldo Emerson.</p></details>
     <details><summary>Quem faz a onda? · George Eliot</summary><p>No <a href="https://www.gutenberg.org/files/145/145-h/145-h.htm" target="_blank" rel="noopener noreferrer">final de Middlemarch</a>, a narradora considera o alcance de vidas que mal entram na história. Deixamos os trabalhadores fora do primeiro quadro. A lente devolve a eles a imagem e uma parte da música. O que se perde quando todos sobem ao palco?</p><p>As falas e situações do circo são ficções originais.</p></details>
     <details><summary>Oficina e créditos</summary><p>Circo do Avesso · Astra. Concepção, texto, composição sonora e programação desta edição com assistência de IA. Oito ilustrações originais geradas com IA, preparadas para esta montagem. Tipos Fraunces, DM Sans e Lora sob licença OFL. Som sintetizado pelo navegador.</p>
     <p>Os gestos ficam nesta página até você recarregar ou recomeçar. O cartaz é feito no seu aparelho. Nenhum microfone, câmera ou cadastro. O botão de som é opcional. O desenho vira uma pequena melodia que retorna no fim. Ao virar o cartaz, compare o voo que ficou com o primeiro traço.</p></details>
     <div class="paperLinks"><button id="contents">Ver programa</button></div>`:
     pages.map(([id,img,name,desc])=>'<a class="playbill" href="#'+id+'"><img src="arte/'+img+'.webp" alt=""><span><i>'+name+'</i><small>'+desc+'</small></span></a>').join('')+
     '<div class="paperLinks"><button id="sources">Por trás do circo</button><a href="#capa">Capa</a><a href="#bilhete" class="playbill" style="border:0;padding:0">Meu cartaz</a></div>')
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0;$('#close').focus({preventScroll:true})
}
const on=(node,evt,fn,props={})=>node.addEventListener(evt,fn,{...props,signal:ctrl.signal})
function raf(cb){
  function frame(t){if(!document.hidden&&!dialog.open)cb(t);loop=requestAnimationFrame(frame)}
  loop=requestAnimationFrame(frame)
}
function begin(selector){
  const canvas=$(selector),c=canvas.getContext('2d')
  let w=0,h=0,dpr=0
  function dimensions(){
    const a=canvas.clientWidth,b=canvas.clientHeight,scale=Math.min(window.devicePixelRatio||1,2)
    if(a!==w||b!==h||dpr!==scale){
      w=a;h=b;dpr=scale
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
      c.setTransform(dpr,0,0,dpr,0,0)
    }
    return {w,h}
  }
  dimensions();return {canvas,c,dimensions}
}
function button(id,text,name=''){return '<a class="btn solid" '+(name?'id="'+name+'"':'')+' href="#'+id+'">'+text+'</a>'}
function act(id,label,title,instruction,stage,tools){
  return '<section class="act" id="'+id+'"><div class="actBackdrop"></div><div class="act-title"><span class="cap">'+label+'</span><h1>'+title+'</h1><p>'+instruction+'</p></div>'+stage+'<div class="desk"><div class="message" role="status"></div>'+tools+'</div></section>'
}
function tip(text){let el=main.querySelector('.message');if(el&&el.textContent!==text)el.textContent=text}
function cover(){
  main.innerHTML=`<section class="hero">
    <picture class="bg"><source media="(max-aspect-ratio:4/5)" srcset="arte/cartaz-vertical.webp"><img src="arte/cartaz.webp" alt="Lia se equilibra sobre um peixe dourado que voa por cima de um circo à beira-mar." fetchpriority="high"></picture>
    <canvas aria-hidden="true" id="dust"></canvas>
    <div class="hero-copy"><div class="crest" aria-hidden="true"><b></b>${icon('star').replace('<svg','<svg class="mini"')}${icon('star')}${icon('star').replace('<svg','<svg class="mini"')}<b></b></div>
    <h1>Circo do <i>Avesso</i></h1>
    <p>Lia vai atravessar o céu.<br>O peixe ainda não sabe.</p>
    <a href="#escamas" class="btn solid" id="start">${icon('ticket')}Entrar no circo</a>
    </div></section>`
  const {c,dimensions}=begin('#dust'),rng=seed(371)
  let points=Array.from({length:74},()=>[rng(),rng(),rng()*TAU,rng()*3.4+1]),sparks=[],then=-100
  function burst(e){
    if(motion&&e.clientX!=null)sparks.push([e.clientX,e.clientY,performance.now(),rng()])
    if(sparks.length>40)sparks.shift()
  }
  on($('.hero'),'pointermove',burst)
  on($('.hero'),'pointerdown',e=>{burst(e);if(e.target.closest('a'))return;band.note(e.clientY/innerHeight,e.clientX/innerWidth)})
  raf(t=>{
    if(t-then<36||(!motion&&then>0))return;then=t
    let {w,h}=dimensions()
    c.clearRect(0,0,w,h)
    for(let [x,y,a,r] of points){
      if(w/h>.8?x<.46&&y<.82&&y>.15:y>.44&&y<.82)continue
      c.globalAlpha=.5+.48*Math.sin(t/800+a)
      star(c,x*w+8*Math.cos(a+t*.00054),y*h+9*Math.sin(a+t*.0005),r,'#ffec98')
    }
    for(let [x,y,begin,dir] of sparks){
      let f=(t-begin)/850
      if(f<0||f>1)continue
      c.globalAlpha=1-f;star(c,x+55*(dir-.5)*f,y-33*f,4*(1-f)+.2,dir>.45?'#ffd663':'#ff6848')
    }
    c.globalAlpha=1
  })
}
function sculpture(){
  main.innerHTML=act('escamas','Primeiro número','Um bicho de perfil','Toque numa escama. Arraste o bicho para girar.',
    '<div class="stage"><canvas id="beast" tabindex="0" aria-label="Escultura. Use as setas para girar e Enter para marcar uma peça."></canvas></div>',
    '<div class="track"><button class="round" id="flip" aria-label="Girar até a outra vista" title="Girar até a outra vista">'+icon('turn')+'</button><input type="range" id="angle" max="90" value="'+state.angle+'" aria-label="Ângulo da escultura"><output id="degrees"></output></div><div class="tools"><button id="pick" class="btn outline">Marcar escama</button>'+button('voo','Próximo número')+'</div>')
  let {canvas,c,dimensions}=begin('#beast'),drag=null,tween=null,old=-1,lastAngle=-100,previous=-1
  function frame(){
    const {w,h}=dimensions(),k=Math.max(.1,Math.min(w/418,h/240))
    return {w,h,k}
  }
  function info(){
    $('#angle').value=state.angle;$('#degrees').textContent=state.angle+'°'
    $('#pick').textContent=state.pin==null?'Marcar escama':'Soltar marca'
    if(state.angle>=87){
      state.turned=true
      tip(state.pin!=null?'A mesma peça. Em que parte do elefante ela foi parar?':'Da última fileira, o pescador pediu a receita da isca.')
    }else if(state.angle>3)tip('Lia chama este instante de hora do susto.')
    else if(state.pin!=null)tip('Siga a estrela clara até o outro perfil.')
    else tip(state.turned?'Lia nunca conseguiu pesar esse peixe. A balança tem medo.':'O peixe pagou meia-entrada. O resto ficou por conta de Lia.')
  }
  function set(deg){
    state.angle=clamp(Math.round(deg),0,90)
    if(Math.abs(state.angle-old)>=7){band.turn(state.angle);old=state.angle}
    if(state.angle===90&&lastAngle!==90)band.flourish()
    lastAngle=state.angle;info()
  }
  function flip(){
    const to=state.angle<45?90:0
    if(!motion)set(to)
    else tween={t:performance.now(),from:state.angle,to}
  }
  function mark(x,y,any=false){
    const p=animal.nearest(x,y,state.angle*Math.PI/180)
    if(!any&&p.dist>15){flip();return}
    state.pin=p.id;info();band.note(clamp(y/220+.45),clamp(x/340+.5))
  }
  on($('#angle'),'input',e=>{tween=null;set(+e.target.value)})
  on($('#flip'),'click',flip)
  on($('#pick'),'click',()=>{
    if(state.pin==null)mark(-12,-21,true)
    else{state.pin=null;info()}
  })
  on(canvas,'keydown',e=>{
    if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){
      e.preventDefault();tween=null
      if(e.key==='Enter')$('#pick').click()
      else if(e.key===' ')flip()
      else set(state.angle+(e.key==='ArrowRight'?5:-5))
    }
  })
  on(canvas,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    tween=null;canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,deg:state.angle,moved:false}
  })
  on(canvas,'pointermove',e=>{
    if(!drag||!e.isPrimary)return
    const d=e.clientX-drag.x
    if(Math.abs(d)>4)drag.moved=true
    if(drag.moved){
      const q=drag.deg+d/Math.min(frame().w*.57,400)*90
      set(drag.deg<5?Math.abs(q):drag.deg>85?90-Math.abs(90-q):q)
    }
  })
  on(canvas,'pointerup',e=>{
    if(!drag||!e.isPrimary)return
    if(!drag.moved){
      const b=canvas.getBoundingClientRect(),{w,h,k}=frame()
      mark((e.clientX-b.left-w/2)/k,(e.clientY-b.top-h/2)/k)
    }else if(state.angle>79||state.angle<11)set(state.angle>45?90:0)
    drag=null
  })
  on(canvas,'lostpointercapture',()=>drag=null)
  info()
  raf(t=>{
    if(tween){
      let f=clamp((t-tween.t)/1390)
      set(tween.from+(tween.to-tween.from)*(.5-.5*Math.cos(f*Math.PI)))
      if(f===1)tween=null
    }
    if(t-previous<(tween||drag?16:46))return
    previous=t
    const {w,h,k}=frame(),r=state.angle*Math.PI/180
    c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(k,k)
    if(state.angle>2&&state.angle<88){
      c.strokeStyle='#ffda783d';c.lineWidth=.65;c.setLineDash([1.5,4])
      c.beginPath();c.ellipse(0,20,180,54,0,0,TAU);c.stroke();c.setLineDash([])
    }
    animal.paint(c,r,state.pin,t/1000,motion)
    c.restore()

  })
}
function render(){
  cancelAnimationFrame(loop);ctrl?.abort();dispose?.();dispose=null;ctrl=new AbortController()
  if(dialog.open)dialog.close()
  const key=location.hash.slice(1),page=['capa','escamas','voo','avesso','bilhete'].indexOf(key)
  document.body.dataset.page=page>0?key:'capa'
  band.enter(Math.max(0,page))
  if(page>0)animal??=makeAnimal()
  const env={main,begin,tip,act,on,raf,button,icon,motion,band,state,animal}
  if(page===1)sculpture()
  else if(page===2)flightScreen(env)
  else if(page===3)dispose=lensScreen(env)
  else if(page===4){dispose=ticket(env);on($('#origins'),'click',()=>program(true))}
  else cover()
  document.title=main.querySelector('h1').innerText.replaceAll('\n',' ')+' · Entre Sábios'
  main.focus({preventScroll:true});window.scrollTo(0,0)
  const url=['picadeiro','baia','aplauso','avesso'][Math.max(page,0)]
  if(url){const im=new Image();im.fetchPriority='low';im.src='arte/'+url+'.webp'}
}
document.addEventListener('visibilitychange',()=>band.pause(document.hidden))
window.addEventListener('hashchange',render)
render()


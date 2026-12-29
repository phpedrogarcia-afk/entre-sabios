'use strict'
const $=s=>document.querySelector(s)
const pontos=[
 ['sonho','O sonho da','borboleta','Zhuangzi','Quem acordou à sombra da árvore?','Ler a passagem','encontro/arte/capa.webp','','O sonho','52%','52%','aquilo','O que há antes de acordar?'],
 ['canto','Oito','sílabas','Agostinho · Tempo e luto','Quando a segunda sílaba começa, a primeira já não está aqui.','Ler e ouvir','margem/arte/ouvido.webp','','Oito sílabas','55%','55%'],
 ['caverna','A caverna','de Platão','A República · VII','Uma sombra passa. Alguém fala. De quem é a voz?','Ler a alegoria','margem/arte/caverna/faixa0.webp','','A caverna','50%','50%'],
 ['aquilo','Eu Sou','Aquilo','Nisargadatta Maharaj','Se fosse preciso abrir mão do prazer para se livrar da dor, alguém preferiria ficar com os dois.','Entrar nos diálogos','encontro/arte/sala.webp','encontro/index.html#sala','Eu Sou Aquilo','63%','60%'],
 ['bonde','O passageiro','','Franz Kafka','Um homem não sabe o que justifica seu lugar no mundo. O bonde se aproxima de uma parada.','Ler Kafka','margem/arte/bonde.webp','','O passageiro','81%','86%',],
 ['louvor','A senhora','de pouca fé','Fiódor Dostoiévski','Ela passaria a noite à cabeceira de um doente. E se, de manhã, ele se queixasse dela?','Ler o diálogo','margem/arte/louvor.webp','','A senhora','66%','62%',],
 ['ensaio','Quem está','olhando?','Jiddu Krishnamurti','Se fugir do medo já é ter medo, quem ficou aqui para olhar?','Ler a passagem','margem/arte/quarto.webp','','O medo','70%','67%'],
 ['cavalo','A parte de trás','do cavalo','Um conto de carnaval','Meus pais ficaram casados da cintura para baixo até o carnaval de noventa e três.','Ler o conto','cavalo/arte/capa.webp','cavalo/index.html','O cavalo','65%','74%'],
 ['mares','O maestro','das marés','Um concerto para o Atlântico','Quando dissolveram a banda municipal, seu Aníbal ficou com a terça-feira livre.','Ir ao concerto','mares/arte/capa.webp','mares/index.html','O maestro','75%','91%'],
 ['circo','Circo do','Avesso','Três números e um segredo','Onde um peixe aprende a voar e a plateia descobre de quem eram os aplausos.','Entrar no circo','circo/arte/baia.webp','circo/index.html','O circo','60%','66%'],
]
// Cada capa usa o mesmo endereço, título, autor e gravura do link de Caminhos.
const capas=[...document.querySelectorAll('#mapa .es-portas a[data-conto]')].map(a=>{
 const d=a.dataset
 const o=['conto-'+d.conto,d.linha,d.italico,a.querySelector('small').textContent,
  d.chamada,'Ler o conto',d.img,'',d.curto,d.x+'%',d.y+'%']
 o.ficha=a
 return o
})
// Conservar a chegada pela borboleta, pelas sílabas e pela Caverna.
pontos.splice(3,0,...capas.slice(0,2))
pontos.push(...capas.slice(2))

const nome=o=>[o[1],o[2]].join(' ').trim()
const livro=$('#livro'),folha=$('#folha'),palco=$('#palco'),tiras=$('#tiras'),img=$('#pintura')
const lua=matchMedia('(prefers-reduced-motion: reduce)')
let mover=!lua.matches,vez=0,virada=false,orden=0,aberta='',ultimo=null,volta=null
const rev='margem/arte/asa.webp'
const v2=['sentimentos','Sentimentos','','','','','','encontro/index.html']
let pausado=false
function luz(v,manual=false){
 if(manual)pausado=!v
 mover=v&&!pausado&&(manual||!lua.matches);
 palco.toggleAttribute('data-luzes-escolhidas',mover&&manual);palco.classList.toggle('viva',mover)
 $('#mov').textContent=mover?'Pausar luzes':'Acender luzes'
 $('#mov').setAttribute('aria-pressed',String(mover))
 $('#mov').setAttribute('aria-description',mover?'Pausa as luzes e o movimento das gravuras.':'Acende as luzes e permite percorrer as gravuras ao rolar, só nesta página.')
 requestAnimationFrame(atualizarGravuras)
 if(!mover){
  img.getAnimations?.().forEach(a=>a.cancel())
  alvo=ang=ultimoX=ultimoY=0
 }
 if(!mover){$('.marca img').style.transform='';limpar()}
}
const botoes=pontos.map((o,i)=>{
 const b=document.createElement('button')
 const mini=document.createElement('img')
 mini.loading='lazy';mini.fetchPriority='low';mini.alt=''
 mini.src=o.ficha?o.ficha.querySelector('img').getAttribute('src'):'miniaturas/'+o[0]+'.webp'
 const legenda=document.createElement('span')
 legenda.textContent=o[8]
 b.append(mini,legenda)
 const rotulo=nome(o).includes(o[8])?nome(o):o[8]+' · '+nome(o)
 b.setAttribute('aria-label',rotulo+' · '+o[3])
 b.onclick=()=>{
  if(i!==vez)cena(i)
  else if(o.ficha)location.assign(o.ficha.href)
  else abrir(o[0])
 }
 tiras.append(b);return b
})
const vertical=$('#capa-vertical'),ampla=$('#capa-inicial')
const proporcao=vertical.media
function pintura(src,alt){
 const n=++orden
 const inicial=src===pontos[0][6]
 function exibir(){
 if(n!==orden)return
 img.alt=alt
 if(n===1&&inicial)return
 vertical.media=inicial?proporcao:'not all'
 ampla.media=inicial?'all':'not all'
 img.src=src
 if(mover&&n>1)img.animate([{opacity:.35},{opacity:1}],{duration:460,easing:'ease-out'})}
 if(inicial){exibir();return}
 const a=new Image()
 a.onload=exibir
 a.src=src
}
function cena(i,outra=false){
 vez=(i+pontos.length)%pontos.length;virada=outra&&vez===0
 const o=pontos[vez]
 palco.classList.toggle('outra',virada)
 palco.style.setProperty('--pos',virada?'35%':o[9]);palco.style.setProperty('--mobil',virada?'22%':o[10])
 pintura(virada?rev:o[6],virada?'Uma borboleta azul sobre a água. O homem é um ponto na outra margem.':vez===0?'Um homem de vermelho vê o sol sobre a lagoa.':o.ficha?o.ficha.dataset.alt:'Ilustração de '+nome(o))
 $('#autor').textContent=o[3]
 $('#titulo').innerHTML=virada?'O sonho<br><em>de Zhou</em>':o[0]==='janela'?'Contra<em>campo</em>':o[0]==='carta'?'Correspon-<br><em>dências</em>':o[0]==='bonde'?'O <em>passageiro</em>':o[1]+(o.ficha&&o[1].length===1?' ':'<br>')+'<em>'+o[2]+'</em>'
 $('#linha').textContent=virada?'Daqui, mal se vê o homem.':o[4]
 palco.classList.toggle('es-paisagem',!!o.ficha)
 palco.classList.toggle('es-longa',!!o.ficha&&nome(o).length>=16)
 $('#entrar').href=o.ficha?o.ficha.getAttribute('href'):'#'+o[0];$('#entrar').textContent=o[5]
 $('#agua').hidden=vez!==0||virada;$('#asa').hidden=vez!==0||virada;$('#trocar').hidden=vez!==0
 $('#trocar').textContent=virada?'Voltar à árvore':'Trocar de margem'
 $('#numero').textContent=String(vez+1).padStart(2,'0')+' / '+pontos.length
 botoes.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===vez)))
 const b=botoes[vez],r=b.getBoundingClientRect(),u=tiras.getBoundingClientRect()
 if(r.right>u.right-4||r.left<u.left+4||vez===0)tiras.scrollTo({left:vez===0?0:tiras.scrollLeft+r.left-u.left-5,behavior:mover&&!lua.matches?'smooth':'instant'})
}
function trocar(){cena(0,!virada)}
$('#trocar').onclick=$('#asa').onclick=trocar
$('#antes').onclick=()=>cena(vez-1)
$('#depois').onclick=()=>cena(vez+1)
$('#home').onclick=()=>{cena(0);if(mover)flores(innerWidth*.36,innerHeight*.4)}
$('#acaso').onclick=()=>cena(vez+1+Math.floor(Math.random()*(pontos.length-1)))
$('#mov').onclick=()=>luz(!mover,true)
lua.addEventListener('change',()=>luz(!lua.matches))
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.target.isContentEditable||e.target.closest('input,textarea,select'))return
 if(e.repeat&&palco.contains(e.target)&&e.key==='Enter'&&e.target.closest('button,a')){
  e.preventDefault();return
 }
 if(document.querySelector('dialog.es-janela[open]')||scrollY>=palco.offsetHeight||mapa.open||livro.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();if(e.repeat)return;cena(vez+(e.key==='ArrowLeft'?-1:1))
  if(tiras.contains(document.activeElement))botoes[vez].focus({preventScroll:true})
 }
})
let inicioToque=null
const arGesto=$('#ar')
arGesto.ontouchstart=e=>{inicioToque=e.touches.length===1?e.touches[0]:null}
arGesto.ontouchcancel=()=>{inicioToque=null}
arGesto.ontouchend=e=>{
 const inicio=inicioToque,fim=e.changedTouches[0]
 inicioToque=null
 if(!inicio||e.touches.length||!fim||fim.identifier!==inicio.identifier||livro.open||mapa.open)return
 const dx=fim.clientX-inicio.clientX,dy=fim.clientY-inicio.clientY
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)cena(vez+(dx<0?1:-1))
}
function abrir(id){location.hash=id}
let memoria,regresso='',origemPassagem=null
function retomar(){
 if(!memoria)return
 regresso=''
 abrir('sentimentos')
}
function fechar(){
 if(!livro.open)return
 history.replaceState(null,'',location.pathname+location.search)
 silenciar();livro.close();aberta='';document.title="Entre S\u00e1bios \u00b7 Filosofia, literatura e sentimentos"
 if(memoria)memoria.hidden=true
 folha.replaceChildren()
 ultimo?.focus({preventScroll:true})
}
livro.oncancel=e=>{e.preventDefault();fechar()}
$('#fim').onclick=fechar
$('#fechar').onclick=()=>regresso&&aberta===regresso?retomar():fechar()
$('#tam').onclick=()=>{folha.classList.toggle('grande');$('#tam').setAttribute('aria-pressed',folha.classList.contains('grande'))}
const olhos=['olhos','Os olhos de Starbuck','']
const pregao=['pregao','Um doce ausente','']
const patinho=['patinho','O patinho feio','']
const serpente=['serpente','A parte da serpente','']
const amigos=['amigos','O lugar do outro','']
const oceano=['oceano','O oceano de ouvido','']
const palcoMac=['macbeth','Um pouco de água','']
const leituraFio=['fio','O fio vermelho','']
function navegar(){
 if(window.Estante?.destino())return
 if(mapa.open)mapa.close()
 const id=location.hash.slice(1),o=id==='patinho'?patinho:id==='serpente'?serpente:id==='amigos'?amigos:id==='olhos'?olhos:id==='pregao'?pregao:id==='oceano'?oceano:(id==='macbeth'?palcoMac:id==='fio'?leituraFio:id==='sentimentos'?v2:pontos.find(p=>!p.ficha&&p[0]===id))
 const voltar=!!regresso&&id===regresso
 $('#retomar').hidden=!(voltar&&id==='aurora')
 if(!o){fechar();if(id==='aurora')($('#retomar').hidden?$('#aurora'):$('#retomar')).scrollIntoView();else regresso='';return}
 const bt=$('#fechar')
 bt.lastChild.textContent=voltar?'Sentimentos':'Paisagens'
 bt.setAttribute('aria-label',voltar?'Voltar a Sentimentos':'Paisagens')
 if(livro.open&&aberta===id)return
 if(!livro.open){ultimo=document.activeElement;livro.showModal()}
 silenciar();aberta=id;document.title=nome(o)+" · Entre Sábios"
 if(o!==patinho&&o!==serpente&&o!==amigos&&o!==olhos&&o!==pregao&&o!==oceano&&o!==palcoMac&&o!==leituraFio&&o!==v2&&vez!==pontos.indexOf(o))cena(pontos.indexOf(o))
 $('#nome').textContent=nome(o)
 $('#tam').hidden=o!==patinho&&o!==serpente&&o!==amigos&&o!==olhos&&o!==pregao&&o!==oceano&&id!=='canto'&&o!==palcoMac&&o!==leituraFio&&!leituras[id]
 folha.replaceChildren();folha.scrollTop=0
 folha.hidden=o===v2
 if(memoria)memoria.hidden=o!==v2
 if(o===v2&&memoria){
  regresso=''
  if(origemPassagem?.link.isConnected){memoria.contentWindow.scrollTo(0,origemPassagem.y);origemPassagem.link.focus({preventScroll:true})}
  else $('#fechar').focus()
  origemPassagem=null
  return
 }
 if(o===patinho||o===serpente||o===amigos||id==='canto'||o===oceano||o===pregao||o===olhos){
  folha.append($('#pag-'+id).content.cloneNode(true))
  if(id==='canto')iniciarVerso(folha)
 }else if(o===palcoMac){
  folha.append($('#peca').content.cloneNode(true))
  sonorizar()
 }else if(o===leituraFio){
  folha.append($('#costura').content.cloneNode(true))
 }else if(leituras[id]){
  const src=virada?rev:o[6]
  paginar(id,src)
  const fig=folha.querySelector('figure img')
  const ajustar=()=>fig.style.setProperty('--f',virada?'24%':id==='sonho'?'52%':o[9])
  if(id!=='caverna')ajustar()
  if(id==='sonho'){
   const bt=folha.querySelector('.inverter')
   bt.textContent=virada?'Voltar à árvore':'Ver da outra margem'
   bt.onclick=()=>{trocar();fig.src=virada?rev:o[6];fig.alt=virada?'Borboleta azul sobre a água.':'Um homem à beira da água, sob a árvore.';ajustar();bt.textContent=virada?'Voltar à árvore':'Ver da outra margem'
     if(matchMedia('(max-width:740px),(max-aspect-ratio:4/5)').matches)folha.scrollTo({top:0,behavior:mover&&!lua.matches?'smooth':'instant'})
   }
  }
 }else{
 const f=document.createElement('iframe')
 f.title=nome(o)
 f.onload=()=>{try{
  const doc=f.contentDocument;integrar(doc)
  doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!doc.querySelector('dialog[open]')){e.preventDefault();fechar()}})

 }catch{}}
 f.src=o[7];if(o===v2){memoria=f;f.style.cssText="flex:1;min-height:0";livro.append(f)}else folha.append(f)
 }
 window.Estante?.acoes([...folha.querySelectorAll('article')].at(-1),id)
 $('#fechar').focus({preventScroll:true})
}
window.addEventListener('hashchange',navegar)

// Poeira, ondulações e um pequeno céu que reage à mão.
const cv=$('canvas'),g=cv.getContext('2d'),marca=$('.marca img')
let w,h,d,po=[],ondas=[],raf=0,anterior=0,impulso=0,ang=0,alvo=0,ultimoX=0,ultimoY=0
function medir(){
 w=palco.clientWidth;h=palco.clientHeight;d=Math.min(devicePixelRatio,1.7)
 cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0)
}
function limpar(){cancelAnimationFrame(raf);raf=0;po=[];ondas=[];g.clearRect(0,0,w,h)}
function fio(x,y,f=1){
 for(let j=0;j<f;j++){
  const a=Math.random()*6.28,v=Math.random()*(f>3?1.9:.44)
  po.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.22,r:Math.random()*1.65+.48,n:1})
 }
 if(po.length>144)po.splice(0,po.length-144)
}
function flores(x,y){
 if(!mover)return
 fio(x,y,32);ondas.push({x,y,t:0});if(ondas.length>4)ondas.shift()
 if(!raf)raf=requestAnimationFrame(pintar)
}
function pintar(t){
 raf=0;if(!mover||document.hidden||livro.open){limpar();return}
 const dt=Math.min(2,(t-anterior)/16.67)||1;anterior=t
 g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter'
 ang+=(alvo-ang)*.09*dt;marca.style.transform='rotate('+ang+'deg)'
 for(const p of po){
 p.x+=p.vx*dt;p.y+=p.vy*dt;p.n-=.021*dt
 g.globalAlpha=Math.max(0,p.n*.86);g.fillStyle='#ffe2a0'
 g.beginPath();g.arc(p.x,p.y,p.r*Math.max(.05,p.n),0,6.29);g.fill()
 g.globalAlpha=Math.max(0,p.n*.13);g.beginPath();g.arc(p.x,p.y,p.r*3.5,0,6.29);g.fill()
 }
 po=po.filter(p=>p.n>0)
 for(const a of ondas){
 a.t+=dt;g.strokeStyle='#ffe4a0'
 for(let k=0;k<3;k++){const r=a.t*1.7-k*15;if(r<=0)continue
 g.globalAlpha=Math.max(0,.76-a.t/90);g.beginPath();g.ellipse(a.x,a.y,r,r*.27,0,0,6.29);g.stroke()}
 }
 ondas=ondas.filter(a=>a.t<70);g.globalAlpha=1
 if(po.length||ondas.length||Math.abs(alvo-ang)>.3)raf=requestAnimationFrame(pintar)
}
palco.addEventListener('pointermove',e=>{
 if(!mover||livro.open||e.pointerType==='touch')return
 const x=e.clientX,y=e.clientY+scrollY
 const r=marca.getBoundingClientRect(),dist=Math.hypot(x-r.x-r.width/2,e.clientY-r.y-r.height/2)
 alvo=Math.max(0,1-dist/195)*315
 const len=Math.hypot(x-ultimoX,y-ultimoY),n=len>125?1:Math.min(10,Math.ceil(len/5))
 for(let k=1;k<=n;k++)fio(ultimoX+(x-ultimoX)*k/n,ultimoY+(y-ultimoY)*k/n)
 ultimoX=x;ultimoY=y
 if(!raf)raf=requestAnimationFrame(pintar)
})
palco.addEventListener('pointerdown',e=>{if(mover&&e.target===$('#ar'))flores(e.clientX,e.clientY+scrollY)})
palco.addEventListener('pointerleave',()=>{alvo=0;if(mover&&!raf)raf=requestAnimationFrame(pintar)})
window.addEventListener('resize',medir)
new ResizeObserver(medir).observe(palco)
$('#acaso').setAttribute('aria-label','Ao acaso')
const mapa=$('#mapa')
$('#atalhos').onclick=()=>{mapa.showModal();mapa.scrollTop=0}
mapa.querySelectorAll('.tipos a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
mapa.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a)return
 mapa.close()
 if(a.hash==='#aurora')requestAnimationFrame(()=>{$('#aurora').focus();$('#aurora').scrollIntoView()})
})
function paginar(id,src){
 const descricoes={
  sonho:'Um homem à beira da água, sob a árvore.',
  caverna:'Homens acorrentados olham as sombras de um vaso e de um cavalo na pedra.',
  ensaio:'Quarto escuro. Uma janela entre cortinas vermelhas se abre para a noite.',
  louvor:'Uma senhora de chapéu sob a luz do outono.',
  bonde:'Uma passageira junto à saída do bonde.'
 }
 folha.innerHTML='<div class="livro pagina '+id+'"><figure><img src="'+src+'" alt=""></figure><article>'+leituras[id]+'</article></div>'
 const img=folha.querySelector('img')
 img.alt=descricoes[id]
 if(id==='caverna') liberarCaverna=acompanharCaverna(img.parentElement,folha.querySelector('article'),img,mover)
}
function integrar(doc){
 doc.addEventListener('click',e=>{
  const a=e.target.closest('a[href]')
  if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.origin!==location.origin)return
  if(aberta==='aquilo'&&a.hash==='#inicio'){e.preventDefault();abrir('sentimentos');return}
  if(!a.pathname.endsWith('/margem.html')||!a.hash)return
  e.preventDefault()
  if(aberta==='sentimentos'){regresso=a.hash.slice(1);origemPassagem={link:a,y:doc.defaultView.scrollY}}
  if(a.hash==='#aurora'){fechar();location.hash='aurora';$('#retomar').hidden=false;$('#retomar').focus();$('#retomar').scrollIntoView()}
  else abrir(a.hash.slice(1))
 })
}

let som,ligado=false,liberarCaverna=null
function silenciar(){
 liberarCaverna?.();liberarCaverna=null
 if(typeof pararVerso==='function')pararVerso()
 ligado=false
 folha.onscroll=null
 $('#mutar').hidden=true
 if(som){som.close().catch(()=>{});som=null}
 const b=folha.querySelector('.ouvir')
 if(b){b.textContent='♩  Ouvir as batidas ao ler';b.setAttribute('aria-pressed','false')}
}
$('#mutar').onclick=()=>{silenciar();$('#fechar').focus({preventScroll:true})}
function madeira(i){
 if(!ligado||document.hidden||som.state!=='running')return
 const a=som
 const inicio=a.currentTime+.018
 const padrao=[[0,.29],[0,.22,.48],[0,.18,.36],[0,.39]][i]
 padrao.forEach((dt,j)=>{
  const t=inicio+dt
  const fonte=a.createBufferSource(),n=Math.ceil(.63*a.sampleRate)
  const buf=a.createBuffer(1,n,a.sampleRate),v=buf.getChannelData(0)
  for(let k=0;k<n;k++){
   const x=k/a.sampleRate
   const z=x*(1+.017*j-.008*i)
   v[k]=(1-Math.exp(-x*1800))*(.25*Math.exp(-21*x)*Math.sin(647*z)+.19*Math.exp(-36*x)*Math.sin(1239*z)+.12*Math.exp(-48*x)*Math.sin(2375*z)+.17*Math.exp(-115*x)*(Math.random()*2-1))
  }
  fonte.buffer=buf
  for(const [ret,g] of [[0,.61],[.071,.12],[.118,.065],[.195,.038]]){
   const d=a.createDelay(),vol=a.createGain()
   d.delayTime.value=ret;vol.gain.value=g*(1-j*.08)
   fonte.connect(d).connect(vol).connect(a.destination)
  }
  fonte.start(t)
 })
}
function sonorizar(){
 const b=folha.querySelector('.ouvir'),marcas=[...folha.querySelectorAll('.golpe')]
 const AC=window.AudioContext||window.webkitAudioContext
 if(!AC){b.hidden=true;return}
 b.onclick=async()=>{
  if(ligado){silenciar();return}
  try{
   som=new AC();ligado=true
   const ctx=som;await ctx.resume()
   if(!ligado||som!==ctx)return
   b.textContent='♫  Silenciar batidas';b.setAttribute('aria-pressed','true')
   $('#mutar').hidden=false
   let pos=0
   folha.onscroll=()=>{
    const limite=folha.getBoundingClientRect().top+folha.clientHeight*.67
    const atual=marcas.filter(m=>m.getBoundingClientRect().top<=limite).length
    if(atual>pos&&marcas[atual-1].getBoundingClientRect().bottom>folha.getBoundingClientRect().top)madeira(atual-1)
    pos=Math.max(atual,pos)
   }
   folha.onscroll()
  }catch{silenciar();b.textContent='Som indisponível neste navegador'}
 }
}
medir();luz(!lua.matches);cena(0);navegar()

// A rolagem percorre a gravura, sem animar nem interromper o texto.
const mina=$('.solo'),quadro=mina.querySelector('figure')
const gravura=$('#amanhecer')
function revelar(){
 if(gravura.isConnected)gravura.replaceWith(gravura.content)
}
window.addEventListener('beforeprint',revelar,{once:true})
function fundo(){
 const r=mina.getBoundingClientRect()
 if(r.bottom<0||r.top>innerHeight)return
 if(scrollY>0||location.hash==='#aurora'||r.top<innerHeight-2)revelar()
 if(!mover){quadro.style.removeProperty('--mina');return}
 const t=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-quadro.offsetHeight)))
 quadro.style.setProperty('--mina',100*t+'%')
}
window.addEventListener('scroll',fundo,{passive:true})
function atualizarGravuras(){
 fundo()
 if(aberta==='caverna')folha.onscroll?.()
}
window.addEventListener('resize',atualizarGravuras)
document.fonts.ready.then(fundo)
fundo()

// Livro VII. O parágrafo que chegou à linha de leitura escolhe a pintura.
// Nenhum observador muda a posição de quem lê.
function acompanharCaverna(fig, artigo, inicial, movimentoDaCapa) {
 const quadros = [
  ['vertical0','Homens acorrentados olham as sombras de um vaso e de um cavalo na pedra.',.91,50,39],
  ['vertical1','Atrás do muro, à luz da fogueira, dois homens erguem um cavalo e um vaso.',1.03,50,42],
  ['rocha2','Já de pé, o homem de túnica vermelha protege os olhos com a mão.',1.13,40,30],
  ['rocha3','Alguém puxa o homem pelo braço numa encosta pedregosa.',.95,52,20],
  ['agua0','A sombra de um rosto e de um ramo sobre uma pedra clara.',1.07,52,54],
  ['agua1','O homem se inclina. Na água aparece seu rosto, de cabeça para baixo.',1,48,46],
  ['agua2','Uma lua fina e as estrelas acima dos ciprestes. Ele olha para cima.',.93,54,4],
  ['agua3','Na mesma paisagem, o disco do sol sobre as montanhas.',1.08,53,4],
  ['vertical2','De volta ao escuro, o homem aperta os olhos. Seus vizinhos riem.',.84,52,41]
 ]
 const largas = {0:'faixa0',1:'faixa1',8:'faixa2'}
 const marcas = [...artigo.querySelectorAll('[data-cena]')]
 const reduzir = matchMedia('(prefers-reduced-motion: reduce)')
 const barra = livro.querySelector('.cab')
 const menu = document.createElement('details')
 menu.className = 'cv-escolhas'
 menu.innerHTML = '<summary aria-label="Luz, movimento e som"><span>Luz e </span>som</summary><div><label><input type="checkbox" checked> Iluminação</label><label><input type="checkbox"> Movimento</label><label><input type="checkbox"> Som ambiente</label><small role="status"></small></div>'
 barra.insertBefore(menu,document.getElementById('tam'))
 const [luz, animar, ouvir] = menu.querySelectorAll('input')
 const estado = menu.querySelector('small')
 const botao = menu.querySelector('summary')
 const vida = new AbortController(), opt = {signal:vida.signal}
 const fora = e => {if (!menu.contains(e.target)) menu.open = false}
 livro.addEventListener('pointerdown',fora,opt)
 livro.addEventListener('focusin',fora,opt)
 livro.addEventListener('keydown',e=>{
  if (e.key==='Escape' && menu.open) {
   e.preventDefault(); e.stopPropagation(); menu.open=false; botao.focus({preventScroll:true})
  }
 },{...opt,capture:true})
 animar.checked = movimentoDaCapa && !reduzir.matches
 function preferencia(){
  if(reduzir.matches) animar.checked=false
  animar.disabled=reduzir.matches
  estado.textContent=reduzir.matches?'Movimento reduzido no dispositivo.':''
  atualizar()
 }
 const camada = document.createElement('div')
 camada.className='cv-luz'; camada.setAttribute('aria-hidden','true')
 fig.append(camada)
 const cache=new Map()
 let atual=inicial, etapa=-1, alvo='', pedido=0, raf=0, audio=null, passo=0, amplo=false
 const raiz='margem/arte/caverna/'
 function fonte(i){return raiz+((amplo&&largas[i])||quadros[i][0])+'.webp'}
 function carregar(url){
  if(!cache.has(url)){
   const im=new Image()
   im.decoding='async'
   const pronto=new Promise(resolve=>{
    im.onload=()=>resolve(im)
    im.onerror=()=>resolve(null)
   })
   im.src=url
   cache.set(url,pronto)
  }
  return cache.get(url)
 }
 function luzDoQuadro(){
  const [,,brilho,x,y]=quadros[etapa]
  fig.style.setProperty('--cv-brilho',luz.checked ? brilho + (etapa===8 ? .16 : .035)*passo : 1)
  fig.style.setProperty('--cv-x',x+'%')
  fig.style.setProperty('--cv-y',y+'%')
  fig.style.setProperty('--cv-corte',amplo&&largas[etapa]?'50%':x+'% '+y+'%')
  fig.style.setProperty('--cv-zoom',animar.checked?1+.037*passo:1)
  fig.style.setProperty('--cv-altura',animar.checked&&etapa===3?(passo*1.45)+'%':'0%')
  fig.classList.toggle('com-luz',luz.checked)
  fig.classList.toggle('com-gesto',animar.checked)
 }
 async function trocar(i,url,ida){
  alvo=url
  const vez=++pedido
  if(!ida || !animar.checked) atual.hidden=true
  const nova=await carregar(url)
  if(vez!==pedido||vida.signal.aborted)return
  if(!nova){
   atual.hidden=true; fig.setAttribute('role','img');fig.setAttribute('aria-label',quadros[i][1])
   fig.dataset.descricao=quadros[i][1]
   return
  }
  fig.removeAttribute('role');fig.removeAttribute('aria-label');delete fig.dataset.descricao
  nova.alt=quadros[i][1];nova.hidden=false
  nova.getAnimations().forEach(a=>a.cancel())
  if(nova!==atual) atual.replaceWith(nova)
  atual=nova
  if(ida&&animar.checked&&nova.animate)nova.animate([{opacity:.54},{opacity:1}],{duration:370,easing:'ease-out'})
  if(i+1<quadros.length&&!navigator.connection?.saveData)carregar(fonte(i+1))
 }
 function atualizar(){
  raf=0
  if(!fig.isConnected||!folha.clientHeight)return
  const topo=folha.getBoundingClientRect().top
  const h=folha.clientHeight
  const r=fig.getBoundingClientRect()
  amplo=r.width/r.height>1.29
  const limite=topo+(r.width>folha.clientWidth*.8?r.height+(h-r.height)*.34:h*.38)
  const pos=marcas.map(m=>m.getBoundingClientRect().top)
  let i=0
  while(i+1<pos.length&&pos[i+1]<=limite)i++
  const fim=pos[i+1]??(pos[i]+h*.95)
  passo=Math.min(1,Math.max(0,(limite-pos[i])/Math.max(1,fim-pos[i])))
  const ida=i===etapa+1&&etapa!==-1
  const mudou=i!==etapa
  etapa=i
  if(mudou){fig.dataset.quadro=String(i);audio?.mudar(i)}
  luzDoQuadro()
  const url=fonte(i)
  if(url!==alvo)trocar(i,url,ida)
 }
 function rolar(){if(!raf) raf=requestAnimationFrame(atualizar)}
 const medir=new ResizeObserver(rolar)
 for(const el of [artigo,folha,fig])medir.observe(el)
 folha.onscroll=rolar
 for(const el of [luz,animar])el.addEventListener('change',atualizar,opt)
 reduzir.addEventListener('change',preferencia,opt)
 ouvir.addEventListener('change',async()=>{
  if(!ouvir.checked){audio?.parar();audio=null;return}
  try{
   const a=audio=arDaCaverna()
   await a.abrir()
   if(a===audio)a.mudar(etapa)
  }catch{
   audio?.parar();audio=null;ouvir.checked=false
   estado.textContent='Não foi possível iniciar o som neste navegador.'
  }
 },opt)
 document.addEventListener('visibilitychange',()=>audio?.pausa(document.hidden),opt)
 window.addEventListener('pagehide',()=>{audio?.parar();audio=null;ouvir.checked=false},opt)
 preferencia()
 return ()=>{
  vida.abort();medir.disconnect();cancelAnimationFrame(raf)
  folha.onscroll=null;menu.remove();audio?.parar();audio=null;cache.clear()
 }
}

// Ambiente original sem gravações. Ar da gruta, crepitar e água variam com a leitura.
function arDaCaverna(){
 const ac=new (window.AudioContext||window.webkitAudioContext)()
 const saida=ac.createGain();saida.gain.value=0;saida.connect(ac.destination)
 function faixa(hz, largura, tipo){
  const fonte=ac.createBufferSource(), f=ac.createBiquadFilter(), v=ac.createGain()
  const b=ac.createBuffer(1,ac.sampleRate*7,ac.sampleRate), a=b.getChannelData(0)
  let pulso=0
  for(let i=0;i<a.length;i++){
   if(tipo==='fogo')pulso=Math.random()<.00008?Math.random():pulso*.996
   else pulso=.7+.15*Math.sin(i*2*Math.PI/a.length*3)+.12*Math.sin(i*2*Math.PI/a.length*5)
   a[i]=(Math.random()*2-1)*pulso
  }
  fonte.buffer=b;fonte.loop=true;f.type='bandpass';f.frequency.value=hz;f.Q.value=largura
  v.gain.value=0;fonte.connect(f);f.connect(v);v.connect(saida);fonte.start()
  return v.gain
 }
 const canais=[faixa(195,.78),faixa(1850,1,'fogo'),faixa(900,.62),faixa(3400,1.25)]
 const mix=[[.14,0,0,0],[.10,.23,0,0],[.08,.37,0,0],[.19,0,.014,0],[.09,0,.025,.013],[.06,0,.042,.025],[.06,0,.007,.003],[.09,0,.024,.008],[.14,0,0,0]]
 return {
  async abrir(){await ac.resume();saida.gain.setTargetAtTime(.78,ac.currentTime,.35)},
  mudar(i){canais.forEach((g,k)=>g.setTargetAtTime(mix[i][k],ac.currentTime,.36))},
  pausa(v){(v?ac.suspend():ac.resume()).catch(()=>{})},
  parar(){if(ac.state==='closed')return;saida.gain.setTargetAtTime(0,ac.currentTime,.012);setTimeout(()=>ac.close().catch(()=>{}),70)}
 }
}

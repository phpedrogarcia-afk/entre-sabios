import {clamp,TAU,star,seed} from './bicho.js'
import {at,line,school,example} from './memoria.js'
const cartas={
  Celeste:['O homem da luz pediu que eu','tirasse as manchas da lua.','Passei a tarde esfregando.','','Às seis, da praia, eu vi a outra.','Voltei correndo com um pouco','de carvão e pus as manchas','todas de volta.'],
  Nilo:['Quando era pequena, minha','filha andava de bicicleta','com os pés nos meus.','','Hoje ela bate duas vezes','com o calcanhar no teto','do peixe. É o nosso sinal.','','Pode soltar, pai.'],
  Dito:['Nunca aprendi a nadar.','Aqui dentro sei de cor','o peso de uma onda.','','Na folga, vou à praia.','Fico olhando o mar trabalhar','sem ninguém na manivela.','','Que desperdício de emprego.'],
  Mingau:['Recebi quatro sardinhas','e um cargo de confiança.','','Comi as quatro sardinhas.','','O cargo, depois de cheirar','por bastante tempo, enterrei','na areia do picadeiro.'],
  Lia:['A primeira coisa que a gente','aprende quando vai voar','é onde pôr o pé.','','A segunda foi o peixe','que me ensinou.','','A gente também pode ter','medo de ficar em terra.']
}
const cast=[
  {name:'Celeste',x:.156,y:.418,caption:'Celeste passou a tarde lustrando a lua. Às seis, fez uma pausa e foi até a praia.',job:'o brilho da lua',hint:'Lua'},
  {name:'Nilo',x:.47,y:.50,caption:'Nilo pedala há vinte anos sem sair do lugar. A filha, lá em cima, já cruzou o Atlântico seis vezes.',job:'o fôlego do peixe',hint:'Peixe'},
  {name:'Dito',x:.81,y:.48,caption:'Dito prometeu à mãe que ia trabalhar no mar. Às quintas, faz até ressaca.',job:'o vaivém do mar',hint:'Onda'},
  {name:'Mingau',x:.72,y:.47,caption:'Mingau consta na folha de pagamento como engenheiro. Recebe em sardinhas.',job:'a inspeção das sardinhas',hint:'Gato'}
]
export function lensScreen({main,state,begin,act,on,raf,icon,tip,button,band,motion}){
  main.innerHTML=act('avesso','Terceiro número','Quem faz a onda?','Passe a lente pela gravura. Escute de perto.',
    '<div class="frame"><div class="scene"><canvas id="lens" tabindex="0" aria-label="Arraste a lente ou use as setas. Há uma lua, um peixe e uma onda."></canvas></div></div>',
    '<div class="tools clues">'+cast.slice(0,3).map((who,i)=>'<button class="btn small outline" data-who="'+i+'">'+who.hint+'</button>').join('')+'</div><div class="tools"><button class="btn outline" id="switch">Ver o avesso</button>'+button('bilhete','Receber o bilhete')+'</div>')
  const $=s=>main.querySelector(s),frame=$('.frame'),scene=$('.scene')
  const {canvas,c,dimensions}=begin('#lens')
  const back=new Image(),front=new Image()
  let ready=false,broken=false,current=-1,all=false,active=false,pan=false
  let x=.51,y=.38,prev=-1
  function fit(){scene.style.width=Math.max(1,Math.min(frame.clientWidth,frame.clientHeight*1.5))+'px'}
  fit();on(window,'resize',fit);if(window.visualViewport)on(window.visualViewport,'resize',fit)
  const resize=new ResizeObserver(fit);resize.observe(frame)
  const found=state.found
  function style(){
    main.querySelectorAll('[data-who]').forEach(b=>{
      const i=+b.dataset.who;b.classList.toggle('active',i===current)
      b.textContent=found.has(i)?cast[i].name:cast[i].hint;b.setAttribute('aria-pressed',String(i===current))
    })
    $('#switch').textContent=all?'Voltar ao palco':'Ver o avesso'
    $('#switch').setAttribute('aria-pressed',String(all))
  }
  function locate(xp,yp,force){
    const wasAll=all
    x=clamp(xp);y=clamp(yp);active=true;all=false
    let i=force??cast.findIndex((q,j)=>Math.hypot(x-q.x,(y-q.y)/1.5)<(j===3?.067:.144))
    if(force==null&&Math.hypot(x-.72,(y-.47)/1.5)<.06)i=3
    if(i!==current||force!=null||wasAll){
      current=i
      if(i>=0){
        if(!found.has(i))band.note(i===3?.02:i*.3,x)
        found.add(i);tip(cast[i].caption)
      }else tip('Por aqui, a noite é feita de corda, prego e madeira.')
    }
    style();band.look(i===3?2:i,found)
  }
  function move(e){
    const b=canvas.getBoundingClientRect();locate((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)
  }
  function peek(e){
    if(!ready||all)return
    if(e.type==='pointerdown'){
      pan=true;canvas.setPointerCapture(e.pointerId)
    }
    if(e.pointerType==='mouse'||pan)move(e)
  }
  on(canvas,'pointerdown',peek);on(canvas,'pointermove',peek)
  on(canvas,'lostpointercapture',()=>pan=false)
  on(canvas,'keydown',e=>{
    const delta={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key]
    if(delta&&ready){e.preventDefault();locate(x+delta[0],y+delta[1])}
  })
  main.querySelectorAll('[data-who]').forEach(b=>on(b,'click',()=>{
    if(!ready)return
    const i=+b.dataset.who;locate(cast[i].x,cast[i].y,i)
  }))
  on($('#switch'),'click',()=>{
    if(!ready)return
    all=!all;current=-1;active=false
    if(all){
      tip('Na frente, o voo durou quatro minutos. Aqui atrás, começou na terça-feira.')
      band.look(3,found)
    }else{
      tip('Há ainda um funcionário de quatro patas.');band.look(-1,found)
    }
    style()
  })
  function draw(t){
    if(!ready||broken||t-prev<34)return
    prev=t
    const {w,h}=dimensions()
    if(all){c.drawImage(back,0,0,w,h);return}
    c.drawImage(front,0,0,w,h)
    if(!active){
      for(let i=0;i<3;i++){
        const q=cast[i];if(found.has(i))continue
        const cx=q.x*w,cy=q.y*h
        c.save();c.shadowColor='#632712';c.shadowBlur=8
        c.lineWidth=1.5;c.strokeStyle='#fff7b3';c.beginPath()
        c.arc(cx,cy,(motion?Math.sin(t/510+i)*3:0)+clamp(w*.028,13,25),0,TAU);c.stroke()
        star(c,cx,cy,10,'#fff6c1');c.restore()
      }
      return
    }
    const cx=x*w,cy=y*h,r=Math.max(64,w*.165),zoom=w<550?1.55:1.2
    c.fillStyle='#07093036';c.fillRect(0,0,w,h)
    c.save()
    c.beginPath();c.arc(cx,cy,r,0,TAU);c.clip()
    c.translate(cx,cy);c.scale(zoom,zoom);c.drawImage(back,-cx,-cy,w,h)
    c.restore()
    c.save();c.beginPath();c.arc(cx,cy,r,0,TAU);c.lineWidth=7;c.strokeStyle='#451c19';c.stroke()
    c.strokeStyle='#ffd465';c.lineWidth=4.5;c.stroke()
    c.beginPath();c.arc(cx,cy,r-4,0,TAU);c.strokeStyle='#fff6ba';c.lineWidth=1.4;c.stroke()
    c.restore()
  }
  style();tip('O picadeiro se ilumina…')
  Promise.all([front,back].map((im,i)=>new Promise((ok,fail)=>{
    im.onload=ok;im.onerror=fail;im.src='arte/'+(i?'avesso':'aplauso')+'.webp'
  }))).then(()=>{
    if(!canvas.isConnected)return
    ready=true;tip('Lia reservou três lugares para a família. Nenhum dos três foi ocupado.')
  }).catch(()=>{broken=true;if(canvas.isConnected)tip('A gravura não carregou. Abra de novo pelo Programa.')})
  raf(draw)
  return ()=>resize.disconnect()
}

export function ticket({main,state,animal,on,band,icon,motion}){
  const first=cast[[...state.found][0]]
  main.innerHTML='<section class="end"><canvas id="card" width="1080" height="1512" tabindex="0" role="button" aria-label="Virar o cartaz e ler o bilhete"></canvas><div class="goodbye"><h1>Até a próxima<br><i>maré.</i></h1><p id="farewell"></p><div class="tools"><button class="btn solid" id="reverse">Virar cartaz</button><a class="btn outline" id="save" download="Circo-do-Avesso.png">'+icon('save')+'Guardar cartaz</a></div><div class="tools"><button id="origins" class="plain">Por trás do circo</button><a class="btn plain" href="#capa" id="againAll">Recomeçar</a></div><p class="message" role="status"></p></div></section>'
  window.Estante?.acoes(main.querySelector('.goodbye'),'circo')
  const board=main.querySelector('#card'),save=main.querySelector('#save')
  let disposable='',closed=false,reverse=false,revision=0
  const author=first?.name||'Lia', lines=cartas[author], turn=main.querySelector('#reverse')
  main.querySelector('#farewell').textContent='No bolso do seu casaco ficou um cartaz dobrado. '+(state.original&&!state.demo?'O risco que atravessa o papel é seu.':'Leva um voo ensaiado pela companhia.')+' '+author+' escreveu no verso.'
  const original=state.original||example(0),transformed=school(original,state.mode)[state.gen]
  band.flight(transformed)
  function draw(){
    let c=board.getContext('2d'),w=board.width,h=board.height,random=seed(1321)
    const warm='#ffe5a2',dark='#090f3a',red='#db431d'
    c.fillStyle=warm;c.fillRect(0,0,w,h)
    c.fillStyle=dark;c.fillRect(28,28,w-56,h-56)
    c.strokeStyle=warm;c.lineWidth=3;c.strokeRect(47,47,w-94,h-94)
    for(let j=0;j<125;j++)star(c,72+random()*936,100+random()*1080,random()*6+1,random()>.5?'#ffc245':'#ffe7b8')
    function write(str,y,font,color){
      c.fillStyle=color;c.font=font;c.textAlign='center';c.fillText(str,540,y,925)
    }
    write('E N T R E   S Á B I O S    ✦    A P R E S E N T A',138,'bold 28px DM',warm)
    write('Circo do',294,'148px Fraunces',warm);write('Avesso',460,'italic 212px Fraunces','#ffbd39')
    const r={x:98,y:502,w:884,h:549}
    line(c,original,r,'#fff3bb',3,[2,13]);line(c,transformed,r,'#ffbd39',5)
    c.save();c.translate(540,785);c.scale(2.22,2.22);animal.paint(c,state.angle*Math.PI/180,state.pin,1.5);c.restore()
    for(let i=0;i<8;i++){
      let p=at(transformed,i/7);star(c,r.x+p.x*r.w,r.y+p.y*r.h,i===0?18:9,warm)
    }
    c.fillStyle=red;c.fillRect(48,1110,984,310)
    for(let j=0;j<19;j++)star(c,90+50*j,1155,9,warm)
    write(first?first.name+' fez '+first.job+'.':'Lia voou. O mar aplaudiu.',1282,'italic 55px Fraunces',warm)
    write('UM BICHO A '+state.angle+'°     ✦     '+(state.gen?'VOO DO PEIXE '+state.gen:state.demo||!state.original?'VOO DE ENSAIO':'O SEU VOO'),1364,'bold 32px DM',warm)
    if(reverse){
      c.fillStyle='#fff0c9';c.fillRect(0,0,w,h)
      c.strokeStyle=red;c.lineWidth=5;c.strokeRect(34,34,1012,1444)
      c.lineWidth=2;c.strokeRect(48,48,984,1416)
      for(const j of [90,990])for(const l of [90,1422])star(c,j,l,24,red,8,.44)
      write('C I R C O    D O    A V E S S O',147,'bold 31px DM',red)
      c.save();c.translate(540,678);c.rotate(-.033);c.translate(-540,-678)
      const spacing=80,top=650-(lines.length-1)*spacing/2
      lines.forEach((str,j)=>write(str,top+j*spacing,'italic 62px Fraunces',dark))
      c.restore()
      write(author,1183,'italic 100px Fraunces',red)
      const ribbon={x:134,y:1242,w:812,h:151}
      line(c,original,ribbon,'#a2381b',4,[3,11])
      line(c,transformed,ribbon,dark,5)
      const end=transformed.at(-1)
      star(c,ribbon.x+end.x*ribbon.w,ribbon.y+end.y*ribbon.h,20,red)
    }
    for(let i=0;i<68000;i++){c.fillStyle=i%2?'#ffeeba13':'#04031b15';c.fillRect(random()*w,random()*h,random()*4+1,random()*3+1)}
    const frame=++revision
    save.removeAttribute('href')
    save.download=reverse?'Bilhete-de-'+author+'.png':'Circo-do-Avesso.png'
    save.innerHTML=icon('save')+(reverse?'Guardar bilhete':'Guardar cartaz')
    turn.textContent=reverse?'Ver a frente':'Virar cartaz'
    board.setAttribute('aria-label',reverse?lines.join(' ')+' '+author+'. Ver a frente.':'Virar cartaz e ler o bilhete de '+author)
    board.toBlob(blob=>{
      if(!blob||closed||frame!==revision)return
      if(disposable)URL.revokeObjectURL(disposable)
      disposable=URL.createObjectURL(blob);save.href=disposable
    },'image/png')
  }
  draw()
  Promise.all(['italic 52px Fraunces','148px Fraunces','bold 28px DM'].map(f=>document.fonts.load(f))).then(()=>{if(!closed)draw()})
  function flip(){
    reverse=!reverse;draw()
    if(motion&&board.animate)board.animate([{transform:'perspective(1300px) rotateY(86deg) rotate(-3deg)'},{transform:'perspective(1300px) rotateY(0deg) rotate(-3deg)'}],{duration:360,easing:'ease-out'})
    band.flight(reverse?original:transformed)
    if(reverse)band.flourish()
    const msg=main.querySelector('.message')
    msg.textContent=!state.original?'':reverse?'Nesta face, a música segue o voo inicial.':'Nesta face, a música acompanha o voo que ficou no cartaz.'
  }
  on(turn,'click',flip);on(board,'click',flip)
  on(board,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}})
  on(save,'click',e=>{
    if(!save.hasAttribute('href'))save.href=board.toDataURL()
    main.querySelector('.message').textContent='Para guardar a outra face, vire o cartaz e baixe de novo.'
  })
  on(main.querySelector('#againAll'),'click',()=>{state.reset();band.flight(null)})
  return ()=>{closed=true;if(disposable)URL.revokeObjectURL(disposable)}
}

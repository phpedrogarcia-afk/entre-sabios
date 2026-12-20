import {clamp,seed,swimmer,star} from './bicho.js'
const mix=(a,b,t)=>a+(b-a)*t
const between=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)})
export function at(path,t){
  const a=clamp(t)*(path.length-1),i=Math.min(path.length-2,Math.floor(a))
  return between(path[i],path[i+1],a-i)
}
// A primeira partitura usa o tempo do traço, incluindo hesitações.
export function score(raw,n=129){
  const start=raw[0].t,len=raw.at(-1).t-start
  let index=0
  return Array.from({length:n},(_,i)=>{
    const t=start+len*i/(n-1)
    while(index<raw.length-2&&raw[index+1].t<t)index++
    const a=raw[index],b=raw[index+1]
    return between(a,b,clamp((t-a.t)/Math.max(.001,b.t-a.t)))
  })
}
export function example(k=0){
  return Array.from({length:129},(_,i)=>{
    let t=i/128,a=t*Math.PI*2
    if(k===1)return {x:.5+.35*Math.sin(a*2),y:.48-.39*Math.cos(a*3)}
    if(k===2)return {x:.5+(.45-.35*t)*Math.cos(a*2.4),y:.5+(.45-.35*t)*Math.sin(a*2.4)}
    return {x:.07+.86*t+.128*Math.sin(a*2),y:.5+.37*Math.sin(a*2+.8)}
  })
}
// Cada cópia só enxerga a anterior. Oito instantes uniformes ou oito pontos de curvatura.
export function copyFlight(source,mode,generation){
  const rng=seed(981+generation*501)
  const last=source.length-1
  let knots=[0,last]
  if(mode==='tempo'){
    for(let i=1;i<=6;i++)knots.push(Math.round(last*(i+.36*(rng()-.5))/7))
  }else{
    while(knots.length<8){
      knots.sort((a,b)=>a-b)
      let max=-1,winner
      for(let k=1;k<knots.length;k++){
        const a=knots[k-1],b=knots[k]
        for(let i=a+1;i<b;i++){
          const p=source[i],q=between(source[a],source[b],(i-a)/(b-a))
          const dist=(q.x-p.x)**2+(q.y-p.y)**2+.0000002*(i-a)*(b-i)
          if(dist>max){winner=i;max=dist}
        }
      }
      knots.push(winner)
    }
  }
  knots.sort((a,b)=>a-b)
  let path=knots.map(i=>source[i])
  // Na escola das curvas, o animal esquece a duração e guarda as viradas.
  return Array.from({length:source.length},(_,i)=>{
    if(!i||i===last)return {...source[i]}
    const v=i/last*(path.length-1)
    const j=Math.floor(v),t=v-j
    const a=path[Math.max(0,j-1)],b=path[j],c=path[j+1],d=path[Math.min(path.length-1,j+2)]
    function val(key){
      const slope1=(c[key]-a[key])*.5,slope2=(d[key]-b[key])*.5
      const cubic=(2*t*t*t-3*t*t+1)*b[key]+(t*t*t-2*t*t+t)*slope1+(-2*t*t*t+3*t*t)*c[key]+(t*t*t-t*t)*slope2
      return clamp(mix(cubic,mix(b[key],c[key],t),.22))
    }
    return {x:val('x'),y:val('y')}
  })
}
export function school(path,mode){
  const arr=[path]
  for(let j=1;j<=12;j++)arr.push(copyFlight(arr.at(-1),mode,j))
  return arr
}
export function line(c,path,rect,color,width=2,dash=[],frac=1){
  const {x,y,w,h}=rect
  c.beginPath()
  for(let j=0;j<=Math.floor(frac*(path.length-1));j++){
    let p=path[j];c.lineTo(x+p.x*w,y+p.y*h)
  }
  c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.setLineDash(dash);c.stroke();c.setLineDash([])
}
export function flightScreen(env){
  const {state,main,band,begin,tip,act,on,raf,button,icon,motion}=env
  main.innerHTML=act('voo','Segundo número','A memória dos peixes','Desenhe um voo no céu. Cada peixe só verá o voo do anterior.',
    '<div class="stage"><canvas id="sky" aria-label="Céu para desenhar. Para usar o teclado, experimente os voos prontos."></canvas></div>',
    '<div id="controls" hidden class="track"><button id="again" class="round" title="Ouvir este voo" aria-label="Repetir este voo">'+icon('play')+'</button><input id="generation" type="range" min="0" max="12" value="0" aria-label="Escolher o voo"><output id="gen">Seu traço</output></div><div class="tools"><button class="btn small outline" id="sample">Voo de exemplo</button><button class="btn small outline" id="mode" hidden></button><button class="btn small outline" id="redo" hidden>Novo traço</button>'+button('avesso','O gran finale','next')+'</div>')
  const $=s=>main.querySelector(s)
  const {canvas,c,dimensions}=begin('#sky')
  let paths=[],raw=[],mode=state.mode,gen=state.gen,down=false,playing=false,relay=false
  let start=0,lastNote=-1,lastSound=-1,progress=0,prevTime=-1,exampleNum=0
  let idle=true,paused=false
  function rect(){
    let {w,h}=dimensions(),pad=Math.min(42,w*.08,h*.19)
    return {x:Math.max(w*.085,pad),y:pad,w:w-2*Math.max(w*.085,pad),h:h-2*pad}
  }
  function pos(e){
    const b=canvas.getBoundingClientRect(),r=rect()
    return {x:clamp((e.clientX-b.left-r.x)/r.w),y:clamp((e.clientY-b.top-r.y)/r.h),t:performance.now()}
  }
  function controls(has){
    $('#controls').hidden=!has;$('#sample').hidden=has;$('#redo').hidden=!has;$('#mode').hidden=!has
    $('#mode').textContent=mode==='tempo'?'Pelas curvas':'Pelo tempo'
    $('#next').textContent=has?'Continuar':'Próximo número'
    $('#mode').title=mode==='tempo'?'Trocar os oito instantes por oito curvas':'Trocar as curvas por oito instantes'
    $('#next').classList.toggle('solid',has);$('#next').classList.toggle('outline',!has)
    $('#next').classList.toggle('small',true)
  }
  function select(j){
    gen=state.gen=Number(j)
    $('#generation').value=gen
    $('#gen').textContent=gen?'Peixe '+gen+' / 12':(state.demo?'Exemplo':'Seu traço')
    band.flight(paths[gen])
  }
  function play(j,all=false){
    select(j);relay=all;playing=true;paused=false;progress=0;start=performance.now();lastNote=-1
    $('#again').innerHTML=icon('pause');$('#again').setAttribute('aria-label','Pausar voo');$('#again').title='Pausar'
  }
  function stop(){
    playing=false;paused=false;relay=false;progress=1
    $('#again').innerHTML=icon('play');$('#again').setAttribute('aria-label','Repetir este voo');$('#again').title='Repetir este voo'
  }
  function describe(){
    tip(mode==='tempo'?'Cada peixe guarda oito instantes. A linha pontilhada é o primeiro voo.':'Agora cada peixe guarda oito pontos pelas curvas e esquece o ritmo.')
  }
  function setup(p,demo=false){
    state.demo=demo;state.original=p;paths=school(p,mode)
    idle=false;controls(true);describe();play(0,true)
  }
  function move(e){
    if(!down||!e.isPrimary)return
    const p=pos(e),v=raw.at(-1)
    if(p.t-v.t<7)return
    if(p.t-raw[0].t>15000){end(e);return}
    raw.push(p)
    if(p.t-lastSound>105){band.note(p.y,p.x,.066);lastSound=p.t}
  }
  function end(e){
    if(!down||!e.isPrimary)return
    down=false
    if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
    const p=pos(e)
    p.t=Math.max(p.t,raw.at(-1).t+1)
    raw.push(p)
    let len=0
    for(let j=1;j<raw.length;j++)len+=Math.hypot(raw[j].x-raw[j-1].x,raw[j].y-raw[j-1].y)
    if(len<.065){
      tip('Encoste e arraste pelo céu. Vale até um rabisco.')
      idle=!paths.length;raw=[];return
    }
    setup(score(raw))
  }
  on(document.querySelector('#sound'),'click',()=>{if(idle)tip(band.on?'Seu dedo é a batuta. A altura do traço escolhe a nota.':'A altura do traço escolhe a nota. Ligue o som para ouvir.')})
  on(canvas,'pointerdown',e=>{
    if(down||!e.isPrimary||e.button!==0)return
    canvas.setPointerCapture(e.pointerId);down=true;idle=false;stop();raw=[pos(e)]
    band.note(raw[0].y,raw[0].x);lastSound=raw[0].t;tip('Solte para chamar o cardume.')
  })
  on(canvas,'pointermove',move);on(canvas,'pointerup',end);on(canvas,'pointercancel',()=>{down=false;idle=!paths.length})
  on($('#generation'),'input',e=>{play(+e.target.value);describe()})
  on($('#mode'),'click',()=>{
    mode=state.mode=mode==='tempo'?'curvas':'tempo';paths=school(state.original,mode)
    controls(true);describe();play(gen||12)
  })
  on($('#redo'),'click',()=>{
    stop()
    idle=true;paths=[];raw=[];state.original=null;state.gen=0;band.flight(null);controls(false)
    tip('Desenhe de novo ou use um voo de exemplo.')
  })
  on($('#sample'),'click',()=>setup(example(exampleNum++%3),true))
  on($('#again'),'click',()=>{if(playing){
      playing=false;paused=true;$('#again').innerHTML=icon('play');$('#again').title='Continuar voo';$('#again').setAttribute('aria-label','Continuar voo')
    }else if(paused){
      const remembered=progress;play(gen,relay);progress=remembered;start-=progress*(relay?(gen===0?2160:660):3020)
    }else play(gen)})
  const demo=example(0)
  function draw(time){
    const {w,h}=dimensions(),r=rect()
    if(!w||r.h<=0)return
    if(time-prevTime<24)return
    prevTime=time;c.clearRect(0,0,w,h)
    const scale=clamp(Math.min(w/490,h/280),.62,1.55)
    function fish(p,t,primary,sz,alpha=1){
      const q=at(p,t),a=at(p,t-.021),b=at(p,t+.021)
      const x=r.x+q.x*r.w,y=r.y+q.y*r.h
      const angle=Math.atan2((b.y-a.y)*r.h,(b.x-a.x)*r.w)
      c.globalAlpha=alpha;swimmer(c,x,y,sz*scale,angle,motion?time/1000:0,primary);c.globalAlpha=1
    }
    if(down){line(c,raw,r,'#ffcf51',3);if(raw.length>1)fish(raw,1,true,54);return}
    if(idle){
      const t=motion?(time*.00016)%1:.54
      c.globalAlpha=.58;line(c,demo,r,'#ffefac',2,[2,10]);c.globalAlpha=1
      fish(demo,t,true,81,clamp(.18+Math.min(t,1-t)*12))
      return
    }
    if(!paths.length)return
    if(playing){
      let dur=relay?(gen===0?2160:660):3020
      progress=clamp((time-start)/dur)
      const n=Math.floor(progress*(relay&&gen?5:16))
      if(n>lastNote){lastNote=n;const p=at(paths[gen],progress);band.note(p.y,p.x,relay&&gen?.074:.112)}
      if(progress===1){
        if(relay&&gen<12)play(gen+1,true)
        else {stop();if(gen===12)tip('O último peixe nunca viu o primeiro. Volte pelo fio ou mude o que eles guardam.')}
      }
    }
    if(gen>0)line(c,paths[0],r,'#fff4c0ea',2.5,[2,7])
    if(gen>1)for(let j=1;j<gen;j+=1)line(c,paths[j],r,'#ffc97436',1.3)
    const p=paths[gen]
    line(c,p,r,'#fff3b65c',1.7)
    line(c,p,r,'#ffcd56',3.2,[],progress)
    if(gen>0){
      for(let j=Math.max(0,gen-6);j<gen;j++)fish(paths[j],clamp(progress-(gen-j)*.1),false,30,.57)
    }
    fish(p,progress,true,62)
    if(!playing){star(c,r.x+p[0].x*r.w,r.y+p[0].y*r.h,8,'#fff1c9')}
  }
  if(state.original){
    paths=school(state.original,mode);idle=false;controls(true);select(state.gen);stop();describe()
  }else{controls(false);tip(band.on?'Seu dedo é a batuta. A altura do traço escolhe a nota.':'A altura do traço escolhe a nota. Ligue o som para ouvir.')}
  raf(draw)
}

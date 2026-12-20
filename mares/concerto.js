'use strict'
const $=id=>document.getElementById(id), show=(id,v)=>$(id).hidden=!v, say=(id,t)=>$(id).textContent=t
let ac,master,noise,on=true,mode=-1,taps=[],period,base,index,muted,events=[],pending=[],timers=[],extra,first
const now=()=>performance.now(), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function audio(){
 if(!on||!window.AudioContext)return
 if(!ac){
 ac=new AudioContext();master=ac.createGain();master.gain.value=.65;master.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
 const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 const wind=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain()
 wind.buffer=noise;wind.loop=true;filter.frequency.value=490;g.gain.value=.046
 wind.connect(filter).connect(g).connect(master);wind.start()
 }
 ac.resume()
}
$('sound').onclick=()=>{on=!on;audio();if(master)master.gain.setTargetAtTime(on?.65:0,ac.currentTime,.02);say('sound',on?'Som ligado':'Som desligado');$('sound').setAttribute('aria-pressed',on)}
function note(f,v,len,delay=0){
 if(!ac||!on)return
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime
 o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.009+delay);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(master);o.start();o.stop(t+len)
}
const scale=[293.66,440,392,329.63]
function strike(water,i){
 const f=scale[i%4]
 events.push({water,t:now(),i})
 if(!water){note(f,.24,.96);note(f*2.005,.08,.42);note(f*4.19,.038,.11)}
 else{
 note(f/2,.26,2,.12);note(f*.75,.14,1.55,.17)
 if(!ac||!on)return
 const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime
 s.buffer=noise;b.type='bandpass';b.frequency.setValueAtTime(1850,t);b.frequency.exponentialRampToValueAtTime(360,t+1.3)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+1.55)
 s.connect(b).connect(g).connect(master);s.start();s.stop(t+1.6)
 }
}
function hand(i){
 strike(false,i)
 if(mode===0||mode===first)pending.push([now()+310,i])
}
function screen(id){
 for(const k of ['cover','stage','finish'])show(k,k===id)
 mode=-1;pending=[];events=[];timers.forEach(clearTimeout);timers=[];scrollTo(0,0)
 if(ac&&id==='cover')ac.suspend()
}
function act(n){
 mode=n;muted=false;extra=0;index=0;events=[];pending=[]
 for(const k of ['meter','next','cut'])show(k,n)
 show('end',n===2||visited);show('dots',!n)
 say('act',['Prelúdio','Primeira terça-feira','Segunda terça-feira'][n])
 say('title',['Empreste quatro batidas.','A banda voltou.','A mesma música?'][n])
 say('hint',['Toque na água quatro vezes, no seu ritmo. Vale demorar.','Seu Aníbal decorou o que você tocou. Pare a batuta ou acrescente uma nota.','Experimente a mesma interrupção. Dê tempo ao mar.'][n])
 say('play',n?'Nota extra':'Tocar a batuta');say('cut','Parar a batuta');say('dots','○ ○ ○ ○')
 say('next',n===1?'Segunda terça-feira':'Primeira terça-feira')
 say('status','A batuta repete suas quatro notas.')
 if(!n)return
 period=taps[3]+1300;base=now()+250
 document.querySelectorAll('.rail').forEach(el=>el.innerHTML='<b></b>')
}
let visited=false
function start(){
 audio();screen('stage');visited=false;taps=[];first=Math.random()<.5?1:2;act(0);$('play').focus({preventScroll:true})
}
$('home').onclick=()=>screen('cover')
$('start').onclick=$('again').onclick=start
$('next').onclick=()=>{visited=true;act(3-mode)}
$('cut').onclick=()=>{
 muted=!muted;say('cut',muted?'Retomar a batuta':'Parar a batuta')
 say('status',muted?'Batuta parada.':'A batuta voltou.')
}
function tap(){
 if(mode<0)return
 audio()
 if(mode>0){hand(extra++%4);return}
 if(taps.length===4)return
 let t=now()
 if(!taps.length)base=t
 hand(taps.length);taps.push(t-base);say('dots','● '.repeat(taps.length)+'○ '.repeat(4-taps.length))
 if(taps.length===4){say('hint','Seu Aníbal pede a partitura.');timers.push(setTimeout(()=>act(1),1060))}
}
$('play').onclick=$('sea').onclick=tap
document.onkeydown=e=>{if(e.code==='Space'&&mode>=0&&!e.repeat&&(!e.target.closest('button')||['play','sea'].includes(e.target.id))){e.preventDefault();tap()}}
$('end').onclick=()=>{
 screen('finish')
 $('score').innerHTML='<path d="M20 35H540" stroke="#ffce7690"/>'+taps.map(t=>'<circle cx="'+(20+520*t/taps[3])+'" cy="35" r="7" fill="#ffce76"/>').join('')
 say('truth','A batuta comandava as ondas na '+(first===1?'primeira':'segunda')+' terça. Na outra, cada um lia sua própria cópia das quatro batidas. Até a demora de 310 milissegundos era igual. Uma onda já chamada podia chegar depois da interrupção. A ordem dos ensaios foi sorteada.')
 $('listen').focus({preventScroll:true});pan()
}
function pan(){
 audio();timers.forEach(clearTimeout)
 timers=taps.map((t,i)=>setTimeout(()=>{
 note(627,.2,.21);note(1065,.12,.41);note(2465,.05,.27)
 const c=$('score').querySelectorAll('circle')[i]
 if(!reduced)c.animate([{r:'18px',fill:'#fff'},{r:'7px'}],480)
 },t+180))
}
$('listen').onclick=pan
$('back').onclick=()=>{screen('stage');act(2)}
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let W,H
function paint(t){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(w!==W||h!==H){
 W=w;H=h;let d=Math.min(devicePixelRatio,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 }
 ctx.clearRect(0,0,w,h)
 events=events.filter(e=>t-e.t<2050)
 for(const {water,t:then,i} of events){
 const a=Math.max(0,(t-then)/1000),p=reduced?.18:a,s=Math.min(w,h),x=w/2+(i-1.5)*s*.116,y=h*.56
 ctx.globalAlpha=Math.max(0,1-a/(water?2:.85))
 if(water){
 for(let k=0;k<10;k++){
 ctx.beginPath();ctx.strokeStyle=k%2?'#80fff4aa':'#fff8cf';ctx.lineWidth=(10-k)*.28
 let r=s*(.018+.39*p)*(1-k*.038)
 ctx.ellipse(x,y+p*s*.039,r,r*.185,0,0,Math.PI*2);ctx.stroke()
 }
 ctx.fillStyle='#e2fff8'
 for(let k=1;k<96;k++){
 let u=(k*.618%1)-.5,dy=s*(.62*p*p-p*(.1+.47*(k*.317%1)))
 if(dy<0)ctx.fillRect(x+s*u*p*.85,y+dy,k%3+1,k%4+1)
 }
 }else{
 ctx.strokeStyle='#ffe294';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w/2-s*.29,h*.67)
 ctx.quadraticCurveTo(x-s*.11,y-s*.19+p*s*.24,x,y);ctx.stroke()
 ctx.fillStyle='#fff4aa';ctx.beginPath()
 for(let j=0;j<16;j++){let l=j%2?3:20;ctx.lineTo(x+l*Math.cos(j*Math.PI/8),y+l*Math.sin(j*Math.PI/8))}ctx.fill()
 }
 ctx.globalAlpha=1
 }
}
function frame(){
 requestAnimationFrame(frame)
 if(mode<0||document.hidden)return
 const t=now()
 if(mode>0){
 if(t-base>=period){base+=Math.floor((t-base)/period)*period;index=0}
 while(index<4&&t>=base+taps[index]){
 if(t-base-taps[index]<150){
 if(!muted)hand(index)
 if(mode!==first)pending.push([t+310,index])
 }
 index++
 }
 document.querySelectorAll('.rail').forEach((el,n)=>{
 el.firstChild.style.left=Math.max(0,100*(t-base)/period)+'%'
 el.querySelectorAll('i').forEach(i=>{if(+i.dataset.time<base)i.remove()})
 for(const e of events)if(!e.mark&&+e.water===n&&e.t>=base){
 const i=document.createElement('i');i.dataset.time=e.t;i.style.left=(100*(e.t-base)/period)+'%';el.append(i);e.mark=true
 }
 })
 }
 while(pending.length&&pending[0][0]<=t){const [when,i]=pending.shift();if(t-when<180)strike(true,i)}
 paint(t)
}
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(on&&!$('stage').hidden){ac.resume();if(mode>0){base=now()+200;index=0;pending=[]}}})
frame()

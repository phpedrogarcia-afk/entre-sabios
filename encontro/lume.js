'use strict'
// Voo curto entre o ícone, a paisagem e a linha impressa.
let apagarLuz=()=>{}
function lume(alvo,ordem){
 apagarLuz()
 const quieto=matchMedia('(prefers-reduced-motion:reduce)')
 function pausa(){
  if(document.hidden||window.frameElement?.hidden)return true
  if(quieto.matches&&!(window.frameElement&&parent.document.querySelector('#palco.viva[data-luzes-escolhidas]')))return true
  try{return parent.document.getElementById('mov')?.getAttribute('aria-pressed')==='false'||window.frameElement?.closest('dialog')?.open===false}catch{return false}
 }
 if(pausa())return
 const leitura=ordem<0, w=innerWidth,h=innerHeight
 const foto=document.querySelector('aside').getBoundingClientRect()
 const b=alvo.getBoundingClientRect(),pontos=[]
 if(leitura){
  const no=alvo.firstChild,r=document.createRange()
  for(const m of no.data.matchAll(/[\p{L}]{3,}/gu)){
   r.setStart(no,m.index);r.setEnd(no,m.index+m[0].length)
   const z=r.getBoundingClientRect()
   if(z.bottom<h-12&&z.top>0)pontos.push([z.left+z.width*.5,z.bottom-1])
  }
  if(!pontos.length)return
 }
 const cv=document.createElement('canvas'),g=cv.getContext('2d')
 if(!g)return
 const d=Math.min(devicePixelRatio,2)
 cv.width=w*d;cv.height=h*d;cv.className='lume';cv.setAttribute('aria-hidden','true')
 document.body.append(cv);g.scale(d,d)
 const mini=w<=760,visivel=foto.bottom>38
 const X=foto.width*(mini?.51:.57),Y=Math.max(25,foto.bottom-foto.height*(mini?.26:.43))
 const n=leitura?Math.min(14,pontos.length*2):13
 const enxame=Array.from({length:n},(_,i)=>{
  const k=i/n,a=i*2.399+ordem*.85,dx=Math.cos(a),dy=Math.sin(a)
  const x0=leitura?X+48*dx:b.left+Math.min(23,b.width/4),y0=leitura?Y+dy*18:b.top+b.height/2
  const [x1,y1]=leitura?pontos[Math.floor((k+.03)*pontos.length)]:visivel?
   [X+dx*foto.width*(.1+.26*k),Y+dy*Math.min(Y*.48,foto.height*.18)]:
   [w*(.14+k*.72),Math.max(32,b.top-95+dy*38)]
  const voltas=mini?35:66
  return {a,atraso:330*k,duracao:830+180*(1+dx),p(t){
   const e=t*t*(3-2*t),s=Math.sin(t*Math.PI)
   return [x0+(x1-x0)*e+s*(voltas*Math.cos(a+4*t)+dx*voltas),y0+(y1-y0)*e+s*(voltas*Math.sin(a+5*t)-(mini?24:85))]}
  }
 })
 let raf,zero=performance.now(),yInicial=scrollY
 function fim(){
  cancelAnimationFrame(raf);cv.remove()
  for(const evt of ['pagehide'])window.removeEventListener(evt,fim)
  document.removeEventListener('visibilitychange',fim)
  apagarLuz=()=>{}
 }
 function voar(agora){
  if(Math.abs(innerWidth-w)>24||Math.abs(scrollY-yInicial)>5||pausa()||agora-zero>2400)return fim()
  g.clearRect(0,0,w,h)
  for(const {p,atraso,duracao,a} of enxame){
   const u=(agora-zero-atraso)/duracao
   if(u<=0||u>=1.59)continue
   const t=Math.min(u,1),[x,y]=p(t),f=Math.min(1,u*9,(1.59-u)*1.7)
   g.globalAlpha=f*.56;g.beginPath()
   for(let j=9;j>=0;j--)g.lineTo(...p(Math.max(0,t-.009*j)))
   g.strokeStyle='#e49b27';g.lineWidth=1;g.stroke()
   g.globalAlpha=f*(.8+.2*Math.cos(15*t+a))
   const raio=14+6*Math.sin(a+t*7),l=g.createRadialGradient(x,y,0,x,y,raio)
   l.addColorStop(0,'#fffba4');l.addColorStop(.26,'#ffbb38a6');l.addColorStop(1,'#ffa70000')
   g.fillStyle=l;g.fillRect(x-raio,y-raio,2*raio,2*raio)
   g.fillStyle='#fffddd';g.strokeStyle='#bd6d15';g.lineWidth=.55;g.beginPath();g.arc(x,y,2.2,0,Math.PI*2);g.stroke();g.fill()
  }
  raf=requestAnimationFrame(voar)
 }
 apagarLuz=fim
 for(const evt of ['pagehide'])window.addEventListener(evt,fim,{passive:true})
 document.addEventListener('visibilitychange',fim)
 raf=requestAnimationFrame(voar)
}

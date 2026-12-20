let pararVerso=()=>{}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pararVerso()})
function iniciarVerso(raiz){
 const botao=raiz.querySelector('.tocar'), notas=raiz.querySelector('.notas'),estado=raiz.querySelector('.estado')
 const alturas=[0,7,5,9,7,3,2,0],partes='De us cre a tor om ni um'.split(' ')
 const trilha=alturas.map((h,i)=>{
  const el=document.createElement('span')
  el.textContent=partes[i];el.style.setProperty('--h',h);notas.append(el);return el
 })
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio){botao.hidden=true;estado.textContent='Áudio indisponível.';return}
 let ativo=null
 pararVerso=()=>{
  if(!ativo)return
  const ctx=ativo;ativo=null
  ctx.close().catch(()=>{})
  trilha.forEach(e=>e.classList.remove('acesa'))
  botao.textContent='Ouvir outra vez'
 }
 botao.onclick=async()=>{
  if(ativo){pararVerso();estado.textContent='';return}
  try{
   const ctx=ativo=new Audio()
   botao.textContent='Parar o som';estado.textContent=''
   await ctx.resume()
   if(ativo!==ctx)return
   const u=.32, inicio=ctx.currentTime+.09
   const eventos=[]
   for(let n=0;n<2;n++){
    let t=inicio+n*15*u
    for(let i=0;i<8-n;i++){
     const dur=u*(1+i%2)
     eventos.push([t,t+dur,i])
     for(const [mult,peso] of [[1,.15],[2.002,.036],[3,.016],[4.01,.006]]){
      const osc=ctx.createOscillator(),g=ctx.createGain()
      osc.frequency.value=220*2**(alturas[i]/12)*mult
      g.gain.setValueAtTime(0,t)
      g.gain.linearRampToValueAtTime(peso,t+.029)
      g.gain.exponentialRampToValueAtTime(peso*.34,t+dur*.72)
      g.gain.exponentialRampToValueAtTime(.00001,t+dur)
      osc.connect(g).connect(ctx.destination);osc.start(t);osc.stop(t+dur)
     }
     t+=dur
    }
   }
   let anterior=-1
   function pulso(){
    if(ativo!==ctx)return
    const t=ctx.currentTime
    if(t>=inicio+27*u){pararVerso();estado.textContent='Fim da escuta.';return}
    const k=mover?eventos.find(e=>e[0]<=t&&t<e[1])?.[2]??-1:-1
    if(k!==anterior){trilha[anterior]?.classList.remove('acesa');trilha[k]?.classList.add('acesa');anterior=k}
    requestAnimationFrame(pulso)
   }
   pulso()
  }catch{pararVerso();estado.textContent='Não foi possível iniciar o som.'}
 }
}

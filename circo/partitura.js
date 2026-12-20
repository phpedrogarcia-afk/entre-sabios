import {clamp} from './bicho.js'
// Partitura original. Os ruídos de oficina ocupam os mesmos tempos da orquestra.
export function banda(){
  let ac,master,echo,buf,on=false,stage=0,timer,step=0,next=0
  let light=-1,heard=new Set(),tune=[]
  function awaken(){
    if(!window.AudioContext&&!window.webkitAudioContext)return false
    if(!ac){
      ac=new (window.AudioContext||window.webkitAudioContext)()
      const lim=ac.createDynamicsCompressor()
      lim.threshold.value=-16;lim.ratio.value=5
      master=ac.createGain();master.gain.value=0;master.connect(lim);lim.connect(ac.destination)
      const send=ac.createGain();send.gain.value=.17
      echo=ac.createDelay(.8);echo.delayTime.value=.31;echo.connect(send);send.connect(master);send.connect(echo)
      buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*.6),ac.sampleRate)
      const a=buf.getChannelData(0)
      for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
    }
    if(ac.state==='suspended')ac.resume().catch(()=>{})
    return true
  }
  const hz=n=>440*2**((n-69)/12)
  function env(start,len,vol,pan,attack=.005,delay=true){
    const v=ac.createGain()
    let t=Math.max(start,ac.currentTime)
    v.gain.setValueAtTime(.00001,t);v.gain.exponentialRampToValueAtTime(Math.max(vol,.00002),t+attack)
    v.gain.exponentialRampToValueAtTime(.00001,t+len)
    const stereo=ac.createStereoPanner?.()
    if(stereo){stereo.pan.value=pan;v.connect(stereo);stereo.connect(master)}else v.connect(master)
    if(delay)v.connect(echo)
    return v
  }
  function pluck(n,t,v,d=.7,pan=0,kind='harp'){
    if(!on||!ac||!Number.isFinite(n)||v<=0)return
    let f=hz(n)
    const parts=kind==='bell'?[[1,1],[2.01,.36],[3.99,.16],[5.42,.07]]:kind==='wood'?[[1,1],[1.53,.34],[2.01,.17]]:[[1,1],[2,.24],[3,.09]]
    for(const [ratio,vol] of parts){
      const o=ac.createOscillator()
      o.frequency.value=f*ratio
      if(kind==='wood')o.frequency.exponentialRampToValueAtTime(f*ratio*.85,t+.045)
      const len=d/Math.pow(ratio,.55)
      const g=env(t,len,v*vol,pan,kind==='harp'?.013:.003,kind!=='wood')
      o.connect(g);o.start(t);o.stop(t+len+.02)
    }
  }
  function scrape(t,f,v,d,pan){
    if(v<=0)return
    const s=ac.createBufferSource(),filter=ac.createBiquadFilter()
    filter.type='bandpass';filter.frequency.value=f;filter.Q.value=1.25
    s.buffer=buf;s.connect(filter);filter.connect(env(t,d,v,pan,.01,false));s.start(t);s.stop(t+d)
  }
  const scale=[48,50,52,55,57,60,62,64,67,69,72,74,76,79]
  const melody=[64,67,69,72,74,72,69,67,62,64,67,69,67,64,62,60]
  const bass=[36,43,33,40,41,36,38,43]
  function tick(){
    if(!on||!ac||!stage||stage===2||document.hidden||ac.state!=='running')return
    if(next<ac.currentTime-.1)next=ac.currentTime+.04
    while(next<ac.currentTime+.11){
      const t=next,s=step++,u=s%16
      if(stage===1){
        if(s%8===0)pluck([36,41,45,43][(s>>3)%4],t,.079,2)
        if([0,3,5,11,14].includes(u))pluck(melody[(s+3)%16],t,.043,1.55,.45*Math.sin(s),'bell')
        next+=.255;continue
      }
      // Um motivo do desenho volta no fim, sustentado pelos três trabalhadores.
      const accent=stage===3&&light>=0
      const v=accent?.032:.085
      if(s%4===0)pluck(bass[(s>>2)%8],t,v*1.34,1.1)
      if((stage===4&&tune.length)||[0,3,6,8,11,14].includes(u))pluck((tune.length?tune:melody)[s%16],t,v*(stage===4?.71:.94),.94,-.12,'bell')
      if([2,5,10,13].includes(u))pluck(melody[(s+4)%16]-12,t,v*.77,.68,.14)
      if(stage===3){
        let amp=i=>light===i||light===3?1:heard.has(i)?.38:0
        if(u%4===2||u===15){
          scrape(t,4200,.2*amp(0),.22,-.62)
          pluck(91,t,.047*amp(0),.45,-.64,'bell')
        }
        if(u%2===0||u===7){
          pluck(s%4===0?44:56,t,.18*amp(1),.19,0,'wood')
          scrape(t+.036,1100,.105*amp(1),.048,.1)
        }
        if([0,3,6,10,12].includes(u)){
          pluck([67,64,55,62][u%4],t,.124*amp(2),.24,.66,'wood')
          scrape(t,560,.12*amp(2),.34,.55)
        }
      }
      next+=stage===4?.223:.178
    }
  }
  function set(enabled){
    if(enabled&&!awaken())return false
    on=enabled
    if(ac){
      const t=ac.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(on?.62:.00001,t,.04)
      if(on){next=t+.02;if(!timer)timer=setInterval(tick,55);if(!stage||stage===2)flourish()}
      else{clearInterval(timer);timer=null}
    }
    return on
  }
  function flourish(){if(on)[55,64,67,74].forEach((n,i)=>pluck(n,ac.currentTime+i*.115,.075,1.2,i*.22-.4,'bell'))}
  function pitch(y){return scale[Math.round((1-clamp(y))*10)+2]}
  return {set,flourish,get on(){return on},
    enter(s){stage=s;step=0;light=-1;next=ac?ac.currentTime+.04:0},
    look(i,found){light=i;heard=new Set(found)},
    flight(p){if(stage===4){step=0;next=ac?ac.currentTime+.03:0}tune=p?Array.from({length:16},(_,i)=>pitch(p[Math.floor(i*(p.length-1)/15)].y)):[]},
    note(y,x=.5,gain=.115){if(on)pluck(pitch(y),ac.currentTime+.006,gain,.79,clamp(x)*1.4-.7,'bell')},
    turn(angle){if(on)pluck(scale[Math.round(angle/90*11)],ac.currentTime,.074,.55,angle/90-0.5,'wood')},
    pause(p){if(!on||!ac)return;if(p)ac.suspend().catch(()=>{});else awaken()}
  }
}


// Duas vistas ortogonais. Cada lantejoula conserva (x,y,z) inclusive entre vistas.
export const TAU = Math.PI * 2
export const clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x))
export function seed(n) {return () => ((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const gold='#ffcf54',cream='#fff0a7',ink='#191437',blood='#c72b1e'
export function star(c,x,y,r,col,n=4,slender=.29) {
  c.beginPath()
  for(let k=0;k<2*n;k++){
    const th=TAU*k/(n*2),l=k%2?r*slender:r
    c.lineTo(x+Math.sin(th)*l,y+Math.cos(th)*l)
  }
  c.closePath();c.fillStyle=col;c.fill()
}
function animal(type) {
  const canvas=document.createElement('canvas')
  canvas.width=360;canvas.height=216
  const g=canvas.getContext('2d',{willReadFrequently:true})
  function fill(col,d,line,w=2){
    let path=new Path2D(d)
    if(col){g.fillStyle=col;g.fill(path)}
    if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(path)}
  }
  function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  g.lineJoin='round';g.lineCap='round'
  function eye(x,y,r){
    dot(x,y,r+4,ink);dot(x,y,r,cream);dot(x-2,y-1,r*.63,ink);dot(x-5,y-5,r*.22,'white')
  }
  if(type==='peixe'){
    fill(blood,'M 93 78 Q 163 -8 238 18 C 203 24 207 83 179 87 M 114 132 Q 172 218 247 203 C 193 197 219 146 174 142',gold,4)
    for (let k=0;k<4;k++){
      fill(null,'M'+(120+k*13)+' 68 q 27 -39 63 -45 M'+(142+k*11)+' 157 q 24 30 47 37',k%2?gold:'#ff8531',4)
    }
    fill('#fa5121','M 214 113 C 271 83 275 22 349 23 C 326 41 338 85 294 107 C 338 121 324 171 352 191 C 283 186 266 138 214 113Z',gold,5)
    for (let s of [-1,1])for (let j=0;j<3;j++)fill(null,'M 244 108 q 39 '+s*(13+j*6)+' 72 '+s*(47+j*8),j%2?gold:blood,4)
    let body='M 9 95 Q 82 31 160 55 Q 200 66 255 111 Q 195 161 128 163 Q 49 163 9 107 L 20 103Z'
    fill('#fa501e',body,cream,5)
    g.save();g.clip(new Path2D(body))
    for(let i=0;i<10;i++)for(let j=0;j<7;j++){
      let x=101+i*17,y=39+j*24+(i%2)*12
      fill(null,'M '+x+' '+y+' q 22 12 0 24',j%2?gold:'#ffa12d',4)
    }
    g.restore()
    fill(blood,'M 100 124 Q 125 193 189 181 Q 143 165 151 118Z',gold,4)
    fill('#ff7223','M 95 53 Q 125 107 88 155 Q 25 138 10 107 L 27 103 L 10 95 Q 52 61 95 53',gold,4)
    fill(null,'M 17 107 Q 35 117 44 110',ink,4)
    eye(64,92,17)
  }else{
    fill('#e3632b','M 137 130 L 150 199 L 180 199 Q 167 192 173 126 M 234 125 L 250 199 L 279 199 Q 260 180 266 130',gold,4)
    fill(null,'M 272 78 Q 307 88 306 151 L 317 165',gold,6)
    dot(316,164,6,'#fd7032')
    fill('#ff8327','M 97 77 Q 138 41 207 53 Q 302 49 288 134 L 281 185 Q 300 192 294 203 L 258 203 L 232 143 Q 180 163 147 143 L 135 191 Q 155 211 101 203 L 108 119 Q 82 105 97 77 Z',gold,5)
    fill(blood,'M 152 57 Q 200 40 257 59 L 251 116 L 230 134 L 196 117 L 171 129Z',cream,5)
    fill(null,'M 183 76 L 245 78 L 242 105 L 228 116 L 202 102 L 186 108Z',gold,4)
    star(g,217,89,16,cream,5,.49)
    fill('#ff9f29','M 143 71 C 110 26 69 41 61 79 Q 54 132 29 104 Q 17 89 28 58 L 14 50 Q -8 108 34 132 Q 59 146 86 112 Q 134 145 160 104Z',cream,4)
    fill('#ee5120','M113 65 C 126 27 191 34 178 84 Q 167 135 139 130 Q 114 109 113 65Z',gold,5)
    fill(null,'M 128 64 Q 170 34 158 85 Q 146 132 128 91',gold,4)
    fill(cream,'M 92 111 Q 72 145 51 147 Q 80 158 103 119')
    fill(blood,'M71 51 L79 12 L111 13 L118 46Z',gold,4)
    fill(null,'M 76 33 L 114 31 M 64 52 L 123 44',cream,5)
    eye(88,82,10)
    for(let x of [111,122,133,268,279,290])dot(x,200,4,cream)
  }
  return canvas
}
export function project(p,r){return p.x*Math.cos(r)+p.z*Math.sin(r)}
export function makeAnimal(){
  const rng=seed(704)
  const views=['peixe','elefante'].map(t=>animal(t).getContext('2d').getImageData(0,0,360,216).data)
  const particles=[]
  for(let y=1;y<215;y+=2){
    const rows=views.map(d=>{
      let row=[]
      for(let x=0;x<360;x++){
        const i=(360*y+x)*4
        if(d[i+3]>100) row.push({at:x-180,color:[d[i],d[i+1],d[i+2]]})
      }
      return row
    })
    if(!rows[0].length||!rows[1].length)continue
    const count=Math.ceil(Math.max(...rows.map(r=>r.length))*.52)
    let pairs=rows.map(row=>Array.from({length:count},(_,i)=>row[Math.floor((i+rng())*row.length/count)]))
    for(let i=count-1;i>0;i--){let k=Math.floor(rng()*(i+1)),q=pairs[1];[q[i],q[k]]=[q[k],q[i]]}
    for(let i=0;i<count;i++){
      const a=pairs[0][i],b=pairs[1][i],bright=.83+rng()*.31
      // As duas faces recebem a cor do desenho referente ao seu eixo.
      const faces=Array.from({length:9},(_,n)=>{
        const c=a.color.map((ch,i)=>Math.floor(clamp((ch+(b.color[i]-ch)*n/8)*bright,0,255)))
        return 'rgb('+c.join(',')+')'
      })
      particles.push({x:a.at,y:y-108+rng()*1.6,z:b.at,faces,s:1.52+rng()*.75,phase:rng()*TAU})
    }
  }
  function nearest(x,y,rad){
    let best=Infinity,id
    particles.forEach((p,i)=>{
      const dist=(project(p,rad)-x)**2+(p.y-y)**2
      if(dist<best){best=dist;id=i}
    })
    return {id,dist:Math.sqrt(best)}
  }
  function paint(c,rad,id,time,shine=true){
    const a=Math.cos(rad),b=Math.sin(rad),face=Math.round(8*b*b)
    for(let i=0;i<particles.length;i++){
      const p=particles[i],x=p.x*a+p.z*b,w=p.s
      c.fillStyle=p.faces[face]
      c.fillRect(x-w/2,p.y-w/2,w,w)
    }
    if(shine) for(let i=0;i<particles.length;i+=71){
      const p=particles[i],l=Math.cos(p.phase+time*1.7)
      if(l>.90)star(c,p.x*a+p.z*b,p.y,5*(l-.90)*10,'#fff6b3')
    }
    if(id!=null){
      const p=particles[id],x=project(p,rad)
      c.beginPath();c.arc(x,p.y,9.2,0,TAU);c.lineWidth=2;c.strokeStyle='#14153a';c.stroke()
      c.beginPath();c.arc(x,p.y,10.5,0,TAU);c.lineWidth=1.25;c.strokeStyle='#fff9c4';c.stroke()
      star(c,x,p.y,8,ink,4,.62);star(c,x,p.y,7,'#fffce7',4,.32)
    }
  }
  return {nearest,paint,particles}
}
export function swimmer(c,x,y,size,angle,time,main=false) {
  c.save();c.translate(x,y);c.rotate(angle)
  const k=size/90;c.scale(k,Math.cos(angle)<0?-k:k)
  c.fillStyle=main?'#ff4924':'#ffad23';c.strokeStyle='#ffe686';c.lineWidth=1.6
  c.beginPath()
  c.moveTo(45,0);c.bezierCurveTo(31,-24,10,-16,-23,0)
  const pulse=7*Math.sin(time*9)
  c.bezierCurveTo(-29,-7,-37,-18+pulse,-51,-19+pulse)
  c.lineTo(-43,pulse);c.lineTo(-51,19+pulse);c.quadraticCurveTo(-33,14,-23,1)
  c.bezierCurveTo(0,18,29,25,45,0);c.closePath();c.fill();c.stroke()
  c.beginPath();c.moveTo(12,-14);c.quadraticCurveTo(3,0,12,14);c.stroke()
  for(let i=0;i<3;i++){c.beginPath();c.arc(5-i*6,0,6,1.7,4.6);c.stroke()}
  c.fillStyle=cream;c.beginPath();c.arc(28,-3,6.2,0,TAU);c.fill()
  c.fillStyle=ink;c.beginPath();c.arc(30,-3,3.8,0,TAU);c.fill()
  c.restore()
}

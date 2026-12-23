(()=>{
const $=s=>document.querySelector(s),svg=$('#objects'),room=$('#room'),lampKey='bm.watch.light'
let lit=true
try{lit=localStorage.getItem(lampKey)!=='off'}catch{}
const items=[
 ['archives','Archives',81,75,'6,3 129,3 133,36 162,36 162,101 6,101'],
 ['paper','Meridian Gazette',112,361,'4,317 210,281 238,371 205,465 37,494'],
 ['terminal','Field Terminal',132,181,'16,134 209,120 247,197 246,257 39,279 18,208'],
 ['chart','Chart Room',445,384,'245,343 262,265 642,264 700,470 253,491 202,478'],
 ['combat','Exploration & Combat',784,355,'681,282 865,328 881,426 821,429 796,467 719,469 704,379 753,368 747,337 680,315'],
 ['kit','Inventory',793,186,'681,179 719,150 729,100 755,83 853,91 887,178 889,265 813,275 684,247'],
 ['office','Personal Files',449,223,'372,198 439,187 519,198 503,261 386,262'],
 ['lamp','Lamp',284,112,'252,53 271,21 298,22 313,65 334,183 326,237 248,242 230,172 237,85']
]
function send(action){
 if(action==='lamp'){lit=!lit;lighting();try{localStorage.setItem(lampKey,lit?'on':'off')}catch{};return}
 window.top.postMessage({watch162:action},location.origin)
}
for(const [id,label,x,y,points] of items){
 const w=label.length*7.5+19
 svg.insertAdjacentHTML('beforeend','<polygon role="button" tabindex="0" aria-label="'+label+'" data-go="'+id+'" points="'+points+'"/><g><rect x="'+(x-w/2)+'" y="'+(y-12)+'" width="'+w+'" height="24"/><text x="'+x+'" y="'+(y+4)+'">'+label.toUpperCase()+'</text></g>')
 const btn=document.createElement('button');btn.textContent=label;btn.dataset.go=id;$('nav').append(btn)
}
function hints(){
 document.body.classList.toggle('labels')
}
document.addEventListener('click',e=>{if(e.target.dataset.go)send(e.target.dataset.go)})
document.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.key.toLowerCase()==='h')hints()
 if(e.target.matches('polygon')&&['Enter',' '].includes(e.key)){e.preventDefault();send(e.target.dataset.go)}
})
function lighting(){
 room.classList.toggle('dark',!lit)
 const p=$('polygon[data-go=lamp]')
 p.setAttribute('aria-pressed',lit)
 p.nextElementSibling.querySelector('text').textContent=lit?'OFF':'ON'
 $('nav [data-go=lamp]').textContent=lit?'Lamp off':'Lamp on'
}
lighting()
const image=$('#room img'),dim=$('#shade'),dc=dim.getContext('2d')
function night(){
 const {width,height}=dim
 dc.drawImage(image,0,0,width,height)
 // Soften single-pixel steps once at native resolution, before applying either light state.
 const day=$('#day').getContext('2d'),light=dc.getImageData(0,0,width,height)
 const rgb=light.data,source=rgb.slice(),stride=4*width
 for(let i=0;i<rgb.length;i+=4){
  const x=(i/4%width)/width,y=Math.floor(i/4/width)/height
  const falloff=.92-.48*((x-.34)**2+(y-.46)**2)
  const interior=i>=stride&&i<rgb.length-stride&&i%stride!==0&&i%stride!==stride-4
  for(let j=i;j<i+3;j++){
   const adjacent=interior?(source[j-4]+source[j+4]+source[j-stride]+source[j+stride])/4:source[j]
   rgb[j]=(source[j]*.72+adjacent*.28)*falloff
  }
 }
 day.putImageData(light,0,0)
 dc.putImageData(light,0,0)
 const frame=dc.getImageData(0,0,dim.width,dim.height),d=frame.data
 for(let i=0;i<d.length;i+=4){
  const x=(i/4%width)*900/width,y=Math.floor(i/4/width)*507/height
  if(y<158&&x>285&&x<722&&d[i+2]>d[i])continue
  const glass=Math.max(0,1-((x-278)/52)**2-((y-158)/73)**2)
  const level=(.4+.22*Math.min(1,Math.abs(x-288)/400))*(1-.84*Math.min(1,glass*2))
  const l=(d[i]*.45+d[i+1]*.4+d[i+2]*.15)*level
  d[i]=l*.55+d[i]*level*.23;d[i+1]=l*.78+d[i+1]*level*.27;d[i+2]=l*1.07+d[i+2]*level*.3
 }
 dc.putImageData(frame,0,0)
}
if(image.complete&&image.naturalWidth)night();else image.onload=night
const ctx=$('#weather').getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let timer
function draw(){
 const t=performance.now()/1000
 ctx.clearRect(0,0,900,507)
 ctx.save()
 ctx.beginPath()
 for(const [x,w] of [[291,94],[399,103],[518,94],[625,91]]){
  ctx.rect(x,0,w,20);ctx.rect(x,29,w,115)
 }
 ctx.clip()
 ctx.fillStyle='#c6edff30'
 for(let i=0;i<146;i++){
  const y=(i*41+t*(130+i%11*18))%162-12,x=310+i*83%422-y*.09
  ctx.fillRect(x|0,y|0,1,2+i%7)
 }
 for(let i=0;i<25;i++){
  const y=(t*(6+i%6)+i*31)%154
  ctx.fillStyle='#c3efff3a';ctx.fillRect(328+i*73%374,y|0,1,6)
 }
 ctx.restore()
 ctx.fillStyle='#daeaf321'
 for(let i=0;i<18;i++){
  const a=(t*.36+i*.051)%1
  ctx.globalAlpha=1-a
  ctx.fillRect(573+Math.sin(a*9-t*2)*5|0,120-a*50|0,3,3)
 }
 ctx.globalAlpha=1
 if(!lit)return
 const glow=ctx.createRadialGradient(282,153,4,282,153,117)
 glow.addColorStop(0,'rgba(255,202,89,'+(.16+.05*Math.sin(11*t)+.04*Math.sin(17*t))+')')
 glow.addColorStop(1,'#ff810000');ctx.fillStyle=glow;ctx.fillRect(164,35,236,236)
 for(let i=0;i<3;i++){
  const x=282+Math.sin(t*(1.5+i*.34)+i)*54+Math.cos(t*4+i)*14|0
  const y=115+Math.sin(t*2.2+i*3)*42+Math.sin(t*.79+i)*35|0
  ctx.fillStyle='#382016';ctx.fillRect(x,y,2,2)
  ctx.fillStyle='#fff0b8cc';ctx.fillRect(x-1,y-1,Math.sin(t*26+i)>0?4:1,1)
 }
}
let showing=false
function animate(){
 clearInterval(timer)
 ctx.clearRect(0,0,900,507)
 if(showing&&!motion.matches&&!document.hidden)timer=setInterval(draw,50)
}
new IntersectionObserver(([e])=>{showing=e.isIntersecting;animate()}).observe(room)
motion.addEventListener('change',animate);document.addEventListener('visibilitychange',animate)
window.addEventListener('message',e=>{if(e.source===top&&e.origin===location.origin&&e.data?.watchStatus)$('#hint').textContent=e.data.watchStatus})
})()

(()=>{
const $=s=>document.querySelector(s),svg=$('#objects'),room=$('#room')
let lit=false
const items=[
 ['archives','Archives',81,75,'6,3 129,3 133,36 162,36 162,101 6,101'],
 ['handouts','Handouts',555,168,'539,181 569,181 572,208 586,215 583,233 556,248 523,236 523,213 537,207'],
 ['paper','Meridian Gazette',112,361,'4,317 210,281 238,371 205,465 37,494'],
 ['terminal','Field Terminal',132,181,'16,134 209,120 247,197 246,257 39,279 18,208'],
 ['chart','Chart Room',445,384,'245,343 262,265 642,264 700,470 253,491 202,478'],
 ['combat','Exploration & Combat',784,355,'681,282 865,328 881,426 821,429 796,467 719,469 704,379 753,368 747,337 680,315'],
 ['kit','Inventory',793,186,'681,179 719,150 729,100 755,83 853,91 887,178 889,265 813,275 684,247'],
 ['office','Personal Files',449,223,'372,198 439,187 519,198 503,261 386,262'],
 ['lamp','Lamp',284,112,'252,53 271,21 298,22 313,65 334,183 326,237 248,242 230,172 237,85']
]
function send(action){
 if(action==='lamp'){lit=!lit;lighting();return}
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
document.addEventListener('contextmenu',e=>{
 e.preventDefault()
 if(document.body.classList.contains('gm163')&&e.target.closest('[data-go=terminal]'))send('studio')
})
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
 const surface=$("#day")
 for(const canvas of [surface,dim]){canvas.width=image.naturalWidth;canvas.height=image.naturalHeight}
 const {width,height}=dim
 dc.drawImage(image,0,0,width,height)
 // Restore a clear pane behind the mug using the neighbouring strip of harbour.
 dc.save()
 dc.scale(width/900,height/507)
 dc.beginPath()
 dc.moveTo(556,58);dc.lineTo(594,58);dc.lineTo(588,118);dc.lineTo(560,120);dc.closePath();dc.clip()
 dc.drawImage(image,521*width/900,57*height/507,34*width/900,64*height/507,555,57,40,64)
 dc.restore()
 const day=surface.getContext('2d'),light=dc.getImageData(0,0,width,height)
 const rgb=light.data,nightFrame=dc.createImageData(width,height),d=nightFrame.data
 for(let i=0;i<rgb.length;i+=4){
  const x=(i/4%width)*900/width,y=Math.floor(i/4/width)*507/height
  const outside=y<148&&x>280&&x<720&&y<Math.max(122,148-Math.max(0,24-Math.abs(x-574))*2)&&
   (x>324||x>302+y*.17)&&!(x>688&&y>114)
  const distance=((x-278)/207)**2+((y-203)/172)**2
  const pool=1/(1+distance)
  const flame=Math.max(0,1-((x-278)/67)**2-((y-157)/85)**2)
  const rim=Math.max(0,1-((x-532)/350)**2-((y-140)/155)**2)
  const r=rgb[i],g=rgb[i+1],b=rgb[i+2]
  const ambient=.24+.15*rim
  const lamp=.86*pool+.16*flame
  const cold=(r*.39+g*.45+b*.16)*ambient*(1-.94*Math.min(1,flame*2))
  d[i]=cold*.57;d[i+1]=cold*.72;d[i+2]=cold*.88;d[i+3]=255
  rgb[i]=d[i]+r*lamp;rgb[i+1]=d[i+1]+g*lamp*.91;rgb[i+2]=d[i+2]+b*lamp*.75
  if(outside){
   const v=r>130&&r>b*2 ? .82 : .61
   for(let c=0;c<3;c++)d[i+c]=rgb[i+c]=[r,g,b][c]*v
  }
 }
 day.putImageData(light,0,0)
 dc.putImageData(nightFrame,0,0)
 // Soft penumbrae project away from the lantern across the desk.
 const mask=document.createElement('canvas')
 mask.width=900;mask.height=507
 const ink=mask.getContext('2d')
 function cast(points,opacity){
  ink.fillStyle='rgba(0,0,0,'+opacity+')'
  ink.beginPath()
  for(const [x,y] of points)ink.lineTo(x,y)
  ink.closePath();ink.fill()
 }
 cast([[0,178],[75,243],[229,257],[0,308]],.71)
 cast([[383,246],[495,245],[625,264],[538,271],[397,263]],.61)
 cast([[552,222],[610,242],[744,253],[739,269],[543,239]],.57)
 cast([[697,241],[900,243],[900,306],[771,280]],.65)
 cast([[318,326],[340,366],[336,409],[320,353],[279,412]],.48)
 cast([[293,422],[448,447],[470,477],[320,441]],.5)
 cast([[581,418],[629,402],[706,454],[651,469]],.64)
 cast([[684,309],[854,350],[900,383],[900,463],[815,422],[786,367]],.52)
 cast([[713,392],[746,465],[821,495],[772,421]],.55)
 day.save();day.filter='blur(6px)';day.drawImage(mask,0,0,width,height);day.restore()

}
if(image.complete&&image.naturalWidth)night();else image.onload=night
const ctx=$('#weather').getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const lights=[[372,106,376],[464,110,464],[645,102,646],[656,102,656],[685,95,684]]
let glintAt=6+Math.random()*12,gustAt=3+Math.random()*5
function harbour(t){
 for(const [x,y,water] of lights){
  const pulse=.5+.32*Math.sin(t*.95+x)+.18*Math.sin(t*2.2+y)
  ctx.fillStyle='rgba(9,10,16,'+(.59*pulse)+')'
  ctx.fillRect(x-5,y-4,10,8)
  ctx.fillStyle='rgba(255,179,78,'+(.36*(1-pulse))+')'
  ctx.fillRect(x-2,y-1,4,2)
  for(let k=0;k<7;k++){
   const shift=Math.round(Math.sin(t*2+k*5+x)*2)
   ctx.fillRect(water+shift-2,121+k*3,3+k%3,1)
  }
 }
}
function steam(t){
 ctx.save()
 ctx.globalCompositeOperation='screen'
 for(let i=0;i<66;i++){
  const a=i/66,phase=t*2.1-a*9
  const x=572+a*(10*Math.sin(phase)+6*Math.cos(t*1.4-a*6)+5)
  const w=1+a*5+.7*Math.cos(phase)
  ctx.fillStyle='rgba(183,183,176,'+(.085*(1-a)*Math.min(1,a*12))+')'
  ctx.fillRect(Math.round(x-w),123-i,Math.ceil(w*2),2)
  ctx.fillRect(Math.round(x-w*.48),123-i,Math.ceil(w),1)
 }
 ctx.restore()
}
function glint(t){
 if(t<glintAt)return
 const u=(t-glintAt)/2.6
 if(u>1){glintAt=t+23+Math.random()*48;return}
 if(!lit)return
 ctx.save()
 ctx.translate(691,289);ctx.rotate(.216)
 const x=u*103
 const g=ctx.createLinearGradient(x-16,0,x+16,0)
 g.addColorStop(0,'#ffe2ae00');g.addColorStop(.5,'#ffe2ae');g.addColorStop(1,'#ffe2ae00')
 ctx.globalAlpha=.83*Math.sin(u*Math.PI)**2
 ctx.fillStyle=g;ctx.fillRect(0,-1,104,1.8)
 ctx.restore()
}
// Lift the top sheet along a diagonal hinge. Its projection stays fixed at the fold.
function lift(x,y,edge,side,h){
 if(h<.15||!dim.width)return
 const src=lit?$('#day'):dim
 const det=edge[0]*side[1]-side[0]*edge[1]
 const a=h*(side[1]-edge[1])/det,b=h*(edge[0]-side[0])/det
 function corner(){
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(...edge);ctx.lineTo(...side);ctx.closePath()
 }
 ctx.save();ctx.translate(x,y);corner()
 ctx.fillStyle='rgba(7,4,3,'+Math.min(.86,h*.24)+')';ctx.fill()
 ctx.transform(1,a,0,1+b,0,-h)
 corner();ctx.clip()
 ctx.drawImage(src,-x,-y,900,507)
 ctx.fillStyle='rgba(255,206,126,'+(h*(lit ? .016 : .003))+')';ctx.fill()
 ctx.restore()
}
function wind(t){
 const u=t-gustAt
 if(u<0)return
 if(u>4){gustAt=t+13+Math.random()*22;return}
 const rise=v=>v<0||v>3?0:Math.sin(v*Math.PI/3)**2*(.8+.2*Math.sin(v*6))
 lift(49,484,[66,-14],[-9,-44],5*rise(u))
 lift(678,452,[-74,3],[-10,-48],4*rise(u-.72))
}
let timer,elapsed=0,last=0
function draw(){
 const now=performance.now();elapsed+=Math.min(80,now-last);last=now
 const t=elapsed/1000
 ctx.clearRect(0,0,900,507)
 ctx.save()
 ctx.beginPath()
 for(const [x,w] of [[291,94],[399,103],[518,94],[625,91]]){
  ctx.rect(x,0,w,20);ctx.rect(x,29,w,x===518?90:115)
 }
 ctx.clip()
 ctx.fillStyle='#c6edff16'
 for(let i=0;i<146;i++){
  const y=(i*41+t*(130+i%11*18))%162-12,x=310+i*83%422-y*.09
  ctx.fillRect(x|0,y|0,1,2+i%7)
 }
 for(let i=0;i<25;i++){
  const y=(t*(6+i%6)+i*31)%154
  ctx.fillStyle='#c3efff19';ctx.fillRect(328+i*73%374,y|0,1,6)
 }
 ctx.restore()
 harbour(t);steam(t);glint(t);wind(t)
 if(!lit)return
 const glow=ctx.createRadialGradient(278,160,3,278,160,85)
 glow.addColorStop(0,'rgba(255,202,89,'+(.067+.016*Math.sin(11*t)+.012*Math.sin(17*t))+')')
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

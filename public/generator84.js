(()=>{
'use strict'
// All geometry lives in the same quarter-metre coordinate system as hand-painted terrain.
function generate(ctx,recipe,{dice,stamp,texture,mask}){
 const [woods,town,damage,water,roads,farms]=recipe.p
 const stream=k=>dice((recipe.seed^Math.imul(k,0x9e3779b9))>>>0)
 let rand=stream(1)
 const range=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
 const W=1920,H=1280,pi=Math.PI
 const mirror=rand()<.5,riverX=range(1220,1490),village=range(550,800),mid=range(480,800)
 const phase=range(0,2*pi),bend=range(50,135),drift=range(-.22,.22)
 const road=x=>mid+bend*Math.sin(x/337+phase)+(x-960)*drift
 const lane=y=>village+54*Math.sin(y/186+phase)
 const crossing=road(riverX)
 const river=y=>riverX+90*Math.sin((y-crossing)/180)+21*Math.sin((y-crossing)/70)
 const rw=[0,34,78][water]
 const path=coords=>{
  const p=new Path2D()
  coords.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y))
  return p
 }
 const line=(p,width,color,dash=[])=>{
  ctx.lineWidth=width;ctx.strokeStyle=color;ctx.setLineDash(dash);ctx.stroke(p)
 }
 function dot(x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()
 }
 function object(i,x,y,s,a=0){
  mask?.prop(i,mirror?W-x:x,y,s)
  if(mirror){ctx.save();ctx.translate(x,y);ctx.scale(-1,1);stamp(ctx,i,0,0,s,-a);ctx.restore()}
  else stamp(ctx,i,x,y,s,a)
 }
 const nearWater=(x,y,pad)=>water&&Math.abs(x-river(y))<rw*.56+pad
 const nearRoad=(x,y,pad)=>Math.abs(y-road(x))<17+pad||roads&&Math.abs(x-lane(y))<10+pad
 ctx.save()
 if(mirror){ctx.translate(W,0);ctx.scale(-1,1)}
 ctx.lineJoin=ctx.lineCap='round'
 // Adjacent plots share corners so there are no gaps between field boundaries.
 const points=Array.from({length:6},(_,i)=>Array.from({length:8},(_,j)=>[j*295-70+range(-72,72),i*284-70+range(-53,53)]))
 const hedges=[]
 for(let y=0;y<5;y++)for(let x=0;x<7;x++){
  const a=points[y][x],b=points[y][x+1],c=points[y+1][x+1],d=points[y+1][x]
  if(rand()*100>=farms)continue
  const plot=path([a,b,c,d,a])
  ctx.save();ctx.clip(plot)
  ctx.globalAlpha=.79;ctx.fillStyle=texture(ctx,pick([2,2,0,1]));ctx.fill(plot)
  ctx.globalAlpha=.24
  ctx.translate(...a);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+(rand()<.5?pi/2:0))
  for(let j=-550;j<550;j+=6)ctx.fillRect(j,-550,range(1,3),1100)
  ctx.fillStyle='#28202c';for(let j=-550;j<550;j+=6)ctx.fillRect(j+3,-550,1.3,1100)
  ctx.restore()
  line(plot,10,'#1c232d99');line(plot,4,'#63594c')
  if(rand()<.73)hedges.push([a,rand()<.5?b:d])
 }
 rand=stream(2)
 const sample=(f,len,vertical=false)=>Array.from({length:Math.ceil(len/6)+1},(_,i)=>vertical?[f(i*6),i*6]:[i*6,f(i*6)])
 const roadPts=sample(road,W),roadPath=path(roadPts)
 if(water){
  const pts=sample(river,H,true),p=path(pts)
  line(p,rw+32,'#413f2790');line(p,rw+18,texture(ctx,1));line(p,rw+8,'#99916a')
  mask?.line(p,rw,water===2?12:7,mirror)
  line(p,rw,texture(ctx,3));line(p,rw*.83,'#234f4c88');line(p,rw*.66,'#102c3544')
  for(const [x,y] of pts){
   for(const sign of [-1,1]){
    const px=x+sign*(rw/2+range(0,13))
    dot(px,y,range(1,6),pick(['#67613f','#82744e','#9c9479','#313c26']))
    if(rand()<.16)object(9,px,y,range(6,19),rand()*6)
   }
   dot(x+range(-.35,.35)*rw,y,range(.4,1.8),'#cfdfce66')
  }
 }
 if(roads){
  const p=path(sample(lane,H,true))
  mask?.line(p,21,1,mirror)
  line(p,25,'#36293f99');line(p,19,texture(ctx,6));line(p,7,'#6b523577')
 }
 mask?.line(roadPath,38,1,mirror)
 line(roadPath,46,'#49442760');line(roadPath,37,'#72615a')
 line(roadPath,30,texture(ctx,5));line(roadPath,25,'#332e2636')
 line(roadPath,1.2,'#e9d7a68c',[9,14])
 if(water){
  const bridge=path(roadPts.filter(([x,y])=>Math.abs(x-riverX)<rw+65&&nearWater(x,y,24)))
  ctx.lineCap='butt'
  ctx.shadowColor='#100e0aa8';ctx.shadowBlur=9;ctx.shadowOffsetY=10
  line(bridge,44,'#3d3428');ctx.shadowColor='transparent'
  line(bridge,41,'#a1886e');line(bridge,39,'#6b605c',[5,1]);line(bridge,31,'#443931');line(bridge,27,texture(ctx,5))
  ctx.lineCap='round'
 }
 rand=stream(3)
 const buildings=[]
 const lots=[]
 for(let i=-4;i<=4;i++)for(const side of [-1,1]){
  const x=village+i*100+range(-12,12),y=road(x)+side*range(63,88)
  lots.push({x,y,side,vertical:false,weight:Math.abs(i)+rand(),a:Math.atan((road(x+10)-road(x-10))/20)})
  if(roads){
   const v=road(village)+i*104+range(-16,16)
   lots.push({x:lane(v)+side*range(61,80),y:v,side,vertical:true,weight:Math.abs(i)+rand(),a:Math.atan2(20,lane(v+10)-lane(v-10))})
  }
 }
 for(const lot of lots.sort((a,b)=>a.weight-b.weight)){
  if(buildings.length>=[0,5,12,22][town])break
  const {x,y,a,vertical}=lot
  if(x<50||y<50||y>H-50||nearRoad(x,y,30)||nearWater(x,y,68)||buildings.some(b=>Math.hypot(b.x-x,b.y-y)<88))continue
  buildings.push({...lot,s:range(56,84),kind:pick([4,4,5,6]),ruin:rand()*170<damage})
  const drive=path([[x,y],vertical?[lane(y),y]:[x,road(x)]])
  line(drive,10,'#695447')
  ctx.save();ctx.translate(x,y);ctx.rotate(a)
  ctx.globalAlpha=.65;ctx.fillStyle=texture(ctx,1);ctx.fillRect(-44,-42,88,84);ctx.restore()
 }
 const clear=(x,y,s)=>nearRoad(x,y,s)||nearWater(x,y,s)||buildings.some(b=>Math.hypot(x-b.x,y-b.y)<s+46)
 rand=stream(4)
 for(const [a,b] of hedges){
  const n=Math.hypot(a[0]-b[0],a[1]-b[1])/8
  for(let j=1;j<n-1;j++){
   const x=a[0]+(b[0]-a[0])*j/n,y=a[1]+(b[1]-a[1])*j/n
   if(!clear(x,y,15))object(2,x,y,range(11,21),rand()*6)
  }
 }
 const trees=[]
 for(let j=0;j<woods*14;j++){
  const i=j%9,rng=stream(90+i)
  const cx=rng()*W,cy=rng()*H
  const x=cx+range(-165,165)*rand()+range(-50,50),y=cy+range(-210,210)*rand()+range(-50,50)
  const s=range(27,65)
  if(!clear(x,y,s*.38))trees.push({x,y,s,i:pick([0,0,1,2,3]),a:rand()*6})
 }
 trees.sort((a,b)=>a.y-b.y).forEach(t=>object(t.i,t.x,t.y,t.s,t.a))
 for(const b of buildings){
  object(b.ruin?7:b.kind,b.x,b.y,b.s,b.a+(b.side<0?0:pi))
  if(rand()<.66)object(2,b.x-39,b.y+16,16,rand()*6)
 }
 rand=stream(9)
 for(let j=0;j<damage*.68;j++){
  const x=range(60,W-60),y=range(40,H-40)
  if(clear(x,y,15))continue
  object(8,x,y,range(17,48),rand()*6)
 }
 for(let j=0;j<Math.floor(damage/22);j++){
  const x=range(90,W-90)
  if(!nearWater(x,road(x),60))object(j%2?12:13,x,road(x)+range(-10,10),37,range(-.7,.7))
 }
 ctx.restore()
}
window.generate75=generate
})()

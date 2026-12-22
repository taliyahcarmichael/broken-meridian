(()=>{
// Terrain tuple: label, mobility, ranged, armor, infiltration, tint
const types=[
 ['Field',0,0,0,-1,'#cbb670'],['Road',0,0,0,-2,'#eed69c'],
 ['Shrubland',-1,-1,0,0,'#9fc177'],['Debris',-2,-1,3,1,'#d39466'],
 ['Forest',-1,-1,2,1,'#4ecc93'],['Foliage',-3,-2,0,2,'#6eb457'],
 ['Swamp',0,0,0,1,'#95b4af'],['Shallows',0,0,0,0,'#83cef7'],
 ['Blocking',0,0,0,0,'#ff7463'],['Indoors',-2,-1,1,1,'#ccb4dc'],
 ['Low wall',0,0,2,0,'#dfa78b'],['Sandbags',0,0,4,0,'#e7bb70'],
 ['Deep water',0,0,0,0,'#60a4f9']
]
const props=[4,4,2,4,8,8,8,3,3,3,3,3,3,3,11,3]
function createMask(){
 const c=document.createElement('canvas');c.width=1920;c.height=1280
 const g=c.getContext('2d',{willReadFrequently:true})
 const ink=n=>'rgb('+((n+1)*16)+',0,0)'
 g.lineJoin=g.lineCap='round'
 function line(p,w,n,mirror=false){
  g.save();if(mirror){g.translate(1920,0);g.scale(-1,1)}
  g.strokeStyle=ink(n);g.lineWidth=w;g.stroke(p);g.restore()
 }
 function prop(i,x,y,s){
  g.fillStyle=ink(props[i]);g.beginPath();g.arc(x,y,Math.max(12,s*.46),0,7);g.fill()
 }
 // Approximate geography for the original flattened Mill Crossing illustration.
 function crossing(){
  const path=(pts,w,n)=>{const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x*4,y*4):p.moveTo(x*4,y*4));line(p,w*4,n)}
  path([[0,100],[60,0],[120,0]],87,4);path([[362,316],[446,218],[480,220]],104,4)
  path([[351,0],[320,104],[337,141],[301,216],[330,320]],33,12)
  path([[0,150],[82,152],[165,158],[225,145],[330,136],[400,119],[480,16]],11,1)
  for(const [x,y] of [[87,112],[137,87],[129,146],[156,193],[188,160],[208,130],[210,264],[232,282],[280,159]])prop(4,x*4,y*4,79)
 }
 function apply({tool:n,p,size}){
  if(n===28)return
  if(n>=12&&n<28)return prop(n-12,...p.slice(0,2),size*4)
  const q=new Path2D();q.moveTo(...p.slice(0,2))
  for(let i=2;i<p.length-2;i+=2)q.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2)
  q.lineTo(p.at(-2)+.01,p.at(-1))
  line(q,Math.max(size*4,20),n>=29?n-29:[0,0,0,7,4,1,1,10,5,3,1,0][n])
 }
 function finish(){
  const data=g.getImageData(0,0,1920,1280).data
  return (x,y)=>{
   const index=(Math.min(1279,Math.max(0,Math.round(y)))*1920+Math.min(1919,Math.max(0,Math.round(x))))*4
   return data[index+3]>=128?Math.max(0,Math.round(data[index]/16)-1):0
  }
 }
 return {line,prop,apply,finish,crossing,c}
}
window.tactical76={types,createMask}
})()
// Axial interpolation for movement and actual center-line intersections for sight.
function hex76(col,row){
 return {col,row,x:(col+row/2)*10,y:row*Math.sqrt(75)}
}
function distance76(a,b){
 const q=a.col-b.col,r=a.row-b.row
 return Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))
}
function trace76(a,b,sight){
 const n=distance76(a,b),result=[]
 if(!n)return [a]
 const dx=b.x-a.x,dy=b.y-a.y
 for(let i=0;i<=n;i++){
  const t=i/n,q=a.col+(b.col-a.col)*t,r=a.row+(b.row-a.row)*t
  let pick,dist=Infinity
  for(let j=Math.floor(q);j<=Math.ceil(q);j++)for(let k=Math.floor(r);k<=Math.ceil(r);k++){
   const h=hex76(j,k),x=h.x-a.x,y=h.y-a.y,d=Math.hypot(x-t*dx,y-t*dy)
   if(d<dist-1e-7){dist=d;pick=h}
   if(sight&&Math.abs(dx*y-dy*x)<=Math.max(Math.abs(dx)*10/Math.sqrt(3),Math.abs(dx)*5/Math.sqrt(3)+Math.abs(dy)*5)+1e-6){
    if(!result.some(p=>p.row===k&&p.col===j))result.push(h)
   }
  }
  if(!sight)result.push(pick)
 }
 return sight?result.sort((p,q)=>(p.x-q.x)*dx+(p.y-q.y)*dy):result
}
function evaluate76(cells,opt){
 const start=cells[0],end=cells.at(-1),n=cells.length-1
 const [name,mob,attack,armor,hide]=end.type
 const fmt=v=>v>0?'+'+v:String(v)
 let blocked='',at=-1,forest=0,steps=0
 const costs=[]
 for(let i=0;i<=n;i++){
  const h=cells[i],inner=i>0&&i<n
  let reason=''
  if(opt.sight){
   if(h.smoke)reason='Smoke'
   else if(h.id===8)reason='Solid obstacle'
   else if(inner&&h.high&&!start.high&&!end.high)reason='Higher ground'
   else if(inner&&h.id===5)reason='Dense foliage'
   else if(inner&&h.id===4&&++forest===3)reason='Third forest hex'
   else if(inner&&[10,11].includes(h.id)&&opt.prone)reason='Low barrier'
  }else if(i){
   const wet=[6,7].includes(h.id)
   if(h.id===8)reason='Impassable'
   if(h.id===12)reason='Swimming required'
   if(wet&&opt.prone)reason='Cannot crawl here'
   steps+=wet||h.high&&!cells[i-1].high?2:1
  }
  costs.push(steps)
  if(reason&&!blocked){blocked=reason;at=i}
 }
 const summary=name+' · Ranged '+fmt(attack)+' · Infiltration '+fmt(hide)
 const cover=armor?'Cover available · Armor '+armor:'No solid cover'
 if(opt.sight){
  const angle=Math.atan2(start.y-end.y,start.x-end.x)
  const facing=n&&Math.cos(angle-opt.face*Math.PI/3)>=.499999
  const protectedSide=armor&&opt.cover&&facing&&!opt.prone
  if(protectedSide&&opt.cover===2&&!blocked){blocked='Full cover';at=n}
  const detail=protectedSide?(opt.cover===1?'Partial · head & arms exposed':'Full cover')+' · Armor '+armor:
   armor&&opt.cover?(opt.prone?'Prone · no cover':!n?'Same hex · no cover':'Outside cover arc'):cover
  return {at,costs,lines:[blocked?'Blocked · '+blocked:'Clear sight · '+forest+'/3 forest',summary,detail]}
 }
 const pace=opt.prone?1:2
 if(blocked)return {at,costs,lines:['Stop · '+blocked,'Reroute before hex '+at,summary]}
 let actions=0,remaining=0,climbs=0
 for(let i=1;i<=n;i++){
  const cost=costs[i]-costs[i-1]
  if(cost>remaining){actions++;remaining=pace}
  if(cost>pace)climbs++
  remaining=Math.max(0,remaining-cost)
 }
 const extra=Math.max(0,steps-pace)
 const mod=start.type[1]-(opt.pack?2:0)
 const roll=climbs?climbs+' uphill Mobility roll(s) required':
  extra&&extra<=2&&!opt.prone&&!cells.slice(1).some(h=>[6,7].includes(h.id))?'1 fast with '+extra+' Mobility success'+(extra===1?'':'es')+' ('+fmt(mod)+')':
  'Mobility '+fmt(mod)+' from '+start.type[0]+(opt.prone?' · max +1 hex':'')
 return {at,costs,lines:[steps+' movement · '+actions+' fast'+(climbs?' + rolls':' (base)'),roll,summary+' · '+cover]}
}

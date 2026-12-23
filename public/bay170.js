import {capacity,parts,tile,mounted,socket,spec,stations,point,intake,nearby,dist} from './convoy170.js?v=171'
const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d')
const {port1:port,port2}=new MessageChannel()
let state,me,drag,armed,previous='',hash=''
const keys=new Set(),send=(cmd,data={})=>port.postMessage({cmd,...data})
const move=()=>send('move',{keys:[...keys].join('')})
function stop(){keys.clear();move();drag=null;armed=null}
window.onblur=stop
$('#back').onclick=()=>{stop();port.postMessage({returnToTable:true})}
$('form').onsubmit=e=>{e.preventDefault();send('say',{text:$('input').value});$('input').value='';$('input').blur()}
$('input').onfocus=stop
function press(k,on){
 if(on)keys.add(k);else keys.delete(k)
 move()
}
function key(e){
 if(e.target.matches('input')||e.repeat)return
 const k=({ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s',Space:'b'})[e.code]||e.key.toLowerCase()
 if(k==='b'&&me?.slot!=='driver'&&e.target.matches('button:focus-visible'))return
 if(['a','w','d','s','b'].includes(k)){
  e.preventDefault()
  if(k==='b'&&me?.slot!=='driver'){if(e.type==='keydown')$('#actions button')?.click();return}
  press(k,e.type==='keydown')
 }
}
window.onkeydown=window.onkeyup=key
setInterval(()=>{if(keys.size)move()},180)
for(const b of document.querySelectorAll('[data-k]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(b.dataset.k,true)}
 b.onlostpointercapture=()=>press(b.dataset.k,false)
}
async function load(path){
 const im=new Image();im.src=path;await im.decode();return im
}
const [bay,tanker,swift,gear]=await Promise.all([load('/bay170.webp'),load('/tanker171.webp'),load('/swift171.webp'),load('/gear171.webp')])
function extract(atlas){
const sprites=document.createElement('canvas')
sprites.width=atlas.width;sprites.height=atlas.height
const sc=sprites.getContext('2d');sc.drawImage(atlas,0,0)
const pic=sc.getImageData(0,0,atlas.width,atlas.height)
for(let i=0;i<pic.data.length;i+=4){
 const d=pic.data,edge=d[i+1]-Math.max(d[i],d[i+2])
 if(edge>55)d[i+3]=0
 else if(edge>12)d[i+1]-=edge
}
sc.putImageData(pic,0,0)
return sprites
}
const sheets=[extract(tanker),extract(swift)]
const cuts=[[[36,108,1466,357],[36,552,1466,357]],[[284,48,968,444],[284,525,968,448]]]
const equipment=extract(gear)
const tiles=[[8,115,403,204],[442,24,370,380],[850,90,397,266],[12,486,396,285],[430,492,396,260],[870,444,354,355],[7,924,409,236],[436,851,383,390],[849,874,398,325]]
let editing=false,pick=null,lastPanel=''
const bayName=k=>k?parts[tile[k]]:'Empty'
function select(v,n){
 if(!pick){pick={n,rev:v.rev};hash='';return}
 if(n!==pick.n)send('swap',{from:pick.n,to:n,rev:pick.rev})
 pick=null;hash=''
}
function panel(v){
 const root=$('#refit')
 if(!editing){root.hidden=true;lastPanel='';return}
 root.hidden=false
 const signature=[v.rev,v.id,pick?.n].join('/')
 if(lastPanel===signature)return
 lastPanel=signature;root.replaceChildren()
 v.layout.forEach((k,n)=>{
  if(n===0||n===capacity(v)){
   const title=document.createElement('small')
   title.textContent=n?'Parts locker':'Cabin fittings'
   root.append(title)
  }
  const b=document.createElement('button')
  b.classList.toggle('gold',pick?.n===n)
  b.textContent=(n<capacity(v)?(n+1)+'  ':'')+bayName(k)
  b.onclick=()=>select(v,n)
  root.append(b)
 })
}
function fit(v,s){
 const lamps=[]
 ctx.save()
 ctx.shadowColor='#100a07ee';ctx.shadowBlur=3;ctx.shadowOffsetY=1.3
 for(let j=0;j<capacity(v);j++){
  const key=v.layout[j],pos=socket(v,j),x=s.w*pos.x,y=s.h*pos.y
  const w=s.w*pos.w-3,h=s.h*pos.h-3
  if(key){
   const [sx,sy,sw,sh]=tiles[tile[key]]
   const scale=Math.min(w/sw,h/sh)*(key.startsWith('lamp')?.57:1)
   const dw=sw*scale,dh=sh*scale
   ctx.drawImage(equipment,sx,sy,sw,sh,x-dw/2,y-dh/2,dw,dh)
   if(v.lamps[key])lamps.push([x,y])
  }
  if(editing){
   ctx.strokeStyle=pick?.n===j?'#fff6ae':'#dfbc7daa'
   ctx.lineWidth=1;ctx.strokeRect(x-w/2,y-h/2,w,h)
   ctx.fillStyle='#12120eee';ctx.fillRect(x-w/2,y-h/2,14,12)
   ctx.fillStyle='#ffdf98';ctx.font='11px OrsaGrid';ctx.textAlign='center';ctx.fillText(j+1,x-w/2+7,y-h/2+10)
  }
 }
 ctx.restore()
 if(editing)return
 ctx.save()
 const left=v.id?-.435:-.425,right=v.id?.14:.235
 ctx.beginPath();ctx.roundRect(s.w*left,-s.h*.37,s.w*(right-left),s.h*.74,v.id?8:20);ctx.clip()
 ctx.fillStyle='rgba(5,8,14,.37)';ctx.fillRect(-s.w/2,-s.h/2,s.w,s.h)
 ctx.globalCompositeOperation='screen'
 for(const [x,y] of lamps){
  const g=ctx.createRadialGradient(x,y,0,x,y,115)
  g.addColorStop(0,'#ffdd85ce');g.addColorStop(.12,'#ffb44865');g.addColorStop(.36,'#ffb9522a');g.addColorStop(1,'#ed8c2700')
  ctx.fillStyle=g;ctx.fillRect(x-115,y-115,230,230)
  dot(x,y,3,'#fffac3')
 }
 ctx.restore()
}

const colour=['#f2be70','#9ccad0']
function line(x,y,u,v,c,w){
 ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
}
function dot(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
function tag(x,y,text,c='#dfc58f',size=21){
 ctx.font=size+'px OrsaGrid,monospace';ctx.textAlign='center'
 const w=ctx.measureText(text).width+18
 x=Math.max(w/2,Math.min(1536-w/2,x));y=Math.max(20,Math.min(1000,y))
 ctx.fillStyle='#0c100ff0';ctx.fillRect(x-w/2,y-17,w,30)
 ctx.fillStyle=c;ctx.fillText(text,x,y+5)
}
function hose(p,q){
 for(const [c,w] of [['#080a0b',10],['#558890',5],['#9cced1',1]]){
  ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.bezierCurveTo(p.x-92,p.y+44,q.x-60,q.y+80,q.x,q.y)
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
 }
 dot(q.x,q.y,9,'#8fd2df')
}
let zoom=1,cx=768,cy=512
function draw(){
 const rig=state.cars[me.car]
 zoom=rig&&me.slot!=='driver'?(me.car?3.25:2.32):1
 if(rig&&zoom>1){const s=spec[rig.id];zoom=Math.min(zoom,1024/(Math.abs(Math.sin(rig.a))*s.w+Math.abs(Math.cos(rig.a))*s.h+104))}
 cx=zoom===1?768:Math.max(768/zoom,Math.min(1536-768/zoom,rig.x))
 cy=zoom===1?512:Math.max(512/zoom,Math.min(1024-512/zoom,rig.y))
 ctx.setTransform(zoom,0,0,zoom,768-cx*zoom,512-cy*zoom)
 ctx.drawImage(bay,0,0)
 const {crew,cars}=state
 if(zoom===1)for(const [i,s] of stations.entries())tag(s.x,s.y<500?159:864,s.name.toUpperCase(),i===0?'#9ed8ea':'#e5c688')
 if(zoom===1)tag(1340,54,'↑ NORTH PASS')
 for(const v of cars){
  const s=spec[v.id],inside=me.car===v.id&&me.slot!=='roof'
  const port=intake(v)
  if(v.hose)hose(port,stations[0])
  ctx.save();ctx.translate(v.x,v.y);ctx.rotate(v.a)
  if(v.beams){
   for(const side of [-1,1]){
    const beam=ctx.createLinearGradient(s.w/2,0,s.w/2+260,0)
    beam.addColorStop(0,'#ffdf8f65');beam.addColorStop(1,'#ffe0a300')
    ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(s.w/2-2,side*s.h*.28)
    ctx.lineTo(s.w/2+260,side*s.h*.28-100);ctx.lineTo(s.w/2+260,side*s.h*.28+100);ctx.fill()
   }
  }
  ctx.shadowColor='#000e';ctx.shadowBlur=16;ctx.shadowOffsetY=12
  ctx.drawImage(sheets[v.id],...cuts[v.id][+inside],-s.w/2,-s.h/2,s.w,s.h)
  ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0
  if(inside)fit(v,s)
  ctx.restore()
  if(v.flat>=0&&!inside){
   const q=point(v,-s.w*.26,s.h*.44)
   dot(q.x,q.y,14,'#461611');line(q.x-6,q.y-6,q.x+6,q.y+6,'#ff8e68',4);line(q.x-6,q.y+6,q.x+6,q.y-6,'#ff8e68',4)
  }
  if(!inside){dot(port.x,port.y,14,'#10232d');dot(port.x,port.y,9,'#7fcfe3');dot(port.x,port.y,5,'#152834')}
  const y=Math.abs(Math.sin(v.a))*s.w/2+Math.abs(Math.cos(v.a))*s.h/2
  tag(v.x,v.y-y-26,s.name.toUpperCase()+'  /  '+Math.floor(v.fuel)+' L',colour[v.id])
 }
 if(drag)hose(intake(cars[drag.id]),drag)
 for(const p of crew){
  if(editing&&p.car===me.car)continue
  let q=p,angle=p.a||0
  if(p.car>=0){
   const v=cars[p.car],s=spec[v.id]
   if(p.slot!=='roof'&&(me.car!==p.car||me.slot==='roof'))continue
   const n=+p.slot.slice(-1)||0
   const [x,y]=p.slot==='driver'?[.33,-.15]:p.slot==='roof'?[-.47+.33*p.climb,.45*(1-p.climb)]:p.slot.startsWith('bed')?(v.id?[-.26,n?.22:-.22]:[-.26+n*.14,-.22]):[-.16+n*.09,0]
   const berth=p.slot.startsWith('bed')?socket(v,v.layout.indexOf(p.slot)):null
   q=point(v,(berth?.x??x)*s.w,(berth?.y??y)*s.h);angle=v.a
  }
  const c=p.key===me.key?'#ffe098':'#acdfe4'
  ctx.save();ctx.translate(q.x,q.y);ctx.rotate(angle);if(p.car>=0)ctx.scale(.64,.64)
  ctx.fillStyle='#0009';ctx.fillRect(-17,-15,34,37)
  for(let j of [-1,1]){
   line(-6,j*10,13,j*13,'#21241d',11);line(-6,j*10,13,j*13,'#666746',7)
  }
  dot(0,0,13,'#171916');dot(0,0,10,'#73765b');dot(-3,-2,7,'#979475')
  line(8,-6,8,6,'#282724',4);line(-14,-8,-14,8,c,3)
  ctx.restore()
  if(p.car<0||p.key!==me.key)tag(q.x,q.y-33,p.name.slice(0,14)+(p.slot.startsWith('bed')?' · Zz':''),c,17)
 }
}
function pos(e){
 const r=canvas.getBoundingClientRect()
 return {x:cx+((e.clientX-r.left)*1536/r.width-768)/zoom,y:cy+((e.clientY-r.top)*1024/r.height-512)/zoom}
}
canvas.onpointerdown=e=>{
 if(!me)return
 const q=pos(e),i=nearby(me,state.cars)
 if(me.car>=0){
  if(!me.slot.startsWith('seat'))return
  const v=state.cars[i],s=spec[i]
  const local=point({x:0,y:0,a:-v.a},q.x-v.x,q.y-v.y)
  const x=local.x/s.w,y=local.y/s.h
  if(Math.abs(x)>.5||Math.abs(y)>.5)return
  const j=v.layout.slice(0,capacity(v)).findIndex((_,j)=>{
   const a=socket(v,j)
   return Math.abs(a.x-x)<a.w/2&&Math.abs(a.y-y)<a.h/2
  })
  if(editing){if(j>=0)select(v,j);return}
  const part=v.layout[j]
  if(part?.startsWith('bed'))send('sleep',{part})
  else if(part?.startsWith('lamp'))send('lamp',{part})
  else if(part==='stove')send('cook')
  else if(x>.27)send('drive')
  else if(part)$('#note').textContent=bayName(part)+(part==='tank'?' · '+Math.floor(v.water)+' L':'')
  return
 }
 if(armed!=null&&dist(q,stations[0])<125){send('hose');armed=null;return}
 if(i>=0&&i<2&&dist(q,intake(state.cars[i]))<37){
  canvas.setPointerCapture(e.pointerId);drag={...q,id:i};return
 }
 armed=null
 const s=stations.find(s=>dist(q,s)<120)
 if(s){send('walk',{x:s.x,y:s.y<500?216:792});return}
 send('walk',q)
}
canvas.onpointermove=e=>{if(drag)Object.assign(drag,pos(e))}
canvas.onpointerup=e=>{
 if(!drag)return
 if(dist(pos(e),stations[0])<125)send('hose')
 drag=null;armed=null;hash=''
}
canvas.onpointercancel=()=>{drag=null;hash=''}
function ui(){
 const {cars,bag,stock,crew}=state,i=nearby(me,cars),v=cars[i],s=spec[i]
 if(!me.slot.startsWith('seat')){editing=false;pick=null}
 panel(v)
 const actions=[]
 function add(cmd,title){actions.push([cmd,title])}
 let title=me.name+' · ON FOOT',status='',help='WASD or click to walk. Approach a rig or a supply point. Space uses the first action.'
 if(i>=2){
  const k=i-2
  title=stations[k].name
  status=stock[k].toFixed(0)+(k<2?' L available':' left')
  if(k&&!bag.carry)add('collect',stations[k].action)
  help=k?'Carry supplies to either rig.':'Stand by your rig and drag its blue coupling here.'
 }else if(v){
  title=s.name+(v.id?' · 4×4':' · Tanker')+' / '+(me.car<0?'SERVICE':me.slot.startsWith('bed')?'BUNK':me.slot.startsWith('seat')?'CABIN':me.slot)
  status='Water '+Math.floor(v.water)+' / '+s.cap+' L   ·   Tyres '+(s.wheels-(v.flat>=0))+'/'+s.wheels+'\n'+v.food+' rations   ·   '+v.meals+' meals'
  if(me.car<0){
   if(bag.carry)add('service',{food:'Load ration',tyre:'Fit spare',diesel:'Refuel'}[bag.carry])
   add('enter','Board');add('roof','Climb ladder');add('hose',v.hose?'Stow hose':'Water hose')
   help=v.hose?'Filling from cistern. Stow before driving.':'Drag the blue port to the cistern, or choose Water hose and click the tank.'
  }else if(me.slot==='roof'){
   add('exit','Climb down');help='Roof lookout. The driver must wait for you to climb down.'
  }else if(me.slot==='driver'){
   add('beams',v.beams?'Lights off':'Lights on');add('enter','Leave wheel');add('exit','Disembark')
   help='W / S forward and reverse. A / D steer. Space brakes. Stop before changing places.'
  }else if(editing){
   add('refit','Finish refit')
   if(v.water&&!v.hose)add('drain','Drain tank')
   help=pick?'Choose a destination to swap. Select the same slot to cancel.':'Select a fitting, then its destination. The locker holds unused equipment.'
  }else{
   if(me.slot.startsWith('bed'))add('enter','Get up')
   else {
    add('drive','Take wheel')
    if(v.layout.slice(0,capacity(v)).some(k=>k?.startsWith('bed')))add('sleep','Rest in bunk')
    if(mounted(v,'stove'))add('cook','Cook meal')
    if(v.meals)add('eat','Eat meal')
    for(const part of ['lamp0','lamp1'])if(mounted(v,part))add(part,(part==='lamp0'?'Lamp A':'Lamp B')+(v.lamps[part]?' off':' on'))
    add('refit','Refit cabin')
   }
   add('exit','Disembark')
   help=me.slot.startsWith('bed')?'Rest for eight seconds to recover.':'Click a bunk, stove or cab. Meals use 1 ration and 1 L water.'
  }
  const aboard=crew.filter(p=>p.car===i)
  if(aboard.length)status+='\n'+aboard.map(p=>p.name+' · '+(p.slot.startsWith('bed')?'resting':p.slot.replace(/\d/g,''))).join(', ')
 }
 if(me.slot==='driver'){
  status+='\n'+(Math.abs(v.speed||0)*.09).toFixed(1)+' km/h  ·  '+v.fuel.toFixed(2)+' L'
  if(v.hose||crew.some(p=>p.car===i&&p.slot==='roof'))help='Release the hose and clear the roof before moving.'
 }
 if(me.gm&&me.car<0&&v)add('recover','Tow to bay')
 if(bag.carry){status+='\nCarrying '+bag.carry;add('drop','Return supply')}
 if(bag.fed)status+='  ·  Fed'
 if(bag.rested)status+='  ·  Rested'
 $('#label').textContent=title;$('#status').textContent=status.trim()
 $('#note').textContent=state.note||(armed!=null?'Select the blue cistern':'')
 $('#help').textContent=help
 $('#pad').hidden=me.slot!=='driver'
 const signature=JSON.stringify([i,actions,me.slot])
 if(signature!==previous){
  previous=signature;armed=null
  $('#actions').replaceChildren(...actions.map(([cmd,text],j)=>{
   const b=document.createElement('button');b.textContent=text;if(!j)b.className='gold'
   b.onclick=()=>{
    if(cmd==='refit'){editing=!editing;pick=null;hash='';return}
    if(cmd.startsWith('lamp')){send('lamp',{part:cmd});return}
    if(cmd==='drain'&&!confirm('Discard all stored water in this rig?'))return
    if(cmd==='recover'&&!confirm('Tow this unoccupied rig to its original bay?'))return;if(cmd==='hose'&&!v.hose){armed=i;return}send(cmd);b.blur()}
   return b
  }))
 }
 $('#fleet').style.whiteSpace='pre-line';$('#fleet').textContent=cars.map(c=>spec[c.id].name+'   '+c.fuel.toFixed(1)+' L  /  '+Math.floor(c.water)+' L water\n'+[c.flat<0?'Tyres OK':'Flat tyre',c.fuel>=10?'Fuel OK':'Refuel',c.water>=5?'Water OK':'Fill water'].join(' · ')).join('\n\n')
 const ready=cars.every(c=>c.fuel>=10&&c.water>=5&&c.flat<0&&!c.hose)
 $('#dispatch').textContent=ready?'Both rigs ready. Muster on the east road for the north weighbridge.':'Meet the merchant at the north weighbridge before noon. Each rig needs sound tyres, 10 L diesel and 5 L water.'
 $('#log').textContent=state.chat.join('\n')
}
port.onmessage=({data})=>{
 if(!data.cars)return
 state=data;me=data.crew.find(p=>p.key===data.me)
 const signature=JSON.stringify(data)
 if(me&&(signature!==hash||drag||armed!=null)){draw();ui();hash=signature}
}
parent.postMessage('orsa-ready',location.origin,[port2])

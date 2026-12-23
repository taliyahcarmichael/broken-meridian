// All coordinates are in workshop pixels. Only the host advances the simulation.
export const stations=[
 {x:715,y:139,name:'Cistern',action:'Fresh water'},
 {x:695,y:870,name:'Diesel',action:'Fill 10 L can'},
 {x:911,y:132,name:'Tyre rack',action:'Collect spare'},
 {x:426,y:863,name:'Stores',action:'Take rations'}
]
export const spec=[
 {name:'Mastodon',w:518,h:123,tank:120,cap:120,beds:3,wheels:6,rate:.032,speed:175},
 {name:'Swift',w:253,h:116,tank:55,cap:35,beds:2,wheels:4,rate:.014,speed:225}
]
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function point(v,x,y){
 return {x:v.x+x*Math.cos(v.a)-y*Math.sin(v.a),y:v.y+x*Math.sin(v.a)+y*Math.cos(v.a)}
}
function local(v,p){return point({x:0,y:0,a:-v.a},p.x-v.x,p.y-v.y)}
function gap(v,p){
 const q=local(v,p),s=spec[v.id]
 return Math.hypot(Math.max(0,Math.abs(q.x)-s.w/2),Math.max(0,Math.abs(q.y)-s.h/2))
}
export const intake=v=>point(v,-spec[v.id].w*.47,-spec[v.id].h*.32)
export function nearby(p,cars){
 if(p.car>=0)return p.car
 const k=stations.findIndex(s=>dist(s,p)<106)
 if(k>=0)return k+2
 return cars.findIndex(v=>gap(v,p)<79)
}
function blocked(p,r){
 return p.x<28+r||p.x>1470-r||p.y<r||p.y>1024-r||
 (p.x<1190+r&&(p.y<177+r||p.y>838-r))
}
function collision(v,cars,crew){
 const s=spec[v.id],other=cars[1-v.id],b=spec[other.id]
 for(const x of [-1,1])for(const y of [-1,1])if(blocked(point(v,x*s.w/2,y*s.h/2),1))return true
 // Check for crossing the inside corners of either gate.
 if([177,838].some(y=>gap(v,{x:1190,y})<1))return true
 if(crew.some(p=>p.car<0&&gap(v,p)<14))return true
 for(const a of [v.a,v.a+Math.PI/2,other.a,other.a+Math.PI/2]){
  const extent=(c,d)=>(Math.abs(Math.cos(c.a-a))*d.w+Math.abs(Math.sin(c.a-a))*d.h)/2
  if(Math.abs((other.x-v.x)*Math.cos(a)+(other.y-v.y)*Math.sin(a))>extent(v,s)+extent(other,b)+4)return false
 }
 return true
}
// An item's identity follows it between floor sockets and the onboard parts locker.
export const parts=['Bunk','Water tank','Cooktop','Rations','Toolbox','Lamp','Bunk','Chart desk','First aid']
export const stockKit=[
 ['bed0','bed1','bed2','lamp0','tools','tank','lamp1','stove','food','aid','chart',null],
 ['bed0','bed1','lamp0','tank','stove','food','tools','aid','chart',null]
]
export const tile={bed0:0,bed1:6,bed2:0,tank:1,stove:2,food:3,tools:4,lamp0:5,lamp1:5,chart:7,aid:8}
export const capacity=v=>v.id?6:10
export const mounted=(v,key)=>v.layout.slice(0,capacity(v)).includes(key)
export function socket(v,j){
 const cols=capacity(v)/2
 return {x:((j%cols)+.5)/cols*(v.id?.53:.64)-(v.id?.41:.414),y:j<cols?-.17:.17,w:(v.id?.53:.64)/cols,h:.285}
}
export function room(storage){
 let saved
 try{saved=JSON.parse(storage.read())}catch{}
 const cars=saved?.cars||spec.map((s,id)=>({id,x:572,y:id?685:325,a:0,fuel:id?3:6,water:0,flat:0,food:2,meals:0,km:0}))
 for(const v of cars){
  v.layout??=stockKit[v.id].slice();v.lamps??={lamp0:true,lamp1:true};v.rev??=0;v.beams??=false
 }
 const stock=saved?.stock||[180,150,5,12]
 const files=saved?.files||{}
 const seats=new Map(),chat=[]
 let last=performance.now(),dirty=false,writeAt=0
 function save(){
  try{storage.write(JSON.stringify({cars:cars.map(v=>({...v,speed:0,hose:false})),stock,files}));dirty=false}catch{}
 }
 function free(q){return !blocked(q,15)&&cars.every(v=>gap(v,q)>16)}
 // Find a walkable approach even if a click lands inside a vehicle.
 function path(p,target){
  const start={x:p.x,y:p.y},queue=[start],seen=new Set()
  let best=start
  for(let j=0;j<queue.length&&j<4400;j++){
   const a=queue[j]
   if(dist(a,target)<dist(best,target))best=a
   if(dist(best,target)<14)break
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
    const q={x:a.x+dx*20,y:a.y+dy*20,prev:a},k=q.y*2048+q.x
    if(seen.has(k)||!free(q)||!free({x:q.x-dx*10,y:q.y-dy*10}))continue
    seen.add(k);queue.push(q)
   }
  }
  const steps=[]
  while(best.prev){steps.push({x:best.x,y:best.y});best=best.prev}
  return steps
 }
 function spawn(){
  for(let y=506;y<812;y+=36)for(let x=480;x<1440;x+=44)if(free({x,y})&&![...seats.values()].some(s=>dist(s.p,{x,y})<35))return {x,y}
  return {x:90,y:500}
 }
 function join(send,gm,id,actor){
  const key=(gm?'gm:':'pc:')+(actor.id||id)
  if(seats.has(key)||seats.size>=8)return null
  const p={key,name:String(actor.name||'Crew').slice(0,26),...spawn(),car:-1,slot:'foot',gm}
  const bag=files[key]??={carry:'',fed:false,rested:false}
  const seat={p,send,keys:'',note:'',until:0}
  seats.set(key,seat)
  const tell=t=>{seat.note=t;seat.until=performance.now()+3600}
  const others=()=>[...seats.values()].map(s=>s.p).filter(o=>o!==p)
  function act(m){
   const cmd=m.cmd,i=nearby(p,cars),v=cars[i],s=spec[i],aboard=p.car>=0
   if(cmd==='say'){
    const text=String(m.text||'').trim().slice(0,150)
    if(text){chat.push(p.name+'  /  '+text);if(chat.length>5)chat.shift()}
    return
   }
   if(cmd==='drop'&&bag.carry){
    stock[{diesel:1,tyre:2,food:3}[bag.carry]]+=bag.carry==='diesel'?10:1
    bag.carry='';return tell('Returned to stores')
   }
   if(i>=2){
    const k=i-2,n=k===1?10:1
    if(k===0)return tell('At the vehicle, drag its blue coupling to this tank.')
    if(bag.carry)return tell('Deliver or return your supplies first')
    if(cmd!=='collect')return
    if(stock[k]<n)return tell('Store empty')
    stock[k]-=n;bag.carry=['','diesel','tyre','food'][k];return
   }
   if(!v)return tell('Move closer to a vehicle or supply point')
   const occupied=slot=>others().some(q=>q.car===i&&q.slot===slot)
   const driver=p.slot==='driver'
   if(cmd==='beams'&&aboard&&driver){v.beams=!v.beams;return}
   if(Math.abs(v.speed||0)>1)return tell('Stop the vehicle first')
   function place(slot){
    if(occupied(slot))return tell('Already occupied')
    if(driver)v.speed=0
    p.car=i;p.slot=slot;seat.keys='';seat.goal=null
   }
   if(!aboard){
    if(cmd==='recover'&&gm){
     const reset={...v,x:572,y:i?685:325,a:0,hose:false,speed:0}
     if(others().some(q=>q.car===i)||collision(reset,cars,[p,...others()]))return tell('Clear the parking bay and disembark first')
     Object.assign(v,reset);return tell('Rig recovered')
    }
    if(cmd==='hose'){
     if(!mounted(v,'tank'))return tell('Fit a water tank first')
     if(v.hose){v.hose=false;return tell('Hose stowed')}
     if(dist(intake(v),stations[0])>820)return tell('Move closer to the cistern')
     if(v.water>=s.cap||!stock[0])return tell('Tank full or cistern empty')
     v.hose=true;return
    }
    if(cmd==='service'){
     if(bag.carry==='tyre'&&v.flat>=0)v.flat=-1
     else if(bag.carry==='diesel'&&v.fuel<s.tank){
      stock[1]+=Math.max(0,v.fuel+10-s.tank);v.fuel=Math.min(s.tank,v.fuel+10)
     }else if(bag.carry==='food')v.food++
     else return tell('No matching supplies needed')
     bag.carry='';return tell('Service complete')
    }
    if(cmd==='roof'){if(occupied('roof'))return tell('Roof occupied');place('roof');p.climb=0;return}
    if(cmd!=='enter')return
   }
   if(aboard&&cmd==='exit'){
    for(const y of [1,-1])for(const x of [0,-.3,.3]){
     const q=point(v,x*s.w,y*(s.h/2+32))
     if(free(q)){Object.assign(p,q,{car:-1,slot:'foot'});seat.goal=null;seat.keys='';return}
    }
    return tell('Side doors blocked')
   }
   if(cmd==='enter'){
    for(let n=0;n<5;n++)if(!occupied('seat'+n))return place('seat'+n)
    return tell('Cabin full')
   }
   if(!aboard||p.slot==='roof')return
   if(cmd==='swap'){
    const {from,to,rev}=m
    if(!p.slot.startsWith('seat')||!Number.isInteger(from)||!Number.isInteger(to)||from===to||Math.min(from,to)<0||Math.max(from,to)>=v.layout.length)return
    if(v.rev!==rev)return tell('Layout changed. Select again.')
    const pair=[v.layout[from],v.layout[to]]
    if(pair.some(k=>k&&occupied(k)))return tell('This bunk is occupied')
    if(pair.includes('tank')&&(v.water>0||v.hose))return tell('Stow the hose and drain the tank first')
    if(from>=capacity(v)&&to>=capacity(v))return
    v.layout[from]=pair[1];v.layout[to]=pair[0];v.rev++
    return tell('Fittings secured')
   }
   if(cmd==='lamp'&&['lamp0','lamp1'].includes(m.part)&&mounted(v,m.part)){
    v.lamps[m.part]=!v.lamps[m.part];return
   }
   if(cmd==='drain'&&mounted(v,'tank')&&!v.hose){
    v.water=0;return tell('Tank drained')
   }
   if(cmd==='drive'){
    if(v.flat>=0||!v.fuel||v.hose||occupied('roof'))return tell('Check tyres, fuel, hose and roof')
    return place('driver')
   }
   if(cmd==='sleep'){
    for(let n=0;n<s.beds;n++)if((!m.part||m.part==='bed'+n)&&mounted(v,'bed'+n)&&!occupied('bed'+n)){place('bed'+n);seat.rest=performance.now();return}
    return tell('No free bunk fitted')
   }
   if(cmd==='cook'){
    if(!mounted(v,'stove')||!mounted(v,'tank'))return tell('Fit the cooktop and water tank first')
    if(!v.food||v.water<1)return tell('Requires a ration and 1 L water')
    v.food--;v.water--;v.meals++;return tell('Hot meal ready')
   }
   if(cmd==='eat'&&v.meals>0){v.meals--;bag.fed=true;return tell('You ate a hot meal')}
  }
  return {receive(m){
   if(!m||!seats.has(key))return
   if(m.cmd==='move'){
    seat.keys=String(m.keys||'').slice(0,6);seat.expire=performance.now()+450;seat.goal=null;return
   }
   if(m.cmd==='walk'&&p.car<0&&Number.isFinite(m.x)&&Number.isFinite(m.y)){if(performance.now()<(seat.routeAfter||0))return;seat.routeAfter=performance.now()+100;seat.steps=path(p,m);seat.goal=seat.steps.pop();seat.keys='';return}
   act(m);dirty=true
  },leave(){seats.delete(key);if(p.slot==='driver')cars[p.car].speed=0;save()}}
 }
 function broadcast(){
  const now=performance.now(),dt=clamp((now-last)/1000,0,.075);last=now
  const crew=[...seats.values()].map(s=>s.p)
  for(const v of cars)if(v.hose){
   const n=Math.min(dt*6,stock[0],spec[v.id].cap-v.water)
   v.water+=n;stock[0]-=n;dirty=true
   if(!stock[0]||v.water>=spec[v.id].cap)v.hose=false
  }
  for(const seat of seats.values()){
   const {p,goal}=seat,k=seat.expire>now?seat.keys:''
   let x=+k.includes('d')-k.includes('a'),y=+k.includes('s')-k.includes('w')
   if(p.car<0){
    if(goal){x=goal.x-p.x;y=goal.y-p.y;if(Math.hypot(x,y)<Math.max(2,154*dt)){seat.goal=seat.steps.pop();continue}}
    const n=Math.hypot(x,y)
    if(n){
     const dx=x/n*dt*154,dy=y/n*dt*154
     p.a=Math.atan2(y,x)
     if(goal&&free({x:p.x+dx,y:p.y+dy})){p.x+=dx;p.y+=dy;continue}
     if(free({x:p.x+dx,y:p.y}))p.x+=dx
     if(free({x:p.x,y:p.y+dy}))p.y+=dy
    }
   }else if(p.slot==='roof'){p.climb=Math.min(1,p.climb+dt/1.1)
   }else if(p.slot.startsWith('bed')&&now-seat.rest>=8000&&!files[p.key].rested){
    files[p.key].rested=true;dirty=true
   }else if(p.slot==='driver'){
    const v=cars[p.car],s=spec[v.id]
    if(!v.fuel||v.hose||v.flat>=0||crew.some(q=>q.car===v.id&&q.slot==='roof')){v.speed=0;continue}
    const target=k.includes('b')?0:-y*s.speed*(y>0?.58:1)
    const accel=dt*(target?105:340)
    v.speed=(v.speed||0)+clamp(target-(v.speed||0),-accel,accel)
    const ds=v.speed*dt
    if(!ds)continue
    const a=v.a+x*ds/(v.id?104:152)
    const next={...v,a,x:v.x+ds*Math.cos(a),y:v.y+ds*Math.sin(a)}
    if(collision(next,cars,crew)){v.speed=0;continue}
    Object.assign(v,next);v.km+=Math.abs(ds)/40000;v.fuel=Math.max(0,v.fuel-Math.abs(ds)*s.rate/100);dirty=true
   }
  }
  if(dirty&&now>writeAt){save();writeAt=now+900}
  for(const seat of seats.values())seat.send({cars,crew,stock,chat,me:seat.p.key,bag:files[seat.p.key],note:seat.until>now?seat.note:''})
 }
 return {join,broadcast,records:()=>[]}
}

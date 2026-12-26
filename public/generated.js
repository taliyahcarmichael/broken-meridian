function makeGenerated(plan){
 if(plan.streamVersion===1&&plan.type==='Region')return makeRegion(plan)
 if(plan.streamVersion===1&&plan.type==='Forest')return makeForest(plan)
 const {width,height,walls,props,utilities,loot}=plan
 const doors=utilities.doors.map(({id,rect:[x,y,w,h]})=>({id,name:id+' door',x,y,w,h,lock:!!plan.windows&&plan.dressing.history==='Siege'&&id===plan.rooms.at(-1).name}))
 const y=plan.road[1]+72
 const vehicleStart={siteLitres:historyWater(plan.dressing?.history),x:510,y,a:0,loose:[],radMode:'none',airMode:'none',swift:{x:width-158,y,a:Math.PI,camper:true}}
 function historyWater(condition){return ({Occupied:80,Abandoned:30,Ransacked:15,Siege:10})[condition]??30}
 const crewStarts=Array.from({length:10},(_,i)=>[plan.drive[0]+20+i%5*30,plan.drive[1]+36+Math.floor(i/5)*32])
 const initialDoors=utilities.doors.reduce((m,d,i)=>d.open?m|1<<i:m,0)
 const fresh=plan.furnishing===2
 const circuit=i=>i<4?i:i<6?i+1:i+2 // 16 is the shared main breaker.
 const panels=fresh?plan.rooms.map((room,i)=>{
  const [x,y,w,h]=plan.openings[i]
  if(w>h)return {x:x+(room.kind==='Washroom'||room.flip?60:-12),y:y-5,label:room.name,bit:1<<circuit(i)}
  return {x:x+(x===room.x?10:-2),y:y-13,label:room.name,bit:1<<circuit(i)}
 }):[]
 const lights=fresh?plan.rooms.map((r,i)=>{
  const cold=['Washroom','Workshop','Stockroom','Freight','Dispatch'].includes(r.kind||r.name)
  if((r.kind||r.name)==='Washroom')return [r.x+r.w/2,r.y+r.h/2,112,1,circuit(i)]
  const focus=r.props.find(p=>['desk','counter','table','bed','tools'].includes(p.role))
  const fx=focus?focus.x+focus.w/2:r.x+r.w*.65
  const fy=focus?focus.y+focus.h/2:r.y+r.h*.3
  return [Math.round((fx+r.x+r.w/2)/2),Math.round((fy+r.y+r.h/2)/2),cold?150:172,cold?1:0,circuit(i)]
 }).concat(plan.corridors.filter(a=>a[3]>80||a[2]>300).map(([x,y,w,h])=>[x+w/2,y+h/2,124,1,7])):utilities.lights.map(([x,y,r])=>[x,y,r,0,0])
 if(fresh&&plan.type==='Petrol station'){
  const office=plan.rooms.find(r=>r.name==='Office')
  if(office?.h>300)lights.push([office.x+office.w/2,office.y+(lights[plan.rooms.indexOf(office)][1]>office.y+office.h/2?74:office.h-74),116,0,circuit(plan.rooms.indexOf(office))])
  for(const a of plan.outside.filter(a=>a.role==='Pump')){
   const [x,y,w,h]=a.rect
   lights.push([x+w/2,y+h+12,92,1,7])
  }
 }
 if(plan.walks){
  for(const [x,y,w,h] of plan.walks)for(const fraction of [.25,.75])lights.push([x+w*fraction,y+h/2,100,0,7])
  lights.push([plan.drive[0]+80,plan.drive[1]+112,174,1,7])
 }
 if(fresh)panels.push({x:plan.drive[0]+44,y:plan.drive[1]+1,label:plan.walks?'Courtyard':plan.type==='Petrol station'?'Hall & pumps':'Hall',bit:128})
 if(plan.windows){
  const [gx,gy,gw,gh]=utilities.generator
  panels.push({x:gx+gw/2,y:gy+gh+2,label:'Main breaker',bit:16})
 }
 const rooms=plan.rooms,roles=new Map(rooms.flatMap(r=>r.props.map(a=>[a.key,a.role])))
 const placements=new Map(rooms.flatMap(r=>r.props.map(a=>[a.x+','+a.y,a])))
 const fixtures=rooms.flatMap(r=>r.props.filter(a=>['wc','sink','shower','bed'].includes(a.role)).map(a=>({...a,room:r})))
 // Both the client and simulation check the nearest usable face, including stall walls.
 function fixtureNear(actor){
  if(actor.deck||actor.prone&&!actor.siteRest||actor.dead||actor.health===0)return
  let best=23,target
  for(const {x,y,w,h,room:r,role} of fixtures){
   if(actor.x<r.x+8||actor.x>r.x+r.w-8||actor.y<r.y+8||actor.y>r.y+r.h-8)continue
   const dx=Math.max(x,Math.min(x+w,actor.x))-actor.x,dy=Math.max(y,Math.min(y+h,actor.y))-actor.y
   const d=Math.hypot(dx,dy)
   if(d>=best)continue
   let clear=true
   for(let i=1;i<d;i+=2){
    const u=actor.x+dx*i/d,v=actor.y+dy*i/d
    if(walls.some(([l,t,b,c])=>u>=l&&u<=l+b&&v>=t&&v<=t+c)){clear=false;break}
   }
   if(clear){best=d;target={x:x+w/2,y:y+h/2,role}}
  }
  return target
 }
 const history=plan.dressing?.history||'Abandoned'
 const fridgeBits=new Map()
 for(const [i,r] of rooms.entries())for(const a of r.props)if(a.role==='cold')fridgeBits.set(a.x+','+a.y,1<<circuit(i))
 const island=plan.outside.filter(a=>a.role==='Pump').sort((a,b)=>b.rect[1]-a.rect[1])[0]?.rect
 const diesel=island?{x:island[0]+island[2]/2,y:island[1]+island[3]/2}:null
 if(diesel)vehicleStart.stock=({Scarce:24,Standard:65,Abundant:140})[plan.salvage?.level]??24
 const security=plan.windows&&history==='Siege'?{x:plan.drive[0]+80,y:plan.drive[1]-30}:null
 const keys={chair:'chair_2',seat:'chair_2',desk:'cash_desk_metal_2',counter:'cash_desk_metal_1',tools:'toolbox_small_1',locker:'storeshelf_wood_2',books:'storeshelf_wood_old_1',shelf:'storeshelf_metal_old_1',cold:'fridge_1_top',bed:'kit_double',sofa:'kit_single',sink:'kit_kitchen',wc:'kit_toilet',crate:'box_wood_1'}
 const exterior=new Map(plan.outside.map(a=>[a.key,a.role]))
 const alternate={Vegetation:'tree_2_2',Garden:'bush_1_1',Wreck:'car_junk_2',Loading:'box_wood_3',Refuse:'trash_can_10',Freight:'storeshelf_metal_old_2',Pump:'fire_hydrant_1',Seating:'park_bench_1',Tractor:'car_junk_5'}
 function stamp(c,im,x,y,w,h,angle=0,alpha=1){
  if(!im)return
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha
  c.drawImage(im,-w/2,-h/2,w,h);c.restore()
 }
 function details(c,art,top){
  for(const d of plan.details){
   const {rect:[x,y,w,h],angle,key,channel,layer}=d
   if((layer==='surface')!==top)continue
   let im=art[key]
   if(!im){
    const replace=/glass|broke/.test(key)?'broken_glass_1':/tools/.test(key)?'tools_1':/paper|book/.test(key)?'paper_3':/blood|stain/.test(key)?'stain_misc_5':/cup|mug/.test(key)?'stain_coffee_1':null
    im=art[replace]
   }
   if(!im)continue
   const limit=top?12:channel==='wear'?28:layer==='under'?92:18
   const scale=Math.min(w/im.width,h/im.height,limit/Math.max(im.width,im.height),1.25)
   stamp(c,im,x+w/2,y+h/2,im.width*scale,im.height*scale,angle,channel==='wear'?.42:top?.86:.65)
  }
 }
 return {width,height,diesel,security,fridgeBits,fixtureNear,vehicleStart,crewStarts,initialDoors,layoutKey:'generated-'+[plan.type,plan.requestedSeed,plan.shape,plan.density,plan.growth,plan.motion].join('-'),title:plan.type,
 roofs:[...rooms.map(r=>[r.x,r.y,r.w,r.h]),...plan.corridors],
 walls,props:[...props,[...utilities.generator,"generator_medium_1",0]],doors,encounter:plan.encounter||[],loot,panels,lights,
 build(w,p){
  walls.forEach(a=>w(...a))
  this.props.forEach(([x,y,b,h,k],i)=>p(x,y,b,h,k+'_site'+i))
 },
 furniture(canvas,art){
  const kit=this.tractor
  const fitting=k=>{
   if(!k?.startsWith('kit_')||!kit?.icon)return
   const type=k.slice(4),[,w,h]=kit.catalog[type]
   return art[k]??=canvas(w,h,(_,ctx)=>{ctx.translate(Math.floor(w/2),Math.floor(h/2));kit.icon(ctx,type)})
  }
  if(security)fitting('kit_camera')
  this.props.forEach(([x,y,w,h,k,a],i)=>{
   if(k==='site_window'){
    art[k+'_site'+i]=canvas(w,h,(_,ctx)=>{
     for(const [x,width,col] of [[0,8,'#19262b'],[1,6,'#49717b'],[3,2,'#a8caca']]){
      ctx.fillStyle=col;ctx.fillRect(x,0,width,h)
     }
     ctx.fillStyle='#151b22';for(const y of [0,15,31,46])ctx.fillRect(0,y,w,2)
    })
    return
   }
   const original=placements.get(x+','+y)
   const alt=keys[original?.role||roles.get(k)]||(/^bush/.test(k)?'bush_1_2':alternate[exterior.get(k)])
   const backup={generator_medium_1:'kit_gen',Trash_can_10:'kit_drum',pump_1_2:'street_water_container_1',pump_1_1:'street_water_container_1',tree_3_1:'tree_2_3'}[k]||alt
   if(original?.role==='sink'&&!art.site_basin){
    const kitchen=fitting('kit_kitchen')
    art.site_basin=art.sink||canvas(17,17,(_,ctx)=>ctx.drawImage(kitchen,0,0,17,17,0,0,17,17))
   }
   const im=(original?.role==='sink'?art.site_basin:null)||art[k]||art[k.toLowerCase()]||fitting(k)||art[backup]||fitting(backup)||art[alt]||art.box_wood_1
   const scale=Math.min(w/(Math.abs(Math.cos(a))*im.width+Math.abs(Math.sin(a))*im.height),h/(Math.abs(Math.sin(a))*im.width+Math.abs(Math.cos(a))*im.height))
   const dw=original?.sw||im.width*scale,dh=original?.sh||im.height*scale
   art[k+'_site'+i]=canvas(w,h,(_,c)=>{
    c.imageSmoothingEnabled=false;c.translate(w/2,h/2);c.rotate(a)
    c.drawImage(im,-dw/2,-dh/2,dw,dh)
    if(original?.role==='desk'){
     stamp(c,art.monitor_1,1,-6,23,8)
     stamp(c,art.keyboard_2,2,5,17,5)
     stamp(c,art.desk_lamp_1,-24,-4,9,12)
    }
    if(original?.role==='counter'&&k.startsWith('cash'))stamp(c,art.cash_register_1,16,-2,18,16)
   })
  })
 },
 paint(c,t,art,rand,n,normal,removed=()=>false){
  // Static, seed-stable ground. Share variant choices with the normal pass.
  let state=(Number(plan.requestedSeed??plan.seed)||339)>>>0
  const noise=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const variants=new Map()
  const fill=([x,y,w,h],key,num=8)=>{
   if(!variants.has(key)){
    const pool=[]
    for(let j=1;j<=(key==='grass'?20:num);j++){
     const im=art[key+'_'+j]
     if(im)pool.push(im)
    }
    variants.set(key,pool)
   }
   const pool=variants.get(key)
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   for(let u=x;u<x+w;u+=16)for(let v=y;v<y+h;v+=16){
    const im=pool[rand(pool.length)]||art.concrete_1
    c.drawImage(im,u,v,16,16)
   }
   c.restore()
  }
  const farm=plan.type==='Farmhouse'
  for(const l of plan.ground){
   if(l.key==='dirt'&&l.rect!==plan.drive&&l.rect[3]>300)continue
   // Farm tracks are painted on the continuous meadow below.
   if(farm&&l.key==='dirt')continue
   fill(l.rect,l.key==='dirt'?'concrete':l.key)
   if(l.key==='grass'&&!normal){
    // Broad patches reduce high-frequency contrast without blurring blade edges.
    t(0,0,width,height,'#52593235')
    for(let i=0;i<width*height/6800;i++){
     const x=noise()*width,y=noise()*height,r=38+noise()*100
     const g=c.createRadialGradient(x,y,0,x,y,r)
     g.addColorStop(0,noise()<.5?'#ae8c454a':'#162e2859')
     g.addColorStop(1,'transparent')
     c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
     if(noise()<.52)stamp(c,art.dirt_dump_1,x,y,r*.54,r*.32,noise()*6,.22)
    }
   }
   if(l.key==='asphalt'&&!normal){
    for(const edge of [l.rect[1],l.rect[1]+l.rect[3]]){
     for(let x=0;x<width;x+=11+noise()*16){
      stamp(c,art.dirt_dump_2,x,edge+noise()*6-3,22+noise()*26,9+noise()*16,noise()*.5-.25,.21+noise()*.26)
     }
    }
   }
  }
  for(const rect of plan.corridors)fill(rect,farm?'wood_1':'tile_8')
  for(const r of rooms){
   const key=r.floor[0].startsWith('wood')?'wood_1':r.floor[0].startsWith('tile')?((r.kind||r.name)==='Washroom'?'tile_8':'tile_2'):'concrete'
   fill([r.x,r.y,r.w,r.h],key)
  }
  const [dx,dy,dw,dh]=plan.drive
  if(normal){
   if(farm){
    fill([dx+24,dy,dw-48,32],'wood_1')
    fill([dx+dw/2-232,dy,152,40],'wood_1')
   }
   return
  }
  if(farm){
   const bend=noise()*6
   for(const side of [-1,1]){
    for(let j=0;j<dh;j+=3){
     const x=dx+dw/2+side*29+7*Math.sin(j/77+bend)+1.3*Math.sin(j/19)
     const w=10+2*Math.sin(j/25)+noise()*2
     const g=c.createLinearGradient(x-w-9,0,x+w+9,0)
     g.addColorStop(0,'#78512e00');g.addColorStop(.27,'#86603992')
     g.addColorStop(.5,'#493325a8');g.addColorStop(.73,'#83593799');g.addColorStop(1,'#78512e00')
     c.fillStyle=g;c.fillRect(x-w-9,dy+j,2*w+18,3)
     if(noise()<.32)stamp(c,noise()<.5?art.dirt_dump_1:art.dirt_dump_2,x+noise()*10-5,dy+j,12+noise()*13,14+noise()*17,noise()*6,.15+noise()*.18)
    }
   }
   fill([dx+24,dy,dw-48,32],'wood_1')
  }
  const cx=dx+dw/2
  if(farm){
   for(const {rect:[x,y,w,h],role} of plan.outside)if(role==='Garden'){
    const earth=c.createRadialGradient(x+w/2,y+h/2,1,x+w/2,y+h/2,Math.max(w,h)*.94)
    earth.addColorStop(0,'#301b10bc');earth.addColorStop(1,'#55371900')
    c.fillStyle=earth;c.fillRect(x-w/2,y-h/2,2*w,2*h)
    stamp(c,art.dirt_dump_1,x+w/2,y+h/2,w+12,h+10,(x+y)*.25,.34)
   }
   fill([cx-232,dy,152,40],'wood_1')
  }else if(plan.walks){
   for(const [x,y,w,h] of plan.walks){
    t(x,y+h-4,w,4,'#211d1b88')
    for(let i=4;i<w;i+=28)t(x+i,y+h-5,19,2,'#d9bb77a0')
   }
   for(const [x,y,w,h] of plan.bays){
    for(const u of [x,x+w-2])t(u,y,2,h,'#d9c58488')
    t(x,y,w,2,'#d9c58488');t(x+14,y+6,w-28,6,'#383839')
    if(plan.dressing.wear>35)stamp(c,art.stain_misc_1,x+w/2,y+90,48,30,.2,.42)
   }
   for(const r of rooms.filter(r=>r.kind==='Bedroom'||r.kind==='Office')){
    t(r.x+r.w/2-21,r.y+r.h,42,15,'#422c21ce')
    t(r.x+r.w/2-18,r.y+r.h+2,36,1,'#af875d99')
   }
   stamp(c,art.drainage_center_48x8_1,cx,dy+148,48,8)
   if(plan.dressing.wear>25)stamp(c,art.decals_puddle_4,cx+24,dy+161,74,38,.24,.52)
  }else{
   for(const side of [-1,1]){
    for(let k=plan.type==='Petrol station'?2:0;k<4;k++)t(cx+side*(101+k*74),dy+127,2,108,'#d3c99d60')
    stamp(c,art.decals_puddle_4,cx+side*79,dy+173,74,38,.17*side,.48)
    stamp(c,art.drainage_center_48x8_1,cx+side*182,dy+246,48,8)
   }
   if(plan.type==='Petrol station'){
    // Keep the central lane clear. Mark the pump islands independently of parking spaces.
    for(const side of [-1,1]){
     const middle=cx+side*158
     t(middle-29,dy+39,58,178,'#16172283')
     for(const edge of [-29,27])t(middle+edge,dy+39,2,178,'#d5ac61ab')
     for(let i=0;i<5;i++)t(middle-21+i*10,dy+112,5,20,'#cc9e4566')
     stamp(c,art.stain_misc_1,middle+side*38,dy+102,44,33,side*.22,.53)
    }
    stamp(c,art.manhole_1,cx+73,dy+232,26,26)
   }
   if(diesel){
    const roof=c.createLinearGradient(0,dy+24,0,dy+238)
    roof.addColorStop(0,'#080e1600');roof.addColorStop(.14,'#080e1640');roof.addColorStop(.88,'#080e1640');roof.addColorStop(1,'#080e1600')
    c.fillStyle=roof;c.fillRect(cx-203,dy+24,406,214)
   }
   for(const {rect:[x,y,w,h],role} of plan.outside)if(role==='Pump'){
    t(x-5,y-5,w+10,h+10,'#cca446a0');t(x-3,y-3,w+6,h+6,'#353535')
   }
  }
  for(const [x,y,w,h] of plan.corridors){
   if(w>96||h<96)continue
   t(x+4,y,2,h,'#15111873');t(x+w-6,y,2,h,'#15111873')
   if(farm){
    t(x+14,y+18,w-28,h-36,'#692f27a6')
    c.strokeStyle='#be885f88';c.strokeRect(x+17.5,y+21.5,w-35,h-43)
   }
  }
  const [rx,ry,rw]=plan.road
  for(let x=rx+8;x<rx+rw;x+=52)t(x,ry+70,25,2,'#d8b96888')
  for(const r of rooms){
   const {x,y,w,h}=r
   if((r.kind||r.name)==='Washroom'){
    stamp(c,art.drainage_center_48x8_1,x+w/2,y+h/2+18,34,6)
    if(plan.dressing.wear>=40)stamp(c,art.decals_puddle_1,x+w/2,y+h/2+15,47,25,.12,.46)
   }
   const warm=['Lounge','Bedroom','Office','Kitchen','Breakroom'].includes(r.kind||r.name)
   t(x+8,y+8,w-16,h-16,warm?'#572e161e':'#16232a29')
   // Wall occlusion fades inside each room, leaving doorways clear.
   for(let j=0;j<16;j++){
    c.strokeStyle='rgba(10,7,10,'+(.42*(1-j/16)**2)+')'
    c.strokeRect(x+8.5+j,y+8.5+j,w-17-j*2,h-17-j*2)
   }
   if(['Lounge','Bedroom','Office'].includes(r.kind||r.name)){
    const a=r.props.find(o=>['bed','desk','table'].includes(o.role))
    if(a){
     const cx=Math.max(x+66,Math.min(x+w-66,a.x+a.w/2)),cy=Math.max(y+56,Math.min(y+h-56,a.y+a.h/2))
     c.save();c.translate(cx,cy);c.rotate(a.angle*.025)
     c.fillStyle=(r.kind||r.name)==='Bedroom'?'#713d2ecc':'#473630ca';c.fillRect(-55,-39,110,78)
     for(let i=0;i<3;i++){c.strokeStyle=['#241e19','#bc8c526e','#c68f4866'][i];c.strokeRect(-54.5+i*4,-38.5+i*4,109-i*8,77-i*8)}
     c.globalAlpha=.16;for(let j=-38;j<=38;j+=3){c.fillStyle='#1d1211';c.fillRect(-54,j,108,1)}
     c.restore()
    }
   }
   const furniture=r.props.find(a=>['bed','counter','desk','table','shelf','wc'].includes(a.role))
   if(furniture&&plan.dressing.clutter>0){
    const cx=furniture.x+furniture.w/2,cy=furniture.y+furniture.h/2
    if(history==='Ransacked')stamp(c,art.broken_glass_2,cx,cy+(cy<y+h/2?32:-32),45,26,.45,.76)
    if(history==='Siege')stamp(c,art.stain_misc_5,cx,cy+(cy<y+h/2?35:-35),46,36,1,.8)
   }
  }
  if(plan.windows){
   const [gx,gy,gw,gh]=utilities.generator
   t(gx-5,gy-5,gw+10,gh+10,'#3e423e')
   if(security)stamp(c,art.kit_camera,security.x,security.y,17,15,Math.PI/2)
   for(const [x,y,w,h] of plan.windows){
    const room=rooms.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)
    const side=x===room.x?1:-1
    if(!removed(x,y)){
     const glow=c.createLinearGradient(x+4,y,x+4+side*65,y)
     glow.addColorStop(0,'#accdda38');glow.addColorStop(1,'#92b7cc00')
     c.fillStyle=glow;c.fillRect(x+4,y,65*side,h)
    }else stamp(c,art.broken_glass_1,x+side*12,y+24,35,35)
   }
   for(const r of rooms){
    const desk=r.props.find(a=>['desk','tools','table','counter'].includes(a.role))
    if(!desk||!plan.dressing.clutter)continue
    const x=desk.x+desk.w/2,y=desk.y+desk.h/2,dir=y<r.y+r.h/2?1:-1
    if(history==='Siege'||history==='Ransacked'){
     for(let i=0;i<4;i++)stamp(c,art[history==='Siege'?'stain_misc_5':'paper_3'],x+(r.x+r.w/2-x)*i/5,y+dir*(24+i*9),11+i*2,11+i,i*.7,.7)
    }else if(history==='Abandoned')stamp(c,art.branch_ground_3,x,y+dir*22,28,14,.55,.54)
   }
  }
  details(c,art,false)

 },
 signs(c,t,art){
  details(c,art,true)
  for(const r of rooms)for(const p of r.props){
   if(!plan.dressing.clutter)continue
   const x=p.x+p.w/2,y=p.y+p.h/2
   if(p.role==='table')stamp(c,art[history==='Occupied'?'basket_bread_1':'stain_coffee_1'],x,y,17,14,p.angle,.85)
   if(p.role==='tools')stamp(c,art.tools_1,x,y,17,11,p.angle+.3)
  }
 }
 }
}

// A region composes bounded, existing furnished sites into the streamed terrain.
// Their records use global coordinates and unique stable indexes for inventory and doors.
function makeRegion(plan){
 const world=makeForest(plan),paintTerrain=world.paint
 const sites=plan.sites.map(l=>({...l,world:makeGenerated(l.plan)}))
 const wall=[],props=[],doors=[],roofs=[],loot=[],lights=[],panels=[],fridgeBits=new Map()
 let initialDoors=0,nextCircuit=0
 const rect=(r,l)=>[r[0]+l.x,r[1]+l.y,...r.slice(2)]
 const point=(p,l)=>({...p,x:p.x+l.x,y:p.y+l.y})
 const cp=plan.checkpoint
 // Two lanes remain clear through sandbagged checkpoint.
 const checkpointProps=[
  [cp.x-100,cp.y-108,68,21,'sandbags_3_6',0],
  [cp.x+32,cp.y-108,68,21,'sandbags_3_6',0],
  [cp.x-100,cp.y+87,68,21,'sandbags_3_6',0],
  [cp.x+32,cp.y+87,68,21,'sandbags_3_6',0],
  [cp.x+112,cp.y-155,35,28,'field_crate',0]
 ]
 let diesel,stock=0,siteLitres=0
 for(const l of sites){
  const w=l.world;l.offset=props.length
  const remap=new Map()
  for(const k of new Set(w.lights.map(a=>a[4]))){
   if(nextCircuit===4)nextCircuit++
   remap.set(k,nextCircuit++)
  }
  const mask=old=>old===16?16:1<<remap.get(Math.log2(old))
  for(const a of w.walls)wall.push(rect(a,l))
  for(const a of w.props)props.push(rect(a,l))
  for(const a of w.roofs)roofs.push(rect(a,l))
  for(const [i,d] of w.doors.entries()){
   if(w.initialDoors&(1<<i))initialDoors|=1<<doors.length
   doors.push({...point(d,l),id:l.label+' / '+d.id,name:l.label+' / '+d.name,swing:d.swing&&point(d.swing,l)})
  }
  for(const [kind,x,y,b,h,name,items] of w.loot)loot.push([kind,x+l.x,y+l.y,b,h,l.label+' · '+name,items])
  // Retain one lamp per independent room/circuit; supplementary lamps share
  // the original scene's finite 32-bit damage state and are omitted in V1.
  const seenCircuits=new Set()
  for(const a of w.lights)if(!seenCircuits.has(a[4])){seenCircuits.add(a[4]);lights.push([a[0]+l.x,a[1]+l.y,a[2],a[3],remap.get(a[4])])}
  for(const p of w.panels)if(p.bit===16||remap.has(Math.log2(p.bit)))panels.push({...point(p,l),label:l.label+' / '+p.label,bit:mask(p.bit)})
  for(const [key,bit] of w.fridgeBits){const [x,y]=key.split(',').map(Number);fridgeBits.set((x+l.x)+','+(y+l.y),mask(bit))}
  siteLitres+=w.vehicleStart.siteLitres||0
  if(w.diesel){diesel=point(w.diesel,l);stock=w.vehicleStart.stock}
 }
 if(doors.length>31||lights.length>31||nextCircuit>31)throw Error('Region exceeds field interaction budget')
 const startX=Math.round(plan.width*.49)-400,startY=world.road(startX)
 const crewStarts=Array.from({length:10},(_,i)=>[startX-68+i%5*32,startY-50+Math.floor(i/5)*30])
 const vehicleStart={...world.vehicleStart,x:startX-95,y:startY+38,swift:{...world.vehicleStart.swift,x:startX+140,y:startY+38},stock,siteLitres}
 const points=[...sites.map(l=>({label:l.label,x:l.x+l.plan.width/2,y:l.y+l.plan.height*.4,w:l.plan.width,h:l.plan.height,lot:l})),{label:'Road checkpoint',x:cp.x,y:cp.y,w:300,h:220},{label:'River crossing',x:world.river(plan.height/2),y:plan.height/2,w:190,h:145}]
 let art,canvases=new Map()
 function lotCanvas(l){
  if(canvases.has(l)){const c=canvases.get(l);canvases.delete(l);canvases.set(l,c);return c}
  const c=document.createElement('canvas');c.width=l.plan.width;c.height=l.plan.height
  const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false
  // The existing site renderer uses the original asset catalogue and dressing.
  // The local canvas is bounded to one building plot, never the world dimensions.
  ctx.fillStyle='#414d35';ctx.fillRect(0,0,c.width,c.height)
  let state=l.plan.seed>>>0
  const rand=n=>Math.floor(((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)*n)
  const t=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  const draw=ctx.drawImage.bind(ctx);ctx.drawImage=(image,...args)=>{if(image)draw(image,...args)}
  l.world.paint(ctx,t,art,rand,()=>{},false,()=>false)
  l.world.signs(ctx,t,art)
  // Blend the plot perimeter into surrounding streamed terrain rather than a hard rectangle.
  ctx.globalCompositeOperation='destination-in'
  for(const [x,y,w,h,ex,ey] of [[0,0,48,c.height,48,0],[c.width-48,0,48,c.height,-48,0],[0,0,c.width,48,0,48],[0,c.height-48,c.width,48,0,-48]]){
   const sx=ex<0?x+w:x,sy=ey<0?y+h:y
   const g=ctx.createLinearGradient(sx,sy,sx+ex,sy+ey);g.addColorStop(0,'transparent');g.addColorStop(1,'black')
   ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.restore()
  }
  ctx.globalCompositeOperation='source-over'
  canvases.set(l,c);while(canvases.size>2)canvases.delete(canvases.keys().next().value)
  return c
 }
 return Object.assign(world,{title:'Regional wilderness',layoutKey:world.layoutKey+'-region-v1',walls:wall,props,doors,roofs,loot,lights,panels,fridgeBits,initialDoors,crewStarts,vehicleStart,diesel,points,
  build(w,p){wall.forEach(a=>w(...a));props.forEach(([x,y,b,h,k],i)=>p(x,y,b,h,k+'_site'+i));checkpointProps.forEach(a=>p(...a))},
  fixtureNear(actor){
   for(const l of sites){if(actor.x<l.x||actor.x>l.x+l.plan.width||actor.y<l.y||actor.y>l.y+l.plan.height)continue
    const f=l.world.fixtureNear({...actor,x:actor.x-l.x,y:actor.y-l.y});if(f)return point(f,l)
   }
  },
  furniture(canvas,images){
   art=images
   for(const l of sites){
    const local=Object.create(images);l.world.tractor=this.tractor;l.world.furniture(canvas,local)
    for(const [i,p] of l.world.props.entries()){const k=p[4];images[k+'_site'+(l.offset+i)]=local[k+'_site'+i]}
   }
  },
  paint(ctx,x0,y0,x1,y1,scale){
   paintTerrain(ctx,x0,y0,x1,y1,scale)
   if(world.stats().overview){
    for(const p of points){
     ctx.fillStyle=p.lot?'#9b8f76':'#b2a582'
     ctx.fillRect(p.x-p.w*.32,p.y-p.h*.22,p.w*.64,p.h*.44)
     if(scale>.06||p.label!=='Village trading post'){ctx.save();ctx.font='bold '+Math.max(10,12/scale)+'px monospace';ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#101820';ctx.lineWidth=3/scale;const label=scale<=.06&&p.label==='Village farmhouse'?'Village':p.label;ctx.strokeText(label,p.x,p.y-p.h*.3);ctx.fillStyle='#e6d6b8';ctx.fillText(label,p.x,p.y-p.h*.3);ctx.restore()}
    }
    return
   }
   if(!art)return
   for(const l of sites)if(l.x<x1&&l.y<y1&&l.x+l.plan.width>x0&&l.y+l.plan.height>y0)ctx.drawImage(lotCanvas(l),l.x,l.y)
  }
 })
}

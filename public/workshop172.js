// Scene data shared by the field simulator and the normal / colour map passes.
globalThis.fieldScene172=(()=>{
 const walls=[],props=[],loot=[]
 const wall=(...a)=>walls.push(a)
 const put=(...a)=>props.push(a)
 function store(x,y,w,h,key,name,stock,turn=0,kind='locker'){
  put(x,y,w,h,key,turn)
  loot.push([kind,x,y,w,h,name,stock])
 }
 // Parts store and foreman's office, both entered from the workshop.
 wall(448,80,544,16);wall(448,96,16,216);wall(736,96,16,216);wall(976,96,16,216)
 wall(192,312,360,16);wall(676,312,156,16);wall(888,312,104,16)
 // Two full width openings onto the eastern forecourt. Rear pedestrian exit.
 wall(192,328,16,197);wall(192,587,16,213);wall(208,784,784,16)
 wall(976,328,16,54);wall(976,516,16,77);wall(976,727,16,57)
 wall(208,512,168,12);wall(208,592,168,12)
 // Racks on both sides of the central picking aisle.
 for(let j=0;j<3;j++)store(472+84*j,102,78,32,'storeshelf_metal_old_'+(j+1),
  ['Filter bins','Electrical spares','Drive belts'][j],[{parts:2},{cell:2},{parts:1}][j])
 for(let y of [163,239])put(469,y,32,70,'storeshelf_metal_old_1',1)
 store(692,162,35,36,'box_wood_3','Sealed parts box',{parts:1,flare:1},0,'crate')
 put(687,202,40,43,'pallet_5')
 store(697,267,30,38,'toolbox_1','Bench tools',{parts:1},0,'tools')
 put(520,179,53,47,'pallet_9')
 put(523,227,48,39,'pallet_3')
 put(627,167,52,41,'pallet_5')
 // Dispatch, with a clear swing arc inside the south doorway.
 store(762,102,98,26,'locker_series','Crew lockers',{helmet:1,med:1})
 put(878,102,86,41,'table_office_1');put(901,150,25,24,'office_chair_1')
 put(944,202,25,78,'park_bench_1',1)
 store(761,263,55,35,'box_wood_1','Night shift provisions',{food:2,cell:1},0,'crate')
 put(762,154,29,32,'trash_can_10')
 // Generator cage, two mechanic benches and a low tool trolley per bay.
 put(218,342,105,46,'generator_medium_1')
 put(218,398,24,24,'barrel_top_1');put(244,399,24,24,'barrel_top_2')
 store(215,454,66,45,'shelves_2_2','Lubricants',{parts:1})
 store(350,335,93,28,'locker_series','Mechanic lockers',{cell:1,food:1})
 store(458,336,80,30,'storeshelf_metal_old_2','Socket sets',{parts:1},0,'tools')
 store(696,335,98,31,'storeshelf_metal_old_1','First aid bench',{med:2},0,'tools')
 store(896,337,63,28,'storeshelf_metal_old_3','Burnt cabinet',{})
 store(352,459,31,44,'toolbox_1','Red tool trolley',{parts:2},0,'tools')
 store(351,612,32,45,'toolbox_1','Tyre tools',{parts:1},0,'tools')
 put(218,618,52,46,'pallet_9');put(219,673,47,39,'pallet_5')
 put(215,738,70,38,'generator_medium_1')
 store(315,751,90,26,'locker_series','Overalls',{vest:1})
 store(440,745,92,33,'storeshelf_metal_old_2','Battery rack',{cell:2})
 put(547,750,25,25,'barrel_top_2');put(576,748,26,26,'barrel_top_1')
 put(729,747,83,31,'storeshelf_metal_old_1')
 put(865,738,42,36,'street_water_container_1')
 put(913,737,46,39,'pallet_3')
 // Service lane and overgrown back lot.
 put(1004,335,33,42,'dumpster_opened')
 put(1008,743,26,26,'barrel_top_2');put(1036,747,23,23,'barrel_top_1')
 put(360,162,53,47,'pallet_9');put(396,224,38,55,'dumpster_opened')
 put(97,385,50,43,'pallet_5')
 put(69,667,33,44,'dumpster_opened')
 for(const [x,y] of [[55,88],[108,165],[224,64],[322,87],[69,270],[311,205],[116,760],[50,826],[1042,52],[1217,114],[1222,319],[1211,803],[109,43]]){
  put(x-34,y-34,68,68,'tree_3_1')
 }
 const lights=[[593,290,138,0],[531,143,114,1],[790,150,121,0],[930,269,105,1],[905,127,86,0],[241,425,116,0],[663,177,91,0],[337,483,95,1],
 [485,387,155,0],[791,408,164,1],[495,693,163,1],[814,683,152,0],[314,723,133,0],
 [1006,561,154,0],[1091,178,168,1],[1021,816,137,1],[138,559,135,0],[381,258,118,1]]
 const panels=[[313,410,'Workshop main',16],[516,285,'Stores',1],[958,169,'Office',2],[394,734,'Inspection pits',4],[963,557,'Yard',8]]
 .map(([x,y,label,bit])=>({x,y,label,bit}))
 const doors=[
  {id:'freight',name:'Parts shutter',x:552,y:314,w:124,h:12},
  {id:'dispatch',name:'Office door',lock:true,swing:{x:882,y:264,w:6,h:56},x:832,y:314,w:56,h:12}
 ]
 function paint(c,t,re,r,shade){
  function tile(x,y,w,h,k,count=9){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   for(let j=y;j<y+h;j+=16)for(let i=x;i<x+w;i+=16)c.drawImage(re[k+(1+r(count))],i,j)
   c.restore()
  }
  function stamp(k,x,y,a=0,scale=1,alpha=1){
   const im=re[k]
   c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=alpha
   c.drawImage(im,-im.width*scale/2,-im.height*scale/2,im.width*scale,im.height*scale);c.restore()
  }
  tile(0,0,1280,896,'asphalt_')
  tile(0,0,1060,896,'concrete_',19)
  tile(1056,0,32,896,'sidewalk_1_')
  tile(464,96,272,216,'tile_8_')
  tile(752,96,224,216,'wood_1_')
  tile(208,328,768,456,'concrete_',19)
  t(208,328,768,456,'#1713192f')
  for(let y=0;y<896;y+=60)t(1161,y,2,26,'#d3c39694')
  for(let [x,y,w,h] of [[0,0,350,128],[0,128,176,194],[0,712,178,184],[1184,0,96,896],[0,0,1060,48]]){
   tile(x,y,w,h,'grass_')
   for(let j=0;j<w*h/550;j++)stamp('bush_3_'+(1+r(4)),x+r(w),y+r(h),r(6))
  }
  for(let [x,y] of [[172,370],[182,688],[980,816],[371,128],[81,484],[1192,322],[986,67],[77,686],[142,139],[1222,710]]){
   for(let n=0;n<12;n++)stamp('bush_1_'+(1+r(2)),x+r(58)-29,y+r(37)-19,r(6),.44+r(48)/100)
  }
  for(let y of [449,660]){
   // Worn bay paint, wheel paths, ramps and floor drains, all below actors.
   for(let k of [-1,1]){
    t(409,y+k*77,533,3,'#cda85bba')
    t(409,y+(k>0?50:-77),3,29,'#cda85bba')
    for(let j=0;j<24;j++)stamp('decal_tire_'+(1+r(4)),466+j*26,y+k*32+r(6),Math.PI/2,.95,.58)
    for(let j=0;j<165;j++)t(409+r(532),y+k*77+r(3),1+r(5),1,'#322933a6')
   }
   for(let x=961;x<1000;x+=12)for(let d of [-1,1])t(x,y+d*64,7,4,'#d9ae60bd')
   for(let j=-1;j<=1;j++)stamp('drainage_center_48x8_1',1009,y+47*j,Math.PI/2)
   stamp('stain_petrol',551,y+6)
   stamp('car_lift_1',558,y,0,1.45)
   for(let j=0;j<12;j++)stamp('stain_misc_'+(j%2?1:5),422+r(478),y+r(138)-69,r(7),.8,.43)
  }
  for(const [x,y] of [[389,270],[1058,773]])stamp('tire_'+(1+r(2)),x,y,r(6))
  for(const [x,y] of [[337,644],[431,417],[674,720],[385,483],[577,227]]){
   for(let j=0;j<5;j++)stamp('tools_1',x+r(23),y+r(16),r(6),1.18)
  }
  stamp('pallet_jack_1',654,229,.58)
  stamp('pallet_jack_1',303,478,-.8)
  stamp('toolbox_small_1',449,403,.28)
  stamp('chair_fell',818,201,.72)
  stamp('stain_coffee_1',868,170)
  stamp('fire_hydrant_1',1063,290)
  for(const [x,y] of [[1099,478],[1070,615],[94,597]])stamp('manhole_1',x,y)
  for(const [x,y] of [[986,458],[1106,706],[827,614],[316,155],[148,423],[545,828],[409,562]]){
   stamp('decals_puddle_4',x,y,.23,1.6,.64);stamp('decals_puddle_6',x+26,y+10,.41,1.5,.42)
  }
  for(let [x,y] of [[786,232],[957,383],[421,257],[928,747],[226,610],[171,502]]){
   for(let j=0;j<8;j++)stamp('broken_glass_'+[1,2,4][r(3)],x+r(32)-16,y+r(32)-16,r(7),1,.8)
  }
  for(let [x,y] of [[99,616],[363,229],[133,376],[1019,329],[749,741],[222,495],[1030,818]]){
   stamp('dirt_dump_1',x,y);stamp('dirt_dump_2',x+14,y+5)
  }
  for(let i=0;i<116;i++)stamp('decal_crack_'+(1+r(12)),r(1280),r(896))
  for(let [x,y] of [[607,286],[816,176],[934,254],[288,442],[711,559],[114,384],[989,292],[405,834],[1051,358]]){
   for(let j=0;j<7;j++)stamp('paper_'+[1,3,5][r(3)],x+r(70)-35,y+r(44)-22,r(7),.9,.7)
  }
  for(let i=0;i<400;i++)shade(r(1280),r(896),12+r(70),i%4?'#100e2440':'#9e895f21')
  t(0,0,1280,896,'#15172724')
 }
 function signs(c,t,re){
  for(const [x,y] of [[478,344],[734,347],[461,756],[772,759]]){
   c.drawImage(re.toolbox_small_1,x,y)
   for(let j=0;j<3;j++)c.drawImage(re.tools_1,x+29+j*7,y+j%2*3)
  }
  c.save();c.font='bold 32px monospace';c.fillStyle='#ead3a675'
  c.fillText('01',862,460);c.fillText('02',862,671)
  c.restore()
 }
 return {title:'LAST SERVICE',layoutKey:'service-layout-172',notice:'SERVICE LOG<br>Collect the spares. Meet the merchant at the north weighbridge before noon.',doors,lights,panels,loot,props,walls,
 build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))},paint,signs}
})()

;// Local coordinates point forward along +X. Origin is the frame midpoint.
globalThis.fieldScene172.tractor=(()=>{
 const pump={x:560,y:752}, sides=[-1,1], wheels=[43,-26,-51].flatMap(x=>sides.map(s=>[x,29*s]))
 const scale=1.125
 const transform=(v,x,y)=>({x:v.x+x*Math.cos(v.a)-y*Math.sin(v.a),y:v.y+x*Math.sin(v.a)+y*Math.cos(v.a)})
 const point=(v,x,y)=>transform(v,x*scale,y*scale)
 const local=(v,p)=>transform({x:0,y:0,a:-v.a},p.x-v.x,p.y-v.y)
 const dist=(p,t)=>Math.hypot(p.x-t.x,p.y-t.y)
 const cabInside=(v,p,r=9)=>{const q=local(v,p);return Math.abs(q.x)<65*scale+r&&Math.abs(q.y)<34*scale+r}
 // Hitch is just aft of the bumper. The axle group follows the drawbar.
 const hitch=v=>point(v,-68,0)
 const eye=t=>transform(t,200,0)
 const tanker=(v,a)=>({...transform({...hitch(v),a},-200,0),a,kind:"tanker",attached:true})
 function onDeck(t,p,r){
  const q=local(t,p)
  return Math.abs(q.x)<160+r&&Math.abs(q.y)<40+r
 }
 function outsideLevel(t,p){
  const q=local(t,p)
  return Math.abs(q.y)>23||q.x>138||q.x<(p.deck===1?-98:-139)
 }
 const inside=(v,p,r=9)=>p.deck&&v.trailer?outsideLevel(v.trailer,p):cabInside(v,p,r)||!!(v.trailer&&onDeck(v.trailer,p,r))
 function overlaps(t,w,h,b,W,H){
  for(const a of [t.a,b.a]){
   const q=local({...t,a},b)
   const c=Math.abs(Math.cos(t.a-b.a)),s=Math.abs(Math.sin(t.a-b.a))
   if(a===t.a){
    if(Math.abs(q.x)>=w+c*W+s*H||Math.abs(q.y)>=h+s*W+c*H)return false
   }else if(Math.abs(q.x)>=W+c*w+s*h||Math.abs(q.y)>=H+s*w+c*h)return false
  }
  return true
 }
 function obstructed(t,blocks,people){
  const c=Math.abs(Math.cos(t.a)),s=Math.abs(Math.sin(t.a))
  return Math.abs(t.x-640)+160*c+40*s>620||Math.abs(t.y-448)+160*s+40*c>428||
   blocks.some(([x,y,w,h])=>overlaps(t,160,40,{x:x+w/2,y:y+h/2,a:0},w/2,h/2))||
   people.some(p=>onDeck(t,p,11))
 }
 const seated=(v,id)=>v?.seats.includes(id)
 const held=(v,id)=>v?.hose===id||v?.loose.some(t=>t.by===id)
 function create(saved){
  // Upgrade the short flatbed in older workshop saves.
  let base={x:870,y:449,a:0,...saved}
  if(base.trailer?.kind!=='tanker'){
   if(base.x===760&&base.y===449&&base.a===0)base.x=870
   let t=tanker(base,base.a)
   const solids=[...fieldScene172.walls,...fieldScene172.props]
   if(base.trailer?.attached===false||obstructed(t,solids,[])){
    for(const y of [449,655]){
     const park={...tanker({x:870,y,a:0},0),attached:false}
     if(!overlaps(base,74,39,park,160,40)){t=park;break}
    }
   }
   base.trailer=t
  }
  return {doors:[false,false],hood:false,engine:3,glass:true,lights:false,
   lamps:[true,true],tyres:wheels.map(()=>2),fuel:9,stock:140,
   loose:[[310,672],[315,698],[287,680],[285,711],[393,530],[641,748]].map(([x,y],i)=>({x,y,hp:2,id:i})),
   serial:6,...base,seats:[null,null],hose:null,running:false,steer:0}
 }
 function save(v){return {...v,loose:v.loose.map(({by,...t})=>t),hose:null,seats:[null,null],running:false}}
 function beams(v){return v?.lights?sides.flatMap((s,i)=>v.lamps[i]?[{...point(v,67,s*22),a:v.a+s*.05,light:true}]:[]):[]}
 function options(v,p){
  const out=[],seat=v.seats.indexOf(p.id),hand=v.loose.find(t=>t.by===p.id)
  const add=(key,obj,name,label)=>out.push({key,obj,name,label})
  const tankBody=v.trailer
  if(tankBody&&seat<0&&!hand&&v.hose!==p.id){
   const rear=transform(tankBody,-160,0),hatch=transform(tankBody,-68,0)
   if(p.deck){
    if(dist(p,hatch)<29)add(p.deck===1?'roof':'enter',hatch,'Access hatch',p.deck===1?'Climb to roof':'Enter tanker')
    if(p.deck===2&&dist(p,rear)<39&&(!v.running||!tankBody.attached))add('ground',rear,'Rear ladder','Climb down')
    return out
   }
   if((!v.running||!tankBody.attached)&&dist(p,rear)<38)add('climb',rear,'Rear ladder','Climb onto tanker')
  }
  const cab={...point(v,0,0),w:0,h:0},cap=point(v,-3,32),tank='Diesel · '+Math.floor(v.fuel)+'/90 L'
  const door=(i,pos)=>add('door'+i,pos,i?'Passenger':'Driver',v.doors[i]?'Close door':'Open door')
  if(seat>=0){
   if(!v.running&&v.doors[seat])door(seat,cab)
   if(!seat&&!v.doors[seat]){
    const fail=!v.engine?'Engine damaged':v.hood?'Close hood':v.hose==='plug'?'Disconnect hose':!v.fuel?'Tank empty':v.tyres.some(h=>!h)?'Check tyres':v.doors.some(Boolean)?'Close doors':''
    if(!fail||v.running)add('start',cab,tank,v.running?'Stop engine · WASD drive':'Start engine')
    else add('status',cab,tank,fail)
    add('lights',cab,'Headlights',v.lights?'Lights off':'Lights on')
   }
   if(!v.running){
    if(!v.doors[seat])door(seat,cab)
    if(v.doors[seat])add('exit',cab,'Cab','Step out')
   }
   return out
  }
  if(v.hose===p.id){
   if(dist(p,cap)<35)add('plug',cap,tank,'Connect nozzle')
   add('return',p,'Fuel hose','Return nozzle')
   return out
  }
  if(!v.running){
   const t=v.trailer
   if(t&&!hand&&dist(p,eye(t))<52){
    if(t.attached)add('detach',eye(t),'Tanker','Unhitch trailer')
    else if(dist(eye(t),hitch(v))<13&&Math.cos(t.a-v.a)>.65)add('attach',eye(t),'Tanker','Hitch trailer')
    else add('align',eye(t),'Tanker','Back truck up to coupling')
   }
   sides.forEach((s,i)=>{
    const pos=point(v,21,s*32)
    if(!hand&&dist(p,pos)<27){
     if(v.doors[i]&&v.seats[i]==null)add('sit'+i,pos,i?'Passenger':'Driver','Sit down')
     door(i,pos)
    }
   })
   wheels.map(([x,y],i)=>[i,point(v,x,y)]).sort((a,b)=>dist(p,a[1])-dist(p,b[1])).forEach(([i,pos])=>{
    if(dist(p,pos)>28)return
    const h=v.tyres[i],name=['Front','Drive','Rear'][i>>1]+(i%2?' R':' L')
    if(hand&&h==null)add('fit'+i,pos,name,'Fit tyre · '+hand.hp+'/2')
    if(!hand&&h!=null){
     if(h<2)add('patch'+i,pos,name,'Repair tyre · 1 part')
     add('remove'+i,pos,name,'Remove tyre · '+h+'/2')
    }
   })
   if(!hand){
    const nose=point(v,58,0)
    if(dist(p,nose)<48){
     if(v.hood&&v.engine<3)add('repair',nose,'Engine '+v.engine+'/3','Service · 1 part')
     add('hood',nose,'Engine '+v.engine+'/3',v.hood?'Close hood':'Open hood')
    }
    if(!v.glass&&dist(p,point(v,36,0))<58)add('glass',cab,'Windscreen','Replace · 1 part')
    sides.forEach((s,i)=>{
     const pos=point(v,60,22*s)
     if(!v.lamps[i]&&dist(p,pos)<32)add('lamp'+i,pos,'Headlight','Repair · 1 part')
    })
    if(dist(p,cap)<35)add('cap',cap,tank,v.hose==='plug'?'Disconnect hose':'Check filler')
   }
  }
  if(hand)add('drop',p,'Tyre '+hand.hp+'/2','Put down')
  else{
   if(v.hose==null&&dist(p,pump)<45)add('hose',pump,'Diesel · '+Math.ceil(v.stock)+' L','Take hose')
   for(const t of v.loose)if(t.by==null&&dist(p,t)<24)add('take'+t.id,t,'Tyre '+t.hp+'/2','Pick up')
  }
  return out
 }
 function sync(v,ps){
  v.seats.forEach((id,i)=>{
   const p=ps.find(t=>t.id===id)
   if(p)Object.assign(p,point(v,19,sides[i]*14),{vx:0,vy:0,a:v.a})
  })
  for(const t of v.loose)if(t.by!=null){
   const p=ps.find(a=>a.id===t.by)
   if(p){t.x=p.x;t.y=p.y}
  }
 }
 function release(v,p){
  const i=v.seats.indexOf(p.id)
  if(i>=0){v.seats[i]=null;v.running=false}
  if(v.hose===p.id)v.hose=null
  for(const t of v.loose)if(t.by===p.id)delete t.by
 }
 function use(v,p,key,ps,clear,blocks=[]){
  const row=options(v,p).find(o=>o.key===key)
  if(!row)return 'Out of reach'
  const i=Number(key.at(-1)),t=v.loose.find(t=>t.by===p.id)
  if(/^(patch|repair|glass|lamp)/.test(key)){
   if(!p.bag.parts)return 'Need spare parts'
   if(!--p.bag.parts)delete p.bag.parts
  }
  switch(key.replace(/\d+$/,'')){
   case 'climb':case 'enter':case 'roof':case 'ground':{
    const deck={climb:2,enter:1,roof:2,ground:0}[key]
    const dest=transform(v.trailer,key==='ground'?-179:key==='climb'?-133:-68,0)
    if(!deck&&!clear(dest.x,dest.y))return 'Ladder exit blocked'
    if(ps.some(a=>a!==p&&(a.deck||0)===deck&&dist(a,dest)<18))return 'Ladder occupied'
    Object.assign(p,dest,{deck,vx:0,vy:0,watch:null,push:null,aimed:false,prone:false})
    break
   }
   case 'detach':v.trailer.attached=false;break
   case 'align':return row.label
   case 'attach':{
    const t=tanker(v,v.trailer.a)
    if(obstructed(t,blocks,ps.filter(a=>!a.deck&&!seated(v,a.id))))return 'Trailer blocked'
    carry(v.trailer,t,ps);v.trailer=t;break
   }
   case 'door':v.doors[i]=!v.doors[i];break
   case 'sit':v.seats[i]=p.id;p.crouch=p.prone=false;p.search=-1;break
   case 'exit':{
    const q=point(v,21,sides[v.seats.indexOf(p.id)]*47)
    if(!clear(q.x,q.y)||ps.some(a=>a!==p&&dist(a,q)<19))return 'Exit blocked'
    release(v,p);Object.assign(p,q);break
   }
   case 'start':
    if(!v.running&&v.doors.some(Boolean))return 'Close both doors'
    v.running=!v.running;break
   case 'lights':v.lights=!v.lights;break
   case 'hood':v.hood=!v.hood;break
   case 'repair':v.engine=3;break
   case 'glass':v.glass=true;break
   case 'lamp':v.lamps[i]=true;break
   case 'remove':v.loose.push({id:v.serial++,by:p.id,hp:v.tyres[i],x:p.x,y:p.y});v.tyres[i]=null;break
   case 'patch':v.tyres[i]=2;break
   case 'fit':v.tyres[i]=t.hp;v.loose.splice(v.loose.indexOf(t),1);break
   case 'drop':delete t.by;break
   case 'take':v.loose.find(a=>'take'+a.id===key).by=p.id;break
   case 'hose':v.hose=p.id;break
   case 'return':v.hose=null;break
   case 'plug':if(dist(pump,point(v,-3,32))>420)return 'Hose too short';v.hose='plug';break
   case 'cap':if(v.hose==='plug')v.hose=p.id;else return 'Bring hose from south drums'
  }
  sync(v,ps)
  return row.label
 }
 function carry(t,next,ps){
  for(const p of ps)if(p.deck){
   const q=local(t,p)
   Object.assign(p,transform(next,q.x,q.y))
  }
 }
 function drive(v,p,u,ps,blocks,turn){
  if(!v.running||v.seats[0]!==p.id||turn>=0&&p.left<=0)return 0
  v.steer=u[0]
  if(!u[1])return 0
  const d=-u[1]*(u[1]<0?90:48)/120,a=v.a+u[0]*d/104
  const next={...transform(v,d,0),a}
  // Separating axes of the rotating frame and each fixed obstacle.
  const c=Math.cos(a),s=Math.sin(a),C=Math.abs(c),S=Math.abs(s)
  const X=65*scale*C+34*scale*S,Y=65*scale*S+34*scale*C
  if(next.x<X+20||next.y<Y+20||next.x>1260-X||next.y>876-Y||
    blocks.some(([x,y,w,h])=>{
     const dx=x+w/2-next.x,dy=y+h/2-next.y
     return Math.abs(dx)<X+w/2&&Math.abs(dy)<Y+h/2&&Math.abs(dx*c+dy*s)<65*scale+C*w/2+S*h/2&&Math.abs(dy*c-dx*s)<34*scale+S*w/2+C*h/2
    })||ps.some(t=>!seated(v,t.id)&&inside(next,t,11)))return 0
  const t=v.trailer
  if(t?.attached){
   const pin=hitch(next),axle=transform(t,-97,0),angle=Math.atan2(pin.y-axle.y,pin.x-axle.x)
   if(Math.cos(angle-a)<.63)return 0
   next.trailer=tanker(next,angle)
   if(obstructed(next.trailer,blocks,ps.filter(t=>!t.deck&&!seated(v,t.id))))return 0
   carry(t,next.trailer,ps)
  }else if(t&&overlaps(next,65*scale,34*scale,t,160,40))return 0
  Object.assign(v,next);sync(v,ps)
  v.fuel=Math.max(0,v.fuel-Math.abs(d)/1200)
  if(!v.fuel)v.running=false
  if(turn>=0)p.left=Math.max(0,p.left-Math.abs(d))
  return Math.abs(d)
 }
 function hit(v,p,len,aim,target){
  const q=local(v,p),a=p.a-v.a,c=Math.cos(a),s=Math.sin(a)
  // A shot into an occupied cab meets the windscreen from the front.
  if(target&&seated(v,target.id)){
   const front=q.x>35*scale&&Math.abs(q.y)<q.x
   if(front&&v.glass){v.glass=false;return {len:Math.max(0,(37*scale-q.x)/c),label:'GLASS BROKEN'}}
   if(front||v.doors[q.y<0?0:1])return
  }
  const parts=[]
  function box(x,y,w,h,key){
   x*=scale;y*=scale;w*=scale;h*=scale
   const X=[(x-w-q.x)/(c||1e-9),(x+w-q.x)/(c||1e-9)],Y=[(y-h-q.y)/(s||1e-9),(y+h-q.y)/(s||1e-9)]
   const d=Math.max(Math.min(...X),Math.min(...Y),0),end=Math.min(Math.max(...X),Math.max(...Y))
   if(d<=end&&d<=len)parts.push({d,end,key})
  }
  wheels.forEach(([x,y],i)=>{if(v.tyres[i])box(x,y,11,6,'tyre'+i)})
  sides.forEach((s,i)=>{if(v.lamps[i])box(61,22*s,5,6,'lamp'+i)})
  if(v.glass)box(37,0,6,25,'glass')
  box(53,0,11,21,'engine')
  box(16,0,15,27,'cab');box(-30,0,30,17,'frame')
  parts.sort((a,b)=>a.d-b.d)
  // An aimed hit on the glass or a lamp clears the low bonnet.
  const part=parts.find(b=>b.key!=='cab'&&b.key!=='frame'&&aim>=b.d&&aim<=b.end&&aim<=len&&b.d-parts[0].d<34)||parts[0]
  if(!part)return
  const {key,d}=part,i=Number(key.at(-1))
  let label='STEEL'
  if(key.startsWith('tyre')){label=--v.tyres[i]?'TYRE HIT':'FLAT TYRE';if(!v.tyres[i])v.running=false}
  if(key.startsWith('lamp')){v.lamps[i]=false;label='LIGHT OUT'}
  if(key==='glass'){v.glass=false;label='GLASS BROKEN'}
  if(key==='engine'&&v.engine){label=--v.engine?'ENGINE HIT':'ENGINE OUT';if(!v.engine)v.running=false}
  return {len:d,label}
 }
 return {local,transform,scale,create,save,point,inside,seated,held,options,sync,release,use,drive,hit,beams,wheels,pump}
})()

;if(typeof Image!=='undefined'){
 const art173=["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"].map(src=>{const im=new Image();im.src='data:image/png;base64,'+src;return im})
 const rig=fieldScene172.tractor
 rig.ready=()=>art173.every(a=>a.naturalWidth)
 const poses=[[2,3,3,3,3,3,4,2,2,2,4,5,6],[7,8,9,9,9,10,11,12,12,10,13,7,14],[15,16,17,17,17,18,19,20,20,21,17,15,22],[23,23,23,23,23,23,24,25,25,26,23,23,27],[28,29,30,30,31,32,33,33,33,33,34,28,35]]
 let tail
 rig.carryArt=(c,id,hose,flat,shadow)=>{
  const arm=art173[poses[id%5][12]]
  c.drawImage(arm,22,16,20,24)
  if(hose){
   c.fillStyle='#13151a';c.fillRect(37,18,5,11);c.fillRect(35,15,7,8)
   c.fillStyle='#ae5728';c.fillRect(36,15,5,7)
   c.fillStyle='#e5b86d';c.fillRect(37,12,3,5);c.fillRect(38,21,2,5)
   c.fillStyle='#9dabb2';c.fillRect(35,10,4,3);c.fillRect(32,10,4,2)
  }else{
   c.drawImage(art173[1],22,10,20,18)
   if(flat){c.fillStyle='#be532b';c.fillRect(29,11,5,2)}
   for(const x of [21,39]){
    c.fillStyle='#302921';c.fillRect(x,18,4,6)
    c.fillStyle='#aa8158';c.fillRect(x,18,3,3)
   }
  }
  if(shadow){c.globalCompositeOperation='source-in';c.fillStyle='#05081599';c.fillRect(0,0,64,64)}
 }
 rig.paint=function(c,v,time,players,hover,deck=0){
  if(!v)return
  c.save();c.imageSmoothingEnabled=false
  const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const line=(pts,w,col)=>{c.beginPath();for(const p of pts)c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  const disc=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()}
  const steel='#596168',edge='#898984',black='#13151a',rust='#835440',brass='#d0a469'
  const tex=(i,x,y,w,h)=>{const a=art173[i];if(a.naturalWidth)c.drawImage(a,x,y,w,h)}
  // South drum manifold, reel and flexible line.
  r(546,742,56,6,black);r(547,742,54,2,edge);r(553,740,14,12,black)
  for(let i=0;i<3;i++)r(555+i*4,741,2,9,brass)
  disc(585,757,8,black);disc(585,757,6,rust);disc(585,757,3,brass)
  const carrier=players.find(t=>t.id===v.hose)
  const nozzle=v.hose==='plug'?rig.point(v,-3,32):carrier&&{
   x:carrier.x+12*Math.cos(carrier.a)-9*Math.sin(carrier.a),
   y:carrier.y+12*Math.sin(carrier.a)+9*Math.cos(carrier.a)}
  if(nozzle){
   // Sample the line from the reel, letting slack trail behind the carrier.
   const dx=nozzle.x-560,dy=nozzle.y-729,len=Math.hypot(dx,dy)||1
   const slack=Math.min(23,len*.24,Math.max(0,420-len)*.27)
   const path=[[560,748]]
   if(!tail||time-tail.time>500)tail={...nozzle,time}
   const follow=1-Math.exp(-(time-tail.time)/145)
   tail.x+=(nozzle.x-tail.x)*follow;tail.y+=(nozzle.y-tail.y)*follow;tail.time=time
   for(let i=0;i<=32;i++){
    const t=i/32,bend=slack*Math.sin(t*5.4)*Math.sin(Math.PI*t),lag=4*t*t*(1-t)
    path.push([Math.round(560+dx*t-dy/len*bend+lag*(tail.x-nozzle.x)),Math.round(729+dy*t+dx/len*bend+lag*(tail.y-nozzle.y))])
   }
   c.lineJoin='round';line(path,6,'#0c0d11');line(path,3,'#994d27');line(path,1,'#e39e51')
   for(let i=3;i<32;i+=4)r(path[i][0]-1,path[i][1]-1,3,3,'#553321')
   if(!carrier){r(nozzle.x-4,nozzle.y-3,9,6,black);r(nozzle.x-3,nozzle.y-2,6,4,brass)}
  }else{tail=null;r(554,734,6,10,black);r(556,734,3,8,brass)}
  for(const t of v.loose){
   if(t.by!=null)continue
   const x=Math.round(t.x),y=Math.round(t.y)
   if(t===hover){disc(x,y,14,'#efc37e');disc(x,y,12,black)}
   tex(1,x-12,y-11,24,22)
   if(!t.hp)line([[x-6,y-6],[x+6,y+6]],2,'#ba5135')
  }
  if(v.trailer){
   const t=v.trailer
   c.save();c.translate(Math.round(t.x),Math.round(t.y));c.rotate(t.a)
   const dark='#252b30',rim='#aba58c',red='#953e30'
   r(-158,-30,323,71,'#09091088')
   r(-159,-28,322,56,black)
   for(const side of [-1,1]){
    line([[144,side*24],[196,0]],9,black)
    line([[144,side*24],[196,0]],5,steel)
    line([[144,side*24],[196,0]],1,edge)
    for(const x of [-124,-97,-70]){
     const y=side*33
     r(x-12,y-7,24,14,black)
     for(let k=-10;k<=10;k+=3)r(x+k,y-6,2,12,'#363638')
    }
    r(-140,side*34-3,86,7,dark);r(-139,side*34-2,84,2,edge)
    r(-161,side*25-5,5,10,black);r(-160,side*25-3,3,6,'#ef6246')
   }
   disc(200,0,6,black);disc(200,0,4,edge);disc(200,0,2,t.attached?brass:black)
   // Rounded steel end caps and bands, shaded across the cylinder.
   for(let y=-35;y<=35;y++){
    const z=Math.sqrt(1-(y/35)**2),w=136+Math.round(21*z)
    const b=Math.round(48+95*z-23*y/35+27*Math.exp(-((y+12)**2)/36))
    r(-w,y,2*w,1,'rgb('+b+','+(b+2)+','+(b-6)+')')
    r(-w,y,2,1,dark);r(w-2,y,2,1,dark)
    for(const x of [-110,-38,39,111]){
     r(x-2,y,5,1,'#20273170');r(x-1,y,1,1,'#f5e6bf75')
    }
   }
   for(let k=0;k<260;k++){
    const x=(k*73)%276-138,y=(k*k*17+k*13)%63-31
    r(x,y,1+k%5,1,k%3?'#30262338':'#ece4cb44')
   }
   if(deck===1){
    // Rear reservoir stays closed. The dry compartment has recessed floor plates.
    r(-111,-30,251,60,black);r(-107,-28,244,56,'#41474a')
    for(let x=-105;x<135;x+=30){
     r(x,-24,29,48,'#756e60');r(x,-23,29,1,rim)
     for(let y=-20;y<=20;y+=5)r(x,y,29,1,'#575347')
     for(const y of [-21,20])for(const dx of [2,25])r(x+dx,y,2,2,dark)
    }
    for(const side of [-1,1]){
     r(-106,side*27-2,241,4,steel);r(-106,side*27-1,241,1,rim)
     for(let x=-102;x<135;x+=30)r(x,side*27-3,3,6,dark)
    }
    r(-113,-30,7,60,dark);r(-110,-29,2,58,rim)
    for(let y=-26;y<26;y+=7)r(-112,y,4,3,brass)
   }else{
    for(const side of [-1,1]){
     r(-138,side*29-2,276,4,dark);r(-138,side*29-2,276,1,rim)
     for(let x=-136;x<=136;x+=34){
      r(x-2,side*29-3,5,6,black);r(x-1,side*29-2,3,3,edge)
     }
    }
    for(let x=-135;x<135;x+=5)r(x,-6,2,12,'#24303538')
   }
   // Reservoir identification stripe and water drop stencil.
   r(-124,-31,5,62,'#31596caa')
   for(let y=-7;y<=5;y++){const w=y<0?Math.floor((y+8)*.7):Math.round(Math.sqrt(25-y*y));r(-135-w,y,2*w+1,1,'#d7e2ce')}
   disc(-68,0,16,dark);disc(-68,0,14,rim);disc(-68,0,12,black)
   for(const x of [-68,-155]){
    for(const side of [-1,1]){
     r(x+side*8-2,-12,4,24,black);r(x+side*8-1,-11,2,22,brass)
    }
    for(let y=-9;y<=9;y+=6){
     r(x-7,y,15,3,dark);r(x-7,y,15,1,rim)
    }
   }
   c.restore()
  }
  c.translate(Math.round(v.x),Math.round(v.y));c.rotate(v.a);c.scale(rig.scale,rig.scale)
  r(-64,-25,130,56,'#06080c99')
  r(-62,-18,70,36,black);r(-60,-15,60,30,'#272932')
  for(let x=-59;x<0;x+=4)r(x,-12,1,24,'#34373a')
  r(2,-26,59,52,black);r(-14,-26,17,52,black)
  for(const s of [-1,1]){
   r(-64,s*13-4,116,8,black);r(-63,s*13-3,108,4,steel);r(-63,s*13-3,102,1,edge)
   for(let x=-62;x<0;x+=6)r(x,s*13,2,1,rust)
  }
  for(const x of [-51,-26,43]){
   r(x-4,-29,8,58,black);r(x-3,-28,3,56,steel)
   disc(x,0,8,black);disc(x,0,6,steel)
  }
  for(const s of [-1,1]){
   r(-14,s*24-6,19,12,black);r(-13,s*24-5,17,10,steel)
   r(-13,s*24-3,17,3,edge)
   for(const x of [-11,0])r(x,s*24-5,2,10,'#332e29')
  }
  disc(-3,30,4,black);disc(-3,30,2,brass)
  for(const [i,[x,y]] of rig.wheels.entries()){
   c.save();c.translate(x,y)
   if(i<2)c.rotate(v.steer*.35)
   if(v.tyres[i]!=null){
    r(-11,-6,22,12,'#090b10');r(-10,-5,20,10,v.tyres[i]?'#33363a':'#562c23')
    for(let j=-9;j<10;j+=3){r(j,-5,1,10,black);r(j+1,-4,1,2,steel);r(j+1,2,1,2,steel)}
    r(-10,0,20,1,black)
   }else{r(-4,-2,8,4,rust);r(-2,-2,4,3,brass)}
   c.restore()
  }
  // Fifth wheel and open coupling slot.
  disc(-38,0,16,black);disc(-38,0,14,steel);disc(-38,0,11,'#393a3c')
  disc(-38,0,5,black);line([[-54,0],[-37,0]],6,black)
  for(const s of [-1,1]){r(-47,s*8,9,1,edge);r(-30,s*6,2,2,brass)}
  c.rotate(-Math.PI/2)
  const cab=art173[0]
  if(cab.naturalWidth)c.drawImage(cab,0,0,65,54,-33,3,66,62)
  // Lift the roof whenever a door is open or a seat occupied.
  if(v.seats.some(x=>x!=null)||v.doors.some(Boolean)){
   r(-24,5,48,27,black);r(-22,6,44,24,'#51463b');r(-4,6,8,25,'#24252a')
   for(let i=0;i<2;i++){
    const x=i?-14:14
    r(x-8,7,16,18,black);r(x-7,9,14,14,'#76604a');r(x-6,8,12,4,'#aa885d')
    for(let j=0;j<3;j++)r(x-6,14+j*3,12,1,'#493e33')
    if(v.seats[i]!=null){
     const actor=art173[poses[v.seats[i]%5][Math.floor(time/130)%12]]
     if(actor.naturalWidth){c.save();c.translate(x,18);c.rotate(Math.PI);c.drawImage(actor,-12,-12,24,25);c.restore()}
    }
    if(v.doors[i]){
     c.save();c.translate(i?-25:25,30);c.rotate(i?-1.12:1.12)
     r(-3,-24,6,25,black);r(-2,-23,4,23,'#9eaaa3');r(-1,-21,2,16,'#23434a');c.restore()
    }
   }
   disc(14,27,6,black);disc(14,27,4,steel)
   line([[10,27-v.steer*3],[18,27+v.steer*3]],2,black)
  }
  if(!v.glass){
   r(-22,32,44,10,black)
   for(let x=-21;x<=20;x+=5)r(x,32,2,1+Math.abs(x%4),'#7db2ac')
  }
  if(v.hood){
   r(-20,43,40,17,black)
   for(let j=0;j<6;j++){r(-10+j*4,45,3,12,steel);r(-10+j*4,46,3,2,edge)}
   r(-18,46,6,10,rust);r(15,46,4,9,brass);r(-21,42,42,2,'#d2c6ab')
   line([[-15,49],[-12,52],[13,52],[17,48]],2,'#30241e')
  }
  for(let i=0;i<2;i++){
   const x=i?-22:22
   r(x-4,59,8,4,black)
   if(v.lamps[i])r(x-3,59,6,3,v.lights?'#fff3bf':'#91775a')
   if(v.running)r(i?18:-21,-63,4,2,'#d34e36')
  }
  c.restore()
 }
}

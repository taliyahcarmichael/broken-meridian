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
 const point=(v,x,y)=>({x:v.x+x*Math.cos(v.a)-y*Math.sin(v.a),y:v.y+x*Math.sin(v.a)+y*Math.cos(v.a)})
 const local=(v,p)=>point({x:0,y:0,a:-v.a},p.x-v.x,p.y-v.y)
 const dist=(p,t)=>Math.hypot(p.x-t.x,p.y-t.y)
 const inside=(v,p,r=9)=>{const q=local(v,p);return Math.abs(q.x)<65+r&&Math.abs(q.y)<34+r}
 const seated=(v,id)=>v?.seats.includes(id)
 const held=(v,id)=>v?.hose===id||v?.loose.some(t=>t.by===id)
 function create(saved){
  return {x:760,y:449,a:0,doors:[false,false],hood:false,engine:3,glass:true,lights:false,
   lamps:[true,true],tyres:wheels.map(()=>2),fuel:9,stock:140,
   loose:[[310,672],[315,698],[287,680],[285,711],[389,473],[641,748]].map(([x,y],i)=>({x,y,hp:2,id:i})),
   serial:6,...saved,seats:[null,null],hose:null,running:false,steer:0}
 }
 function save(v){return {...v,loose:v.loose.map(({by,...t})=>t),hose:null,seats:[null,null],running:false}}
 function beams(v){return v?.lights?sides.flatMap((s,i)=>v.lamps[i]?[{...point(v,67,s*22),a:v.a+s*.05,light:true}]:[]):[]}
 function options(v,p){
  const out=[],seat=v.seats.indexOf(p.id),hand=v.loose.find(t=>t.by===p.id)
  const add=(key,obj,name,label)=>out.push({key,obj,name,label})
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
    if(!v.glass&&dist(p,point(v,36,0))<52)add('glass',cab,'Windscreen','Replace · 1 part')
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
 function use(v,p,key,ps,clear){
  const row=options(v,p).find(o=>o.key===key)
  if(!row)return 'Out of reach'
  const i=Number(key.at(-1)),t=v.loose.find(t=>t.by===p.id)
  if(/^(patch|repair|glass|lamp)/.test(key)){
   if(!p.bag.parts)return 'Need spare parts'
   if(!--p.bag.parts)delete p.bag.parts
  }
  switch(key.replace(/\d+$/,'')){
   case 'door':v.doors[i]=!v.doors[i];break
   case 'sit':v.seats[i]=p.id;p.crouch=p.prone=false;p.search=-1;break
   case 'exit':{
    const q=point(v,21,sides[v.seats.indexOf(p.id)]*49)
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
 function drive(v,p,u,ps,blocks,turn){
  if(!v.running||v.seats[0]!==p.id||turn>=0&&p.left<=0)return 0
  v.steer=u[0]
  if(!u[1])return 0
  const d=-u[1]*(u[1]<0?90:48)/120,a=v.a+u[0]*d/104
  const next={...point(v,d,0),a}
  // Separating axes of the rotating frame and each fixed obstacle.
  const c=Math.cos(a),s=Math.sin(a),C=Math.abs(c),S=Math.abs(s)
  const X=65*C+34*S,Y=65*S+34*C
  if(next.x<X+20||next.y<Y+20||next.x>1260-X||next.y>876-Y||
    blocks.some(([x,y,w,h])=>{
     const dx=x+w/2-next.x,dy=y+h/2-next.y
     return Math.abs(dx)<X+w/2&&Math.abs(dy)<Y+h/2&&Math.abs(dx*c+dy*s)<65+C*w/2+S*h/2&&Math.abs(dy*c-dx*s)<34+S*w/2+C*h/2
    })||ps.some(t=>!seated(v,t.id)&&inside(next,t,11)))return 0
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
   const front=q.x>35&&Math.abs(q.y)<q.x
   if(front&&v.glass){v.glass=false;return {len:Math.max(0,(37-q.x)/c),label:'GLASS BROKEN'}}
   if(front||v.doors[q.y<0?0:1])return
  }
  const parts=[]
  function box(x,y,w,h,key){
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
 return {create,save,point,inside,seated,held,options,sync,release,use,drive,hit,beams,wheels,pump}
})()

;if(typeof Image!=='undefined'){
 const art173=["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"].map(src=>{const im=new Image();im.src='data:image/png;base64,'+src;return im})
 const rig=fieldScene172.tractor
 rig.ready=()=>art173.every(a=>a.naturalWidth)
 rig.paint=function(c,v,time,players){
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
  const nozzle=v.hose==='plug'?rig.point(v,-3,32):players.find(t=>t.id===v.hose)
  if(nozzle){
   const path=[[560,748],[560,729],[(560+nozzle.x)/2-13,(729+nozzle.y)/2], [nozzle.x,nozzle.y]]
   line(path,5,black);line(path,2,'#ae673a')
   r(nozzle.x-4,nozzle.y-3,9,6,brass)
  }else{r(554,734,6,10,black);r(556,734,3,8,brass)}
  for(const t of v.loose){
   const p=players.find(a=>a.id===t.by)
   if(t.by!=null&&!p)continue
   const x=Math.round(p?p.x+14:t.x),y=Math.round(p?p.y+9:t.y)
   tex(1,x-11,y-10,22,20)
   if(!t.hp)line([[x-6,y-6],[x+6,y+6]],2,'#ba5135')
  }
  c.translate(Math.round(v.x),Math.round(v.y));c.rotate(v.a)
  r(-64,-25,130,56,'#06080c99')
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
    if(v.seats[i]!=null)tex(2+[0,1,2,2,2,2,3,0,0,0,0,0][Math.floor(time/130)%12],x-12,6,24,26)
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

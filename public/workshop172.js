// Scene data shared by the field simulator and the normal / colour map passes.
globalThis.fieldScene172=(()=>{
 const width=2176,height=1536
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
 wall(976,328,16,26);wall(976,544,16,27);wall(976,746,16,38)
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
 const vendors=[{x:833,y:111},{x:654,y:758}]
 for(const {x,y} of vendors)wall(x-18,y-10,36,20)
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
 put(1004,246,33,42,'dumpster_opened')
 put(1008,786,26,26,'barrel_top_2');put(1036,790,23,23,'barrel_top_1')
 put(360,162,53,47,'pallet_9');put(396,224,38,55,'dumpster_opened')
 put(97,385,50,43,'pallet_5')
 put(69,667,33,44,'dumpster_opened')
 for(const [x,y] of [[55,88],[108,165],[224,64],[322,87],[69,270],[311,205],[116,760],[50,826],[1042,52],[1210,48],[1847,51],[2116,106],[2123,515],[2106,1457],[1733,1484],[1158,1478],[241,1480],[109,43]]){
  put(x-34,y-34,68,68,'tree_3_1')
 }
 for(const x of [264,394,524,654]){
  put(x,858,53,47,'pallet_9')
  put(x+59,860,35,36,'box_wood_3')
 }
 put(1948,129,40,43,'pallet_5')
 put(2004,125,33,42,'dumpster_opened')
 // Leave both turning sweeps and the bypass open.
 for(const [x,y] of [[1480,108],[1560,108],[1640,108],[150,959],[229,959],[308,959],[1520,795],[1600,795]]){
  put(x,y,53,47,x===1560||x===308?'pallet_3':x===229||x===1600?'pallet_5':'pallet_9')
  put(x+4,y+51,33,26,x===1480||x===1520?'pallet_11':'pallet_8')
  put(x+39,y+52,24,24,'barrel_top_2')
 }
 for(const x of [488,568,728])put(x,951,52,97,'car_1')
 put(1678,742,75,161,'concrete_truck1')
 for(const [x,y] of [[1740,116],[1680,192],[1608,906],[1534,899],[810,1010],[133,1055]]){
  put(x,y,24,24,'barrel_top_1');put(x+26,y+2,24,24,'barrel_top_2')
 }
 for(let x=145;x<1800;x+=195)put(x,1448,68,68,'tree_3_1')
 const lights=[[1604,215,162,1],[1638,753,152,0],[652,1007,155,1],[1588,1295,168,0],[ 593,290,138,0],[531,143,114,1],[790,150,121,0,1],[875,288,88,0,1],[905,127,86,0,1],[241,425,116,0],[663,177,91,0],[337,483,95,1],
 [485,387,155,0],[791,408,126,1],[495,693,163,1],[814,683,152,0],[314,723,133,0],
 [1006,561,154,0],[1091,178,168,1],[1021,816,137,1],[138,559,135,0],[381,258,118,1],[1375,408,188,0],[1836,722,195,1],[1024,1248,185,0],[471,968,173,1]]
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
   if(!im)return
   c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=alpha
   c.drawImage(im,-im.width*scale/2,-im.height*scale/2,im.width*scale,im.height*scale);c.restore()
  }
  tile(0,0,width,height,'asphalt_')
  tile(0,0,1060,928,'concrete_',19)
  tile(1088,256,720,640,'concrete_',19)
  tile(1056,0,32,340,'sidewalk_1_');tile(1056,758,32,170,'sidewalk_1_')
  tile(464,96,272,216,'tile_8_')
  tile(752,96,224,216,'wood_1_')
  tile(208,328,768,456,'concrete_',19)
  t(208,328,768,456,'#17131920')
  // Worn floor at the dispatch entrance catches the spill from the office lamp.
  for(let i=0;i<4;i++)t(841+i*11,328,6,2,'#bba58875')
  // Freight apron, bypass and south access road.
  for(let y=84;y<1408;y+=60)t(1920,y,3,26,'#d3c39694')
  for(let x=64;x<1810;x+=60)t(x,1264,26,3,'#d3c39694')
  for(const x of [1824,2016])t(x,180,3,972,'#d4c49c70')
  for(const y of [1168,1360])t(80,y,1696,3,'#d4c49c70')
  for(let x=1120;x<=1696;x+=144){
   t(x,259,3,56,'#d6aa667a');t(x,828,3,60,'#d6aa667a')
  }
  for(const y of [449,660]){
   for(let x=986;x<1790;x+=24)for(const side of [-1,1])
    stamp('decal_tire_'+(1+r(4)),x,y+side*33+r(4),Math.PI/2,1,.35)
   for(const x of [1088,1280,1472]){
    t(x,y-2,34,5,'#efe3bf80')
    for(let i=0;i<12;i++)t(x+22+i,y-12+i,2,25-i*2,'#efe3bf80')
   }
  }
  for(let i=0;i<26;i++)stamp('stain_misc_'+(i%2?1:5),1100+r(932),165+r(940),r(7),1,.45)
  for(const [x,y] of [[1540,318],[1700,846],[935,1096],[355,969],[1953,521]])stamp('manhole_1',x,y)

  for(let [x,y,w,h] of [[0,0,350,128],[0,128,176,194],[0,712,178,184],[2064,0,112,height],[0,0,2064,80],[0,1440,2064,96],[0,896,64,544]]){
   tile(x,y,w,h,'grass_')
   for(let j=0;j<w*h/550;j++)stamp('bush_3_'+(1+r(4)),x+r(w),y+r(h),r(6))
  }
  for(let [x,y] of [[172,370],[182,688],[980,816],[371,128],[81,484],[2088,322],[986,67],[77,686],[142,139],[2100,710]]){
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
  for(let i=0;i<265;i++)stamp('decal_crack_'+(1+r(12)),r(width),r(height))
  for(let [x,y] of [[607,286],[816,176],[934,254],[288,442],[711,559],[114,384],[989,292],[405,834],[1051,358]]){
   for(let j=0;j<7;j++)stamp('paper_'+[1,3,5][r(3)],x+r(70)-35,y+r(44)-22,r(7),.9,.7)
  }
  for(let i=0;i<400;i++)shade(r(width),r(height),12+r(70),i%4?'#100e2440':'#9e895f21')
  // Recessed loading pads with expansion joints, wheel stops and diagonal markings.
  for(const [x,y,w,h] of [[1440,86,350,164],[1492,723,294,222],[100,928,770,166]]){
   tile(x,y,w,h,'concrete_',19)
   t(x,y,w,h,'#24292d55')
   for(let i=0;i<w;i+=80){
    t(x+i,y,2,h,'#211d1c66');t(x+i+2,y,1,h,'#ccc19d42')
    t(x+i+5,y+4,62,2,'#dab36699')
   }
   for(let j=0;j<h;j+=54)t(x,y+j,w,1,'#211d1c66')
   for(let i=0;i<w-14;i+=14)for(let j=0;j<7;j++)
    t(x+i+j,y+h-10+j,7,1,'#e6ad4ba1')
   for(let i=0;i<12;i++)stamp('stain_misc_5',x+r(w),y+r(h),r(6),.6,.62)
  }
  for(const x of [466,546,626,706,786]){
   t(x,943,3,117,'#e3d6ad99');t(x+13,942,54,6,'#332e2a');t(x+14,942,52,2,'#ba965e')
  }
  // Flush weigh deck, guide stripes and tyre wear on the through lane.
  for(const y of [540,1058]){
   const x=y===540?1380:1030
   t(x,y-47,364,94,'#151b1ddd')
   for(let i=0;i<12;i++){
    const u=x+2+30*i
    t(u,y-45,29,90,'#44484a');t(u,y-45,1,90,'#77776c')
    for(let j=0;j<17;j++)t(u+2,y-42+j*5,25,2,'#343736')
    for(const side of [-1,1]){
     t(u,y+side*41,27,3,i%2?'#b48b4e':'#262521')
     t(u+4,y+side*36,2,2,'#999787')
     stamp('decal_tire_'+(1+r(4)),u+16,y+side*26+r(3),Math.PI/2,.83,.37)
    }
   }
   for(let i=0;i<12;i++)for(const side of [-1,1])
    for(let j=0;j<9;j++)t(x+14+i*28+j,y+side*(51+j),8,1,'#e8b35b7a')
  }
  for(const y of [1198,1310])for(let x=96;x<1780;x+=29)
   stamp('decal_tire_'+(1+r(4)),x,y+r(4),Math.PI/2,.92,.19)
  for(let y=185;y<1370;y+=29)for(let x of [1868,1974])
   stamp('decal_tire_'+(1+r(4)),x+r(4),y,0,.92,.22)
  for(const [x,y] of [[1930,523],[1698,211],[1008,913],[134,1232],[1450,843],[313,1018]]){
   shade(x,y,88,'#130e0ddb')
   for(let i=0;i<9;i++)stamp('stain_misc_1',x+r(114)-57,y+r(86)-43,r(6),.6+r(7)/10,.54)
  }
  for(let i=0;i<24;i++)stamp('bush_1_'+(1+r(2)),1070+r(360),79+r(57),r(6),.4+r(60)/100)
  for(let i=0;i<38;i++){
   const x=1817+r(210),y=138+r(1174)
   stamp('decal_crack_'+(1+r(12)),x,y,r(7),.75,.68)
  }
  // South freight siding. Twin rails set into the apron.
  for(let x=80;x<2020;x+=14){
   t(x,1380,6,46,'#241e1b');t(x+1,1380,4,45,'#624736')
   for(const dy of [1387,1415])t(x-1,dy-2,8,8,'#221f1e')
  }
  for(const y of [1387,1415]){
   t(70,y,1970,5,'#181c1e');t(70,y,1970,3,'#85634e');t(70,y,1970,1,'#b8b5a5')
  }
  for(const y of [1098,1365])for(let x=99;x<1780;x+=48)stamp('drainage_center_48x8_1',x,y,0,1,.74)
  for(let i=0;i<100;i++){
   const x=90+r(1950),y=1428+r(22)
   stamp('bush_1_'+(1+r(2)),x,y,r(6),.35+r(50)/100)
  }
  for(const [x,y] of [[1890,605],[1448,1104],[721,1311],[1700,515],[400,1186],[1440,297]]){
   stamp('decals_puddle_4',x,y,.23,1.9,.62)
   stamp('decals_puddle_6',x+28,y+5,.3,1.4,.5)
   for(let i=0;i<6;i++)stamp('paper_1',x+r(90)-45,y+r(60)-30,r(6),.8,.7)
  }
  for(const y of [403,707])for(let x=1120;x<1750;x+=124){
   t(x,y,66,2,'#d1b27b88');t(x,y+(y<500?-19:0),2,20,'#d1b27b88')
  }
  for(let i=0;i<14;i++){
   t(1762,350+28*i,34,9,'#eadcb353')
   t(1842+i*12,1134,6,36,'#eadcb35a')
  }
  for(const [x,y] of [[1450,80],[1789,219],[1890,548],[1740,917],[626,1002],[1014,1326]]){
   stamp('stain_petrol',x,y,0,1,.65)
   for(let i=0;i<4;i++)stamp('tire_1',x+r(76)-38,y+r(30)-15,r(6),.85,.85)
  }
  t(0,0,width,height,'#15172724')
 }
 function signs(c,t,re){
  for(const [x,y] of [[478,344],[734,347],[461,756],[772,759]]){
   c.drawImage(re.toolbox_small_1,x,y)
   for(let j=0;j<3;j++)c.drawImage(re.tools_1,x+29+j*7,y+j%2*3)
  }
  c.save();c.font='bold 32px monospace';c.fillStyle='#ead3a675'
  c.fillText('FREIGHT  /  03',1244,374);c.fillText('SOUTH ACCESS',642,1230)
  c.font='bold 17px monospace'
  for(const [name,x,y] of [['DISPATCH',1478,281],['WEIGHBRIDGE',1478,620],['AXLE CHECK',1144,990],['MOTOR POOL',480,1135],['SIDING 04',1240,1343]]){
   c.fillStyle='#e1c79598';c.fillText(name,x,y)
  }
  c.font='bold 32px monospace'
  c.fillText('01',862,460);c.fillText('02',862,671)
  c.restore()
 }
 return {vendors,width,height,title:'LAST SERVICE',layoutKey:'service-layout-172',notice:'SERVICE LOG<br>Collect the spares. Meet the merchant at the north weighbridge before noon.',doors,lights,panels,loot,props,walls,
 build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))},paint,signs}
})()

;// Local coordinates point forward along +X. Origin is the frame midpoint.
if(globalThis.generatedField)globalThis.fieldScene172=globalThis.generatedField
globalThis.fieldScene172.tractor=(()=>{
 const {width,height}=globalThis.fieldScene172
 const pump=globalThis.generatedField?.diesel||{x:560,y:752}, sides=[-1,1], wheels=[43,-26,-51].flatMap(x=>sides.map(s=>[x,29*s]))
 const scale=1.125
 const transform=(v,x,y)=>({x:v.x+x*Math.cos(v.a)-y*Math.sin(v.a),y:v.y+x*Math.sin(v.a)+y*Math.cos(v.a)})
 const point=(v,x,y)=>transform(v,x*scale,y*scale)
 const local=(v,p)=>transform({x:0,y:0,a:-v.a},p.x-v.x,p.y-v.y)
 const dist=(p,t)=>Math.hypot(p.x-t.x,p.y-t.y)
 const cabInside=(v,p,r=9)=>{const q=local(v,p);return Math.abs(q.x)<65*scale+r&&Math.abs(q.y)<34*scale+r}
 // Keep the body clearance while seating the kingpin on the fifth wheel.
 const hitch=v=>point(v,-38,0),reach=200+30*scale
 const eye=t=>transform(t,reach,0)
 function docking(v){
  const t=v.trailer
  if(!t||t.attached||v.line==='tap'||v.hose==='plug')return
  const pin=hitch(v),ring=eye(t),offset=local({...pin,a:v.a},ring)
  const gap=dist(pin,ring),angle=Math.cos(t.a-v.a)
  if(gap>160||offset.x>42)return
  return {pin,ring,gap,...offset,ready:gap<=52&&Math.abs(offset.y)<=36&&angle>.53,angle}
 }
 const tanker=(v,a)=>({...transform({...hitch(v),a},-reach,0),a,kind:"tanker",attached:true})
 function onDeck(t,p,r){
  const q=local(t,p)
  return Math.abs(q.x)<160+r&&Math.abs(q.y)<40+r
 }
 function outsideLevel(t,p){
  const q=local(t,p)
  return Math.abs(q.y)>23||q.x>138||q.x<(p.deck===1?-98:-139)
 }
 const swiftDeck=p=>p.deck===3||p.deck===4
 const deckBody=(v,p)=>swiftDeck(p)?v.swift:v.trailer
 const outsideSwift=(v,p)=>{
  const q=local(v.swift,p)
  return Math.abs(q.y)>24||q.x< -72||q.x>(p.deck===3?32:44)
 }
 const inside=(v,p,r=9)=>swiftDeck(p)?outsideSwift(v,p):p.deck&&v.trailer?outsideLevel(v.trailer,p):swiftInside(v.swift,p,r)||cabInside(v,p,r)||!!(v.trailer&&onDeck(v.trailer,p,r))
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
  return Math.abs(t.x-width/2)+160*c+40*s>width/2-20||Math.abs(t.y-height/2)+160*s+40*c>height/2-20||
   blocks.some(([x,y,w,h])=>overlaps(t,160,40,{x:x+w/2,y:y+h/2,a:0},w/2,h/2))||
   people.some(p=>onDeck(t,p,11))
 }
 // Swift is a separate vehicle sharing the workshop fuel pump and collision map.
 const swiftWheels=[[49,-30],[49,30],[-51,-30],[-51,30]]
 function swiftPark(v,old){
  const base={x:774,y:655,a:0,fuel:18,engine:3,lights:false,...old,seats:[null,null],speed:0,steer:0,running:false}
  if(!old||!old.camper&&swiftBlocked(v,base,fieldScene172.walls.concat(fieldScene172.props),[])){
   for(const [x,y] of [[774,655],[774,449],[1195,656],[1310,444],[1400,1050]]){
    Object.assign(base,{x,y})
    if(!swiftBlocked(v,base,fieldScene172.walls.concat(fieldScene172.props),[]))break
   }
  }
  base.tyres??=[2,2,2,2];base.hood??=false;
  base.camper=true
  return base
 }
 function swiftInside(s,p,r=9){
  if(!s)return false
  const q=local(s,p)
  return Math.abs(q.x)<81+r&&Math.abs(q.y)<32+r
 }
 function swiftBlocked(v,s,blocks,people){
  const c=Math.abs(Math.cos(s.a)),b=Math.abs(Math.sin(s.a))
  return Math.abs(s.x-width/2)+81*c+32*b>width/2-20||Math.abs(s.y-height/2)+81*b+32*c>height/2-20||
   overlaps(s,81,32,v,65*scale,34*scale)||v.trailer&&overlaps(s,81,32,v.trailer,160,40)||
   blocks.some(([x,y,w,h])=>overlaps(s,81,32,{x:x+w/2,y:y+h/2,a:0},w/2,h/2))||
   people.some(t=>!t.npc&&swiftInside(s,t,10))
 }
 function swiftChoices(v,p,add){
  const s=v.swift
  if(!s||v.seats.includes(p.id))return false
  const rear=transform(s,-82,0),ladder=transform(s,-59,-15)
  if(swiftDeck(p)){
   if(p.deck===4&&!p.prone){
    const q=local(s,p)
    const edges=[{gap:24-Math.abs(q.y),x:q.x,y:Math.sign(q.y||1)*61},
     {gap:q.x+72,x:-110,y:q.y},{gap:44-q.x,x:110,y:q.y}]
    const edge=edges.reduce((a,b)=>a.gap<=b.gap?a:b)
    if(edge.gap<=14)add('leap',transform(s,edge.x,edge.y),'Swift roof edge','Jump down')
   }
   if(dist(p,ladder)<23)add(p.deck===3?'swiftRoof':'swiftCabin',ladder,'Swift roof hatch',p.deck===3?'Climb onto roof':'Descend into cabin')
   if(p.deck===3&&!s.running&&dist(p,rear)<30)add('swiftGround',rear,'Swift rear hatch','Step outside')
   return false
  }
  if(p.deck)return false
  if(!seated(v,p.id)&&!s.running&&dist(p,rear)<33)add('swiftBoard',rear,'Swift rear hatch','Enter cabin')
  const seat=s.seats.indexOf(p.id),cap=transform(s,-40,22)
  const tank='Swift · '+s.fuel.toFixed(1)+'/'+capacity199(v,'swift')+' L'
  if(seat>=0){
   if(!seat){
    if(s.running)add('swiftStop',p,tank,'Stop engine')
    else if(disabled(v,'swift'))add('swiftStatus',p,tank,'Repair running gear')
    else if(s.hood||s.tyres?.some(h=>!h))add('swiftStatus',p,tank,s.hood?'Close engine hood':'Fit or repair tyres')
    else if(!s.engine||!s.fuel||v.hose==='swift')add('swiftStatus',p,tank,!s.engine?'Repair engine':!s.fuel?'Refuel':'Disconnect hose')
    else add('swiftStart',p,tank,'Start engine · WASD drive')
    add('swiftHorn',p,'Swift hooter','Sound horn')
    add('swiftLights',p,'Swift headlights',s.lights?'Lights off':'Lights on')
   }
   if(!s.running)add('swiftExit',p,'Swift','Step out')
   return true
  }
  if(s.running)return false
  if(!v.damage199?.swift?.wreck&&v.hose===p.id&&dist(p,cap)<36)add('swiftPlug',cap,tank,'Connect diesel hose')
  const tyre=v.loose.find(t=>t.by===p.id)
  s.tyres??=[2,2,2,2]
  swiftWheels.forEach(([x,y],i)=>{
   const hub=transform(s,x,y),hp=s.tyres[i]
   if(dist(p,hub)>29)return
   const name='Swift '+(i<2?'front':'rear')+' '+(i%2?'right':'left')
   if(tyre&&hp==null)add('swiftFit'+i,hub,name,'Fit tyre · '+tyre.hp+'/2')
   if(!held(v,p.id)&&hp!=null){
    if(hp<2)add('swiftPatch'+i,hub,name,'Repair tyre · 1 shift + part')
    add('swiftRemove'+i,hub,name,'Remove tyre · '+hp+'/2')
   }
  })
  if(held(v,p.id))return false
  for(const i of [0,1]){
   const door=transform(s,31,sides[i]*32)
   if(s.seats[i]===null&&dist(p,door)<35)add('swiftSit'+i,door,'Swift',i?'Ride as passenger':'Take driver seat')
  }
  if(dist(p,cap)<36)add('swiftCap',cap,tank,v.hose==='swift'?'Disconnect hose':'Bring diesel hose')
  const hood=transform(s,70,0)
  if(dist(p,hood)<43)add('swiftHood',hood,'Swift engine · '+s.engine+'/3',s.hood?'Close hood':'Open hood')
  if(s.hood&&s.engine<3&&dist(p,hood)<43)add('swiftRepair',hood,'Swift engine · '+s.engine+'/3','Repair · 1 shift')
  return false
 }
 function swiftUse(v,p,key,ps,clear,row){
  const s=v.swift
  const wheel=Number(key.at(-1))
  if(key.startsWith('swiftPatch'))return book200(v,p,'swift','patch'+wheel)
  if(key.startsWith('swiftRemove')){
   const hub=swiftWheels[wheel],pos=transform(s,hub[0],Math.sign(hub[1])*44)
   v.loose.push({id:v.serial++,hp:s.tyres[wheel],...pos});s.tyres[wheel]=null;return row.label
  }
  if(key.startsWith('swiftFit')){
   const tyre=v.loose.find(t=>t.by===p.id)
   s.tyres[wheel]=tyre.hp;v.loose.splice(v.loose.indexOf(tyre),1);return row.label
  }
  switch(key){
   case 'swiftHood':s.hood=!s.hood;break
   case 'swiftHorn':
    if(Date.now()-(s.hornAt||0)<800)return 'Horn sounding'
    s.hornAt=Date.now();break
   case 'swiftBoard':case 'swiftCabin':case 'swiftRoof':case 'swiftGround':{
    const deck=key==='swiftGround'?0:key==='swiftRoof'?4:3
    const dest=transform(s,key==='swiftGround'?-101:key==='swiftBoard'?-69:-59,key==='swiftBoard'||key==='swiftGround'?0:-15)
    if(!deck&&!clear(dest.x,dest.y))return 'Rear exit blocked'
    if(ps.some(t=>t!==p&&(t.deck||0)===deck&&dist(t,dest)<18))return 'Hatch occupied'
    Object.assign(p,dest,{deck,vx:0,vy:0,prone:false,watch:null,push:null,aimed:false,swiftRest:null})
    break
   }
   case 'swiftSit0':case 'swiftSit1':
    s.seats[+key.at(-1)]=p.id;p.crouch=p.prone=false;p.search=-1;break
   case 'swiftStart':s.running=true;break
   case 'swiftStop':s.running=false;s.speed=s.steer=0;break
   case 'swiftLights':s.lights=!s.lights;break
   case 'swiftExit':{
    const i=s.seats.indexOf(p.id)
    const dest=[sides[i],-sides[i]].map(side=>transform(s,31,side*49)).find(q=>clear(q.x,q.y)&&!ps.some(a=>a!==p&&dist(a,q)<19))
    if(!dest)return 'Exit blocked'
    s.seats[i]=null;Object.assign(p,dest);break
   }
   case 'swiftPlug':if(dist(pump,row.obj)>420)return 'Hose too short';v.hose='swift';break
   case 'swiftCap':if(v.hose!=='swift')return 'Bring diesel hose from south drums';v.hose=p.id;break
  }
  sync(v,ps)
  return row.label
 }
 function driveSwift(v,p,u,ps,blocks,turn,impact){
  const s=v.swift
  if(s.hood||s.tyres?.some(h=>!h)||disabled(v,"swift")||s.seats[0]!==p.id||!s.running||turn>=0&&p.left<=0)return 0
  const approach=(x,t,k)=>x+Math.max(-k/120,Math.min(k/120,t-x))
  const target=u[1]>0?(u[2]===42?-20:-72):u[1]<0?(u[2]===42?32:u[2]===148?225:155):0
  s.speed=approach(s.speed,target,!target?300:s.speed*target<0?410:205)
  s.steer=approach(s.steer,u[0],u[0]?6:9)
  if(!s.speed)return 0
  const d=Math.sign(s.speed)*Math.min(Math.abs(s.speed)/120,turn>=0?p.left:Infinity)
  const yaw=d*s.steer/(67+Math.max(0,Math.abs(s.speed)-65)*.55),a=s.a+yaw
  const next={x:s.x+d*Math.cos(a-yaw/2)+26*(Math.cos(a)-Math.cos(s.a)),y:s.y+d*Math.sin(a-yaw/2)+26*(Math.sin(a)-Math.sin(s.a)),a}
  const people=ps.filter(t=>!seated(v,t.id)&&!t.deck&&!t.action?.leap)
  if(swiftBlocked(v,next,blocks,people)){s.speed=0;return 0}
  const touched=[]
  for(const t of people)if(t.npc&&swiftInside(next,t,5)){
   if(!s.contacts?.includes(t.id)&&t.health>0)impact?.(t,Math.min(5,Math.ceil(Math.abs(s.speed)/25)))
   touched.push(t.id)
  }
  carry(s,next,ps,true)
  Object.assign(s,next,{contacts:touched})
  sync(v,ps)
  s.fuel=Math.max(0,s.fuel-Math.abs(d)*.014/20*kit().fuelFactor(v,"swift"))
  if(!s.fuel){s.running=false;s.speed=0}
  if(turn>=0)p.left=Math.max(0,p.left-Math.abs(d))
  return Math.abs(d)
 }
 const seated=(v,id)=>v?.seats.includes(id)||!!v?.swift?.seats.includes(id)
 const kit=()=>globalThis.fieldScene172.tractor
 const held=(v,id)=>v?.line===id||!!v?.kit?.some(a=>a.by===id&&a.loc==="hand")||v?.hose===id||v?.loose.some(t=>t.by===id)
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
  if(base.trailer.attached)base.trailer={...base.trailer,...tanker(base,base.trailer.a)}
  if(base.kit)for(const a of kit().stock().slice(base.kit.length))base.kit.push(a)
  return kit().setup({doors:[false,false],hood:false,engine:3,glass:true,lights:false,
   lamps:[true,true],tyres:wheels.map(()=>2),fuel:9,stock:140,
   loose:[[310,672],[315,698],[287,680],[285,711],[393,530],[641,748]].map(([x,y],i)=>({x,y,hp:2,id:i})),
   serial:6,kit:kit().stock(),water:0,supply:2400,...base,swift:swiftPark(base,base.swift),line:null,seats:[null,null],hose:null,running:false,speed:0,steer:0})
 }
 function save(v){return {...v,swift:swiftPark(v,v.swift),line:null,kit:v.kit.map(a=>a.loc==='hand'?{...a,by:null,loc:'rack'}:a),loose:v.loose.map(({by,...t})=>t),hose:null,seats:[null,null],running:false}}
 function beams(v){return [...(v?.swift?.lights?[-1,-.55,-.18,.18,.55,1].map(side=>({...transform(v.swift,Math.abs(side)===1?81:41,side*26),a:v.swift.a+side*.15,light:true})):[]),...(v?.lights?sides.flatMap((s,i)=>v.lamps[i]?[{...point(v,67,s*22),a:v.a+s*.05,light:true}]:[]):[])]}
 function options(v,p){
  const out=[],seat=v.seats.indexOf(p.id),hand=v.loose.find(t=>t.by===p.id)
  const add=(key,obj,name,label)=>out.push({key,obj,name,label})
  if(p.siteRest&&!p.deck)add('site:rise',p,'Bed','Get up')
  if(!p.deck&&seat<0&&!seated(v,p.id)&&!held(v,p.id)&&!p.prone&&!p.job175){
   const fixture=fieldScene172.fixtureNear?.(p)
   if(fixture?.role==='bed')add('site:rest',fixture,'Bed','Rest on bed')
   else if(fixture?.role==='wc'){
    add('site:bladder',fixture,'Toilet','Urinate')
    add('site:bowel',fixture,'Toilet','Empty bowels')
   }else if(fixture){
    const shower=fixture.role==='shower',litres=v.siteLitres??fieldScene172.vehicleStart.siteLitres
    add(shower?'site:shower':'site:wash',fixture,(shower?'Shower':'Basin')+' · '+litres+' L'+(v.siteDirty?' · Contaminated':''),shower?'Cold shower · 10 L':'Cold wash · 1 L')
   }
   for(const [i,machine] of (fieldScene172.vendors||[]).entries()){
    const tray={x:machine.x,y:machine.y+16},can={x:machine.x+5,y:machine.y+25}
    if(v.soda?.[i]?.ready&&dist(can,p)<=26)add('soda:'+i,can,'Soda can','Drink')
    if(dist(tray,p)<=26){
     if(v.soda?.[i]?.ready)add('inspectVendor:'+i,tray,'Vending machine','Check dispenser')
     else add('vend:'+i,tray,'Vending machine','Dispense soda')
    }
   }
  }
  for(const t of v.fires200||[])if(dist(t,p)<=40)add('extinguish:'+t.id,t,'Fire','Extinguish · Mobility')
  if(!held(v,p.id)&&!seated(v,p.id))for(const k of Object.keys(kit().bays)){
   const state=v.damage199?.[k]||{rel:5,front:1,side:1,rear:1},pos=kit().hatch(v,k)
   if(!kit().accessible(v,k,p))continue
   const type=state.job?.type||serviceType(v,k)
   const name=kit().bays[k].name+' · REL '+state.rel+'/5'
   if(type&&!(state.fire>0)&&(!state.job||state.job.id===p.id))
    add('service199:'+k,pos,name,state.job?'Cancel '+type:type+' · 1 shift'+(part200(v,k,type)?' + part':''))
   if(state.driven&&!state.wreck&&!state.maintained&&!state.job&&type!=='Maintenance')
    add('maintain:'+k,pos,name,'Weekly service · 1 shift')
  }
  if(swiftChoices(v,p,add))return out
  const secondary=[]
  const gearAction=(key,obj,name,label)=>{
   if(key==='drinkWater'||key==='outfit'&&!kit().hand(v,p)&&name==='Vehicle fittings')secondary.push({key,obj,name,label})
   else add(key,obj,name,label)
  }
  if(kit().options178(v,p,gearAction))return out.concat(secondary)
  if(swiftDeck(p))return out.concat(secondary)
  const tankBody=v.trailer
  if(tankBody&&seat<0&&!hand&&v.hose!==p.id){
   const rear=transform(tankBody,-160,0),hatch=transform(tankBody,-68,-18)
   if(p.deck){
    if(dist(p,hatch)<29)add(p.deck===1?'roof':'enter',hatch,'Access hatch',p.deck===1?'Climb to roof':'Enter tanker')
    if(p.deck===2&&dist(p,rear)<39&&(!v.running||!tankBody.attached))add('ground',rear,'Rear ladder','Climb down')
    if(p.deck===2&&!p.prone){
     const q=local(tankBody,p)
     if(Math.abs(q.y)>=10||q.x<-118){
      const end=q.x<-118&&Math.abs(q.y)<10
      const landing=transform(tankBody,end?-188:q.x,end?q.y:Math.sign(q.y)*67)
      add('leap',landing,'Roof edge','Jump down')
     }
    }
    return out.concat(secondary)
   }
   if((!v.running||!tankBody.attached)&&dist(p,rear)<38)add('climb',rear,'Rear ladder','Climb onto tanker')
  }
  const cab={...point(v,0,0),w:0,h:0},cap=point(v,-3,32),tank='Diesel · '+Math.floor(v.fuel)+'/'+capacity199(v,'tractor')+' L'
  const door=(i,pos)=>add('door'+i,pos,i?'Passenger':'Driver',v.doors[i]?'Close door':'Open door')
  if(seat>=0){
   if(!seat&&docking(v)?.ready)add('attach',cab,'Coupling','Connect trailer')
   if(!v.running&&v.doors[seat])door(seat,cab)
   if(!seat&&!v.doors[seat]){
    const fail=disabled(v,'tractor')?'Repair running gear':v.line==='tap'&&v.trailer.attached?'Disconnect water hose':!v.engine?'Engine damaged':v.hood?'Close hood':v.hose==='plug'?'Disconnect hose':!v.fuel?'Tank empty':v.tyres.some(h=>!h)?'Check tyres':v.doors.some(Boolean)?'Close doors':''
    if(!fail||v.running)add('start',cab,v.running&&leavingBay(v)&&v.speed>=0?'Bay assist · Drive ahead to turn':tank,v.running?'Stop engine · WASD drive':'Start engine')
    else add('status',cab,tank,fail)
    add('lights',cab,'Headlights',v.lights?'Lights off':'Lights on')
   }
   if(!v.running){
    if(!v.doors[seat])door(seat,cab)
    if(v.doors[seat])add('exit',cab,'Cab','Step out')
   }
   return out.concat(secondary)
  }
  if(v.hose===p.id){
   if(!v.damage199?.tractor?.wreck&&dist(p,cap)<35)add('plug',cap,tank,'Connect nozzle')
   add('return',p,'Fuel hose','Return nozzle')
   return out.concat(secondary)
  }
  if(!v.running){
   const t=v.trailer
   if(t&&!hand&&v.line!=="tap"&&dist(p,eye(t))<64){
    if(t.attached)add('detach',eye(t),'Tanker','Unhitch trailer')
    else if(docking(v)?.ready)add('attach',eye(t),'Tanker','Hitch trailer')
    else add('align',eye(t),'Tanker','Reverse from driver seat · Space to connect')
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
     if(h<2)add('patch'+i,pos,name,'Tyre · 1 shift + part')
     add('remove'+i,pos,name,'Remove tyre · '+h+'/2')
    }
   })
   if(!hand){
    const nose=point(v,58,0)
    if(dist(p,nose)<48){
     if(v.hood&&v.engine<3)add('repair',nose,'Engine '+v.engine+'/3','Service · 1 shift')
     add('hood',nose,'Engine '+v.engine+'/3',v.hood?'Close hood':'Open hood')
    }
    if(!v.glass&&dist(p,point(v,36,0))<58)add('glass',cab,'Windscreen','Replace · 1 shift + part')
    sides.forEach((s,i)=>{
     const pos=point(v,60,22*s)
     if(!v.lamps[i]&&dist(p,pos)<32)add('lamp'+i,pos,'Headlight','Repair · 1 shift + part')
    })
    if(dist(p,cap)<35)add('cap',cap,tank,v.hose==='plug'?'Disconnect hose':'Check filler')
   }
  }
  if(hand)add('drop',p,'Tyre '+hand.hp+'/2','Put down')
  else{
   if((!globalThis.generatedField||fieldScene172.diesel)&&v.hose==null&&dist(p,pump)<45)add('hose',pump,'Diesel · '+Math.ceil(v.stock)+' L','Take hose')
   for(const t of v.loose)if(t.by==null&&dist(p,t)<24)add('take'+t.id,t,'Tyre '+t.hp+'/2','Pick up')
  }
  return out.concat(secondary)
 }
 function sync(v,ps){
  v.swift?.seats.forEach((id,i)=>{
   const p=ps.find(t=>t.id===id)
   if(p)Object.assign(p,transform(v.swift,31,sides[i]*10),{vx:0,vy:0,a:v.swift.a})
  })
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
  const j=v.swift?.seats.indexOf(p.id)
  if(j>=0){
   v.swift.seats[j]=null
   if(!j){v.swift.running=false;v.swift.speed=v.swift.steer=0}
  }
  const i=v.seats.indexOf(p.id)
  if(i>=0){v.seats[i]=null;if(!i){v.running=false;v.speed=0}}
  if(v.line===p.id)v.line=null
  const item=kit().hand(v,p)
  if(item)Object.assign(item,{loc:'rack',by:null})
  if(v.hose===p.id)v.hose=null
  for(const t of v.loose)if(t.by===p.id)delete t.by
 }
 function partBay(a){
  if(a.loc==='cargo')return a.bay
  if(['swiftInside','swiftRoof'].includes(a.loc))return 'swift'
  if(['cab','chassis'].includes(a.loc))return 'tractor'
  if(['inside','roof','side'].includes(a.loc))return 'tanker'
 }
 function use(v,p,key,ps,clear,blocks=[]){
  if(typeof key!=='string'||key.length>80)return 'Invalid action'
  if(/^(wear|pipe|utility|relieve|wire|unwire):/.test(key))return kit().action(v,p,key)
  if(/^(lift|place|moveFit):/.test(key)){
   if(seated(v,p.id)||v.hose===p.id||v.line===p.id||v.loose.some(t=>t.by===p.id))return 'Hands busy'
   return kit().use178(v,p,key)
  }
  const row=options(v,p).find(o=>o.key===key)
  if(!row)return 'Out of reach'
  if(key.startsWith('site:')){
   const action=key.slice(5)
   if(action==='rest'||action==='rise'){
    p.prone=p.siteRest=action==='rest'
    return p.siteRest?'Resting on bed':'Got up'
   }
   if(action==='bladder'||action==='bowel'){
    if(!(p[action]>0))return 'No need yet'
    p[action]=0;return 'Used toilet'
   }
   const shower=action==='shower',cost=shower?10:1
   v.siteLitres??=fieldScene172.vehicleStart.siteLitres
   if(v.siteDirty)return 'Contaminated water · Supply unsafe'
   if(v.siteLitres<cost)return 'Need '+cost+' L in building supply'
   v.siteLitres-=cost
   p.skinDust=Math.max(0,(p.skinDust||0)-(shower?50:5))
   if(shower)for(const k in p.wornDust)p.wornDust[k]=Math.max(0,p.wornDust[k]-50)
   return row.label
  }
  if(key.startsWith('inspectVendor:'))return 'A can is waiting below the dispenser'
  if(/^(vend|soda):/.test(key)){
   const i=Number(key.split(':')[1]),ready=key.startsWith('vend:')
   v.soda??={}
   v.soda[i]={ready,serial:(v.soda[i]?.serial||0)+1}
   p.poseCue=ready?'reach':'drinkSoda';p.poseMs=p.job175=ready?720:1600
   p.a=Math.atan2(row.obj.y-p.y,row.obj.x-p.x)
   if(ready)return 'Can dispensed'
   kit().drink(p,{})
   return 'Drank soda'
  }
  if(/^(service199|maintain):/.test(key)){
   const k=key.split(':')[1]
   return book200(v,p,k,key.startsWith('maintain')?'Maintenance':serviceType(v,k))
  }
  if(/^(swiftRepair|patch|repair|glass|lamp)/.test(key))return book200(v,p,key==='swiftRepair'?'swift':'tractor',key)
  if(key.startsWith('swiftAidPack:')||key.startsWith('swiftInspect:')){
   const item=v.kit[Number(key.split(':')[1])]
   if(key.startsWith('swiftInspect:'))return item.k==='crate'?kit().vehicleInfo(v,'swift'):kit().info(v,item)
   item.dressings=(item.dressings??2)-1;p.bag.med=(p.bag.med||0)+1;return 'Packed one dressing'
  }
  if(key.startsWith('swift'))return swiftUse(v,p,key,ps,clear,row)
  const result=kit().action(v,p,key)||kit().use178(v,p,key)
  if(result)return result
  const i=Number(key.at(-1)),t=v.loose.find(t=>t.by===p.id)
  switch(key.replace(/\d+$/,'')){
   case 'climb':case 'enter':case 'roof':case 'ground':{
    const deck={climb:2,enter:1,roof:2,ground:0}[key]
    const dest=transform(v.trailer,key==='ground'?-179:key==='climb'?-133:-68,deck&&key!=='climb'?-18:0)
    if(!deck&&!clear(dest.x,dest.y))return 'Ladder exit blocked'
    if(ps.some(a=>a!==p&&(a.deck||0)===deck&&dist(a,dest)<18))return 'Ladder occupied'
    Object.assign(p,dest,{deck,vx:0,vy:0,watch:null,push:null,aimed:false,prone:false})
    break
   }
   case 'detach':v.trailer.attached=false;v.wires=v.wires.filter(([i,j])=>(v.kit[i].loc==='chassis')===(v.kit[j].loc==='chassis'));break
   case 'align':return row.label
   case 'attach':{
    const dock=docking(v)
    if(!dock?.ready)return 'Move closer to coupling'
    // Leave the loaded trailer in place and check the entire draw-in path.
    const n=Math.max(1,Math.ceil(dock.gap/3))
    for(let k=1;k<=n;k++){
     const b={x:v.x+(dock.ring.x-dock.pin.x)*k/n,y:v.y+(dock.ring.y-dock.pin.y)*k/n,a:v.a}
     const c=Math.abs(Math.cos(b.a)),s=Math.abs(Math.sin(b.a))
     if(Math.abs(b.x-width/2)+scale*(65*c+34*s)>width/2-20||Math.abs(b.y-height/2)+scale*(65*s+34*c)>height/2-20||
      blocks.some(([x,y,w,h])=>overlaps(b,65*scale,34*scale,{x:x+w/2,y:y+h/2,a:0},w/2,h/2))||
      v.swift&&overlaps(b,65*scale,34*scale,v.swift,81,32)||ps.some(a=>!a.deck&&!seated(v,a.id)&&cabInside(b,a,a===p?6:9)))return 'Clear the truck coupling path'
    }
    v.x+=dock.ring.x-dock.pin.x;v.y+=dock.ring.y-dock.pin.y
    v.speed=0;v.steer=0;v.trailer.attached=true;break
   }
   case 'leap':{
    const dx=row.obj.x-p.x,dy=row.obj.y-p.y,length=Math.hypot(dx,dy)
    if(!clear(row.obj.x,row.obj.y)||ps.some(a=>a!==p&&!a.deck&&dist(a,row.obj)<20))return 'Landing blocked'
    for(let k=0;k<=length;k+=3)if(blocks.some(([x,y,w,h])=>p.x+dx*k/length>x-8&&p.x+dx*k/length<x+w+8&&p.y+dy*k/length>y-8&&p.y+dy*k/length<y+h+8))return 'Jump path blocked'
    Object.assign(p,{deck:0,vx:0,vy:0,aimed:false,watch:null,push:null,crouch:false,
     action:{name:'vault',leap:true,x:p.x,y:p.y,dx,dy,length,angle:Math.atan2(dy,dx),progress:0,rise:82,start:performance.now(),duration:490}})
    break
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
    v.running=!v.running;v.speed=0;break
   case 'lights':v.lights=!v.lights;break
   case 'hood':v.hood=!v.hood;break
   case 'remove':v.loose.push({id:v.serial++,by:p.id,hp:v.tyres[i],x:p.x,y:p.y});v.tyres[i]=null;break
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
 function carry(t,next,ps,swift=false){
  for(const p of ps)if(p.deck&&swiftDeck(p)===swift){
   const q=local(t,p)
   Object.assign(p,transform(next,q.x,q.y));p.a+=(next.a-t.a)
  }
 }
 const leavingBay=v=>v.trailer?.attached&&v.x<1270&&v.x>780&&v.y>377&&v.y<725&&Math.cos(v.a)>.9&&Math.cos(v.trailer.a)>.96
 const contacts=new WeakMap()
 function drive(v,p,u,ps,blocks,turn,impact){
  if(v.swift?.seats.includes(p.id))return driveSwift(v,p,u,ps,blocks,turn,impact)
  if(v.seats[0]!==p.id)return 0
  if(disabled(v,"tractor")||!v.running||turn>=0&&p.left<=0){v.speed=0;return 0}
  const dock=docking(v),reverse=u[1]>0
  let target=reverse?-58:u[1]<0?(u[2]===148?152:114):0
  const assist=reverse&&dock&&dock.angle>.53&&Math.abs(dock.y)<42
  if(assist)target=-Math.min(48,Math.max(0,(-dock.x-4)*1.6))
  if(u[2]===42)target=Math.max(-18,Math.min(26,target))
  const approach=(x,to,step)=>x+Math.max(-step,Math.min(step,to-x))
  const steer=Math.max(-1,Math.min(1,u[0]))
  v.steer=approach(v.steer,steer,(!steer?7:v.steer*steer<0?8:4.8)/120)
  v.speed=approach(v.speed,target,(v.speed*target<0?325:!target?212:148)/120)
  if(assist)v.speed=Math.max(v.speed,target)
  if(!v.speed)return 0
  const stop=()=>{v.speed=0;return 0}
  const d=Math.sign(v.speed)*Math.min(Math.abs(v.speed)/120,turn>=0?p.left:Infinity)
  // Roll about the drive bogie. Steering angle drops with speed.
  const bend=v.trailer?.attached?Math.atan2(Math.sin(v.a-v.trailer.a),Math.cos(v.a-v.trailer.a)):0
  const lock=1/(90+Math.max(0,Math.abs(v.speed)-70)*.65)
  let curvature=v.steer*lock
  if(v.trailer?.attached){
   const follow=Math.sin(bend)/(reach+97)
   if(d<0){
    // Countersteer when reversing so neutral input brings the rig back in line.
    curvature=follow+bend*.006+curvature*.56
   }
   if(d>0&&leavingBay(v)&&Math.sin(v.a)*curvature>=0)
    curvature*=Math.min(1,Math.max(.025,(v.x-1130)/140))
   if(bend*d*(curvature-follow)>0){
    const margin=Math.min(1,Math.max(0,(.85-Math.abs(bend))/.36))
    curvature=follow+(curvature-follow)*margin
   }
  }
  const yaw=curvature*d,a=v.a+yaw
  const pivot=38*scale
  const next={x:v.x+d*Math.cos(v.a+yaw/2)+pivot*(Math.cos(a)-Math.cos(v.a)),
              y:v.y+d*Math.sin(v.a+yaw/2)+pivot*(Math.sin(a)-Math.sin(v.a)),a}
  const pedestrians=ps.filter(t=>!t.deck&&!seated(v,t.id)&&!t.action?.leap)
  // Separating axes of the rotating frame and each fixed obstacle.
  const c=Math.cos(a),s=Math.sin(a),C=Math.abs(c),S=Math.abs(s)
  const X=65*scale*C+34*scale*S,Y=65*scale*S+34*scale*C
  if(next.x<X+20||next.y<Y+20||next.x>width-20-X||next.y>height-20-Y||
    blocks.some(([x,y,w,h])=>{
     const dx=x+w/2-next.x,dy=y+h/2-next.y
     return Math.abs(dx)<X+w/2&&Math.abs(dy)<Y+h/2&&Math.abs(dx*c+dy*s)<65*scale+C*w/2+S*h/2&&Math.abs(dy*c-dx*s)<34*scale+S*w/2+C*h/2
    })||pedestrians.some(t=>!t.npc&&cabInside(next,t,11)))return stop()
  if(v.swift&&overlaps(next,65*scale,34*scale,v.swift,81,32))return stop()
  const t=v.trailer
  if(t?.attached){
   const pin=hitch(next),axle=transform(t,-97,0),angle=Math.atan2(pin.y-axle.y,pin.x-axle.x)
   if(Math.cos(angle-a)<.55&&Math.cos(angle-a)<=Math.cos(t.a-v.a))return stop()
   next.trailer=tanker(next,angle)
   if(v.swift&&overlaps(next.trailer,160,40,v.swift,81,32)||obstructed(next.trailer,blocks,pedestrians.filter(t=>!t.npc)))return stop()
   carry(t,next.trailer,ps)
  }else if(t&&overlaps(next,65*scale,34*scale,t,160,40))return stop()
  // One hit per crossing, even when the rear axles pass over the same NPC.
  const touched=contacts.get(v)||new Set()
  for(const npc of pedestrians)if(npc.npc){
   const under=cabInside(next,npc,5)||next.trailer&&onDeck(next.trailer,npc,5)
   if(!under){touched.delete(npc);continue}
   if(!touched.has(npc)&&npc.health>0){
    touched.add(npc)
    impact?.(npc,Math.min(5,Math.ceil(Math.abs(v.speed)/20)))
   }
  }
  contacts.set(v,touched)
  Object.assign(v,next);sync(v,ps)
  v.fuel=Math.max(0,v.fuel-Math.abs(d)/1200*kit().fuelFactor(v,"tractor"))
  if(!v.fuel)v.running=false
  if(turn>=0)p.left=Math.max(0,p.left-Math.abs(d))
  return Math.abs(d)
 }
 // Vehicle damage is stored outside the moving trailer pose, which is rebuilt on every turn.
 // Work is booked by the character at the vehicle. The referee advances the fleet clock.
 const units200=['tractor','swift','tanker']
 const faces200=['front','side','rear']
 const body200=(v,k)=>k==='tractor'?v:k==='swift'?v.swift:v.trailer
 function halt200(v,k){
  if(k==='tanker'&&!v.trailer.attached)return
  const m=k==='swift'?v.swift:v
  m.running=false;m.steer=m.speed=0
 }
 function wreck200(v,k,reason){
  const d=condition(v,k),m=body200(v,k)
  halt200(v,k)
  Object.assign(d,{rel:0,wreck:true,cause:reason,job:null,fault:null,heavy:0})
  if(k!=='tanker'){
   m.engine=0;m.fuel=0;m.lights=false
   if(v.hose===(k==='swift'?'swift':'plug'))v.hose=null
  }else v.water=0
 }
 function rating200(grades,skill,mod,die,push=false){
  const n=g=>({A:12,B:10,C:8,D:6})[grades?.[g]]
  const dice=[n(skill==='Tech'?'INT':['Driving','Mobility'].includes(skill)?'AGL':'STR')||8,n(skill)].filter(Boolean)
  while(mod>0){
   dice.sort((a,b)=>a-b)
   if(dice[0]<12)dice[0]+=2
   else if(dice.length===1)dice.push(6)
   mod--
  }
  while(mod<0){
   dice.sort((a,b)=>b-a)
   if(dice[0]>6)dice[0]-=2
   else if(dice.length>1)dice.pop()
   mod++
  }
  const rolls=dice.map(die)
  let wear=0,pushed=false
  if(push&&rolls.every(n=>n<6)){
   pushed=true
   rolls.forEach((n,i)=>{if(n!==1)rolls[i]=die(dice[i])})
   wear=rolls.filter(n=>n===1).length
  }
  const hits=rolls.reduce((a,b)=>a+(b>=6)+(b>=10),0)
  return {hits,wear,text:(pushed?'Pushed · −'+wear+' REL · ':'')+skill+' ['+rolls.join(', ')+'] '+hits+' successes'}
 }
 function serviceType(v,k){
  const d=condition(v,k)
  if(d.wreck)return d.stripped?'':'Scavenge'
  if(d.scrap)return 'Strip vehicle'
  if(d.fault==='Overheated')return ''
  if(d.fault)return d.fault
  if(d.leak)return 'Leak'
  if(d.rel<5)return 'Reliability'
  if(faces200.some(f=>!d[f])||v.kit.some(a=>partBay(a)===k&&a.intact199===false))return 'Armour'
  if(v.kit.some(a=>partBay(a)===k&&(a.broken199||a.rel199<(a.k==='radio'?1:5))))return 'Fitting'
  return d.driven&&!d.maintained?'Maintenance':''
 }
 function part200(v,k,type){
  const d=condition(v,k)
  if(type==='Reliability')return !d.rel
  if(type==='Fitting')return v.kit.some(a=>partBay(a)===k&&a.broken199)
  if(type==='repair'||type==='swiftRepair')return !body200(v,k).engine
  return /^(Gearbox|Blown tyre|lamp|glass|patch)/.test(type)
 }
 function book200(v,p,k,type){
  const d=condition(v,k)
  if(d.job?.id===p.id&&d.job.actor===p.file200){d.job=null;return 'Job cancelled'}
  if(d.job||units200.some(key=>v.damage199?.[key]?.job?.id===p.id))return 'Already booked this shift'
  if(type==='Strip vehicle'&&(k==='tanker'||body200(v,k).seats.some(id=>id!=null)))return 'Empty the cab first'
  if(d.wreck&&type!=='Scavenge'||d.fire>0||!kit().parked(v,k))return 'Vehicle unavailable'
  if(part200(v,k,type)&&!p.bag.parts)return 'Need a spare part'
  d.job={id:p.id,actor:p.file200,type,x:p.x,y:p.y}
  return type+' booked · stay here until GM ends fleet shift'
 }
 function work200(v,k,d,t,grades,die){
  const j=d.job,kind=j.type,b=body200(v,k)
  d.job=null
  if(!t||j.actor!==t.file200||!t.health||t.dead||dist(t,j)>42||!kit().parked(v,k)||seated(v,t.id))return 'Work interrupted'
  if(kind.startsWith('patch')&&b.tyres[+kind.at(-1)]==null)return 'Tyre removed · job cancelled'
  const part=part200(v,k,kind)
  if(part&&!t.bag.parts)return 'Spare part missing'
  if(kind==='Strip vehicle'&&b.seats.some(id=>id!=null))return 'Strip cancelled · occupied'
  if(kind==='Dirty fuel'){b.fuel=0;d.fault=null;return 'Dirty fuel drained · refuel before driving'}
  const physical=['Bogged','Roadblock'].includes(kind)
  const tools=v.kit.some(a=>a.k==='tools'&&!a.broken199&&partBay(a)===k)
  const roll=rating200(grades,physical?'Stamina':'Tech',(kind==='Blown tyre'?2:0)+(tools&&!physical?1:0),die)
  let n=roll.hits
  const label=kind+' · '+roll.text
  if(kind==='Scavenge'||kind==='Strip vehicle'){
   const penalty=d.wreck?1:0
   wreck200(v,k,'Stripped')
   d.stripped=true
   const qty=Math.max(0,n-penalty)
   if(qty)t.bag.parts=(t.bag.parts||0)+qty
   return label+' · stripped · '+qty+' parts'
  }
  if(kind==='Maintenance'){
   d.maintained=true
   if(!n){d.rel=Math.max(0,d.rel-1);d.cause='Missed service';if(!d.rel)halt200(v,k)}
   return label+' · REL '+d.rel
  }
  if(!n)return label+' · retry next shift'
  if(part&&!--t.bag.parts)delete t.bag.parts
  if(d.fault===kind){
   d.fault=null
  }else if(kind==='Reliability'){
   d.rel=Math.min(5,d.rel+n)
   if(k!=='tanker')b.engine=Math.max(b.engine,Math.ceil(d.rel*3/5))
  }else if(kind==='Leak')d.leak=false
  else if(kind==='Armour'){
   for(const f of faces200)if(!d[f]&&n){d[f]=1;n--}
   for(const a of v.kit)if(n&&partBay(a)===k&&a.intact199===false){a.intact199=true;n--}
  }else if(kind==='Fitting'){
   const items=v.kit.filter(a=>partBay(a)===k)
   const a=items.find(a=>a.broken199)||items.find(a=>a.rel199<(a.k==='radio'?1:5))
   if(a){a.rel199=Math.min(a.k==='radio'?1:5,(a.rel199||0)+n);a.broken199=false}
  }else if(kind==='repair'||kind==='swiftRepair')b.engine=Math.min(3,b.engine+n)
  else if(kind.startsWith('patch'))b.tyres[+kind.at(-1)]=2
  else if(kind==='glass')v.glass=true
  else if(kind.startsWith('lamp'))v.lamps[+kind.at(-1)]=true
  if(d.rel===5&&!d.wreck)d.cause=''
  return label+' · complete · REL '+d.rel
 }
 function shift200(v,people,grades,die,notify){
  v.shift200=(v.shift200||0)+1
  const log=[]
  for(const k of units200){
   const d=v.damage199?.[k]
   if(!d)continue
   if(d.fault==='Overheated')d.fault=null
   if(d.fire>0)d.fire=0
   if(d.job){
    const t=people.find(p=>d.job.actor?p.file200===d.job.actor:p.id===d.job.id)
    const result=work200(v,k,d,t,grades(t),die)
    if(t)notify(t,result)
    log.push(k+' · '+result)
   }
   if(v.shift200%28===0){
    if(!d.wreck&&d.driven&&!d.maintained){
     d.cause='Missed service';d.rel=Math.max(0,d.rel-1)
     if(!d.rel)halt200(v,k)
     log.push(k+' · weekly service missed · REL '+d.rel)
    }
    d.driven=d.maintained=false
   }
  }
  return log.join(' / ')||'Shift complete'
 }
 function mishap200(v,k,number,rough,die,damage){
  const d=condition(v,k)
  const title=['Broken axle','Roadkill','Gearbox','Dirty fuel','Bogged','Wrong turn','Roadblock','Overheated','Blown tyre','Crash','Blown engine'][number-2]
  let text='2D6 '+number+' · '+title
  if(number===2||number===12){d.rel=0;d.cause=title;if(number===12)body200(v,k).engine=0}
  else if(number===3){
   const i=die(6)-1
   text+=' · '+['Grouse','Rabbit','Fox','Deer','Boar','Moose'][i]+' · '+damage([1,1,1,1,2,3][i])
  }else if(number===11){
   const speed=k==='swift'?(rough?4:9):(rough?1:6)/(v.trailer.attached?2:1)
   text+=' · '+damage(Math.ceil(speed))
  }else if(number===7)return text+' · lose 10 km'
  else d.fault=title
  if(disabled(v,k))halt200(v,k)
  return text
 }
 function condition(v,key){
  v.damage199??={}
  return v.damage199[key]??={front:1,side:1,rear:1,rel:5,leak:false}
 }
 function capacity199(v,key){
  return (key==='swift'?100:300)/(v.damage199?.[key]?.leak?2:1)
 }
 function disabled(v,key){
  const down=d=>d?.rel===0||!!d?.fault||!!d?.job
  return down(v.damage199?.[key])||key==='tractor'&&v.trailer.attached&&down(v.damage199?.tanker)
 }
 function intercept(v,p,len){
  let best
  for(const [key,body,w,h] of [['tractor',v,65*scale,34*scale],['swift',v.swift,81,32],['tanker',v.trailer,160,40]]){
   if(!body||key==='tanker'&&p.deck)continue
   const q=local(body,p),a=p.a-body.a,c=Math.cos(a),s=Math.sin(a)
   const slab=(x,d,r)=>Math.abs(d)<1e-8?Math.abs(x)<=r?[-Infinity,Infinity]:[Infinity,-Infinity]:[(-r-x)/d,(r-x)/d].sort((a,b)=>a-b)
   const [x,X]=slab(q.x,c,w),[y,Y]=slab(q.y,s,h),entry=Math.max(x,y)
   if(entry<0||entry>Math.min(X,Y,len)||best&&best.len<=entry)continue
   const face=Math.abs(q.x)>=Math.abs(q.y)?q.x>=0?'front':'rear':'side'
   const along=q.x+c*entry,across=q.y+s*entry
   const plate=v.kit.find(i=>i.k==='plate'&&i.loc===(key==='tractor'?'cab':key==='tanker'?'side':'none')&&
    Math.abs(i.x-along)<=16&&Math.abs(i.y-across)<=5&&i.intact199!==false)
   best={key,body,face,plate,len:entry,along,across}
  }
  return best
 }
 function hit(v,p,len,aim,target,ctx={}){
  const strike=ctx.contact||intercept(v,p,len)
  if(!strike)return
  const {key,body,face,plate,along,across}=strike
  const die=ctx.die||((n)=>1+Math.floor(Math.random()*n))
  const done=label=>({len:strike.len,label})
  if(ctx.preview)return strike
  if(ctx.hits==null)return done(plate?"ARMOUR":"STEEL")
  const hits=ctx.hits
  if(!hits)return done('MISS')
  const state=condition(v,key),base=ctx.base??2,mod=ctx.mod??0
  if(state.wreck)return done('WRECK')
  const rating=state[face]+(plate?1:0)
  const armour=rating?Math.max(0,rating+mod):0
  const raw=base+hits-1,deflected=armour>=base+2
  const pen=!deflected&&raw>armour
  const result=[face.toUpperCase(),pen?'PEN '+(raw-armour):'ARMOUR']
  if(plate&&!pen)result.push('PLATE')
  if(ctx.called&&key==='tractor'&&!plate){
   const q=local(v,{x:p.x+aim*Math.cos(p.a),y:p.y+aim*Math.sin(p.a)})
   if(aim<=len&&Math.abs(q.x/scale-37)<=6&&Math.abs(q.y/scale)<=25&&v.glass){v.glass=false;return done('GLASS BROKEN')}
   if(aim<=len&&Math.abs(q.x/scale-61)<=5&&Math.abs(Math.abs(q.y/scale)-22)<=6){v.lamps[q.y<0?0:1]=false;return done('LIGHT OUT')}
  }
  const people=ctx.people||[],crew=people.filter(t=>t.health>0&&(key==='tanker'?t.deck===1:body.seats.includes(t.id)))
  const exposed=people.filter(t=>t.health>0&&(key==='tanker'?t.deck===2:body.seats.includes(t.id)&&body.doors?.[body.seats.indexOf(t.id)]))
  const pick=items=>items.length?items[die(items.length)-1]:null
  const box=ctx.box
  const stored=v.kit.filter(a=>a.bay===key&&a.loc==='cargo')
  const stock=Object.keys(box?.stock||{}).filter(k=>box.stock[k]>0)
  const ammo=stock.filter(k=>['ak','shell','pistol','smoke','flare'].includes(k))
  const cargo=stock.filter(k=>!ammo.includes(k))
  const arms=Object.keys(box?.arms||{})
  const external=v.kit.filter(a=>key==='tanker'?a.loc==='roof':key==='tractor'&&a.loc==='chassis')
  const radio=[...external,...v.kit.filter(a=>key==='tanker'&&a.loc==='inside')].find(a=>a.k==='radio'&&!a.broken199)
  const stop=()=>{
   if(key==='tanker'&&!v.trailer.attached)return
   const motor=key==='swift'?body:v
   motor.running=false;motor.speed=motor.steer=0
  }
  function mobility(n,part){
   const loss=Math.min(state.rel,n)
   state.rel-=loss
   state.cause=part
   if(part==='engine')body.engine=Math.min(body.engine,Math.ceil(state.rel*3/5))
   if(!state.rel)stop()
   result.push(part.toUpperCase()+' REL '+state.rel)
   return loss
  }
  function wound(t,n){
   result.push((body.seats?.[0]===t.id?'DRIVER':'PASSENGER')+' '+(ctx.wound?.(t,n)||'HIT'))
   return Math.min(n,ctx.crit||3)
  }
  function breakGear(a,n){
   a.rel199??=a.k==='radio'?1:5
   const used=Math.min(n,a.rel199)
   a.rel199-=used
   result.push(a.k.toUpperCase()+' REL '+a.rel199)
   if(!a.rel199){
    a.broken199=true;a.on=a.powered=false
    v.wires=v.wires.filter(pair=>!pair.includes(a.id))
   }
   return used
  }
  let row=die(10)
  if(!pen){
   if(row===1&&face!=='side')row=1+die(9)
   if(row===1){
    const loss=Math.max(0,raw-Math.max(0,Math.ceil(rating/2)+mod))
    if(loss){
     mobility(loss,'wheel')
     if(key==='swift'){
      body.tyres??=[2,2,2,2]
      const wheel=swiftWheels.map(([x,y],i)=>({i,d:Math.hypot(along-x,across-y)})).filter(t=>body.tyres[t.i]).sort((a,b)=>a.d-b.d)[0]
      if(wheel){body.tyres[wheel.i]=Math.max(0,body.tyres[wheel.i]-loss);if(!body.tyres[wheel.i])stop()}
     }else if(key==='tractor'){
      const idx=wheels.map(([x,y],i)=>({i,d:Math.hypot(along-x*scale,across-y*scale)})).filter(t=>v.tyres[t.i]).sort((a,b)=>a.d-b.d)[0]?.i
      if(idx!=null){v.tyres[idx]=Math.max(0,v.tyres[idx]-loss);if(!v.tyres[idx])stop()}
     }
    }
   }else if(row===4&&radio)breakGear(radio,raw)
   else if(row===5||row===6){
    const available=external.filter(a=>!a.broken199)
    if(available.length)breakGear(pick(available),raw)
   }else if((row===7||row===8)&&exposed.length)wound(pick(exposed),raw)
   else if(row>=9){
    result.push('RICOCHET')
    for(const t of people)if(exposed.includes(t)||!t.deck&&!seated(v,t.id)&&dist(body,t)<=200)ctx.check?.(t,false)
   }
   return done(result.join(' · '))
  }
  if(ctx.blast)ctx.explode?.(ctx.blast,crew)
  if(die(6)===1){
   if(plate)plate.intact199=false
   else state[face]=Math.max(0,state[face]-1)
   result.push('ARMOUR −1')
  }
  const passengers=crew.filter(t=>body.seats?.[0]!==t.id)
  let left=raw-armour
  for(;row>=1&&left>0;row--){
   if(row===10&&radio)left-=breakGear(radio,left)
   if(row===7)while(left&&passengers.length){
    const t=pick(passengers);passengers.splice(passengers.indexOf(t),1)
    left-=wound(t,left)
   }
   if(row===6){
    const driver=crew.find(t=>t.id===body.seats?.[0])
    if(driver)left-=wound(driver,left)
   }
   if(row===5){
    const item=pick([...stored.filter(a=>!a.broken199),...cargo,...arms.map(i=>'gun'+i)])
    if(typeof item==='object'&&item)left-=breakGear(item,left)
    else if(item){
     const gun=item.startsWith('gun'),slot=item.slice(3)
     const pool=box.condition199??={}
     const used=Math.min(left,pool[item]??5)
     pool[item]=(pool[item]??5)-used;left-=used
     if(!pool[item]){
      if(gun)delete box.arms[slot]
      else if(!--box.stock[item])delete box.stock[item]
      delete pool[item]
     }
     box.version++;result.push('CARGO '+item+' '+(pool[item]?'DAMAGED':'LOST'))
    }
   }
   if(row===4&&(ammo.length||state.heavy)){
    if(state.heavy){
     const power=state.heavy
     state.heavy=0
     if(left>=2||die(6)>=4){
      ctx.explode?.(Math.min(4,power+1),crew)
      wreck200(v,key,'Ammunition explosion')
      if(box){for(const k of ammo)delete box.stock[k];box.version++}
      return done('AMMO EXPLOSION · WRECK')
     }
    }
    for(const k of ammo){
     box.stock[k]=left>=2?0:Math.floor(box.stock[k]/2)
     if(!box.stock[k])delete box.stock[k]
    }
    result.push(left>=2?'AMMO LOST':'AMMO HALVED');left=Math.max(0,left-2);if(box)box.version++
   }
   if(row===3&&state.rel)left-=mobility(left,'suspension')
   if(row===2&&key!=='tanker'&&body.engine){
    mobility(left,'engine');left=0
   }
   if(row===1&&ctx.blast&&key!=='tanker'&&body.fuel>0){
    const sides=4+ctx.blast*2
    if(die(sides)>=6||die(sides)>=6){
     wreck200(v,key,'Fuel fire');state.fire=600
     for(const t of crew)ctx.burn?.(t)
     result.push('FUEL FIRE · WRECK')
     break
    }
   }
   if(row===1&&!state.leak){
    state.leak=true
    if(key==='tanker'){v.water=Math.min(v.water,kit().capacity(v));result.push('WATER LEAK')}
    else{body.fuel=Math.min(body.fuel,capacity199(v,key));result.push('FUEL LEAK')}
   }
  }
  for(const t of crew)if(t.health>0)ctx.check?.(t,true)
  return done(result.join(' · '))
 }
 return {deckBody,units200,body200,halt200,wreck200,rating200,shift200,mishap200,condition,capacity199,disabled,intercept,hitch,eye,tanker,reach,docking,local,transform,scale,create,save,point,inside,seated,held,options,sync,release,use,drive,hit,beams,wheels,swiftWheels,pump}
})()

;if(typeof Image!=='undefined'){
 const art173=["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"].map(src=>{const im=new Image();im.src='data:image/png;base64,'+src;return im})
 const rig=fieldScene172.tractor
 rig.ready=()=>art173.every(a=>a.naturalWidth)
 const swiftImage=new Image()
 let swiftArt
 swiftImage.onload=()=>{
  const a=document.createElement('canvas');a.width=968;a.height=444
  const ctx=a.getContext('2d')
  ctx.drawImage(swiftImage,284,48,968,444,0,0,968,444)
  const pic=ctx.getImageData(0,0,968,444),d=pic.data
  for(let i=0;i<d.length;i+=4){
   const green=d[i+1]-Math.max(d[i],d[i+2])
   if(green>55)d[i+3]=0
   else if(green>12)d[i+1]-=green
  }
  ctx.putImageData(pic,0,0)
  swiftArt=document.createElement('canvas');swiftArt.width=120;swiftArt.height=56
  const small=swiftArt.getContext('2d');small.imageSmoothingQuality='high'
  small.drawImage(a,0,0,120,56)
  rig.swiftReady=true
 }
 swiftImage.src=location.origin+'/swift171.webp'
 function paintSwift(c,s,interior=false){
  if(!s)return
  c.save();c.translate(s.x,s.y);c.rotate(s.a);c.imageSmoothingEnabled=false
  c.scale(1.36,1.33)

  if(swiftArt)c.drawImage(swiftArt,-60,-28)
  else{c.fillStyle='#465354';c.fillRect(-59,-24,118,48);c.fillStyle='#172527';c.fillRect(22,-19,11,38)}
  c.fillStyle=interior?'#403d34':'#736441';c.fillRect(-52,-21,78,42)
  c.fillStyle=interior?'#69604d':'#897951';c.fillRect(-50,-19,74,38)
  for(let x=-48;x<22;x+=9){c.fillStyle=interior?'#514a3d':'#62583f';c.fillRect(x,-18,1,36)}
  c.fillStyle='#343738';c.fillRect(-47,-17,12,10);c.fillStyle='#938466';c.fillRect(-45,-15,8,6)
  if(interior){
   for(const y of [-12,9]){
    c.fillStyle='#282622';c.fillRect(17,y-3,12,9);c.fillStyle='#795c42';c.fillRect(20,y-2,7,7)
   }
   c.fillStyle='#272c2c';c.fillRect(33,-18,4,36)
   c.fillStyle='#aaa393';for(let y=-15;y<15;y+=7)c.fillRect(33,y,2,3)
  }else{
   for(const y of [-20,17]){
    c.fillStyle='#353630';c.fillRect(-53,y,77,3);c.fillStyle='#a09874';c.fillRect(-52,y,75,1)
   }
   for(let x=-50;x<=19;x+=17){c.fillStyle='#424239';c.fillRect(x,-18,2,36)}
  }
  for(const side of [-.55,-.18,.18,.55]){
   c.fillStyle='#242823';c.fillRect(28,side*20-3,6,6)
   c.fillStyle=s.lights?'#fff5ae':'#b8ae87';c.fillRect(31,side*20-2,2,4)
  }
  for(const side of [-1,1]){
   c.fillStyle=s.lights?'#fff5ac':'#ab9773';c.fillRect(57,side*12-2,2,4)
   c.fillStyle=s.speed<0?'#ffe6bd':s.running?'#fe462d':'#8b3326';c.fillRect(-59,side*13-2,2,4)
   if(s.seats[side<0?0:1]!=null){c.fillStyle='#96d3bd';c.fillRect(24,side*21,7,2)}
  }
  if(s.hood){
   c.fillStyle='#252825';c.fillRect(39,-15,18,30)
   c.fillStyle='#666864';c.fillRect(43,-9,10,18)
   c.fillStyle='#a09b78';c.fillRect(38,-16,3,32)
   for(let y=-7;y<=7;y+=4){c.fillStyle='#363a38';c.fillRect(43,y,9,2)}
  }
  for(const [i,hp] of (s.tyres||[]).entries()){
   if(hp===2)continue
   const x=i<2?36:-38,y=i%2?20:-24
   c.fillStyle=hp==null?'#66635b':hp===0?'#50332d':'#38312c';c.fillRect(x-6,y,13,5)
  }
  c.restore()
 }
 rig.swiftPlan=(c,v,loc)=>{
  const s=v.swift
  if(!s)return
  paintSwift(c,s,loc==='swiftInside')
  c.save();c.translate(s.x,s.y);c.rotate(s.a)
  if(!v.preview)for(const spot of v.waste||[])if(spot.deck===(loc==='swiftInside'?3:4)){
   c.fillStyle=spot.kind==='bladder'?'#a6944380':'#4a3225';c.fillRect(spot.x-3,spot.y-2,7,4)
  }
  for(const a of v.kit)if(a.loc===loc){
   c.save();c.translate(a.x,a.y);c.rotate(a.rot*Math.PI/2);rig.icon(c,a.k);c.restore()
  }
  c.restore()
 }
 const poses=[[2,3,3,3,3,3,4,2,2,2,4,5,6],[7,8,9,9,9,10,11,12,12,10,13,7,14],[15,16,17,17,17,18,19,20,20,21,17,15,22],[23,23,23,23,23,23,24,25,25,26,23,23,27],[28,29,30,30,31,32,33,33,33,33,34,28,35]]
 let tail
 rig.carryArt=(c,id,hose,flat,shadow,item)=>{
  const arm=art173[poses[id%5][12]]
  c.drawImage(arm,22,16,20,24)
  if(item){
   c.save();c.translate(32,18);c.scale(.6,.6);rig.icon(c,item.k);c.restore()
  }else if(hose){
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
 // Project the two exposed edges of a rectangular footprint onto the ground.
 rig.projectShadow=function(path,x,y,w,h,angle,dx,dy){
  const cos=Math.cos(angle),sin=Math.sin(angle)
  const localX=dx*cos+dy*sin,localY=dy*cos-dx*sin
  function edge(ax,ay,bx,by){
   const a=x+ax*cos-ay*sin,b=y+ax*sin+ay*cos
   const u=x+bx*cos-by*sin,v=y+bx*sin+by*cos
   path.moveTo(a,b);path.lineTo(u,v);path.lineTo(u+dx,v+dy);path.lineTo(a+dx,b+dy);path.closePath()
  }
  const right=localX>=0?w/2:-w/2,bottom=localY>=0?h/2:-h/2
  if(localX)edge(right,-h/2,right,h/2)
  if(localY)edge(-w/2,bottom,w/2,bottom)
 }
 function vehicleShadow(ctx,body,w,h,height,lights,day,rain,visible){
  if(!body)return
  const sun=day?1/(1+rain):0
  let dx=.42*sun,dy=.62*sun,weight=sun
  for(const [x,y,reach] of lights){
   const distance=Math.hypot(body.x-x,body.y-y)
   if(distance<1||distance>=reach)continue
   let coverage=1
   if(visible){
    const lamp={x,y}
    // Sample along the chassis so a long vehicle can move gradually through a doorway.
    let lit=0
    for(const offset of [-.38,0,.38]){
     const roof=rig.transform(body,w*offset,0)
     if(visible(lamp,roof,235,190))lit++
    }
    coverage=lit/3
   }
   const strength=coverage*(1-distance/reach)**2
   dx+=(body.x-x)/distance*strength;dy+=(body.y-y)/distance*strength;weight+=strength
  }
  if(!weight)return
  ctx.beginPath()
  rig.projectShadow(ctx,body.x,body.y,w,h,body.a,height*dx/Math.max(.35,weight),height*dy/Math.max(.35,weight))
  ctx.fillStyle='rgba(15,17,24,'+Math.min(.38,.4*weight)+')';ctx.fill()
 }
 rig.paint=function(c,v,time,players,hover,deck=0,activeLights=fieldScene172.lights,sky={},visible){
  if(!v)return
  c.save();c.imageSmoothingEnabled=false
  const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const line=(pts,w,col)=>{c.beginPath();for(const p of pts)c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  const disc=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()}
  const steel='#596168',edge='#898984',black='#13151a',rust='#835440',brass='#d0a469'
  const tex=(i,x,y,w,h)=>{const a=art173[i];if(a.naturalWidth)c.drawImage(a,x,y,w,h)}
  if(!v.preview){
   vehicleShadow(c,v,124*rig.scale,50*rig.scale,22,activeLights,sky.day,sky.rain||0,visible)
   vehicleShadow(c,v.trailer,318,68,25,activeLights,sky.day,sky.rain||0,visible)
   vehicleShadow(c,v.swift,156,58,20,activeLights,sky.day,sky.rain||0,visible)
  }
  for(const [i,{x,y}] of (fieldScene172.vendors||[]).entries()){
   r(x-18,y-10,36,20,black);r(x-17,y-9,34,17,'#744e40');r(x-15,y-8,29,10,'#966855')
   for(let j=0;j<6;j++)r(x-12+j*3,y-6,1,6,'#523e36')
   r(x-15,y+3,21,4,'#252929');r(x+9,y+3,4,2,'#ccbc88')
   if(v.soda?.[i]?.ready){r(x+2,y+21,6,8,black);r(x+3,y+22,4,6,'#aa6853');r(x+3,y+22,4,2,'#b8b8a4')}
  }
  // South drum manifold, reel and flexible line.
  if(!globalThis.generatedField){
  r(546,742,56,6,black);r(547,742,54,2,edge);r(553,740,14,12,black)
  for(let i=0;i<3;i++)r(555+i*4,741,2,9,brass)
  disc(585,757,8,black);disc(585,757,6,rust);disc(585,757,3,brass)
  }
  if(!globalThis.generatedField||fieldScene172.diesel){
  const reelX=fieldScene172.diesel?.x??560,reelY=fieldScene172.diesel?.y??729
  const carrier=players.find(t=>t.id===v.hose)
  const nozzle=v.hose==='swift'?rig.transform(v.swift,-40,22):v.hose==='plug'?rig.point(v,-3,32):carrier&&{
   x:carrier.x+12*Math.cos(carrier.a)-9*Math.sin(carrier.a),
   y:carrier.y+12*Math.sin(carrier.a)+9*Math.cos(carrier.a)}
  if(nozzle){
   // Sample the line from the reel, letting slack trail behind the carrier.
   const dx=nozzle.x-reelX,dy=nozzle.y-reelY,len=Math.hypot(dx,dy)||1
   const slack=Math.min(23,len*.24,Math.max(0,420-len)*.27)
   const path=[[reelX,fieldScene172.diesel?reelY:748]]
   if(!tail||time-tail.time>500)tail={...nozzle,time}
   const follow=1-Math.exp(-(time-tail.time)/145)
   tail.x+=(nozzle.x-tail.x)*follow;tail.y+=(nozzle.y-tail.y)*follow;tail.time=time
   for(let i=0;i<=32;i++){
    const t=i/32,bend=slack*Math.sin(t*5.4)*Math.sin(Math.PI*t),lag=4*t*t*(1-t)
    path.push([Math.round(reelX+dx*t-dy/len*bend+lag*(tail.x-nozzle.x)),Math.round(reelY+dy*t+dx/len*bend+lag*(tail.y-nozzle.y))])
   }
   c.lineJoin='round';line(path,6,'#0c0d11');line(path,3,'#994d27');line(path,1,'#e39e51')
   for(let i=3;i<32;i+=4)r(path[i][0]-1,path[i][1]-1,3,3,'#553321')
   if(!carrier){r(nozzle.x-4,nozzle.y-3,9,6,black);r(nozzle.x-3,nozzle.y-2,6,4,brass)}
  }else{tail=null;r(reelX-6,reelY+5,6,10,black);r(reelX-4,reelY+5,3,8,brass)}
  }
  for(const t of v.loose){
   if(t.by!=null)continue
   const x=Math.round(t.x),y=Math.round(t.y)
   if(t===hover){disc(x,y,14,'#efc37e');disc(x,y,12,black)}
   tex(1,x-12,y-11,24,22)
   if(!t.hp)line([[x-6,y-6],[x+6,y+6]],2,'#ba5135')
  }
  if(v.trailer){
   const t=v.trailer
   c.save();c.translate(t.x,t.y);c.rotate(t.a)
   const dark='#252b30',rim='#aba58c',red='#953e30'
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
   r(193,-5,rig.reach-193,10,black);r(193,-3,rig.reach-193,6,steel);r(193,-3,rig.reach-193,1,edge)
   disc(rig.reach,0,6,black);disc(rig.reach,0,4,edge);disc(rig.reach,0,2,black)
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
   for(let k=0;k<72;k++){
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
   r(-76,-25,16,14,black);r(-75,-24,14,12,steel);r(-74,-23,12,10,black)
   for(const x of [-74,-63])r(x,-24,2,12,brass)
   for(const y of [-23,-19,-15])r(-72,y,9,1,rim)
   for(const x of [-155]){
    for(const side of [-1,1]){
     r(x+side*8-2,-12,4,24,black);r(x+side*8-1,-11,2,22,brass)
    }
    for(let y=-9;y<=9;y+=6){
     r(x-7,y,15,3,dark);r(x-7,y,15,1,rim)
    }
   }
   c.restore()
  }
  c.translate(v.x,v.y);c.rotate(v.a);c.scale(rig.scale,rig.scale)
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
  if(v.trailer?.attached&&!v.preview){
   c.save();c.translate(-38,0);c.rotate(v.trailer.a-v.a)
   r(-32,-4,32,8,black);r(-32,-2,32,4,steel);r(-32,-2,32,1,edge)
   disc(0,0,6,black);disc(0,0,4,edge);disc(0,0,2,brass);c.restore()
  }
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
     const portrait=rig.seatedPortrait?.(players.find(p=>p.id===v.seats[i]),i,time)
     if(portrait||actor.naturalWidth){c.save();c.translate(x,18);c.rotate(Math.PI);if(portrait)c.drawImage(portrait,-23,-23,46,46);else c.drawImage(actor,-12,-12,24,25);c.restore()}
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
  rig.drawKit(c,v,deck,players)
  if(!globalThis.generatedField&&!v.preview&&(v.radMode||'local')==='local'){
   const {x,y}=rig.hotspot
   c.save();c.translate(x,y)
   c.font='bold 8px monospace';c.textAlign='center'
   for(const dx of [-46,46]){
    c.fillStyle='#171b1b';c.fillRect(dx-17,-12,34,26)
    c.fillStyle='#e3b852';c.fillRect(dx-15,-10,30,22)
    c.fillStyle='#211e19';c.fillText('RAD',dx,10)
    c.fillRect(dx-1,-5,3,3)
    for(let i=0;i<3;i++){
     c.beginPath();c.moveTo(dx,-4);c.arc(dx,-4,6,i*2*Math.PI/3,(2*i+1)*Math.PI/3);c.fill()
    }
   }
   c.restore()
  }
  if(!globalThis.generatedField&&!v.preview&&(v.airMode||'local')==='local'){
   const {x,y,radius}=rig.plume
   c.save();c.translate(x,y)
   for(let j=0;j<4;j++){
    const size=radius-j*34
    c.fillStyle='#c5d04322'
    for(let i=-size;i<size;i+=8){
     const half=4*Math.round(Math.sqrt(Math.max(0,size*size-(i+4)**2))/4)
     c.fillRect(-half,i,2*half,8)
    }
   }
   c.font='bold 9px monospace';c.textAlign='center'
   for(let i=0;i<8;i++){
    const dx=Math.round(Math.cos(i*Math.PI/4)*radius),dy=Math.round(Math.sin(i*Math.PI/4)*radius)
    c.fillStyle='#1c2119';c.fillRect(dx-28,dy-8,56,16)
    c.fillStyle='#f2d260';c.fillText('TOXIC AIR',dx,dy+3)
    for(let j=-28;j<28;j+=8)c.fillRect(dx+j,dy-8,4,2)
   }
   c.restore()
  }
  if(!v.preview){
   rig.swiftPlan(c,v,deck===3?'swiftInside':'swiftRoof')
   if(v.swift)for(let seat=0;seat<2;seat++){
    const id=v.swift.seats[seat];if(id==null)continue
    const frame=rig.seatedPortrait?.(players.find(p=>p.id===id),seat,time)
    if(frame){const pos=rig.transform(v.swift,31,seat?14:-10)
     c.save();c.translate(pos.x,pos.y);c.rotate(v.swift.a+Math.PI/2);c.drawImage(frame,-20,-20,40,40);c.restore()}
   }
   for(const bay of Object.keys(rig.bays)){
    if(bay==='swift'&&!v.swift)continue
    const h=rig.hatch(v,bay),body=bay==='swift'?v.swift:bay==='tanker'?v.trailer:v
    c.save();c.translate(h.x,h.y);c.rotate(body.a+(bay==='swift'?Math.PI/2:0))
    c.fillStyle='#171d1f';c.fillRect(-8,-3,16,6)
    c.fillStyle='#8a9692';c.fillRect(-7,-2,14,2)
    c.fillStyle=rig.parked(v,bay)?'#e6ae54':'#844634';c.fillRect(-3,-1,6,3)
    c.restore()
   }
   rig.effects(c,v,time,players[0])
  }
 }
}

// Vehicle fittings use local coordinates. Locations: rack, hand, floor,
// inside, roof, chassis, cab armour, trailer armour.
;(()=>{
 const r=globalThis.fieldScene172.tractor
 const rack={x:770,y:743},source={x:886,y:738},tap=v=>r.transform(v.trailer,-130,35)
 const catalog={
  shower:['Shower & drain',20,20,'inside'],tank:['Auxiliary water tank',28,18,'inside'],
  drum:['Water drum',16,16],filter:['Air filter',17,12,'inside'],boiler:['Water heater',16,17,'inside'],
  clean:['Air purifier',20,16,'inside'],radio:['Field radio',17,12],camera:['Surveillance camera',13,12,'roof'],
  gen:['Generator',24,17],cell:['Battery bank',17,12],heat:['Cabin heater',20,13,'inside'],
  solar:['Solar panel',39,20],aid:['First aid kit',13,10],single:['Single bed',43,17],
  double:['Double bed',44,30],gas:['Gas cylinder',12,12],kitchen:['Kitchen counter',32,17,'inside'],
  water:['Water filter',20,13,'inside'],ac:['Air conditioner',26,16,'roof'],fridge:['Refrigerator',18,18],
  tools:['Toolbox',17,10],crate:['Storage crate',20,17],plate:['Armour plate',30,7,'armour'],light:['Cabin light',10,6],toilet:['Portable toilet',15,18,'inside']
 }
 const stock=()=>Object.keys(catalog).flatMap(k=>Array.from({length:k==='plate'?24:['light','cell','solar','drum','crate','single','aid','camera'].includes(k)?4:1},()=>({k,loc:'rack',litres:0}))).map((a,id)=>({...a,id}))
 const near=(p,q,d)=>Math.hypot(p.x-q.x,p.y-q.y)<=d
 const hand=(v,p)=>v.kit.find(a=>a.loc==='hand'&&a.by===p.id)
 const count=(v,loc)=>v.kit.filter(i=>i.loc===loc&&i.k==='plate').length
 const burden=v=>count(v,'cab')+(v.trailer.attached?count(v,'side'):0)
 const capacity=v=>v.damage199?.tanker?.wreck?0:(v.damage199?.tanker?.leak?300:600)+(v.kit.some(i=>i.k==='tank'&&i.loc==='inside')?120:0)
 const waterName=v=>r.quality(v)+' · Water · '+Math.floor(v.water)+' / '+capacity(v)+' L'
 function tick(v,dt){
  if(v.line!=='tap'||dt<=0)return
  const amount=Math.min(capacity(v)-v.water,v.supply,dt*20)
  v.taint=r.mix(v,v.water,{taint:v.cleanCistern?0:1},amount)
  v.water+=amount;v.supply-=amount
  if(v.water>=capacity(v)||v.supply<=0)v.line=null
 }
 function access(v,p){
  const q=r.local(v.trailer,p),b=r.local(v,p)
  const trailer=(!v.running||!v.trailer.attached)&&p.deck!==3&&p.deck!==4&&(!!p.deck||Math.abs(q.x)<207&&Math.abs(q.y)<85)
  const swift=(!p.deck||p.deck>=3)&&v.swift&&!v.swift.running&&Math.abs(r.local(v.swift,p).x)<112&&Math.abs(r.local(v.swift,p).y)<61
  const truck=!p.deck&&!v.running&&Math.abs(b.x)<114&&Math.abs(b.y)<83
  return {swiftInside:swift&&p.deck!==4,swiftRoof:swift&&p.deck!==3,rack:!globalThis.generatedField&&!p.deck&&near(p,rack,54),inside:trailer,roof:trailer,side:trailer,chassis:truck,cab:truck}
 }
 const bounds={swiftInside:[-65,30,23],swiftRoof:[-66,30,24],inside:[-106,135,25],roof:[-142,140,27],chassis:[-68,-8,24],cab:[-70,70,42],side:[-145,145,40]}
 const masses={shower:34,tank:26,drum:8,filter:8,boiler:16,clean:19,radio:4,camera:2,gen:65,cell:28,heat:10,solar:17,aid:2,single:23,double:38,gas:15,kitchen:41,water:12,ac:37,fridge:44,tools:11,crate:12,plate:90,light:1,toilet:9}
 const mass=a=>masses[a.k]+(a.k==='drum'?a.litres:0)
 const service=k=>['shower','kitchen','water'].includes(k)?'water':['clean','filter'].includes(k)?'air':null
 function sources(v){
  return [{id:-1,x:-111,y:0,name:'Rear reservoir'},...v.kit.filter(a=>a.loc==='inside'&&['tank','drum'].includes(a.k)).map(a=>({...a,name:catalog[a.k][0]}))]
 }
 function outlet(v,a){
  if(a.loc!=='inside')return
  if(service(a.k)==='water')return sources(v).find(s=>s.id===a.source)
  if(service(a.k)==='air'&&Number.isInteger(a.ventX)&&Math.abs(a.ventY)===36)return {x:a.ventX,y:a.ventY}
 }
 function freeVent(v,x,y,skip){
  if(!Number.isInteger(x)||x< -100||x>129||Math.abs(y)!==36)return false
  return !v.kit.some(a=>a.id!==skip&&(a.loc==='side'&&a.y===y&&Math.abs(a.x-x)<23||a.loc==='inside'&&a.ventY===y&&Math.abs(a.ventX-x)<16))
 }
 function info(v,a){
  let msg=catalog[a.k][0]+' · '+mass(a)+' kg'
  if(a.k==='drum')msg+=' · '+r.quality(a)+' · '+a.litres+'/40 L'
  if(a.k==='plate')msg+=' · +3% fuel when fitted'
  if(a.loc==='inside'&&service(a.k)){
   const end=outlet(v,a)
   msg+=' · '+(!end?'Disconnected':service(a.k)==='water'?end.name+(a.k==='kitchen'?' · 0.5 L/drink':a.k==='water'?' · Recirculation':' · 10 L/use'):'Vented outside')
  }
  if(r.socket(a))msg+=' · '+(v.wires.some(pair=>pair.includes(a.id))?a.live?'Live':'Unpowered':'Unwired')
  return [msg,r.describe(v,a)].filter(Boolean).join(' · ')
 }
 // Ratings for the Meridian conversions. One field metre is twenty pixels.
 const bays={
  swift:{name:'Swift',limit:105,base:1820,tank:100},
  tractor:{name:'Mastodon',limit:180,base:7800,tank:300},
  tanker:{name:'Tanker',limit:600,base:4700}
 }
 function hatch(v,key){
  if(key==='swift')return r.transform(v.swift,-82,0)
  if(key==='tractor')return r.transform(v,-31,39)
  return r.transform(v.trailer,48,41)
 }
 function parked(v,key){
  if(key==='swift')return !v.swift.running
  return !v.running||key==='tanker'&&!v.trailer.attached
 }
 function accessible(v,key,p){
  if(key==='swift'&&p.deck>=3)return parked(v,key)&&v.kit.some(a=>a.k==='crate'&&a.loc===(p.deck===3?'swiftInside':'swiftRoof')&&near(p,r.transform(v.swift,a.x,a.y),24))
  return !p.deck&&!p.drag&&!(p.rider>=0)&&!(p.carrying>=0)&&!r.seated(v,p.id)&&
   parked(v,key)&&near(p,hatch(v,key),38)
 }
 function cargoKg(v,key){
  let kg=v.payload?.[key]||0
  for(const a of v.kit)if(a.loc==='cargo'&&a.bay===key)kg+=mass(a)
  return Math.round(kg*1000)/1000
 }
 function fuelFactor(v,key){
  if(key==='swift')return 1+.15*cargoKg(v,key)/bays.swift.limit
  const tow=v.trailer.attached
  return 1+.03*burden(v)+.10*cargoKg(v,'tractor')/bays.tractor.limit+
    (tow ? .15*cargoKg(v,'tanker')/bays.tanker.limit:0)
 }
 function cargoActions(v,p,add){
  const item=hand(v,p)
  for(const key of Object.keys(bays)){
   if(!accessible(v,key,p))continue
   const pos=key==='swift'&&p.deck>=3?p:hatch(v,key),name=bays[key].name+' cargo'
   if(item)add('stow:'+key,pos,name,'Stow '+catalog[item.k][0]+' · '+mass(item)+' kg')
   else for(const a of v.kit)if(a.loc==='cargo'&&a.bay===key)add('unload:'+a.id,pos,name,'Lift '+catalog[a.k][0]+' · '+mass(a)+' kg')
  }
 }
 function vehicleInfo(v,truck){
  const key=truck==='swift'?'swift':truck?'tractor':'tanker'
  const spec=bays[key],body=key==='swift'?v.swift:key==='tractor'?v:v.trailer
  const locations=key==='swift'?['swiftInside','swiftRoof']:truck?['chassis','cab']:['inside','roof','side']
  const items=v.kit.filter(a=>locations.includes(a.loc))
  const state=v.damage199?.[key]||{front:1,side:1,rear:1,rel:5}
  const load=cargoKg(v,key)
  const kg=items.reduce((sum,a)=>sum+mass(a),spec.base+load+(spec.tank?body.fuel*.84:v.water))
  const lines=[spec.name+' · '+Math.round(kg).toLocaleString('en')+' kg est.',
   'Cargo '+Number(load.toFixed(2))+' / '+spec.limit+' kg · '+(parked(v,key)?'Parked':'Engine on'),
   'Armour F / S / R   '+[state.front,state.side,state.rear].join(' / '),'REL '+state.rel+'/5'+(r.disabled(v,key)?' · DISABLED':'')+(state.leak?' · LEAK':'')+(state.cause&&state.rel<5?' · '+state.cause:''),
   'Side plates · Left '+items.filter(a=>a.k==='plate'&&a.intact199!==false&&a.y<0).length+' / Right '+items.filter(a=>a.k==='plate'&&a.intact199!==false&&a.y>0).length,
   items.length+' fittings · '+(key==='swift'?'Rear hatch':key==='tractor'?'Right chassis locker':'Right side locker')]
  if(items.some(a=>a.k==='tools'&&!a.broken199))lines.push('Toolbox · +1 Tech on service')
  if(state.scrap&&!state.wreck)lines.push('GM authorised dismantling · permanent')
  if(state.wreck)lines.push(state.stripped?'Stripped wreck':state.fire?'Fuel fire · keep clear':'Wreck · scavenge once')
  if(state.fault)lines.push('Breakdown · '+state.fault)
  if(state.job)lines.push(state.job.type+' · awaiting end of shift')
  if(state.driven&&!state.maintained)lines.push('Weekly service due · '+(28-(v.shift200||0)%28)+' shifts left')
  if(spec.tank){
   const factor=fuelFactor(v,key),perL=(key==='swift'?1/.014:60)/factor
   lines.push('Engine '+body.engine+'/3 · '+body.seats.filter(i=>i!=null).length+'/2 aboard',
    'Diesel '+body.fuel.toFixed(1)+' / '+r.capacity199(v,key)+' L · '+perL.toFixed(1)+' m/L',
    'Est. '+Math.floor(body.fuel*perL)+' m remaining · +'+Math.round((factor-1)*100)+'% fuel')
   lines.push(key==='swift'?'Map · 90/40 km per shift · 2/4 L per hex':v.trailer.attached?'Towing · 30/5 km per shift · 8/16 L per hex':'Solo · 60/10 km per shift · 4/8 L per hex')
  }else lines.push(waterName(v),(body.attached?'Attached':'Detached')+' · +'+Math.round(3*items.filter(a=>a.k==='plate').length+15*load/spec.limit)+'% fuel when towed')
  return lines.join('\n')
 }
 function mounts(k,loc){
  if(k!=='plate')return []
  const xs=loc==='side'?[-119,-85,-51,-17,17,51,85,119]:[-51,-17,17,51]
  const y=loc==='cab'?38:36
  return xs.flatMap(x=>[-y,y].map(y=>({x,y})))
 }
 const size=i=>{const [,w,h]=catalog[i.k];return i.rot%2?[h,w]:[w,h]}
 function allowed(k,l){
  if(l==='swiftInside')return ['toilet','single','double','aid','crate','tools','gas','drum'].includes(k)
  if(l==='swiftRoof')return ['crate','tools','drum','aid'].includes(k)
  const fixed=catalog[k][3]
  return fixed==='armour'?l==='cab'||l==='side':fixed?l===fixed:['inside','roof','chassis'].includes(l)
 }
 function valid(v,i){
  if(!allowed(i.k,i.loc)||!Number.isInteger(i.x)||!Number.isInteger(i.y)||![0,1,2,3].includes(i.rot))return false
  const slots=mounts(i.k,i.loc)
  if(slots.length&&(i.rot||!slots.some(s=>s.x===i.x&&s.y===i.y)))return false
  const [left,right,h]=bounds[i.loc],[w,d]=size(i)
  if(i.x-w/2<left||i.x+w/2>right||Math.abs(i.y)+d/2>h)return false
  if(['inside','roof'].includes(i.loc)&&(Math.abs(i.x+68)<8+w/2&&Math.abs(i.y+18)<7+d/2||i.x-w/2< -120&&Math.abs(i.y)<13+d/2))return false
  if(i.loc==='side'&&v.kit.some(a=>a.loc==='inside'&&a.ventY===i.y&&Math.abs(a.ventX-i.x)<23))return false
  return !v.kit.some(a=>a.loc===i.loc&&a.id!==i.id&&Math.abs(a.x-i.x)<(w+size(a)[0])/2+1&&Math.abs(a.y-i.y)<(d+size(a)[1])/2+1)
 }
 function options(v,p,add){
  if(r.seated(v,p.id)||v.hose===p.id||v.loose.some(t=>t.by===p.id))return false
  const item=hand(v,p),port=tap(v),atTap=!p.deck&&near(p,port,36),zones=access(v,p)
  if(v.line===p.id){
   if(atTap&&(!v.running||!v.trailer.attached)&&near(port,source,570)&&v.water<capacity(v))add('connectWater',port,waterName(v),'Connect water hose')
   add('reelWater',p,'Water hose','Reel in')
   return true
  }
  if(!globalThis.generatedField&&!p.deck&&near(p,source,58)&&!item){
   if(v.line==null&&v.supply>0)add('hoseWater',source,'Cistern · '+(v.cleanCistern?'Clean':'Contaminated')+' · '+Math.floor(v.supply)+' L','Take water hose')
   if(v.line==='tap')add('reelWater',source,waterName(v),'Stop filling')
  }
  r.interact(v,p,add)
  if(atTap){
   if(v.line==='tap')add('reelWater',port,waterName(v),'Disconnect hose')
   if(item?.k==='drum'){
    if(item.litres<40&&v.water>=1)add('drawWater',port,waterName(v),'Fill drum · '+item.litres+'/40 L')
    if(item.litres&&capacity(v)-v.water>=1)add('pourWater',port,waterName(v),'Empty drum into tank')
   }else if(!item){
    if(p.canteen>0&&p.taint)add('dumpWater',port,'Contaminated canteen','Discard dirty water')
    if(v.water>=1&&(p.canteen||0)<5)add('canteenWater',port,waterName(v),'Draw into canteen · '+(p.canteen||0)+'/5 L')
    add('readWater',port,waterName(v),'Check rear reservoir')
   }
  }
  if(!item&&p.packedWater>=.5&&(p.canteen||0)<5&&!p.taint)add('packedWater',p,'Packed water','Fill canteen from pack')
  if(p.canteen>=.5&&!item)add('drinkWater',p,'Canteen · '+(p.taint?'Contaminated · ':'')+p.canteen+'/5 L','Drink 0.5 L')
  cargoActions(v,p,add)
  if(!item&&p.deck===1){
   const shower=v.kit.find(i=>i.loc==='inside'&&i.k==='shower'&&near(p,r.transform(v.trailer,i.x,i.y),26))
   if(shower){
    const supply=r.supply(v,shower),state=r.quality(supply),heated=r.hot(v,shower)
    const name='Shower · '+state+' · '+(supply?.water??supply?.litres??0).toFixed(1)+' L'
    add('showerWater',p,name,state==='Contaminated'?'Filter water first':heated?'Hot decon · Full · 10 L':'Cold rinse · −50 pts · 10 L')
    if(r.residue(p).pack)add('laundryWater',p,name,'Wash packed clothing · '+(heated?'Full':'−50 pts')+' · 10 L')
   }
  }
  if(!item&&!p.deck)for(const a of v.kit)if(a.loc==='floor'&&near(p,a,30))add('lift:'+a.id,a,catalog[a.k][0],'Pick up')
  if(Object.values(zones).some(Boolean))add('outfit',zones.rack?rack:p,zones.rack?'Equipment stores':'Vehicle fittings',item?'Place · '+catalog[item.k][0]:zones.rack?'Browse & lift equipment':'Edit equipment')
  if(item){
   if(!p.deck)add('setDown',p,catalog[item.k][0]+(item.k==='drum'?' · '+item.litres+' L':''),'Set down here')
   add('storeKit',p,'Equipment stores','Return '+catalog[item.k][0])
  }
  return !!item
 }
 function use(v,p,key){
  const item=hand(v,p),zones=access(v,p)
  if(key.startsWith('stow:')){
   const bay=key.slice(5)
   if(!item||!bays[bay]||!accessible(v,bay,p))return 'Move to a parked cargo bay'
   if(cargoKg(v,bay)+mass(item)>bays[bay].limit)return 'Cargo weight limit reached'
   Object.assign(item,{loc:'cargo',bay,by:null,on:false,powered:false})
   return 'Stowed '+catalog[item.k][0]
  }
  if(key.startsWith('unload:')){
   const a=v.kit[Number(key.slice(7))]
   if(item||!a||a.loc!=='cargo'||!accessible(v,a.bay,p))return 'Cargo unavailable'
   delete a.bay
   Object.assign(a,{loc:'hand',by:p.id})
   return 'Carrying '+catalog[a.k][0]
  }
  if(key.startsWith('lift:')){
   const a=v.kit[Number(key.split(':')[1])]
   if(item||!a||!(a.loc==='floor'?!p.deck&&near(p,a,30):zones[a.loc]))return 'Equipment unavailable'
   if(a.k==='tank'&&a.loc==='inside'&&v.water>600)return 'Drain auxiliary tank first'
   v.wires=v.wires.filter(pair=>!pair.includes(a.id))
   for(const child of v.kit)if(child.source===a.id)child.source=null
   a.powered=false;a.on=false;delete a.ventX;delete a.ventY;delete a.source
   Object.assign(a,{loc:'hand',by:p.id})
   return 'Carrying '+catalog[a.k][0]
  }
  if(key.startsWith('place:')||key.startsWith('moveFit:')){
   const moving=key.startsWith('moveFit:')
   const [,id,loc,x,y,rot,end,side]=key.split(':')
   const target=moving?v.kit[+id]:item
   if(!target||target.id!==+id||!Object.hasOwn(bounds,loc)||!zones[loc])return 'Move closer to the vehicle'
   if(moving&&(item||target.loc!==loc))return 'Fitting unavailable'
   const a={...target,loc,x:+x,y:+y,rot:+rot}
   if(!valid(v,a))return 'Invalid or occupied position'
   if(service(a.k)==='water'){
    if(!end||!sources(v).some(s=>s.id===+end))return 'Choose a water source'
    a.source=+end
   }else if(service(a.k)==='air'){
    if(!freeVent(v,+end,+side,target.id))return 'Choose an open exterior vent position'
    a.ventX=+end;a.ventY=+side
   }
   Object.assign(target,a,{by:null})
   return catalog[target.k][0]+' installed'
  }
  switch(key){
   case 'storeKit':Object.assign(item,{loc:'rack',by:null});break
   case 'setDown':Object.assign(item,{loc:'floor',x:p.x,y:p.y,rot:0,by:null});break
   case 'hoseWater':v.line=p.id;break
   case 'connectWater':v.line='tap';break
   case 'reelWater':v.line=null;break
   case 'drawWater':{const n=Math.min(Math.floor(v.water),40-item.litres);item.taint=r.mix(item,item.litres,v,n);v.water-=n;item.litres+=n;return 'Drum · '+item.litres+'/40 L'}
   case 'pourWater':{const n=Math.min(Math.floor(capacity(v)-v.water),item.litres);v.taint=r.mix(v,v.water,item,n);v.water+=n;item.litres-=n;break}
   case 'packedWater':{const n=Math.min(p.packedWater,5-(p.canteen||0));p.packedWater-=n;p.canteen=(p.canteen||0)+n;return 'Canteen · '+p.canteen+'/5 L'}
   case 'canteenWater':{const n=Math.min(Math.floor(v.water),5-(p.canteen||0));p.taint=r.mix(p,p.canteen||0,v,n);v.water-=n;p.canteen=(p.canteen||0)+n;return 'Canteen · '+p.canteen+'/5 L'}
   case 'dumpWater':p.canteen=0;p.taint=0;return 'Canteen emptied'
   case 'drinkWater':p.canteen-=.5;return r.drink(p,p)
   case 'laundryWater':
   case 'showerWater':return r.decon(v,p,key==='laundryWater')
   case 'readWater':return waterName(v)
   default:return
  }
  return key.endsWith('Water')?waterName(v):'Equipment put away'
 }
 Object.assign(r,{bays,hatch,parked,accessible,cargoKg,fuelFactor,service,mass,sources,outlet,freeVent,info,vehicleInfo,catalog,hand,stock,tick,options178:options,use178:use,capacity,burden,valid,access,mounts,allowed,size,bounds,source,tap,rack})
})()

;if(typeof Image!=='undefined'){
 const r=globalThis.fieldScene172.tractor
 const ink='#15191d',steel='#555f60',edge='#aca891',bone='#d1c6a8',gold='#d59e52',blue='#56b4c2',red='#944335'
 const reuse={tools:'toolbox_small_1',crate:'box_wood_1'}
 r.icon=(c,k)=>{
  const [,w,h]=r.catalog[k],sprite=r.frames?.[reuse[k]]
  c.save();c.imageSmoothingEnabled=false;c.translate(-Math.floor(w/2),-Math.floor(h/2))
  const b=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const o=(x,y,d,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,Math.PI*2);c.fill()}
  const frame=(col=steel)=>{b(0,0,w,h,ink);b(1,1,w-2,h-2,col);b(1,1,w-2,1,edge)}
  if(k!=='shower')b(1,2,w,h,'#10141988')
  if(sprite)c.drawImage(sprite,0,0,w,h)
  else{
   if(k!=='shower')frame()
   switch(k){
    case 'toilet':
     frame('#585d53');b(1,1,13,4,'#aaa99a');o(7,10,6,'#c8c7aa');o(7,10,4,'#41463f');b(10,2,2,1,steel);break
    case 'gen':
     frame('#aa7037');b(2,2,20,13,ink);b(3,3,8,11,'#aa4833')
     o(7,6,3,'#542e27');o(7,6,2,edge);b(4,11,6,2,gold)
     for(let i=4;i<14;i+=2)b(12,i,6,1,edge)
     b(19,4,2,9,steel);b(19,4,2,2,red)
     for(const y of [0,15])b(1,y,22,2,'#393638')
     break
    case 'tank':
     frame('#495e64');b(2,2,24,14,'#8dafa9');b(3,3,22,3,'#c0caba')
     for(const x of [5,21]){b(x,1,3,16,ink);b(x,2,1,14,steel)}
     o(14,9,5,steel);o(14,9,4,ink);o(14,9,3,blue);b(13,7,3,1,bone);break
    case 'fridge':
     frame('#babdb5');b(2,2,14,13,'#8a9995');b(2,2,14,3,bone)
     b(2,6,14,1,ink);b(3,8,2,6,steel);b(4,8,1,5,bone)
     b(12,3,3,2,blue);b(1,15,16,2,steel);break
    case 'clean':case 'ac':
     frame(k==='ac'?'#adafa4':'#43706c')
     o(8,8,7,steel);o(8,8,6,ink)
     for(let j=0;j<4;j++){
      c.save();c.translate(8,8);c.rotate(j*Math.PI/2);b(0,-5,2,4,edge);b(2,-4,1,2,bone);c.restore()
     }
     o(8,8,2,steel);o(8,8,1,bone)
     b(15,3,w-17,10,ink);for(let y=4;y<13;y+=2)b(16,y,w-18,1,edge)
     b(w-5,1,3,2,'#83e6aa');break
    case 'filter':
     frame('#667974');b(2,2,13,8,ink)
     for(let x=3;x<=12;x+=3){b(x,3,2,6,bone);b(x,4,1,5,'#908668')}
     b(14,3,2,6,blue);break
    case 'heat':
     frame('#624c42');b(2,2,16,9,ink)
     for(let x=3;x<=13;x+=3){b(x,3,2,7,'#b64423');b(x,4,1,5,'#ffbc5c')}
     o(16,4,1,edge);b(15,8,2,1,red);break
    case 'single':case 'double':
     frame('#614d3a');b(2,2,w-4,h-4,bone)
     for(let y=3;y<h-5;y+=13){b(3,y,8,10,edge);b(3,y,7,9,'#e2d9bf')}
     b(13,2,w-15,h-4,'#545e50');b(14,2,3,h-4,'#7f876b')
     for(let x=20;x<w-3;x+=7)b(x,4,1,h-8,'#414a3c')
     break
    case 'shower':
     o(10,10,10,ink);o(10,10,9,edge);o(10,10,8,'#474f52');o(10,10,7,'#88948d')
     o(10,11,3,ink);for(let x=8;x<13;x+=2)b(x,10,1,3,edge)
     b(9,0,2,6,steel);b(7,4,6,2,bone);b(8,6,1,2,blue);b(11,6,1,2,blue)
     o(5,5,1,red);o(15,5,1,blue);break
    case 'kitchen':
     frame('#94785c');b(3,3,12,11,ink);b(4,4,10,9,steel);o(9,8,2,ink);b(8,1,2,5,edge)
     for(let y of [5,12])for(let x of [20,27]){o(x,y,3,ink);o(x,y,1,red)}break
    case 'light':frame('#807153');b(2,1,6,4,'#ffe2a4');break
    case 'solar':
     frame(edge);b(2,2,w-4,h-4,'#263747')
     for(let x=3;x<w-3;x+=6)for(let y=3;y<h-2;y+=5){b(x,y,5,4,'#455d72');b(x,y,5,1,'#74889a')}break
    case 'drum':case 'gas':
     o(w/2,h/2,w/2,ink);o(w/2,h/2,w/2-1,k==='gas'?red:'#426e82')
     o(w/2,h/2,w/2-3,steel);o(w/2,h/2,w/2-4,k==='gas'?red:blue);o(5,4,2,ink);b(5,3,2,2,gold);break
    case 'aid':frame(red);b(5,2,3,6,bone);b(3,4,7,2,bone);break
    case 'cell':frame('#393e38');b(2,1,4,3,red);b(11,1,4,3,ink);b(4,6,9,3,gold);break
    case 'camera':o(6,6,5,edge);b(5,2,8,8,ink);b(6,3,6,5,steel);b(11,3,2,5,blue);b(6,7,1,1,red);break
    case 'radio':
     frame('#774d32');b(2,2,13,8,ink);b(3,3,8,3,'#90a876');o(13,4,1,gold)
     for(let x=3;x<15;x+=2)b(x,7,1,2,edge);b(1,-4,1,6,ink);break
    case 'plate':
     frame('#585849');for(let x of [3,24]){b(x,0,3,h,ink);b(x+1,1,1,h-2,gold)}b(9,3,10,1,edge);break
    case 'boiler':
     frame('#5f5145');o(8,8,7,ink);o(8,8,6,'#a66646');o(8,8,4,bone)
     b(8,5,1,4,red);b(3,13,3,3,blue);b(10,13,3,3,red);break
    case 'water':
     for(let x=3;x<w-3;x+=5){b(x,2,4,h-4,k==='water'?bone:'#9f7152');b(x,2,4,2,k==='water'?blue:red);b(x+2,4,1,h-7,edge)}break
    default:
     b(2,3,w-4,h-5,ink)
     for(let x=3;x<w-3;x+=3)b(x,4,1,h-7,k==='heat'?gold:edge)
     if(['clean','ac','gen'].includes(k)){o(8,8,6,steel);o(8,8,4,ink);b(7,4,2,8,edge);b(4,7,8,2,edge)}
     b(w-4,2,2,2,k==='heat'?red:blue)
   }
  }
  c.restore()
 }
 r.pipe=(c,a,end,inside,ok=true)=>{
  const water=r.service(a.k)==='water'
  c.save();c.lineJoin='round'
  if(inside){
   c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x,end.y);c.lineTo(end.x,end.y)
   for(const [width,color] of [[4,ink],[2,ok?(water?blue:edge):red]]){
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
   }
  }
  if(!water){
   c.fillStyle=ink;c.fillRect(end.x-7,end.y-4,14,8)
   c.fillStyle=ok?edge:red
   for(let x=-5;x<7;x+=2)c.fillRect(end.x+x,end.y-3,1,6)
  }
  c.restore()
 }
 r.drawKit=(c,v,deck,players)=>{
  c.save();c.imageSmoothingEnabled=false
  const port=r.tap(v),valve=v.line==='tap'?port:players.find(a=>a.id===v.line)
  const label=(p,name,col)=>{
   c.font='bold 9px monospace';c.textAlign='center'
   const w=c.measureText(name).width+10
   c.fillStyle='#101619eb';c.fillRect(p.x-w/2,p.y-16,w,13);c.fillStyle=col;c.fillText(name,p.x,p.y-6)
  }
  if(!v.preview){
   for(const spot of v.waste||[]){
    if(spot.deck>=3||(spot.deck===1)!==(deck===1))continue
    const pt=spot.deck?r.transform(v.trailer,spot.x,spot.y):spot
    c.fillStyle=spot.kind==='bladder'?'#a694437e':'#4a3225'
    c.fillRect(pt.x-4,pt.y-2,spot.kind==='bladder'?11:6,4);c.fillRect(pt.x-2,pt.y-4,4,2)
    c.fillStyle=spot.kind==='bladder'?'#c5b26a71':'#705239';c.fillRect(pt.x+1,pt.y,3,2)
   }
   if(!globalThis.generatedField){label(r.rack,'FITTINGS',gold);label(r.source,'WATER',blue)}
   if(valve&&!globalThis.generatedField){
    const s=r.source;c.beginPath();c.moveTo(s.x,s.y)
    c.bezierCurveTo(s.x,s.y-80,valve.x+60,valve.y+25,valve.x,valve.y)
    for(const [w,col] of [[6,ink],[3,'#28698b'],[1,blue]]){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
   }
   if(v.line==='tap'||players.some(t=>Math.hypot(t.x-port.x,t.y-port.y)<55))label({x:port.x,y:port.y+36},Math.floor(v.water)+' / '+r.capacity(v)+' L',blue)
  }
  c.translate(port.x,port.y);c.rotate(v.trailer.a)
  c.fillStyle=ink;c.fillRect(-6,-4,12,12);c.fillStyle=blue;c.fillRect(-4,-3,8,8)
  c.fillStyle=ink;c.fillRect(-2,-1,4,4);c.fillRect(-3,6,11,4);c.fillStyle=blue;c.fillRect(-2,7,9,2);c.fillRect(6,8,2,4);c.fillStyle=ink;c.fillRect(-8,-14,16,5)
  c.fillStyle=blue;c.fillRect(-7,-13,14*v.water/r.capacity(v),3);c.restore()
  c.save();c.translate(v.trailer.x,v.trailer.y);c.rotate(v.trailer.a)
  if(!v.hidePipes)for(const a of v.kit){
   const end=r.outlet(v,a)
   if(end)r.pipe(c,a,end,deck===1)
   if(deck===1&&a.loc==='inside'&&['shower','kitchen'].includes(a.k)){
    for(const [k,colour,enabled] of [['boiler','#d87652',a.hot!==false],['gas','#ecc057',a.k==='kitchen'&&a.gas!==false]]){
     const unit=r.indoor(v,k)
     if(!enabled||!unit)continue
     c.beginPath();c.moveTo(a.x,a.y);c.lineTo(unit.x,a.y);c.lineTo(unit.x,unit.y)
     c.strokeStyle=ink;c.lineWidth=3;c.stroke();c.strokeStyle=colour;c.lineWidth=1.5;c.stroke()
    }
   }
  }
  c.restore()
  for(const a of v.kit){
   if(a.loc==='swiftInside'||a.loc==='swiftRoof'||a.loc==='cargo'||a.loc==='hand'||a.loc==='rack'||(a.loc==='inside'&&deck!==1)||(a.loc==='roof'&&deck===1))continue
   const base=a.loc==='floor'?null:['cab','chassis'].includes(a.loc)?v:v.trailer
   const pos=base?r.transform(base,a.x,a.y):a
   if(a.k==='light'&&a.powered){
    const glow=c.createRadialGradient(pos.x,pos.y,2,pos.x,pos.y,72)
    glow.addColorStop(0,'#ffe49aab');glow.addColorStop(1,'#ffca6700')
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=glow;c.fillRect(pos.x-72,pos.y-72,144,144);c.restore()
   }
   c.save();c.translate(Math.round(pos.x),Math.round(pos.y));c.rotate((base?.a||0)+(a.rot||0)*Math.PI/2);r.icon(c,a.k);c.restore()
  }
 }
}

;if(typeof document!=='undefined'){
 const r=globalThis.fieldScene172.tractor
 r.editor=(v,p,send,latest=()=>v)=>{
  if(document.querySelector('#fit178'))return
  let held=r.hand(v,p),editing=false,drag=null
  const access=r.access(v,p)
  const names={swiftInside:'Swift interior',swiftRoof:'Swift roof',inside:'Interior',roof:'Roof',chassis:'Truck frame',cab:'Cab armour',side:'Tank armour'}
  const zones=Object.keys(names).filter(l=>access[l]&&(!held||r.allowed(held.k,l)))
  const dlg=document.body.appendChild(document.createElement('dialog'));dlg.id='fit178'
  dlg.innerHTML=`<style>
  #fit178{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(940px,96vw);max-height:88vh;overflow:auto;padding:22px;background:linear-gradient(120deg,#252b2b,#121819);color:#d7d5c6;border:1px solid #857963;box-shadow:0 15px 70px #000c;font:14px system-ui;text-align:left}
  #fit178::backdrop{background:#07090baf}
  #fit178 h2{font:600 23px Georgia;color:#eee5ce;margin:6px 0 14px}
  #fit178 small{font:11px monospace;color:#e6b56e;letter-spacing:1.3px}
  #fit178 button{position:static;display:inline-flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;color:#e4dfcf;font:13px system-ui;background:#303737;padding:9px 12px;border:1px solid #525850;border-radius:2px;text-transform:none;white-space:normal;height:auto;width:auto}
  #fit178 button:hover,#fit178 button.on{border-color:#d2ac6a;background:#514634}
  #fit178 button:disabled{opacity:.45;cursor:default}
  #fit178 canvas{position:static;display:block;image-rendering:pixelated;pointer-events:auto;transform:none;margin:0;height:auto}
  #fit178 .parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(196px,1fr));gap:6px}
  #fit178 .parts button{justify-content:start;text-align:left;padding:6px}
  #fit178 .parts canvas{width:50px;flex-shrink:0}
  #fit178 .parts em{display:block;font:11px monospace;color:#c2b699;margin-top:4px}
  #fit178 .plan{width:100%;background:#101617;cursor:crosshair;margin:12px 0}
  #fit178 .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  #fit178 p{margin:12px 0;line-height:1.5;color:#c0c4bc}
  #fit178{background:repeating-linear-gradient(#0c1b21 0 2px,#0d1e24 2px 4px);border:2px solid #59757a;box-shadow:inset 0 0 0 3px #071014,0 0 0 3px #071014,8px 8px #0008;font:13px monospace}
  #fit178 h2{font:bold 19px monospace;letter-spacing:1px;text-transform:uppercase;color:#ffe0a0;padding-left:10px;border-left:6px solid #e7aa57}
  #fit178 button{border-radius:0;background:#152931;border:2px solid;border-color:#49636a #081216 #081216 #49636a;font:600 12px monospace;color:#d0dddb}
  #fit178 button:hover,#fit178 button.on{background:#294947;border-color:#8dcdbd;color:#fff3c7}
  #fit178 .plan{outline:2px solid #385358;background-color:#081418;background-image:linear-gradient(#26424744 1px,transparent 1px),linear-gradient(90deg,#26424744 1px,transparent 1px);background-size:18px 18px}
  #fit178 p{color:#abd0cb;min-height:2.9em}
  </style><button style="float:right">Close ×</button><small>LAST SERVICE &nbsp; / &nbsp; VEHICLE WORKSHOP</small><h2></h2><div class="row"></div><section></section><p></p><div class="parts"></div>`
  const q=s=>dlg.querySelector(s),close=()=>dlg.close()
  q('button').onclick=close
  dlg.onclose=()=>dlg.remove()
  for(const e of ['pointerdown','mousedown','click','wheel','keydown','contextmenu'])dlg.addEventListener(e,ev=>ev.stopPropagation())
  dlg.showModal()
  const act=key=>{close();send(key)}
  const button=(parent,text,fn)=>{const b=parent.appendChild(document.createElement('button'));b.textContent=text;b.onclick=fn;return b}
  const part=(a,n)=>{
   const [name,,,site]=r.catalog[a.k]
   const b=button(q('.parts'),'',()=>act('lift:'+a.id))
   b.title=r.info(v,a)
   b.onmouseenter=()=>q('p').textContent=r.info(v,a)
   const art=b.appendChild(document.createElement('canvas'));art.width=60;art.height=44
   const c=art.getContext('2d');c.translate(30,22);r.icon(c,a.k)
   const text=b.appendChild(document.createElement('span'));text.textContent=name
   text.appendChild(document.createElement('em')).textContent=(a.loc==='rack'?(site?site==='armour'?'Exterior':names[site]+' · '+r.mass(a)+' kg':'Portable')+' ×'+n:'Lift · '+names[a.loc])+(a.k==='drum'?' · '+a.litres+' L':'')
  }
  if(!held&&access.rack){
   q('h2').textContent='Equipment stores'
   q('p').textContent='Select an item to lift it. Walk to the truck or tanker and press Space to place it. Use Q to cycle nearby actions.'
   for(const k of Object.keys(r.catalog)){
    const items=v.kit.filter(i=>i.loc==='rack'&&i.k===k)
    for(const litres of new Set(items.map(i=>i.litres))){
     const group=items.filter(i=>i.litres===litres);part(group[0],group.length)
    }
   }
   return
  }
  const fuel='Fuel +'+3*r.burden(v)+'% · '+Math.floor(v.water)+' / '+r.capacity(v)+' L water'
  q('h2').textContent=held?'Place '+r.catalog[held.k][0]:'Vehicle fittings'
  if(!zones.length){
   q('p').textContent='Carry this item to '+(r.catalog[held.k][3]==='armour'?'an exterior side rail.':'the tanker.')+' Open the fittings menu again when you reach it.'
   button(q('.row'),'Return to stores',()=>act('storeKit'));return
  }
  const systems=document.createElement('div')
  systems.className='row';systems.style.gap='6px';q('.parts').after(systems)
  const ledger=document.createElement('p');systems.before(ledger)
  function refresh(){
   if(!dlg.open)return
   const state=latest()
   if(!state)return
   ledger.hidden=loc==='swiftInside'||loc==='swiftRoof'
   ledger.style.cssText='padding:10px;border-left:3px solid #ca9e62;background:#111a1c;color:#a6d9ce;font:12px monospace';ledger.textContent='POWER  ·  '+r.summary(state,loc==='chassis'||loc==='cab')+' · Tank '+r.quality(state)+' · Cabin pollution '+Math.round(state.cabinAir||0)+'% · Intake '+(state.intake||0)+'%'
   const signature=r.quality(state)+JSON.stringify(state.wires)+JSON.stringify(state.kit.map(a=>[a.loc,a.x,a.y,a.live,a.on,a.hot,a.gas,a.source,a.powered,['water','shower'].includes(a.k)?r.describe(state,a):null,Math.floor(a.diesel*10),Math.floor(a.grams)]))
   if(start||systems.dataset.code===signature)return
   systems.dataset.code=signature;systems.replaceChildren()
   if(!editing)v=state
   for(const a of state.kit){
    if(!access[a.loc]||!['roof','inside','chassis'].includes(a.loc))continue
    const add=(label,cmd)=>{const b=button(systems,label,()=>send('utility:'+a.id+':'+cmd));b.title=cmd==='feed'?'Cycle water supply':cmd==='refuel'?'Transfer diesel from truck':'Toggle '+cmd;if(cmd==='toggle'&&a.on)b.style.borderColor=a.powered||a.k==='gen'?'#80caba':'#dc8058'}
    const name=r.catalog[a.k][0]
    if(r.draw[a.k]||a.k==='gen')add(name+' · '+r.describe(state,a),'toggle')
    if(a.k==='gen')add('Transfer up to 5 L diesel','refuel')
    if(r.service(a.k)==='water'){
     add(name+' · '+(r.outlet(state,a)?.name||'Choose source')+(a.k==='shower'?' · '+r.describe(state,a):''),'feed')
     if(a.k!=='water'&&r.indoor(state,'boiler'))add(name+' · heater '+(a.hot===false?'off':'linked'),'heat')
     if(a.k==='kitchen'&&r.indoor(state,'gas'))add('Hob · '+(a.gas===false?'link gas':r.indoor(state,'gas').grams+' g linked'),'gas')
    }
   }
   if(!editing&&!held)draw()
  }
  const canvas=q('section').appendChild(document.createElement('canvas'))
  canvas.className='plan';canvas.width=1080;canvas.height=318
  const c=canvas.getContext('2d')
  let loc=zones[0],rot=0,at=null,candidate=null,pending=null,link=null
  let wiring=false,ports=[],start=null,cursor=null
  const cables=button(q('.row'),'Cables',()=>{
   wiring=!wiring;start=cursor=null
   cables.classList.toggle('on',wiring)
   cables.textContent=wiring?'Done wiring':'Cables'
   draw()
  })
  const legend=document.createElement('div')
  legend.style.cssText='font:bold 12px monospace;margin:10px 0'
  for(const [type,col] of Object.entries(r.colours)){
   const label=legend.appendChild(document.createElement('span'))
   label.style.color=col;label.style.marginRight='16px';label.textContent='■ '+type.toUpperCase()
  }
  q('section').before(legend)
  const nearest=pt=>ports.find(a=>Math.hypot(pt.x-a.x,pt.y-a.y)<=(a.remote?11:5.95))
  function board(truck,zoom){
   q('h2').textContent='Utility sockets'
   const hint=q('p')
   hint.textContent='Drag between matching colours. Repeat to disconnect. Dashed cables have no power. Select a fitting in edit mode to reroute air.'
   const pos=(a,type='power')=>ports.find(b=>b.id===a.id&&b.type===type)
   r.routes(c,v,a=>a,zoom,ports,loc==='inside')
   const target=cursor&&nearest(cursor)
   if(start&&cursor){
    c.beginPath();c.moveTo(start.x,start.y);c.lineTo(cursor.x,cursor.y)
    c.lineWidth=1.2;c.strokeStyle=target&&target!==start&&!r.connection(v,start,target)?'#ff5045':r.colours[start.type];c.stroke()
   }
   for(const a of ports){
    const focus=a===target||a===start,col=r.colours[a.type]
    if(a.remote){
     c.fillStyle='#1b292c';c.fillRect(a.x-18,a.y-13,36,26)
     c.fillStyle=col;c.font='bold 4px monospace';c.textAlign='center'
     c.fillText(names[a.loc].toUpperCase(),a.x,a.y-7)
     c.fillText(r.catalog[a.k][0],a.x,a.y+10,34)
    }
    const d=focus?5:4;c.beginPath();c.rect(a.x-d,a.y-d,d*2,d*2)
    c.fillStyle='#101619';c.fill();c.strokeStyle=focus?'#fff':col;c.lineWidth=.8;c.stroke()
    c.fillStyle=col;c.fillRect(a.x-1.6,a.y-1.6,3.2,3.2)
   }
   const name=a=>a.id===-1?'Rear reservoir':names[a.loc]+' · '+r.catalog[a.k][0]+' #'+a.id
   if(!ports.length)hint.textContent='No sockets on this deck.'
   if(start&&target&&start!==target){
    const cmd=r.connection(v,start,target)
    const remove=cmd&&(cmd.startsWith('unwire')||cmd.endsWith(':off')||cmd.startsWith('utility')&&v.kit[+cmd.split(':')[1]][start.type]!==false)
    hint.textContent=(cmd?remove?'Disconnect ':'Connect ':'Incompatible sockets · ')+name(start)+' ↔ '+name(target)
   }else if(start||target){
    const a=start||target
    hint.textContent=a.type.toUpperCase()+' · '+name(a)+(a.type==='air'?' · Use Reroute in edit mode':a.type==='power'?' · '+r.describe(v,a):'')
   }
   for(const [i,j] of v.wires){
    const a=pos({id:i}),b=pos({id:j})
    if(a&&b)button(q('.parts'),'×  '+name(a)+' ↔ '+name(b),()=>send('unwire:'+i+':'+j))
   }
  }
  const resetPipe=()=>{pending=link=null;at=editing?{x:held.x,y:held.y}:null;draw()}
  const back=button(q('.row'),'Reposition',resetPipe)
  const rotate=button(q('.row'),'Rotate · R',()=>{rot=(rot+1)%4;draw()})
  const apply=button(q('.row'),'Save position',()=>{
   if(!candidate)return
   if(r.service(held.k)&&!r.outlet(v,held)){pending=candidate;at=null;draw();return}
   commit(candidate,r.service(held.k)==='water'?[held.source]:r.service(held.k)?[held.ventX,held.ventY]:[])
  })
  const reroute=button(q('.row'),'Reroute',()=>{if(candidate){pending=candidate;at=null;draw()}})
  const lift=button(q('.row'),'Lift',()=>act('lift:'+held.id))
  const cancel=button(q('.row'),'Cancel edit',()=>{dlg.style.height='';editing=false;held=null;rot=0;drag=null;resetPipe()})
  dlg.addEventListener('keydown',e=>{
   if(e.code==='Escape'&&wiring){e.preventDefault();cables.click();return}
   if(e.code==='KeyR'&&!e.repeat&&held&&held.k!=='plate'&&!pending){e.preventDefault();rotate.click()}
  })
  const tabs=zones.map(z=>button(q('.row'),names[z],()=>{loc=z;rot=0;wiring=false;resetPipe()}))
  const pointer=e=>{
   const b=canvas.getBoundingClientRect(),z=loc==='cab'||loc==='chassis'?3.3:2.92
   return {x:((e.clientX-b.left)/b.width-.5)*1080/z,y:((e.clientY-b.top)/b.height*canvas.height-159)/z}
  }
  function route(){
   link=null
   const water=r.service(pending.k)==='water'
   c.lineWidth=1;c.strokeStyle=water?'#73dcee':'#d6b578'
   q('h2').textContent=water?'Connect water supply':'Route exterior vent'
   q('p').textContent=water?'Drag the blue pipe to the rear reservoir or an installed water tank or drum.':'Drag the outlet to either highlighted exterior wall. Keep vents and armour clear.'
   let end=at||pending
   if(water){
    for(const s of r.sources(v)){
     c.beginPath();c.arc(s.x,s.y,12,0,Math.PI*2);c.stroke()
     if(s.id===-1){c.fillStyle='#63bace66';c.fillRect(-145,-24,37,48)}
     if(at&&(Math.hypot(s.x-at.x,s.y-at.y)<13||s.id===-1&&at.x< -106&&at.x> -160&&Math.abs(at.y)<32)){
      link=[s.id];end=s;q('p').textContent='Connect to '+s.name+' · '+Math.floor(s.k==='drum'?s.litres:v.water)+' L available'
     }
    }
   }else{
    for(const y of [-36,36]){c.fillStyle='#ebb25b66';c.fillRect(-100,y-4,229,8)}
    if(at&&Math.abs(at.y)>=24&&Math.abs(at.y)<=50){
     end={x:Math.round(at.x),y:Math.sign(at.y)*36}
     if(r.freeVent(v,end.x,end.y,held.id))link=[end.x,end.y]
     else q('p').textContent='Outlet blocked. Move along the highlighted strip.'
    }
   }
   r.pipe(c,pending,end,true,!!link||!at)
   c.save();c.translate(pending.x,pending.y);c.rotate(rot*Math.PI/2);r.icon(c,pending.k);c.restore()
  }
  const draw=()=>{
   back.style.display=pending?'':'none'
   rotate.style.display=held&&held.k!=='plate'&&!pending?'':'none'
   for(const b of [apply,lift,cancel,reroute])b.style.display=editing&&!pending?'':'none'
   if(!held||!r.service(held.k))reroute.style.display='none'
   for(const b of tabs)b.disabled=editing
   if(!held)q('h2').textContent='Vehicle fittings'
   systems.style.display=held?"none":""
   if(editing)apply.disabled=reroute.disabled=true
   if(held)q('h2').textContent=(editing?'Edit ':'Place ')+r.catalog[held.k][0]
   tabs.forEach((b,i)=>b.classList.toggle('on',zones[i]===loc))
   const swift=loc==='swiftInside'||loc==='swiftRoof'
   const truck=loc==='cab'||loc==='chassis',zoom=truck?3.3:2.92
   const preview={...v,hidePipes:wiring,preview:true,x:truck?0:420,y:0,a:0,trailer:{...v.trailer,x:truck?-420:0,y:0,a:0},loose:[],seats:[null,null],hose:null,kit:v.kit.filter(i=>i.loc!=='floor'&&(!editing||i.id!==held.id))}
   legend.hidden=!wiring
   cables.style.display=held||swift?'none':''
   if(wiring&&!start){
    let count=0
    ports=r.terminals(v,a=>{
     if(a.loc===(truck?'chassis':loc==='inside'?'inside':'roof'))return a
     if(!r.socket(a)||!v.trailer.attached&&(a.loc==='chassis')!==truck)return
     const i=count++
     return {remote:true,x:(i%8-3.5)*39,y:159/zoom+14+29*Math.floor(i/8)}
    })
   }
   const height=318+(wiring?Math.ceil(ports.filter(a=>a.remote).length/8)*Math.ceil(29*zoom):0)
   if(canvas.height!==height)canvas.height=height
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1080,height)
   c.translate(540,159);c.scale(zoom,zoom);c.imageSmoothingEnabled=false
   if(swift)r.swiftPlan(c,{...preview,swift:{...v.swift,x:0,y:0,a:0}},loc)
   else r.paint(c,preview,0,[],null,loc==='inside'?1:2)
   q('.parts').replaceChildren()
   if(wiring){board(truck,zoom);return}
   if(!held){
    const list=v.kit.filter(a=>a.loc===loc)
    for(const a of list)part(a)
    q('p').textContent=fuel+' · '+(list.length?'Drag a fitting to move it, or select it and press R to rotate. Use the list to lift it.':'Empty. Collect equipment at the south-wall fittings rack.')
    return
   }
   if(pending){route();return}
   const slots=r.mounts(held.k,loc)
   if(!slots.length){
    const [left,right,height]=r.bounds[loc]
    c.fillStyle='#62e0d318';c.fillRect(left,-height,right-left,2*height)
    c.strokeStyle='#7bd1bd';c.lineWidth=.5;c.strokeRect(left,-height,right-left,2*height)
   }
   c.lineWidth=.7
   for(const s of slots){
    const a={...held,...s,loc,rot:0},[w,h]=r.size(a)
    c.fillStyle=r.valid(v,a)?'#72e3c75c':'#d472574d';c.strokeStyle=r.valid(v,a)?'#95edd7':'#e37862'
    c.fillRect(s.x-w/2,s.y-h/2,w,h);c.strokeRect(s.x-w/2,s.y-h/2,w,h)
   }
   q('p').textContent=(slots.length?'Click a green mount to install.':'Click to place. Keep the hatch and ladder clear.')+'  ·  '+fuel+(held.k==='plate'?'  ·  +3% per towed or cab plate':'')
   candidate=null
   if(!at)return
   let pos={x:Math.round(at.x),y:Math.round(at.y)}
   if(!slots.length){
    const [left,right,h]=r.bounds[loc],[w,d]=r.size({...held,rot})
    if(pos.x>=left&&pos.x<=right&&Math.abs(pos.y)<=h){
     pos.x=Math.max(left+Math.ceil(w/2),Math.min(right-Math.ceil(w/2),pos.x))
     pos.y=Math.sign(pos.y)*Math.min(Math.abs(pos.y),h-Math.ceil(d/2))
    }
   }
   if(slots.length){
    pos=slots.find(s=>Math.abs(s.x-at.x)<=r.size(held)[0]/2+1&&Math.abs(s.y-at.y)<=r.size(held)[1]/2+1)
    if(!pos)return
   }
   const a={...held,...pos,loc,rot},ok=r.valid(v,a)
   if(editing){
    apply.disabled=reroute.disabled=!ok
    q('p').textContent=r.info(v,held)+' · Drag to move · R to rotate · Save position to apply'
    const end=r.outlet(v,a)
    if(end)r.pipe(c,a,end,true)
   }
   if(ok)candidate=a
   c.translate(pos.x,pos.y);c.rotate(rot*Math.PI/2);c.globalAlpha=.86;r.icon(c,a.k);c.globalAlpha=1
   const [,w,h]=r.catalog[a.k];c.strokeStyle=ok?'#78ffc2':'#ff6958';c.strokeRect(-w/2,-h/2,w,h)
   if(!ok)q('p').textContent='Blocked or outside the usable area. Choose a clear position.'
  }
  canvas.onpointermove=e=>{
   if(wiring){cursor=pointer(e);draw();return}
   if(editing&&!drag&&!pending)return
   at=pointer(e)
   if(drag&&!pending){at.x+=drag.x;at.y+=drag.y}
   if(!held){
    const a=v.kit.find(i=>i.loc===loc&&Math.abs(at.x-i.x)<=r.size(i)[0]/2&&Math.abs(at.y-i.y)<=r.size(i)[1]/2)
    q('p').textContent=a?r.info(v,a):r.vehicleInfo(v,loc.startsWith('swift')?'swift':['cab','chassis'].includes(loc)).replaceAll('\n',' · ')
    return
   }
   draw()
  }
  // Commit both components in one command. Cancelling leaves the item in hand.
  function commit(a,extra=[]){
   const key=[editing?'moveFit':'place',held.id,loc,a.x,a.y,rot,...extra].join(':')
   if(!editing)return act(key)
   const id=held.id,started=performance.now(),angle=rot
   send(key)
   dlg.inert=true
   q('p').textContent='Saving position…'
   function check(){
    if(!dlg.open)return
    const current=latest(),installed=current?.kit[id]
    const ok=installed&&installed.loc===loc&&installed.x===a.x&&installed.y===a.y&&installed.rot===angle&&
     (!extra.length||(extra.length===1?installed.source===extra[0]:installed.ventX===extra[0]&&installed.ventY===extra[1]))
    if(!ok&&performance.now()-started<1600){setTimeout(check,45);return}
    dlg.inert=false
    if(!current)return close()
    v=current;held=null;editing=false;drag=null;rot=0;dlg.style.height=''
    resetPipe()
    if(!ok)q('p').textContent='Position unconfirmed. Showing the latest vehicle layout.'
   }
   check()
  }
  canvas.style.touchAction='none'
  canvas.onpointerdown=e=>{
   if(e.button!==0)return
   const point=pointer(e)
   if(wiring){
    start=nearest(point);cursor=point
    if(start)canvas.setPointerCapture(e.pointerId)
    draw();return
   }
   if(!held){
    held=v.kit.find(i=>i.loc===loc&&Math.abs(point.x-i.x)<=r.size(i)[0]/2&&Math.abs(point.y-i.y)<=r.size(i)[1]/2)
    if(!held)return
    dlg.style.height=dlg.offsetHeight+'px'
    editing=true;rot=held.rot||0;at={x:held.x,y:held.y}
   }
   if(editing&&!pending){
    const [w,h]=r.size({...held,rot})
    drag=Math.abs(at.x-point.x)<=w/2&&Math.abs(at.y-point.y)<=h/2?{x:at.x-point.x,y:at.y-point.y}:{x:0,y:0}
   }
   canvas.setPointerCapture(e.pointerId);canvas.onpointermove(e)
   if(!editing&&!pending&&candidate&&r.service(held.k)){pending=candidate;at=null;draw()}
  }
  canvas.onpointercancel=()=>{start=cursor=drag=null;draw()}
  canvas.onpointerup=e=>{
   if(wiring){
    const b=nearest(pointer(e))
    const cmd=r.connection(v,start,b);if(cmd)send(cmd)
    start=cursor=null;draw();return
   }
   if(e.button!==0||!held)return
   canvas.onpointermove(e)
   drag=null
   if(editing&&!pending)return
   if(pending){if(link)commit(pending,link)}
   else if(candidate&&!r.service(held.k))commit(candidate)
  }
  draw();refresh()
  const meter=setInterval(refresh,500);dlg.addEventListener("close",()=>clearInterval(meter))
 }
}

// World-space exhaust trails and the driver’s alignment guide.
;if(typeof Image!=='undefined'){
 const rig=globalThis.fieldScene172.tractor
 let last=0,cloud=[]
 rig.effects=(c,v,time,observer)=>{
  const dock=rig.docking(v)
  if(dock&&observer&&v.seats[0]===observer.id){
   c.save();c.strokeStyle=dock.ready?'#84eac4':'#f2b95f';c.lineWidth=1.6
   c.beginPath();c.moveTo(dock.pin.x,dock.pin.y);c.lineTo(dock.ring.x,dock.ring.y);c.setLineDash([4,3]);c.stroke()
   c.setLineDash([])
   for(const q of [dock.pin,dock.ring]){
    c.beginPath();c.arc(q.x,q.y,9,0,Math.PI*2);c.stroke()
   }
   const x=dock.ring.x,y=dock.ring.y-23
   c.fillStyle='#101617df';c.fillRect(x-48,y-10,96,14);c.fillStyle=c.strokeStyle
   c.font='bold 9px monospace';c.textAlign='center'
   c.fillText(dock.ready?'SPACE · CONNECT':dock.angle<=.53?'ALIGN TRUCK':Math.abs(dock.y)>36?'ALIGN HITCH':'REVERSE · '+(dock.gap/20).toFixed(1)+' m',x,y)
   c.restore()
  }
  if(time-last>65){
   last=time
   const emit=(q,damage)=>{
    rig.clearSmokeUntil=time+1800
    const drift=Math.random()*9-4
    cloud.push({...q,born:time,life:damage?1550:900,damage,
     dx:damage?drift+9:-20*Math.cos(v.a)+drift,dy:damage?-31:-16-15*Math.sin(v.a)+drift})
   }
   if(v.swift?.running)emit(rig.transform(v.swift,-62,16),0)
   if(v.swift?.engine<3)emit(rig.transform(v.swift,47,1),3-v.swift.engine)
   if(v.running)emit(rig.point(v,-10,-31),0)
   if(v.engine<3)emit(rig.point(v,51,3*Math.sin(time/220)),3-v.engine)
  }
  for(const k of ['tractor','swift'])if(v.damage199?.[k]?.fire>0){
   const q=rig.body200(v,k)
   c.save();c.translate(q.x,q.y)
   for(let i=0;i<24;i++){
    const f=(time/550+i*.217)%1
    c.fillStyle=f<.3?'#ffdc70':f<.65?'#ff722b':'#c03617'
    c.globalAlpha=1-f
    c.fillRect(Math.round(23*Math.sin(i*13+f)),-Math.round(f*39),7,12)
   }
   c.restore()
  }
  cloud=cloud.filter(a=>time>=a.born&&time-a.born<a.life)
  c.save()
  for(const a of cloud){
   const t=(time-a.born)/a.life
   const px=a.x+t*a.dx,py=a.y+t*a.dy
   if(!a.damage&&rig.inside(v,{x:px,y:py},0))continue
   c.globalAlpha=(1-t)*(a.damage?.18+.075*a.damage:.15)
   c.fillStyle=a.damage>1?'#302e2b':a.damage?'#777771':'#b6b7b2'
   const size=2+Math.floor(t*(a.damage?13:8))
   c.fillRect(Math.round(a.x+t*a.dx-size/2),Math.round(a.y+t*a.dy-size/2),size,size)
  }
  c.restore()
 }
}
// Last Service uses elapsed, unpaused field seconds. Each bank holds 1 kWh.
;(()=>{
 const r=globalThis.fieldScene172.tractor
 const draw={light:18,boiler:900,fridge:90,clean:55,filter:20,heat:600,ac:650,camera:12,radio:15,water:35}
 const installed=a=>!a.broken199&&['inside','roof','chassis'].includes(a.loc)
 const circuit=(v,a)=>a.loc==='chassis'&&!v.trailer.attached?'truck':'tanker'
 const indoor=(v,k)=>v.kit.find(a=>a.k===k&&a.loc==='inside')
 function setup(v){
  for(const a of v.kit){
   if(a.k==='cell')a.wh??=500
   if(a.k==='gen')a.diesel??=5
   if(a.k==='gas')a.grams??=5000
   if(a.k==='kitchen'&&a.source===undefined)a.source=-1
   if(a.k==='light')a.on??=true
  }
  v.taint??=0
  v.wires??=[]
  v.bus??={}
  return v
 }
 const socket=a=>!!a&&!a.broken199&&installed(a)&&!!(draw[a.k]||['gen','solar','cell'].includes(a.k))
 const linked=(v,i,j)=>v.wires.some(pair=>pair.includes(i)&&pair.includes(j))
 function networks(v,items){
  const groups=new Map(items.map(a=>[a.id,new Set([a])]))
  for(const [i,j] of v.wires){
   const first=groups.get(i),second=groups.get(j)
   if(!first||!second||first===second)continue
   for(const a of second){first.add(a);groups.set(a.id,first)}
  }
  return [...new Set(groups.values())].map(g=>items.filter(a=>g.has(a)))
 }
 // Temperature ranges are game balance values. Each layer widens one end of the comfort band.
 const clothing={
  face:[['Unmasked',0,0,0],['Gas mask',0,0,0]],
  torso:[['Base layer',0,0,0],['Desert tunic',1,5,0],['Wool pullover',8,-3,0],['Field shirt',3,1,0]],
  outer:[['No jacket',0,0,0],['Rain shell',3,-2,75],['Winter parka',15,-8,55],['Hazmat suit',6,-6,95]],
  legs:[['Base layer',0,0,0],['Linen trousers',1,3,0],['Thermal trousers',8,-4,15],['Cargo trousers',3,0,5]],
  feet:[['No footwear',0,0,0],['Vented shoes',0,2,0],['Snow boots',5,-2,20],['Field boots',2,0,10]]
 }
 function comfort(outfit){
  let warmth=0,cooling=0,rain=0
  for(const [slot,items] of Object.entries(clothing)){
   const [,w,c,d]=items[outfit?.[slot]??(['torso','legs','feet'].includes(slot)?3:0)]||items[0]
   warmth+=w;cooling+=c;rain+=d
  }
  return {low:19-warmth,high:28+cooling,rain:Math.min(100,rain)}
 }
 const medicalGoods={cartridge:['Mask filter','FILT'],geiger:['Geiger counter','RAD'],radmed:['Rad purge','RX'],fresh:['Fresh meal','MEAL'],spoiled:['Spoiled meal','BAD'],remedy:['Recovery kit','RX'],scope:['Stethoscope','SCP'],thermometer:['Thermometer','TMP'],splint:['Field splint','SPL'],medbag:['Medic bag','AID']}
 const packKg={feet3:1.2,torso3:.4,legs3:.8,damagedVest:9,scoutPack:.5,fieldPack:1,expeditionPack:2,suppressor:.5,face1:.8,cartridge:.2,geiger:.45,radmed:.1,food:.75,med:.25,cell:.5,flak:5,helmet:1.5,vest:9,intel:0,parts:3,scope:.3,thermometer:.1,splint:.7,medbag:2,outer1:1,outer2:2,outer3:4,feet1:.7,feet2:1.5}
 const weaponKg=[3.5,1.2,3.6,0,0,1,1,3,3.5,3,2,4,4]
 const magazine=[30,12,6,1,1,15,7,30,20,30,2,5,7]
 function loadout(v,p){
  const limit=(p.strDie||8)*6
  let kg=(p.outfit?.outer===3?4:0)+(p.outfit?.face?.8:0)+(p.canteen||0)+(p.helmet?1.5:0)+(p.vest?(p.plate?9:5):0)
  for(const slot of ['feet','torso','legs'])if(p.outfit?.[slot])kg+=packKg[slot+p.outfit[slot]]??.8
  kg+=packKg[p.packType]||1
  for(const [k,n] of Object.entries(p.bag||{}))kg+=n*(packKg[k]??.8)
  for(const [i,owned] of (p.owned||[]).entries())if(owned){
   kg+=weaponKg[i]||0
   kg+=i===3||i===4?(p.loaded?.[i]||0)*.4:p.mags?.[i]?0:Math.ceil((p.reserve?.[i]||0)/magazine[i])*.75
  }
  for(const [i,arr] of Object.entries(p.mags||{}))kg+=arr.length*.2+(p.reserve[i]||0)*.55/magazine[i]
  const carried=r.hand(v,p)
  if(carried)kg+=r.mass(carried)
  if(p.carrying>=0)kg+=70
  if(p.drag)kg+=25
  const ratio=kg/limit,burden=Math.max(0,ratio-.5)
  const injury=p.fracture==='Leg'?(p.splinted ? .85 : .6):1
  const speed=Math.max(.45,1-burden*.44)*injury
  return {kg:Math.round(kg*10)/10,limit,speed,drain:1+burden*1.8,over:ratio>1,canRun:ratio<=1&&injury===1}
 }
 function cargoMass(o){
  let kg=0
  const rounds={ak:.025,pistol:.02,shell:.045,smoke:.4,flare:.4}
  for(const [k,n] of Object.entries(o.stock))kg+=n*(rounds[k]??packKg[k]??.8)
  for(const [i,arr] of Object.entries(o.mags||{}))kg+=arr.length*.2+arr.reduce((n,v)=>n+v,0)*.55/magazine[i]
  for(const [i,w] of Object.entries(o.arms))kg+=weaponKg[i]+Math.ceil(w.reserve/magazine[i])*.75
  return Math.round(kg*1000)/1000
 }
 Object.assign(r,{medicalGoods,loadout,cargoMass})
 function thermal(v,dt,grid,players){
  const outside=Number.isFinite(grid.temp)?grid.temp:(grid.day?32:7)-(grid.rain||0)*4
  const heat=v.kit.some(a=>a.k==='heat'&&a.powered)
  const ac=v.kit.some(a=>a.k==='ac'&&a.powered)
  const passive=outside+(grid.day&&!grid.rain?4:0)
  const target=heat&&passive<21?21:ac&&passive>23?23:passive
  v.cabin??=passive
  v.cabin+=(target-v.cabin)*(1-Math.exp(-dt/(target===passive?65:22)))
  for(const p of players){
   if(p.npc||!(p.health>0))continue
   const inside=p.deck===1,covered=inside||p.deck===3||r.seated(v,p.id)
   const air=inside?v.cabin:outside
   const {low,high,rain}=comfort(p.outfit)
   const feels=air-(covered?0:(grid.rain||0)*3*(1-rain/100))
   const strain=feels<low?feels-low:feels>high?feels-high:0
   p.thermal=strain<=-10?'Freezing':strain<0?'Chilly':strain>=10?'Overheating':strain>0?'Hot':'Comfortable'
   const old=p.exposure||0
   const change=strain&&old*strain>=0?Math.sign(strain)*Math.min(2,Math.abs(strain)/12):-Math.sign(old)*Math.min(1.5,Math.abs(old)/Math.max(dt,.001))
   p.exposure=Math.max(-100,Math.min(100,old+dt*change))
   p.air=Math.round(air);p.outside=outside;p.feels=Math.round(feels)
   if(!p.campaignNeeds&&strain>0)p.thirst=Math.min(100,p.thirst+dt*strain/160)
   if(Math.abs(p.exposure)>=50)p.energy=Math.min(p.energy??60,Math.abs(p.exposure)>=85?25:45)
  }
 }
 const garments={}
 for(const [slot,items] of Object.entries(clothing)){
  items.forEach(([name],i)=>{if(i)garments[slot+i]=[name,{face:'MASK',torso:'TOP',outer:'COAT',legs:'LEG',feet:'BOOT'}[slot]]})
 }
 const caches={
  'Crew lockers':{outer2:1,legs2:1},
  'Night shift provisions':{torso2:1,feet2:1},
  'Mechanic lockers':{outer1:1,feet1:1},
  'Overalls':{torso1:1,legs1:1}
 }
 function seedGarments(list){
  for(const o of list)if(!o.hazmat191){
   if(['Crew lockers','Mechanic lockers'].includes(o.name))o.stock.outer3=2
   o.hazmat191=true
  }
  for(const o of list)if(!o.protection190){
   if(o.name==='Crew lockers')Object.assign(o.stock,{face1:2,cartridge:4,geiger:1})
   if(o.name==='Mechanic lockers')Object.assign(o.stock,{face1:2,cartridge:4})
   if(o.name==='First aid bench')Object.assign(o.stock,{radmed:4,geiger:1})
   o.protection190=true
  }
  for(const o of list)if(!o.supplies189){
   if(o.name==='First aid bench')o.stock.remedy=3
   if(o.name==='Night shift provisions')Object.assign(o.stock,{fresh:3,spoiled:1})
   if(o.name==='Crew lockers')o.stock.remedy=1
   o.supplies189=true
  }
  for(const o of list)if(!o.medic188){
   if(o.name==='First aid bench')Object.assign(o.stock,{scope:1,thermometer:1,splint:2,medbag:1})
   if(o.name==='Crew lockers')Object.assign(o.stock,{splint:1,thermometer:1})
   if(o.name==='Mechanic lockers')Object.assign(o.stock,{scope:1,med:2})
   o.medic188=true
  }
  for(const o of list){
   if(!Object.hasOwn(caches,o.name)||o.clothing186)continue
   for(const [key,n] of Object.entries(caches[o.name]))o.stock[key]=(o.stock[key]||0)+n
   o.clothing186=true
  }
 }
 Object.assign(r,{clothing,comfort,garments,seedGarments})
 // All environmental values and timers are fictional gameplay units.
 const hazards={
  water:{name:'Cistern fever',symptom:'Fever · rapid thirst',delay:45},
  food:{name:'Food poisoning',symptom:'Nausea · food loss',delay:25},
  air:{name:'Ash lung',symptom:'Cough · reduced stamina',delay:30}
 }
 function expose(p,key){
  const conditions=p.conditions??={}
  if(!conditions[key])conditions[key]={due:hazards[key].delay,active:false}
 }
 const dirty=o=>Number(o?.taint)||0
 const quality=o=>!o?'Disconnected':!(o.water??o.litres)?'Empty':dirty(o)>0?'Contaminated':'Clean'
 const mix=(a,litres,b,n)=>litres+n>0?(dirty(a)*litres+dirty(b)*n)/(litres+n):0
 function supply(v,a){
  const s=source(v,a)
  return s?.k==='tank'?v:s
 }
 const plume={x:1880,y:196,radius:172}
 function airAt(v,p){
  return v.airMode==='toxic'?100:v.airMode==='clear'||globalThis.generatedField?0:Math.hypot(p.x-plume.x,p.y-plume.y)<plume.radius?100:0
 }
 function spoil(holder,stock,dt){
  if(!stock?.fresh){holder.freshLife=0;return}
  holder.freshLife=(holder.freshLife||600)-dt
  if(holder.freshLife>0)return
  stock.spoiled=(stock.spoiled||0)+stock.fresh
  delete stock.fresh;holder.freshLife=0
  if(holder.version!=null)holder.version++
 }
 // RU are fictional game units. A cartridge handles airborne toxins only.
 const hotspot={x:1953,y:521,radius:190}
 function radiationAt(mode,p){
  if(mode==='clear')return 0
  if(mode==='fallout')return 1
  if(globalThis.generatedField)return 0
  const distance=Math.hypot(p.x-hotspot.x,p.y-hotspot.y)
  return Math.max(0,Math.ceil(20*(1-distance/hotspot.radius))/10)
 }
 // Stored items keep individual residue values in the same order as the inventory stack.
 function moveResidue(from,to,key,count,existing){
  const queue=from.packedDust?.[key]
  const moved=queue?.splice(0,count)||[]
  if(queue&&!queue.some(Boolean))delete from.packedDust[key]
  if(!moved.some(Boolean)&&!to.packedDust?.[key])return
  const dest=(to.packedDust??={})[key]??=Array(existing).fill(0)
  for(let i=0;i<count;i++)dest.push(moved[i]||0)
 }
 function changeLayer(p,slot,old,next){
  const worn=p.wornDust??={},base=p.baseDust??={}
  if(old&&worn[slot]){
   const key=slot+old
   const stack=(p.packedDust??={})[key]??=Array(p.bag[key]||0).fill(0)
   stack.unshift(worn[slot])
  }else if(old&&p.packedDust?.[slot+old])p.packedDust[slot+old].unshift(0)
  if(!old)base[slot]=worn[slot]||0
  worn[slot]=next?(p.packedDust?.[slot+next]?.shift()||0):(base[slot]||0)
  if(!next)delete base[slot]
 }
 function residue(p){
  const peak=o=>Math.max(0,...Object.values(o||{}))
  let pack=peak(p.baseDust)
  for(const stack of Object.values(p.packedDust||{}))pack=Math.max(pack,...stack)
  return {skin:Math.ceil(p.skinDust||0),gear:Math.ceil(peak(p.wornDust)),pack:Math.ceil(pack)}
 }
 function fallout(p,dt,inside){
  if(p.radRate){
   if(inside)return
   const dust=p.radRate*dt*2,suit=p.outfit?.outer===3
   p.skinDust=Math.min(100,(p.skinDust||0)+dust*(suit?.1:.65))
   const worn=p.wornDust??={}
   for(const slot of Object.keys(clothing)){
    if(p.outfit?.[slot]===0||((slot==='face'||slot==='outer')&&!p.outfit?.[slot]))continue
    if(suit&&slot!=='outer'&&slot!=='face')continue
    worn[slot]=Math.min(100,(worn[slot]||0)+dust)
   }
  }else if(p.skinDust||p.wornDust||p.packedDust){
   const {skin,gear,pack}=residue(p)
   p.dose=Math.min(150,p.dose+dt*(skin*.0007+gear*.0006+pack*.0002))
  }
 }
 function decon(v,p,laundry){
  const shower=indoor(v,'shower'),src=supply(v,shower)
  if(!src)return 'Reconnect shower in Engineering'
  if((src.water??src.litres)<10)return 'Need 10 L at source'
  if(dirty(src))return 'Contaminated · Filter the shower supply first'
  const heated=hot(v,shower),wash=x=>Math.max(0,(x||0)-(heated?100:50))
  const error=water(v,shower,10)
  if(error)return error
  if(laundry){
   for(const stack of Object.values(p.packedDust||{}))for(let i=0;i<stack.length;i++)stack[i]=wash(stack[i])
   for(const k in p.baseDust)p.baseDust[k]=wash(p.baseDust[k])
  }else{
   p.skinDust=wash(p.skinDust)
   for(const k in p.wornDust)p.wornDust[k]=wash(p.wornDust[k])
  }
  const {skin,gear,pack}=residue(p)
  return (laundry?'Laundry':heated?'Hot shower':'Cold shower')+' · 10 L · '+(laundry?'Pack '+pack+'%':'Skin '+skin+'% · Worn '+gear+'%')+' · Dose unchanged'
 }
 Object.assign(r,{hotspot,radiationAt,residue,moveResidue,decon})
 function environment(v,dt,grid,players){
  v.radMode=grid.radiation||'local'
  v.airMode=grid.air||'local'
  const purifier=indoor(v,'clean'),filter=indoor(v,'filter'),waterUnit=indoor(v,'water')
  const working=a=>!!(a?.powered&&r.outlet(v,a))
  const outside=airAt(v,v.trailer)
  const intake=outside*(working(filter)?.25:1)
  const target=working(purifier)?intake*.18:intake
  v.cabinAir=target+((v.cabinAir??outside)-target)*Math.exp(-dt/(working(purifier)?6:22))
  v.intake=outside
  const vessel=supply(v,waterUnit)
  if(waterUnit?.powered&&vessel){
   const volume=vessel.water??vessel.litres
   vessel.taint=volume?Math.max(0,dirty(vessel)-dt*8/volume):0
  }
  const chilled=indoor(v,'fridge')?.powered
  for(const p of players){
   if(p.dead||p.type==='Cinderback')continue
   const inside=p.deck===1
   p.airRisk=Math.round(inside?v.cabinAir:airAt(v,p))
   const toxic=p.airRisk>12?p.airRisk/100:0
   const filtered=p.outfit?.face?Math.min(p.filterLife||0,dt*toxic):0
   if(filtered)p.filterLife=Math.max(0,p.filterLife-filtered)
   const unfiltered=Math.max(0,dt*toxic-filtered)
   p.inhaled=Math.max(0,(p.inhaled||0)-1.5*(toxic?filtered/toxic:dt))+unfiltered
   p.radRate=radiationAt(v.radMode,p)
   p.dose=Math.min(150,(p.dose||0)+p.radRate*dt*(p.outfit?.outer===3?.2:1))
   fallout(p,dt,inside||p.deck===3||v.seats.includes(p.id))
   if(p.dose>=30){
    p.energy=Math.min(p.energy,p.dose>=90?15:40)
   if(!p.campaignNeeds)p.thirst=Math.min(100,(p.thirst??10)+dt*(p.dose>=90?.25:.08))
   }
   if(p.inhaled>=15){expose(p,'air');p.inhaled=0}
   if(!p.npc)spoil(p,p.bag,inside&&chilled?0:dt*(p.air>=32?2:1))
  }
 }
 Object.assign(r,{hazards,expose,dirty,quality,mix,supply,spoil,plume,airAt})
 function simulate(v,seconds,grid,players){
  const dt=Math.max(0,seconds)
  for(const p of players)if(!p.npc&&p.health>0){
   if(!p.campaignNeeds)p.food=Math.max(0,(p.food??85)-dt/36)
   if(p.food<10||p.illness)p.energy=Math.min(p.energy??60,35)
   if(p.siteRest){
    if(!p.prone||p.vx||p.vy||globalThis.generatedField?.fixtureNear(p)?.role!=='bed')p.siteRest=false
    else p.energy=Math.min(100,(p.energy||0)+dt)
   }
   if(p.swiftRest!=null){
    const bunk=v.kit[p.swiftRest],at=bunk&&r.transform(v.swift,bunk.x,bunk.y)
    if(p.deck!==3||!p.prone||p.vx||p.vy||bunk?.loc!=='swiftInside'||Math.hypot(at.x-p.x,at.y-p.y)>29)p.swiftRest=null
    else p.energy=Math.min(100,(p.energy||0)+dt)
   }
   if(!p.campaignNeeds)p.thirst=Math.min(100,(p.thirst??10)+dt/24)
   p.bladder=Math.min(100,(p.bladder??0)+dt/36)
   p.bowel=Math.min(100,(p.bowel??0)+dt/54)
   if(p.thirst>=95||p.bladder>=95||p.bowel>=95)p.energy=Math.min(p.energy??60,40)
  }
  for(const name of ['tanker','truck']){
   const total=v.bus[name]={load:0,watts:0,solar:0,output:0,fuel:0,wh:0,max:0}
   for(const parts of networks(v,v.kit.filter(a=>socket(a)&&circuit(v,a)===name))){

   const banks=parts.filter(a=>a.k==='cell'),gen=parts.find(a=>a.k==='gen')
   const charge=banks.reduce((n,a)=>n+a.wh,0)
   const sun=grid.day?[1,.5,.2][grid.rain||0]:0
   const solar=parts.filter(a=>a.k==='solar'&&a.loc==='roof').length*250*sun
   const demand=parts.filter(a=>draw[a.k]&&a.on)
   const watts=demand.reduce((n,a)=>n+draw[a.k],0)
   const h=dt/3600
   let output=0,fuel=0
   if(gen?.on){
    output=Math.min(1800,Math.max(0,watts-solar)+(charge<banks.length*1000?500:0))
    fuel=.35+output*.0006
    if(gen.diesel<=0||gen.diesel<fuel*h){gen.on=false;fuel=output=0}
    else gen.diesel=Math.max(0,gen.diesel-fuel*h)
   }
   let used=0
   for(const a of parts){
    a.powered=!!(a.on&&draw[a.k]&&used+draw[a.k]<=solar+output+Math.min(1200*banks.length,charge/Math.max(h,1/3600)))
    if(a.powered)used+=draw[a.k]
   }
   let delta=(solar+output-used)*h
   for(const a of banks){
    const change=Math.max(-a.wh,Math.min(1000-a.wh,delta))
    a.wh+=change;delta-=change
   }
   const stats={load:used,watts,solar,output,fuel,wh:Math.round(banks.reduce((n,a)=>n+a.wh,0)),max:banks.length*1000}
   for(const key in stats)total[key]+=stats[key]
   for(const a of parts){a.live=!!(solar||charge||gen?.on);if(a.k==='solar')a.watts=a.loc==='roof'?250*sun:0}
   }
  }
  thermal(v,dt,grid,players)
  environment(v,dt,grid,players)
 }
 function summary(v,truck=false){
  const b=v.bus?.[truck&&!v.trailer.attached?'truck':'tanker']
  return !b?'':('Solar '+b.solar+' W · Gen '+b.output+' W · '+b.fuel.toFixed(2)+' L/h · Load '+b.load+'/'+b.watts+' W · Battery '+b.wh+'/'+b.max+' Wh'+(b.watts>b.load?' · UNSUPPLIED':''))
 }
 function source(v,a){return a?.source===-1?v:v.kit.find(t=>t.id===a?.source&&t.loc==='inside'&&['drum','tank'].includes(t.k))}
 function water(v,a,n){
  const s=source(v,a)
  if(!s)return 'Connect a water supply'
  if(s.k==='drum'){if(s.litres<n)return 'Drum empty or low';s.litres-=n}
  else{if(v.water<n)return 'Reservoir empty or low';v.water-=n}
 }
 function drink(p,from){
  if(dirty(from))expose(p,'water')
  p.thirst=Math.max(0,(p.thirst??10)-30)
  p.bladder=Math.min(100,(p.bladder||0)+15)
  p.energy=Math.min(100,(p.energy||0)+3)
  return dirty(from)?'Drank 0.5 L · Contaminated water':'Drank 0.5 L'
 }
 function hot(v,a){const heater=indoor(v,'boiler');return a?.hot!==false&&heater?.on&&heater.powered}
 function describe(v,a){
  if(a.k==='gen')return (a.on?'Running':'Stopped')+' · '+a.diesel.toFixed(2)+' L diesel'
  if(a.k==='cell')return Math.round(a.wh)+' / 1000 Wh'
  if(a.k==='solar')return a.loc==='roof'?(a.watts||0)+' W':'Requires roof'
  if(a.k==='gas')return a.grams+' g remaining'
  if(draw[a.k]){
   let text=draw[a.k]+' W · '+(a.powered?'Powered':a.on?'No power':'Off')
   if(a.k==='water'){
    const vessel=supply(v,a)
    text+=' · '+quality(vessel)
    if(vessel&&dirty(vessel)&&a.powered)text+=' · '+Math.ceil((vessel.water??vessel.litres)*dirty(vessel)/8)+'s left'
   }
   if(a.k==='clean'||a.k==='filter')text+=!r.outlet(v,a)?' · No vent':a.powered?a.k==='clean'?' · Scrubbing':' · Intake filtered':''
   if(a.k==='fridge'&&a.powered&&a.loc==='inside')text+=' · Preserves cabin food'
   return text
  }
  if(a.k==='shower'){
   const src=supply(v,a)
   if(!src)return 'No supply'
   if(dirty(src))return 'Filter water first'
   if((src.water??src.litres)<10)return 'Need 10 L'
   return hot(v,a)?'Hot · Full decon':'Cold · −50 points'
  }
  if(a.k==='kitchen')return (hot(v,a)?'Hot':'Cold')+(a.k==='kitchen'?(indoor(v,'gas')&&a.gas!==false?' · Gas linked':' · No gas'):'')
  return ''
 }
 function interact(v,p,add){
  const near=(pt,d)=>Math.hypot(pt.x-p.x,pt.y-p.y)<d
  const port=r.tap(v)
  if(!p.deck&&near(port,36))add('sipMain',port,'Tank tap · '+quality(v)+' · '+v.water.toFixed(1)+' L','Drink · 0.5 L')
  for(const a of v.kit){
   const swiftFit=(a.loc==='swiftInside'&&p.deck===3)||(a.loc==='swiftRoof'&&p.deck===4)
   const position=swiftFit?r.transform(v.swift,a.x,a.y):a.loc==='hand'&&a.by===p.id?p:a.loc==='floor'&&!p.deck?a:
    a.loc==='inside'&&p.deck===1||a.loc==='roof'&&p.deck===2?r.transform(v.trailer,a.x,a.y):a.loc==='chassis'&&!p.deck?r.transform(v,a.x,a.y):null
   if(!position||!near(position,a.loc==='chassis'?65:29))continue
   if(a.k==='toilet'&&!a.broken199&&['inside','floor','swiftInside'].includes(a.loc)&&near(position,24)){
    add('relieve:bladder',position,'Portable toilet','Urinate')
    add('relieve:bowel',position,'Portable toilet','Empty bowels')
   }
   if(swiftFit&&!a.broken199&&a.k==='aid'&&(a.dressings??2)>0)add('swiftAidPack:'+a.id,position,'First aid kit','Take a dressing')
   if(swiftFit&&!a.broken199&&['gas','tools','crate'].includes(a.k))add('swiftInspect:'+a.id,position,r.catalog[a.k][0],a.k==='crate'?'Check cargo':'Inspect')
   if(swiftFit&&!a.broken199&&['single','double'].includes(a.k))add('restSwift:'+a.id,position,'Swift bunk',p.swiftRest===a.id?'Get up':'Rest on bunk')
   if(a.k==='drum'&&a.litres>=.5)add('sipDrum:'+a.id,position,'Drum · '+quality(a)+' · '+a.litres+' L','Drink · 0.5 L')
   if(a.k==='tank'&&installed(a))add('sipMain',position,'Auxiliary tank · '+quality(v),'Drink · 0.5 L')
   if(a.k==='kitchen'&&a.loc==='inside'){
    add('sipSink',position,'Sink · '+quality(supply(v,a)),'Drink · 0.5 L')
    add('wash',position,'Kitchen sink',(hot(v,a)?'Hot':'Cold')+' wash · 1 L')
    add('cook',position,'Gas hob','Cook · 25 g gas')
   }
   if(installed(a)&&(draw[a.k]||a.k==='gen'))add('switchKit:'+a.id,position,r.catalog[a.k][0],(a.on?'Switch off':'Switch on')+' · '+describe(v,a))
  }
 }
 function action(v,p,key){
  const [cmd,id,arg]=key.split(':'),a=v.kit[+id]
  if(key==='wear:filter:1'){
   if(!p.outfit?.face)return 'Equip a gas mask first'
   if(!(p.bag?.cartridge>0))return 'No spare filter'
   if(p.filterLife>=120)return 'Filter full'
   if(!--p.bag.cartridge)delete p.bag.cartridge
   p.filterLife=120
   return 'New filter · 100%'
  }
  if(cmd==='wear'){
   if(!Object.hasOwn(clothing,id)||!/^\d$/.test(arg)||!clothing[id][+arg])return 'Invalid garment'
   const old=p.outfit?.[id]||0,key=id+arg
   if(old===+arg)return 'Already equipped'
   if(+arg&&!(p.bag?.[key]>0))return 'Find this garment first'
   p.bag??={}
   changeLayer(p,id,old,+arg)
   if(+arg&&!--p.bag[key])delete p.bag[key]
   if(old)p.bag[id+old]=(p.bag[id+old]||0)+1
   p.outfit={...p.outfit,[id]:+arg}
   if(id==='face'&&+arg&&!p.filterLife){
    if(p.bag.cartridge)return action(v,p,'wear:filter:1')
    return 'Mask fitted · No filter'
   }
   return 'Equipped · '+clothing[id][+arg][0]
  }
  if(cmd==='pipe'){
   if(!a||a.loc!=='inside'||!['shower','kitchen','water'].includes(a.k)||!r.access(v,p).inside||r.seated(v,p.id)||r.hand(v,p.id))return 'Check water socket'
   if(arg==='off'){a.source=null;return 'Water disconnected'}
   if(!r.sources(v).some(s=>String(s.id)===arg))return 'Invalid source'
   a.source=+arg;return 'Water connected'
  }
  if(cmd==='wire'||cmd==='unwire'){
   const b=v.kit[+arg],access=r.access(v,p)
   if(!/^(wire|unwire):\d+:\d+$/.test(key)||!socket(a)||!socket(b)||a===b||r.seated(v,p.id)||r.hand(v,p.id)||
      circuit(v,a)!==circuit(v,b)||!(access[a.loc]||access[b.loc]||v.trailer.attached&&(access.inside||access.chassis)))return 'Check sockets and park nearby'
   if(cmd==='unwire'){
    v.wires=v.wires.filter(pair=>!(pair.includes(a.id)&&pair.includes(b.id)))
    return 'Cable removed'
   }
   if(linked(v,a.id,b.id))return 'Already connected'
   v.wires.push([a.id,b.id])
   return 'Cable connected'
  }
  if(cmd==='relieve'){
   if(!['bladder','bowel'].includes(id)||r.seated(v,p.id)||r.hand(v,p.id))return 'Stand with empty hands'
   if(!(p[id]>0))return 'No need yet'
   const toilet=globalThis.generatedField?.fixtureNear(p)?.role==='wc'||v.kit.some(a=>{
    if(a.k!=='toilet'||a.broken199)return false
    if(a.loc==='swiftInside'&&p.deck===3)return Math.hypot(p.x-r.transform(v.swift,a.x,a.y).x,p.y-r.transform(v.swift,a.x,a.y).y)<=24
    const pt=a.loc==='inside'&&p.deck===1?r.transform(v.trailer,a.x,a.y):a.loc==='floor'&&!p.deck?a:null
    return pt&&Math.hypot(pt.x-p.x,pt.y-p.y)<=24
   })
   if(!toilet){
    const point=p.deck?r.local(r.deckBody(v,p),p):p
    const waste=v.waste??=[]
    waste.push({x:Math.round(point.x),y:Math.round(point.y),deck:p.deck||0,kind:id})
    if(waste.length>96)waste.shift()
   }
   p[id]=0;if(toilet)return 'Used toilet'
   return id==='bladder'?'Bladder emptied':'Bowels emptied'
  }
  if(cmd==='utility'){
   if(!a||!installed(a)||!r.access(v,p)[a.loc]||r.seated(v,p.id))return 'Move closer to parked equipment'
   if(arg==='toggle'&&(draw[a.k]||a.k==='gen'))return toggle(a)
   if(arg==='refuel'&&a.k==='gen'){
    if(a.loc!=='chassis'&&!v.trailer.attached)return 'Connect truck to transfer diesel'
    const n=Math.min(10-a.diesel,v.fuel,5);v.fuel-=n;a.diesel+=n;return 'Transferred '+n.toFixed(2)+' L diesel'
   }
   if(arg==='heat'&&['shower','kitchen'].includes(a.k)&&indoor(v,'boiler')){a.hot=a.hot===false;return 'Heater line updated'}
   if(arg==='gas'&&a.k==='kitchen'&&indoor(v,'gas')){a.gas=a.gas===false;return 'Gas line updated'}
   if(arg==='feed'&&['shower','kitchen','water'].includes(a.k)){
    const ids=r.sources(v).map(s=>s.id);a.source=ids[(ids.indexOf(a.source)+1)%ids.length];return 'Supply changed'
   }
   return 'Unavailable'
  }
  if(cmd==='switchKit')return toggle(a)
  const sink=indoor(v,'kitchen')
  if(cmd==='cook'){
   const gas=indoor(v,'gas')
   if(!gas||gas.grams<25||sink.gas===false)return 'Connect a filled gas cylinder'
   if(!p.bag?.food)return 'Need a field ration'
   if(!--p.bag.food)delete p.bag.food
   gas.grams-=25;p.food=Math.min(100,(p.food??85)+65);p.energy=Math.min(100,p.energy+60);p.bowel=Math.min(100,(p.bowel||0)+12);return 'Cooked · 25 g gas used'
  }
  if(cmd==='sipMain'||cmd==='sipSink'||cmd==='wash'){
   const error=water(v,cmd==='sipMain'?{source:-1}:sink,cmd==='wash'?1:.5)
   return error||(cmd==='wash'?(hot(v,sink)?'Hot':'Cold')+' wash · 1 L':drink(p,cmd==='sipMain'?v:supply(v,sink)))
  }
  if(cmd==='restSwift'){p.swiftRest=p.swiftRest===a.id?null:a.id;p.prone=p.swiftRest!=null;return p.prone?'Resting on bunk':'Got up'}
  if(cmd==='sipDrum'){a.litres-=.5;return drink(p,a)}
 }
 function toggle(a){
  if(a.k==='gen'&&!a.on&&!a.diesel)return 'Refuel generator'
  a.on=!a.on;return a.on?'Switched on':'Switched off'
 }
 Object.assign(r,{socket,linked,setup,simulate,summary,describe,draw,indoor,hot,interact,action,drink})
})()

// Shared service routes for the workshop plan and the Engineering world overlay.
;(()=>{
 const r=globalThis.fieldScene172.tractor
 r.colours={power:'#ffcc54',water:'#50ccff',hot:'#ff836e',gas:'#d7a4ff',air:'#96ecc5'}
 r.terminals=(v,project,gap=12)=>{
  const result=[]
  function place(a,types){
   const origin=project(a)
   if(!origin)return
   if(origin.remote)types=types.filter(t=>t==='power')
   types.forEach((type,index)=>{
    const dx=(index-(types.length-1)/2)*gap
    for(let ring=0;ring<24;ring++){
     const n=ring?ring*12:1
     for(let j=0;j<n;j++){
      const rad=j*2*Math.PI/n
      const x=origin.x+dx+ring*gap*.55*Math.cos(rad),y=origin.y+ring*gap*.55*Math.sin(rad)
      if(result.some(b=>(b.x-x)**2+(b.y-y)**2<gap*gap-.001))continue
      result.push({...a,type,x,y,origin,remote:origin.remote})
      return
     }
    }
   })
  }
  for(const a of v.kit){
   const types=r.socket(a)?['power']:[]
   if(a.loc==='inside'){
    if(['tank','drum','shower','kitchen','water'].includes(a.k))types.push('water')
    if(['boiler','shower','kitchen'].includes(a.k))types.push('hot')
    if(['gas','kitchen'].includes(a.k))types.push('gas')
    if(r.service(a.k)==='air')types.push('air')
   }
   if(types.length)place(a,types)
  }
  place({id:-1,loc:'inside',x:-130,y:0,k:'reservoir'},['water'])
  return result
 }
 r.connection=(v,a,b)=>{
  if(!a||!b||a.type!==b.type||a.id===b.id)return
  if(a.type==='power')return (r.linked(v,a.id,b.id)?'unwire:':'wire:')+a.id+':'+b.id
  if(!['kitchen','shower','water'].includes(a.k))[a,b]=[b,a]
  if(!['kitchen','shower','water'].includes(a.k))return
  if(a.type==='water'&&['tank','reservoir','drum'].includes(b.k))return 'pipe:'+a.id+':'+(a.source===b.id?'off':b.id)
  if(a.type==='hot'&&b.k==='boiler')return 'utility:'+a.id+':heat'
  if(a.type==='gas'&&b.k==='gas')return 'utility:'+a.id+':gas'
 }
 r.routes=(c,v,point,scale,board,showPipes=true)=>{
  const ports=board||r.terminals(v,point,Math.max(5,12/scale))
  const port=(a,type='power')=>ports.find(b=>b.id===a.id&&b.type===type)
  c.save();c.strokeStyle='#c1d9d9';c.lineWidth=1/scale
  for(const p of ports){
   c.beginPath();c.moveTo(p.origin.x,p.origin.y);c.lineTo(p.x,p.y);c.stroke()
  }
  c.restore()
  function line(a,b,col,lane=0,dash=false){
   if(!a||!b)return
   c.save()
   c.beginPath();c.moveTo(a.x,a.y)
   const mid=(a.x+b.x)/2+lane*5/scale+(Math.hypot(a.x-b.x,a.y-b.y)<9/scale?14/scale:0)
   const offset=lane*5/scale+(Math.hypot(a.x-b.x,a.y-b.y)<9/scale?12/scale:0)
   c.lineTo(a.x,a.y+offset);c.lineTo(mid,a.y+offset);c.lineTo(mid,b.y+offset);c.lineTo(b.x,b.y+offset);c.lineTo(b.x,b.y)
   c.lineCap='round';c.strokeStyle='#091114';c.lineWidth=4.7/scale;c.stroke()
   if(dash)c.setLineDash([5/scale,4/scale])
   c.strokeStyle=col;c.lineWidth=2.3/scale;c.stroke()
   for(const p of [a,b]){
    c.fillStyle=col;c.fillRect(p.x-3/scale,p.y-3/scale,6/scale,6/scale)
   }
   c.restore()
  }
  if(showPipes)for(const a of v.kit){
   if(a.loc!=='inside')continue
   const end=r.outlet(v,a),air=r.service(a.k)==='air'
   if(end)line(port(a,air?'air':'water'),air?point(end):port(end,'water'),air?'#96ecc5':'#50ccff',-2)
   if(a.k==='shower'||a.k==='kitchen'){
    const boiler=r.indoor(v,'boiler'),gas=r.indoor(v,'gas')
    if(boiler&&a.hot!==false)line(port(a,'hot'),port(boiler,'hot'),'#ff836e',1)
    if(gas&&a.k==='kitchen'&&a.gas!==false)line(port(a,'gas'),port(gas,'gas'),'#d7a4ff',2)
   }
  }
  for(const [i,j] of v.wires){
   const a=v.kit[i],b=v.kit[j]
   line(port(a),port(b),'#ffcc54',0,!a.live)
  }
  if(!board)for(const p of ports){
   c.fillStyle='#0c191d';c.fillRect(p.x-5/scale,p.y-5/scale,10/scale,10/scale)
   c.fillStyle=r.colours[p.type];c.fillRect(p.x-3/scale,p.y-3/scale,6/scale,6/scale)
  }
 }
})()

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
  for(const [x,y] of [[389,473],[310,672],[315,698],[287,680],[285,711],[641,748],[389,270],[1058,773]])stamp('tire_'+(1+r(2)),x,y,r(6))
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

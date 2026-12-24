// Mile 47, shared geometry for simulation and both terrain render passes.
globalThis.fieldScene172=(()=>{
 const width=1792,height=1120,walls=[],props=[],loot=[]
 const prop=(...entry)=>props.push(entry)
 function stock(x,y,w,h,key,label,items,kind='locker'){
  prop(x,y,w,h,key);loot.push([kind,x,y,w,h,label,items])
 }
 function building(x,right,openings){
  walls.push([x,112,right-x,12],[x,124,12,282],[right-12,124,12,282])
  let start=x
  for(const [from,to] of openings){walls.push([start,406,from-start,12]);start=to}
  walls.push([start,406,right-start,12])
 }
 building(304,848,[[554,642]])
 building(992,1568,[[1056,1192],[1232,1280],[1312,1456]])
 for(const [i,key] of ['basket_potato_1','basket_bread_1','basket_tomato_1'].entries())
  stock(332+i*55,145,40,35,key,['Potato bin','Bread basket','Produce crate'][i],i===2?{}:{food:1},'crate')
 for(const [i,key] of ['store_shelf_milk_3','store_shelf_bottle_2','store_shelf_bottle_3'].entries())
  stock(350+i*145,238,86,28,key,['Dairy shelf','Bottled water','Grocery shelf'][i],i===0?{}:{food:1})
 prop(735,135,72,37,'fridge_1_top')
 stock(681,345,85,29,'cash_desk_metal_1','Checkout drawer',{cell:1})
 stock(1019,141,90,35,'storeshelf_metal_old_2','Spare parts',{parts:3},'tools')
 stock(1223,142,56,33,'box_wood_1','Emergency supplies',{med:1},'crate')
 prop(1330,142,91,33,'locker_series')
 prop(1514,205,29,30,'tire_1');prop(1505,246,34,32,'tire_2')
 stock(1208,330,34,34,'toolbox_small_1','Mechanic’s toolbox',{parts:2},'tools')
 for(const [x,y,key] of [[394,540,'car_junk_1'],[800,515,'car_junk_2'],[1480,595,'car_junk_6'],[912,843,'car_junk_5']])prop(x,y,86,43,key)
 for(const [x,y] of [[72,145],[175,240],[900,87],[1640,155],[1610,907],[260,962],[695,991],[1235,970]])prop(x,y,66,68,'tree_2_2')
 // Keep tall objects at the edges of activity areas; small debris is painted once below.
 const fixtures=[
  [517,134,70,32,'storeshelf_wood_old_2'],[607,134,71,32,'storeshelf_metal_old_3'],
  [784,206,38,66,'fridge_2_top'],[328,355,58,31,'box_wood_3'],
  [451,364,55,26,'storeshelf_wood_old_1'],[776,346,25,28,'chair_2'],
  [321,455,67,24,'park_bench_3'],[811,441,23,25,'trash_can_10'],
  [1018,224,69,32,'table_office_1'],[1021,263,31,28,'toolbox_1'],
  [1458,136,72,34,'storeshelf_metal_old_1'],[1497,338,46,38,'pallet_jack_1'],
  [930,160,43,40,'pallet_3'],[877,186,42,38,'box_wood_3'],
  [882,240,40,52,'dumpster_opened'],[936,239,25,27,'barrel_top_1'],
  [1624,339,69,41,'car_junk_10'],[1698,362,36,34,'tire_2'],
  [1615,404,48,39,'pallet_3'],[1670,412,34,31,'box_wood_1'],
  [957,591,23,22,'fire_hydrant_1'],[320,621,57,25,'park_bench_5'],
  [367,650,22,22,'trash_can_10'],[566,923,77,38,'car_junk_2']
 ]
 fixtures.forEach(a=>prop(...a))
 const canopy=[]
 // Windbreaks break up the horizon without closing the shoulders or the western approach.
 for(const [x,y] of [[35,42],[230,57],[570,50],[853,32],[1110,43],[1415,52],[1615,59],[1700,225],[84,1000],[421,1014],[820,963],[1058,1010],[1410,1004],[1680,989]]){
  prop(x,y,55,58,'tree_2_3')
  canopy.push([x-22,y+38,34,28,'bush_1_1'],[x+47,y+31,28,26,'bush_1_2'])
 }
 const encounter=[[485,201],[578,198],[708,283],[399,331],[614,356],[1144,200],[1320,222],[1443,311],[1091,354],[1275,390],[488,491],[748,459],[905,559],[1123,490],[1390,547],[1587,485],[624,673],[1043,693],[1495,735],[796,831],[1212,869],[1630,844]].map(([x,y])=>({x,y,type:'Zombie',side:'Enemy',mode:'Hostile'}))
 encounter.push({x:1130,y:376,type:'Spitter',name:'Garage spitter',side:'Enemy',mode:'Hostile'})
 function paint(c,t,art,random){
  function tile(x,y,w,h,key,count){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   for(let j=y;j<y+h;j+=16)for(let i=x;i<x+w;i+=16)c.drawImage(art[key+(1+random(count))],i,j)
   c.restore()
  }
  tile(0,0,width,height,'grass_',9)
  tile(0,708,width,192,'asphalt_',9)
  tile(0,444,width,129,'asphalt_',9)
  tile(287,403,577,132,'sidewalk_1_',9)
  tile(966,401,620,212,'concrete_',19)
  for(const x of [211,1548])tile(x,558,96,152,'asphalt_',9)
  tile(304,112,544,300,'tile_8_',9)
  tile(992,112,576,300,'concrete_',19)
  for(let x=0;x<width;x+=90)t(x,802,52,3,'#af9966')
  for(const y of [716,889])t(0,y,width,2,'#aaa188')
  for(let x=321;x<810;x+=92)t(x,446,2,54,'#a69e88')
  for(const x of [1110,1374])c.drawImage(art.car_lift_1,x,236,62,100)
  for(const [key,x,y] of [['cash_register_1',712,348],['decals_puddle_4',1030,462],['drainage_center_48x8_1',1172,421],['broken_glass_2',665,396],['paper_3',462,300],['dirt_dump_2',1620,625],['branch_ground_3',204,646]])c.drawImage(art[key],x,y)
  function stamp(key,x,y,w,h,angle=0){
   const img=art[key];c.save();c.translate(x+w/2,y+h/2);c.rotate(angle);c.drawImage(img,-w/2,-h/2,w,h);c.restore()
  }
  for(const [x,y,w,h,key] of canopy)stamp(key,x,y,w,h)
  // Distinct piles have a source: spilled milk, windblown receipts, oily work areas or a wreck.
  function scatter(x,y,w,h,keys,count,size){
   for(let n=0;n<count;n++){
    const key=keys[random(keys.length)],px=x+random(w),py=y+random(h),span=size+random(size)
    stamp(key,px,py,span,Math.max(4,span*art[key].height/art[key].width),random(24)/4)
   }
  }
  const paper=['paper_1','paper_3','paper_5'],glass=['broken_glass_1','broken_glass_4','bottle_1_broken_1']
  for(const [x,y] of [[458,271],[648,366],[340,432],[877,246],[451,572],[952,859]])scatter(x,y,61,31,paper,10,6)
  for(const [x,y] of [[760,185],[380,571],[843,529],[1470,628],[895,861],[1598,375]])scatter(x,y,63,28,glass,9,7)
  stamp('milk_splash_1',455,259,34,21);stamp('milk_side_1',478,269,11,8,.5)
  for(const [x,y] of [[1031,253],[1109,245],[1375,270],[1206,354],[1502,260],[1466,608],[420,550]]){
   scatter(x-11,y-6,43,24,['stain_misc_1','stain_misc_5'],5,13)
  }
  for(const [x,y] of [[872,290],[939,194],[1598,399],[383,646],[562,946]])scatter(x,y,55,28,['dirt_dump_1','dirt_dump_2','branch_ground_3'],9,10)
  for(const [x,y,length] of [[12,633,160],[400,603,480],[954,646,515],[32,923,420],[685,936,790],[300,65,510],[1040,70,475]]){
   scatter(x,y,length,35,['plant_small_1','branch_ground_3','branch_ground_6','bush_1_2','dirt_dump_2'],Math.ceil(length/10),10)
  }
  for(const [x,y] of [[510,509],[902,438],[1435,569],[755,786],[1240,848]])stamp('manhole_1',x,y,21,21)
  for(const [x,y] of [[332,513],[786,510],[1009,425],[1458,425]])stamp('drainage_center_48x8_1',x,y,44,8)

 }
 function signs(c,t,art){
  // Dress the tops after furniture has rendered so tools and produce stay visible.
  for(const [key,x,y,w,h] of [
   ['basket_cucumber_1',521,135,25,21],['basket_squash_1',549,135,25,21],
   ['basket_bread_1',453,364,22,18],['cash_register_1',709,345,24,21],
   ['tools_1',1029,228,23,14],['toolbox_small_1',1053,225,23,18],
   ['tools_1',1467,141,20,13],['tire_1',1622,404,26,26],
   ['awning_store_large3',316,404,226,14],['awning_store_large3',650,404,185,14]
  ])c.drawImage(art[key],x,y,w,h)
  c.save();c.font='bold 15px monospace';c.fillStyle='#d2bda0'
  c.fillText('WAYSIDE GROCERY',336,435);c.fillText('MILE 47   /   MOTOR SERVICE',1002,435);c.restore()
 }
 return {width,height,title:'MILE 47',layoutKey:'mile47-v1',notice:'MILE 47<br>Wayside Grocery and Motor Service',props,walls,loot,encounter,
  doors:[{id:'grocery',name:'Grocery doors',x:554,y:406,w:88,h:12},{id:'service',name:'Mechanic’s door',x:1232,y:406,w:48,h:12,swing:{x:1274,y:358,w:6,h:48}}],lights:[[605,375,144,0],[1102,300,150,1],[1370,300,146,1]],panels:[{x:1020,y:380,label:'Service lights',bit:1}],
  build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))},paint,signs}
})()

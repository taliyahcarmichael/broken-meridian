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
 const encounter=[[485,201],[578,198],[708,283],[399,331],[614,356],[1144,200],[1320,222],[1443,311],[1091,354],[1275,390],[488,491],[748,459],[905,559],[1123,490],[1390,547],[1587,485],[624,673],[1043,693],[1495,735],[796,831],[1212,869],[1630,844]].map(([x,y])=>({x,y,type:'Zombie',side:'Enemy',mode:'Hostile'}))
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
 }
 function signs(c){
  c.save();c.font='bold 15px monospace';c.fillStyle='#d2bda0'
  c.fillText('WAYSIDE GROCERY',336,435);c.fillText('MILE 47   /   MOTOR SERVICE',1002,435);c.restore()
 }
 return {width,height,title:'MILE 47',layoutKey:'mile47-v1',notice:'MILE 47<br>Wayside Grocery and Motor Service',props,walls,loot,encounter,
  doors:[{id:'grocery',name:'Grocery doors',x:554,y:406,w:88,h:12},{id:'service',name:'Mechanic’s door',x:1232,y:406,w:48,h:12,swing:{x:1274,y:358,w:6,h:48}}],lights:[[605,375,144,0],[1102,300,150,1],[1370,300,146,1]],panels:[{x:1020,y:380,label:'Service lights',bit:1}],
  build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))},paint,signs}
})()

// One scene definition for the referee, renderer, collision and search volumes.
globalThis.market141=(()=>{
 const walls=[],props=[],loot=[],wall=(...a)=>walls.push(a),put=(...a)=>props.push(a)
 function shelf(x,y,key,name,stock,turn=0,w=72,h=25){
   if(turn%2)[w,h]=[h,w]
   put(x,y,w,h,key,turn)
   loot.push(['locker',x,y,w,h,name,stock])
 }
 function shop(x,y,w,h,left,right,front=true){
   wall(x,y,16,h);wall(x+w-16,y,16,h)
   wall(x+16,front?y:y+h-16,w-32,16)
   let edge=front?y+h-16:y
   wall(x+16,edge,left-x-16,16);wall(right,edge,x+w-16-right,16)
 }
 shop(48,56,256,272,134,198)
 shop(352,56,400,272,552,676)
 shop(752,56,304,272,832,888)
 shop(482,572,414,266,634,770,false)
 // The co-op's delivery room opens onto the rear lane through a broken wall.
 walls.splice(5,1,[352,56,16,88],[352,206,16,122])
 // Two accessible counter runs and a back stock cage.
 wall(948,141,92,10);wall(768,141,111,10)
 wall(498,701,84,11);wall(658,701,222,11)
 shelf(72,77,'bm_bread','Bread bins',{})
 shelf(147,77,'bm_tins','Preserves',{food:2})
 shelf(247,77,'bm_cold','Dead freezer',{},1,80,34)
 shelf(82,152,'bm_wood','Dry goods',{food:1},1)
 shelf(156,158,'bm_fruit','Tea and sugar',{food:1})
 shelf(208,249,'bm_register','Corner till',{cell:1})
 put(83,262,36,32,'pallet_3')
 shelf(379,76,'bm_chiller','Spoiled dairy',{},0,106,32)
 shelf(488,76,'bm_cold','Cold cabinet',{food:1},0,106,32)
 shelf(600,76,'bm_bottle','Bottled goods',{food:2},0,120)
 for(let i=0;i<4;i++)shelf(406+i*84,150,['bm_tins','bm_wood2','bm_fruit','bm_broken'][i],['Canned meat','Flour sacks','Tinned fruit','Broken bottles'][i],[{food:3},{},{food:2},{}][i],1,86,31)
 shelf(394,274,'bm_till','Co-op till',{cell:1},0,100)
 put(508,278,22,22,'office_chair_1')
 put(690,260,34,34,'pallet_9')
 shelf(779,76,'bm_med','Dispensary',{med:2})
 shelf(857,76,'bm_cold','Vaccine fridge',{},0,70,30)
 shelf(949,76,'locker_series','First aid cabinet',{med:1,cell:1})
 shelf(780,196,'bm_empty','Stripped shelves',{},1)
 shelf(903,198,'bm_med','Bandage shelf',{med:1},0,104)
 shelf(944,269,'bm_till','Pharmacy till',{})
 shelf(522,596,'bm_register','Repair counter',{parts:1})
 shelf(800,591,'toolbox_1','Mechanic’s tools',{parts:2},0,35,51)
 shelf(510,774,'shelves_2_2','Spare parts',{parts:2,cell:1})
 put(666,775,71,31,'generator_medium_1')
 put(770,754,79,40,'table_office_1');put(796,728,23,23,'office_chair_1')
 for(const [x,y] of [[66,354],[285,737],[939,548],[124,808],[1034,813]])put(x,y,60,22,x===285?'bm_seat':x===66||x===939?'bm_split':'bm_bench')
 for(const [x,y] of [[306,85],[1069,205],[436,710],[913,765]])put(x,y,38,49,'dumpster_opened')
 for(const [x,y] of [[1080,265],[418,723],[322,245],[1069,276],[941,811]])put(x,y,21,18,'trash_bag_2')
 for(const [x,y] of [[290,394],[778,491],[1110,392]])put(x,y,121,56,({290:'bm_rust',778:'bm_van',1110:'bm_green'})[x],1)
 put(222,578,62,120,'bm_taxi',2);put(980,624,60,116,'bm_sedan')
 for(const [x,y] of [[916,589],[944,591],[415,589],[383,602],[1093,746]])put(x,y,23,23,'barrel_top_1')
 for(const [x,y] of [[98,621],[57,731],[197,781],[373,795],[1171,62],[1152,196],[1187,286],[1190,611],[1117,805],[1212,761],[187,587],[1090,94]])put(x-33,y-33,66,66,x%3===0?'tree_3_1':x%3===1?'bm_pine':'bm_tree')
 // Outdoor cafe and delivery stock, clear of the original entrances.
 put(116,678,45,45,'bm_patio');put(60,653,32,32,'bm_table')
 put(1081,647,43,43,'bm_patio');put(1114,704,32,32,'bm_table')
 put(1071,122,38,33,'bm_water');put(1112,145,32,25,'bm_box')
 put(276,515,30,30,'bm_case');put(367,749,41,31,'bm_box')
 put(83,107,31,24,'bm_box');put(1010,158,24,24,'bm_case')
 const lights=[[148,298,130,0],[213,108,112,0],[873,298,115,1],[929,161,120,1],[782,132,93,0],[590,301,178,0],[471,121,133,1],[720,130,88,0],[701,602,150,0],[520,669,72,0],[872,760,110,1],[605,802,112,0],[762,680,88,1],[118,389,174,0],[448,536,162,1],[743,378,152,0],[1052,534,156,0],[1200,357,134,1]]
 const panels=[[356,356,'Street main',16],[377,280,'Grocers',1],[1025,241,'Pharmacy',2],[864,600,'Repairs',4],[918,362,'Streetlights',8]].map(([x,y,label,bit])=>({x,y,label,bit}))
 function build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))}
 // Sprite recipes keep the old interaction footprints, including persisted search IDs.
 const models={
 bm_wood:['storeshelf_wood_old_1'],bm_wood2:['storeshelf_wood_old_2',['basket_potato_1',.11,.09,.23,.42]],
 bm_bread:['storeshelf_wood_2',['basket_bread_1',.05,.06,.28,.49],['basket_bread_1',.52,.12,.28,.49]],
 bm_tins:['storeshelf_metal_old_2',['store_shelf_bottle_3',.01,.06,.98,.48]],
 bm_fruit:['storeshelf_wood_old_2',...['tomato','squash','cucumber'].map((v,i)=>['basket_'+v+'_1',.05+i*.3,.04,.27,.48])],
 bm_cold:['fridge_1_top',['fridge_2_top',.65,0,.35,1]],bm_chiller:['storeshelf_metal_2',['store_shelf_milk_3',0,.02,1,.51]],
 bm_bottle:['storeshelf_wood_old_1',['store_shelf_bottle_2',0,0,1,.54]],bm_broken:['storeshelf_metal_old_3',['store_shelf_bottle_3',0,0,1,.44]],
 bm_till:['cash_desk_metal_1',['cash_register_2_open',.12,0,.19,.99]],
 bm_register:['cash_desk_metal_2',['cash_register_1',.7,.09,.19,.78]],
 bm_med:['storeshelf_metal_2',['paper_1',.65,.11,.2,.34],['paper_5',.13,.03,.12,.29]],
 bm_empty:['storeshelf_metal_old_1'],bm_bench:['park_bench_1'],bm_split:['park_bench_3'],bm_seat:['park_bench_5'],
 bm_patio:['table_round_big_2',['umbrella_patio_small1',-.02,-.02,1.04,1.04]],
 bm_table:['table_round_1',['bottle_2_broken_1',.5,.45,.17,.24]],
 bm_water:['street_water_container_1'],bm_box:['box_wood_1'],bm_case:['box_wood_3'],
 bm_sedan:['car_junk_1'],bm_van:['car_junk_5'],bm_taxi:['car_junk_6'],bm_rust:['car_junk_10'],bm_green:['car_junk_2'],
 bm_tree:['tree_2_2'],bm_pine:['tree_2_3']
 }
 function furniture(make,art){
 for(const [key,[base,...extras]] of Object.entries(models)){
 for(const prefix of ['','nm_']){
 const src=art[prefix+base]
 if(!src)throw Error('Missing street art · '+base)
 art[prefix+key]=make(src.width*2,src.height*2,(_,ctx)=>{
 const {width:w,height:h}=ctx.canvas
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(src,0,0,w,h)
 for(const [part,x,y,a,b] of extras)ctx.drawImage(art[prefix+part],x*w,y*h,a*w,b*h)
 })
 }}
 }
 function dress(c,re,s){
 function stamp(key,x,y,a=0,scale=1,opacity=1){
 const img=re[key]
 c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=opacity
 c.drawImage(img,-img.width*scale/2,-img.height*scale/2,img.width*scale,img.height*scale);c.restore()
 }
 for(const x of [85,455,957,1190])stamp('drainage_center_48x8_1',x,389,Math.PI/2)
 stamp('manhole_1',472,430);stamp('manhole_2',1015,512)
 for(const [x,y] of [[49,415],[837,553],[928,401],[316,557],[1100,649],[368,671],[1090,188]]){
 stamp('decals_puddle_4',x,y,.3,1.8,.43);stamp('decals_puddle_6',x+25,y+6,.34,1.45,.5);stamp('decals_puddle_1',x-26,y+9,0,1.2,.5)
 }
 for(let [x,y,w,h] of [[66,74,219,232],[370,74,362,232],[770,74,264,233],[502,590,374,228]]){
 for(let j=0;j<4;j++)stamp('dirt_corner_1',x+(j===1||j===2?w-8:8),y+(j>1?h-8:8),j*1.57,1.5,.75)
 for(let j=0;j<8;j++)stamp('stain_misc_'+(j%2?1:5),x+14+s(w-28),y+14+s(h-28),s(6),1,.42)
 }
 for(let [x,y] of [[213,218],[633,235],[915,128],[285,442],[842,482],[1062,670],[471,615],[456,246],[201,298],[1186,454]]){
 for(let i=0;i<6;i++)stamp('broken_glass_'+[1,2,4][s(3)],x+s(32)-16,y+s(32)-16,s(7),.9,.8)
 stamp('bottle_'+(1+s(2))+'_broken_1',x,y,.8,1.25)
 }
 for(let [x,y] of [[118,138],[353,148],[780,274],[698,281],[962,576],[1078,243],[445,731],[107,718],[965,814]]){
 stamp('dirt_dump_1',x,y,1,1.3);stamp('dirt_dump_2',x+13,y-9,0,1.1)
 }
 for(let j=0;j<140;j++){
 let x=s(1280),y=j%2?330+s(46):539+s(34)
 if(j%4===0)stamp('branch_ground_'+(j%8?3:6),x,y,s(7),.65,.6)
 else stamp('paper_'+[1,3,5][s(3)],x,y,s(7),.9,.75)
 }
 for(let [x,y] of [[51,320],[295,321],[380,334],[1066,319],[489,812],[292,770],[1104,566],[1204,380],[354,395],[895,595],[832,553],[1188,553],[217,692],[883,830],[41,565]]){
 for(let j=0;j<8;j++)stamp('bush_1_'+(1+s(2)),x+s(68)-34,y+s(28)-14,s(7),.42+s(45)/100,.86)
 }
 stamp('milk_splash_1',443,116,.35,2);stamp('milk_side_1',431,113,1.2,1.5)
 stamp('pallet_jack_1',699,237,.3)
 stamp('chair_fell',184,234,-.45);stamp('chair_fell',927,252,.4)
 stamp('stain_coffee_1',797,737,.8);stamp('plant_big_1',1019,299)
 for(let [x,y] of [[225,308],[718,126],[778,173],[120,305]])stamp('plant_small_1',x,y)
 stamp('fire_hydrant_1',254,370);stamp('fire_hydrant_1',1060,550,3.14)
 stamp('car_lift_1',714,640,0,.91)
 for(let [x,y] of [[548,674],[573,679],[752,734],[790,668],[1058,704],[232,710],[624,751]])stamp('tire_'+(1+s(2)),x,y,s(7))
 for(let j=0;j<8;j++)stamp('tools_1',552+s(88),619+s(37),s(6),1.2)
 stamp('toolbox_small_1',597,644,-.52)
 for(let [x,y] of [[122,667],[164,699],[1127,659],[1080,700]])stamp('chair_2',x,y,s(7))
 stamp('chair_fell',146,747,.45)
 }
 function paint(e,t,re,s,n,normal){
 function tiles(x,y,w,h,k,tint){
 e.save();e.beginPath();e.rect(x,y,w,h);e.clip()
 for(let i=x;i<x+w;i+=16)for(let j=y;j<y+h;j+=16)e.drawImage(re[k+(1+s(k==='tile_2_'?8:9))],i,j)
 if(tint)t(x,y,w,h,tint)
 e.restore()
 }
 tiles(0,0,1280,896,'concrete_','#4939282b')
 tiles(0,384,1280,176,'asphalt_','#17162244')
 for(let y of [328,560])tiles(0,y,1280,y===328?56:16,'sidewalk_1_')
 for(let y of [380,558]){t(0,y,1280,4,'#211e22');t(0,y,1280,2,'#bba586')}
 for(let x=0;x<1280;x+=63)t(x,471,32,3,'#e7c282a1')
 for(let x of [171,681])for(let y=399;y<553;y+=19)t(x,y,54,9,'#c5bc9a88')
 for(let x of [207,302,397,956,1051])t(x,589,2,122,'#e2d8b386')
 for(let j=0;j<3900;j++)t(s(1280),383+s(176),1+s(5),1+s(3),'#0e132233')
 for(const [x,y,w,h] of [[0,575,204,321],[200,730,202,166],[1132,0,148,328],[1093,584,187,312],[0,0,1280,46]]){
 tiles(x,y,w,h,'grass_','#37291c46')
 for(let j=0;j<w*h/740;j++)e.drawImage(re['bush_3_'+(1+s(4))],x+s(w)-14,y+s(h)-9)
 }
 for(const [x,y] of [[45,640],[1067,618]]){
 tiles(x,y,132,106,'sidewalk_1_','#4e382844')
 for(const d of [0,103])t(x,y+d,132,3,'#28222188')
 for(let j=0;j<7;j++)e.drawImage(re['bush_1_'+(1+s(2))],x+s(124),y+86+s(14))
 }
 for(let j=0;j<14;j++){e.save();e.translate(s(1280),415+s(89));e.rotate(1.5+s(6)*.04);for(let a of [0,28])e.drawImage(re['decal_tire_'+(1+s(4))],a,0);e.restore()}
 for(let [x,y,w,h,tone] of [[64,72,224,240,'#8a431e42'],[368,72,368,240,'#73552626'],[768,72,272,240,'#31777b33'],[498,588,382,234,'#4e393052']]){
 tiles(x,y,w,h,({64:'wood_1_',368:'tile_2_',768:'tile_8_',498:'concrete_'})[x],tone)
 for(let i=0;i<12;i++){
 t(x+i,y+i,w-2*i,1,'#0f0e1740');t(x+i,y+i,1,h-2*i,'#0f0e1740')
 }
 for(let j=0;j<6;j++){e.save();e.translate(x+17+s(w-36),y+16+s(h-32));e.rotate(s(60)/10);e.drawImage(re.paper_garbage,-8,-7);e.restore()}
 }
 dress(e,re,s)
 for(let i=0;i<108;i++)e.drawImage(re['decal_crack_'+(1+s(12))],s(1280),s(896))
 for(let [x,y] of [[266,416],[272,636],[733,476],[966,708],[835,615],[1085,224]])e.drawImage(re.stain_petrol,x,y)
 for(let i=0;i<430;i++)n(s(1280),s(896),14+s(61),i%4?'#100e2444':'#b3a77522')
 t(0,0,1280,896,'#171c2e24')
 }
 function signs(c,t,re){

 for(let [x,y,w,label,color] of [[52,313,79,'BREAD','#995337'],[357,313,178,'MERIDIAN  CO-OP','#97632e'],[893,313,157,'+  PHARMACY','#326963'],[490,573,140,'MOTOR WORKS','#476073']]){
 t(x,y,w,16,'#141315');t(x+2,y+1,w-4,13,color)
 t(x+2,y+1,w-4,1,'#f4deb680')
 c.save();c.font='bold 13px monospace';c.textAlign='center';c.fillStyle='#f6dfb5';c.fillText(label,x+w/2,y+12);c.restore()
 const yy=y===313?y+16:y-8
 c.save();c.shadowColor='#080512ab';c.shadowOffsetY=4;c.shadowBlur=5
 c.globalAlpha=.87;c.drawImage(re['awning_store_large'+({52:3,357:1,893:4,490:2})[x]],x, y===313?yy:yy-11,w,19);c.restore()
 for(let j=2;j<w-4;j+=7)t(x+j,y+(j*47%14),j%4+1,1,'#150d1677')
 }}
 return {walls,props,loot,lights,panels,build,furniture,paint,signs}
})()

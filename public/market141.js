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
 shelf(72,77,'bm_wood','Bread bins',{})
 shelf(147,77,'bm_tins','Preserves',{food:2})
 shelf(247,77,'bm_cold','Dead freezer',{},1,80,34)
 shelf(82,152,'bm_wood','Dry goods',{food:1},1)
 shelf(156,158,'bm_tins','Tea and sugar',{food:1})
 shelf(208,249,'bm_till','Corner till',{cell:1})
 put(83,262,36,32,'pallet_3')
 shelf(379,76,'bm_cold','Spoiled dairy',{},0,106,32)
 shelf(488,76,'bm_cold','Cold cabinet',{food:1},0,106,32)
 shelf(600,76,'bm_bottle','Bottled goods',{food:2},0,120)
 for(let i=0;i<4;i++)shelf(406+i*84,150,['bm_tins','bm_wood','bm_tins','bm_bottle'][i],['Canned meat','Flour sacks','Tinned fruit','Broken bottles'][i],[{food:3},{},{food:2},{}][i],1,86,31)
 shelf(394,274,'bm_till','Co-op till',{cell:1},0,100)
 put(508,278,22,22,'office_chair_1')
 put(690,260,34,34,'pallet_9')
 shelf(779,76,'bm_med','Dispensary',{med:2})
 shelf(857,76,'bm_cold','Vaccine fridge',{},0,70,30)
 shelf(949,76,'locker_series','First aid cabinet',{med:1,cell:1})
 shelf(780,196,'bm_med','Stripped shelves',{},1)
 shelf(903,198,'bm_med','Bandage shelf',{med:1},0,104)
 shelf(944,269,'bm_till','Pharmacy till',{})
 shelf(522,596,'bm_till','Repair counter',{parts:1})
 shelf(800,591,'toolbox_1','Mechanic’s tools',{parts:2},0,35,51)
 shelf(510,774,'shelves_2_2','Spare parts',{parts:2,cell:1})
 put(666,775,71,31,'generator_medium_1')
 put(770,754,79,40,'table_office_1');put(796,728,23,23,'office_chair_1')
 for(const [x,y] of [[66,354],[285,737],[939,548],[124,808],[1034,813]])put(x,y,60,22,'bm_bench')
 for(const [x,y] of [[306,85],[1069,205],[436,710],[913,765]])put(x,y,38,49,'dumpster_opened')
 for(const [x,y] of [[1080,265],[418,723],[322,245],[1069,276],[941,811]])put(x,y,21,18,'trash_bag_2')
 for(const [x,y] of [[290,394],[778,491],[1110,392]])put(x,y,121,56,'car_1',1)
 put(222,578,62,120,'car_1',2);put(980,624,60,116,'car_1')
 for(const [x,y] of [[916,589],[944,591],[415,589],[383,602],[1093,746]])put(x,y,23,23,'barrel_top_1')
 for(const [x,y] of [[98,621],[57,731],[197,781],[373,795],[1171,62],[1152,196],[1187,286],[1190,611],[1117,805],[1212,761],[187,587],[1090,94]])put(x-33,y-33,66,66,'tree_3_1')
 const lights=[[148,298,150,0],[255,126,128,0],[874,306,145,1],[929,161,120,1],[791,82,88,0],[590,301,178,0],[471,121,133,1],[720,98,110,0],[701,602,150,0],[520,669,99,0],[872,760,110,1],[605,802,112,0],[762,680,88,1],[118,389,174,0],[448,536,162,1],[743,378,152,0],[1052,534,156,0],[1200,357,134,1]]
 const panels=[[356,356,'Street main',16],[377,280,'Grocers',1],[1025,241,'Pharmacy',2],[864,600,'Repairs',4],[918,362,'Streetlights',8]].map(([x,y,label,bit])=>({x,y,label,bit}))
 function build(w,p){walls.forEach(a=>w(...a));props.forEach(a=>p(...a))}
 function furniture(make,art){
 for(const kind of ['wood','tins','bottle','cold','till','med','bench']){
 art['bm_'+kind]=make(80,26,(r,c)=>{
 let seed=kind.charCodeAt(0),roll=n=>(seed=seed*16807%2147483647)%n
 const wood=kind==='wood'||kind==='bench',base=wood?'#82563b':kind==='cold'?'#79948d':'#52514c'
 r(0,0,80,26,'#151820');r(1,1,78,22,base);r(2,1,76,1,'#dfd8b599')
 for(let y of [4,11,18]){r(2,y,76,1,'#261e20ad');r(2,y+1,76,1,'#ffdba02e')}
 for(let x of [2,39,76]){r(x,1,2,23,'#27272d');r(x,2,1,19,'#ccba8d')}
 if(kind==='bench')return
 if(kind==='till'){
 r(4,3,41,18,'#1b2024');for(let x=5;x<43;x+=3)r(x,4,1,16,'#313535')
 r(53,5,18,17,'#212226');r(52,3,17,16,'#999782');r(54,4,13,5,'#132324');r(55,5,6,2,'#7fa08c')
 for(let x=54;x<68;x+=3)for(let y=11;y<18;y+=3)r(x,y,2,2,'#41454b')
 r(22,9,7,5,'#c8bca1');r(27,11,5,7,'#afa78e');return
 }
 const colors=kind==='med'?['#e2debd','#babcb0','#8eb4a9']:kind==='bottle'?['#486755','#8d653d','#789789']:['#ae513a','#b78d4b','#767445','#8e9f96','#c9b993']
 for(let x=5;x<74;x+=6)for(let y of [4,14]){
 if(roll(10)<(kind==='wood'?8:4)||x===35)continue
 let h=5+roll(3)
 r(x+1,y+1,5,h+1,'#16141cbb');r(x,y,5,h,colors[roll(colors.length)]);r(x,y,4,1,'#f2e5ceaa');r(x+1,y+2,3,2,'#ffefd380');r(x+4,y,1,h,'#130e1a66')
 if(kind==='bottle')r(x+1,y+1,2,2,'#212122')
 }
 if(kind==='cold')for(let x of [3,41]){r(x,2,36,20,'#9abbb9a8');r(x,3,35,2,'#e6fcf6aa');r(x+29,6,3,13,'#495356')}
 })
 }}
 function paint(e,t,re,s,n,normal){
 function tiles(x,y,w,h,k,tint){
 e.save();e.beginPath();e.rect(x,y,w,h);e.clip()
 for(let i=x;i<x+w;i+=16)for(let j=y;j<y+h;j+=16)e.drawImage(re[k+(1+s(9))],i,j)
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
 for(let j=0;j<35;j++){e.save();e.translate(s(1280),415+s(89));e.rotate(1.5+s(6)*.04);for(let a of [0,28])e.drawImage(re['decal_tire_'+(1+s(4))],a,0);e.restore()}
 for(let [x,y,w,h,tone] of [[64,72,224,240,'#8a431e42'],[368,72,368,240,'#73552626'],[768,72,272,240,'#31777b33'],[498,588,382,234,'#4e393052']]){
 tiles(x,y,w,h,x===498?'concrete_':'tile_1_',tone)
 for(let i=0;i<12;i++){
 t(x+i,y+i,w-2*i,1,'#0f0e1740');t(x+i,y+i,1,h-2*i,'#0f0e1740')
 }
 if(x===64||x===498)for(let j=y;j<y+h;j+=9){
 t(x,j,w,9,x===64?'#b6733952':'#36362e66');t(x,j,w,1,'#170e1380');t(x,j+1,w,1,'#ffd19924')
 for(let a=x+((j-y)*7%71);a<x+w;a+=71)t(a,j,1,9,'#1b141b75')
 }
 for(let j=0;j<6;j++){e.save();e.translate(x+17+s(w-36),y+16+s(h-32));e.rotate(s(60)/10);e.drawImage(re.paper_garbage,-8,-7);e.restore()}
 }
 for(let i=0;i<190;i++)e.drawImage(re['decal_crack_'+(1+s(12))],s(1280),s(896))
 for(let [x,y] of [[266,416],[272,636],[733,476],[966,708],[835,615],[1085,224]])e.drawImage(re.stain_petrol,x,y)
 for(let i=0;i<430;i++)n(s(1280),s(896),14+s(61),i%4?'#100e2444':'#b3a77522')
 t(0,0,1280,896,'#171c2e24')
 }
 // Paint chips, collapsed glazing and oil trails remain fixed between light passes.
 function decay(c,t,re){
 let seed=9511,rand=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*n)|0
 for(const [x,y,w,h,k,r] of props){
 if(k!=='car_1')continue
 c.save();c.translate(x+w/2,y+h/2);c.rotate(r*Math.PI/2)
 const shade=({'290':'#b14928','222':'#d6ac65','778':'#414151','980':'#634541','1110':'#929252'})[x]
 c.fillStyle=shade;c.globalCompositeOperation='color';c.fillRect(-26,-53,52,106);c.globalCompositeOperation='source-over'
 for(let j=0;j<35;j++){
 let px=rand(46)-23,py=rand(91)-45
 for(let i=0;i<9;i++)t(px+rand(6),py+rand(6),1+rand(3),1+rand(2),['#4736349e','#261e1c88','#9b573b90','#c9ae8355'][rand(4)])
 }
 if(x!==980){
 for(let i=0;i<31;i++)t(rand(33)-17,rand(9)-23,rand(6)+1,rand(4)+1,'#101421b9')
 for(let i=0;i<23;i++)t(rand(29)-13,rand(11)-25,1,2,'#9db6bf8a')
 }
 c.restore()
 }
 for(const [x,y] of [[132,279],[223,111],[470,221],[608,254],[699,130],[883,193],[990,250],[765,617],[647,731],[266,451],[805,479],[1098,430],[214,719]]){
 for(let i=0;i<24;i++){
 let a=x+rand(63)-30,b=y+rand(41)-20,w=rand(4)+1
 t(a+1,b+1,w,3,'#080b16ab');t(a,b,w,2,['#d9cba58e','#878078','#b47046','#84989a9a'][rand(4)])
 }
 }
 for(let [x,y] of [[68,324],[286,328],[390,334],[729,322],[1063,304],[1213,554],[490,811],[194,700],[296,778],[986,756],[57,577],[344,389],[789,553],[906,582]]){
 for(let j=0;j<26;j++){
 let px=x+rand(60)-30,py=y+rand(26)-13
 for(let n=0;n<22;n++){
 px+=rand(5)-2;py+=rand(5)-2
 t(px+1,py+2,3,3,'#090d16a9')
 t(px,py,2+rand(3),2,['#354637','#566341','#2c342f','#888459','#545133'][rand(5)])
 }
 }
 }
 }
 function signs(c,t,re){
 decay(c,t,re)
 for(let [x,y,w,label,color] of [[52,313,79,'BREAD','#995337'],[357,313,178,'MERIDIAN  CO-OP','#97632e'],[893,313,157,'+  PHARMACY','#326963'],[490,573,140,'MOTOR WORKS','#476073']]){
 t(x,y,w,16,'#141315');t(x+2,y+1,w-4,13,color)
 t(x+2,y+1,w-4,1,'#f4deb680')
 c.save();c.font='bold 13px monospace';c.textAlign='center';c.fillStyle='#f6dfb5';c.fillText(label,x+w/2,y+12);c.restore()
 const yy=y===313?y+16:y-8
 for(let j=4;j<w-8;j+=8){t(x+j,yy,8,8,j%16===4?color:'#a49a7e');t(x+j,yy+5,8,3,'#17101770')}
 for(let j=2;j<w-4;j+=7)t(x+j,y+(j*47%14),j%4+1,1,'#150d1677')
 }}
 return {walls,props,loot,lights,panels,build,furniture,paint,signs}
})()

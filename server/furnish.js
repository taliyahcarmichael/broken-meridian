// Native footprints in scene pixels. kit_ entries reuse the vehicle equipment renderer.
const fieldFurniture={
 bed:['kit_double',75,51,'bed'],cot:['kit_single',65,26,'bed'],cabinet:['storeshelf_wood_old_2',58,23,'books'],
 wardrobe:['storeshelf_wood_2',60,27,'locker'],shelf:['storeshelf_metal_old_1',66,24,'shelf'],
 desk:['table_office_1',67,29,'desk'],chair:['chair_2',22,24,'chair'],seat:['chair_2',22,24,'seat'],
 table:['table_round_big_2',43,43,'table'],coffee:['table_round_1',30,30,'table'],
 radio:['kit_radio',23,16,'radio'],heater:['kit_heat',27,18,'heat'],plant:['plant_big_1',25,25,'plant'],
 kitchen:['kit_kitchen',64,34,'counter'],wash:['site_basin',26,24,'sink'],fridge:['fridge_1_top',53,28,'cold'],
 shower:['kit_shower',39,39,'shower'],wc:['kit_toilet',25,30,'wc'],tank:['kit_boiler',20,24,'tank'],
 drum:['kit_drum',24,24,'drum'],aid:['kit_aid',21,16,'aid'],food:['basket_bread_1',26,22,'food'],
 produce:['basket_tomato_1',29,22,'food'],box:['box_wood_1',33,29,'crate'],crate:['box_wood_3',39,28,'crate'],
 counter:['cash_desk_metal_1',69,29,'counter'],milk:['store_shelf_milk_3',69,27,'shelf'],
 bottles:['store_shelf_bottle_2',66,28,'shelf'],toolbox:['toolbox_small_1',30,22,'tools'],
 bench:['storeshelf_metal_old_3',69,26,'tools'],tyre:['tire_1',25,25,'tyre'],jack:['pallet_jack_1',43,37,'jack'],
 power:['kit_gen',39,26,'power'],gas:['kit_gas',18,18,'gas'],fallen:['chair_fell',27,27,'chair']
}
function installFurniture(reg,history){
 reg.extendProperty=extendProperty
 for(const [key,w,h,role] of Object.values(fieldFurniture))reg.ids.set('field/'+key,{key,id:'field/'+key,role,rect:[0,0,w,h]})
 for(const [key,w,h] of [['park_bench_3',70,22],['basket_potato_1',24,18]])reg.ids.set('field/'+key,{key,id:'field/'+key,rect:[0,0,w,h]})
 reg.stories={
  Abandoned:['dirt_dump_2','branch_ground_3','paper_3','stain_misc_5'],
  Occupied:['paper_3','stain_coffee_1','plant_small_1','paper_1'],
  Siege:['broken_glass_1','stain_misc_5','tools_1','broken_glass_2'],
  Ransacked:['paper_3','broken_glass_2','milk_side_1','tools_1']
 }
 for(const key of new Set(Object.values(reg.stories).flat())){
  if(!reg.lookup(key))reg.ids.set(key,{key,id:key,rect:[0,0,16,13]})
 }
 reg.furnish=(plan,r,index,random,type,east)=>{
  const flip=random()<.5,W=r.w,H=r.h
  const disturbed=history==='Ransacked'||history==='Siege'
  const lean=()=>Math.round((random()-.5)*(disturbed?68:26))
  const taken=[],door=plan.openings[index]
  // All formations face the hall. Keep the approach and a turning circle free.
  const clear=[[door[0]-36,door[1]-8,80,64],[r.x+W/2-15,r.y+H/2-10,30,34]]
  function put(name,cx,cy,deg=0){
   const [key,sw,sh,role]=fieldFurniture[name],id='field/'+key
   const angle=((east?-deg:deg)+(flip?180:0))*Math.PI/180
   const [w,h]=MeridianRooms.bounds(reg.ids.get(id),angle)
   let x=Math.round(r.x+(east?W-cx:cx)-w/2),y=Math.round(r.y+(flip?H-cy:cy)-h/2)
   const rect=[x,y,w,h]
   if(x<r.x+10||x+w>r.x+W-10||y<r.y+10||y+h>r.y+H-10||clear.some(b=>MeridianRooms.hits(rect,b))||taken.some(b=>MeridianRooms.hits(rect,b,2)))return false
   const slot=r.name+'-'+r.props.length
   r.props.push({x,y,w,h,key,id,angle,role,slot,sw,sh});plan.props.push([...rect,key,angle]);taken.push(rect)
   return true
  }
  const seat=(x,y,d)=>put(disturbed&&random()<.45?'fallen':'chair',x,y,d+lean())
  function dining(x,y){
   put('table',x,y,lean());seat(x-42,y,90);seat(x+42,y,-90)
   if(random()<.65)seat(x,y+43,180)
  }
  switch(r.name){
   case 'Bedroom':
    put('bed',53,41);put('radio',109,25);put('wardrobe',W-47,28)
    put('desk',W-53,H-30,180);put('seat',W-55,H-64,180+lean())
    put('cabinet',46,H-27,180);put('heater',99,H-25,180)
    put('plant',29,92);seat(68,95,70);break
   case 'Dining room':
    // Booths face one another along the window wall. Keep the middle aisle open.
    for(const y of [48,H-48]){
     put('table',76,y,lean()/4);seat(33,y,90);seat(119,y,-90)
    }
    put('plant',33,H/2);put('cabinet',W-48,26);put('heater',W-34,H-27)
    if(W>=288){put('coffee',W-94,H-39);seat(W-139,H-40,90)}
    break
   case 'Lunch counter':
    put('bottles',52,27);put('fridge',121,28);put('food',174,26)
    put('counter',51,H-35,180);put('kitchen',122,H-35,180)
    for(const x of [35,77,119])seat(x,H-75,0)
    put('produce',W-37,H-32);put('plant',W-32,28);break
   case 'Kitchen':case 'Breakroom':
    put('kitchen',49,30);put('fridge',115,28);put('cabinet',183,26)
    dining(75+Math.round(random()*32),H-68-Math.round(random()*(H-192)*.45));put('food',W-67,H-29,lean());put('drum',W-27,H-28)
    put('gas',27,65);put('produce',W-29,28);break
   case 'Lounge':
    {
     const x=Math.round(W*(.24+random()*.11)),y=Math.round(H*(.44+.12*random()))
     put('coffee',x,y,lean());seat(x-41,y,90);seat(x,y-39,0);seat(x,y+40,180)
    }
    put('cabinet',W-52,26);put('radio',W-102,25);put('heater',39,25)
    put('cot',W-55,H-30,180);put('plant',W-111,H-29);put('box',31,H-34);break
   case 'Washroom':{
    const domestic=type==='Farmhouse',industrial=type==='Warehouse'
    const divider=x=>{
     const rect=[r.x+(east?W-x-6:x),r.y+(flip?H-65:8),6,57]
     taken.push(rect);plan.walls.push(rect)
    }
    divider(60)
    put('wc',34,29)
    if(domestic||industrial)put('shower',92,34)
    else put('wc',92,29)
    if(!domestic)divider(118)
    put('wash',34,H-25,180)
    if(!domestic)put('wash',74,H-25,180)
    put('aid',W-30,25)
    put('drum',W-29,H-26,180)
    put('plant',domestic?87:126,H-26)
    return
   }
   case 'Stockroom':
    put('shelf',49,26);put('milk',124,26);put('box',W-38,29)
    put('crate',38,H-29);put('crate',86,H-29);put('drum',130,H-26)
    put('toolbox',W-34,H-30);put('jack',40,H/2,lean()/3);break
   case 'Office':case 'Dispatch':
    put('desk',64,48,lean()/3);put('seat',65,83,lean());put('shelf',W-53,27)
    put('wardrobe',49,H-30,180);put('cabinet',116,H-27,180);put('radio',120,27)
    if(H>290){
     put('table',65,H*.59);seat(65,H*.59+44,180);seat(109,H*.59,-90)
     put('cabinet',W-31,H*.71,90)
    }
    put('box',W-40,H-36,lean());seat(W-94,H-37,145);put('plant',27,105);break
   case 'Workshop':
    put('bench',53,27);put('toolbox',114,27,lean());put('shelf',W-55,27)
    put('jack',65,H/2,lean());put('tyre',32,H-35);put('tyre',63,H-33)
    put('power',W-43,H-32);put('gas',W-82,H-28);put('crate',120,H-32,lean());break
   case 'Grocery':case 'Checkout':
    put('fridge',43,29);put('milk',114,28);put('bottles',W-54,29)
    put('counter',W-60,H-36,180);put('shelf',63,H/2,lean()/5)
    put('produce',34,H-28);put('food',72,H-28);put('box',117,H-32);break
   default:
    put('shelf',48,28);put('bench',W-56,27);put('crate',116,32,lean())
    put('jack',59,H/2,lean());put('crate',43,H-37,lean());put('box',100,H-36,lean())
    put('drum',W-38,H-28);put('toolbox',W-83,H-29,lean());break
  }
  // History selects an identifiable use for a free perimeter pocket.
  const accent={Occupied:({Kitchen:'food',Grocery:'produce',Breakroom:'food',Workshop:'toolbox',Washroom:'aid',Freight:'box',Stockroom:'crate'}[r.name]||'plant'),Siege:'aid',Ransacked:'fallen',Abandoned:'plant'}[history]
  for(const [x,y] of [[W-30,57],[W-130,30],[W-130,H-31],[32,H-67],[W-32,H-64]])if(put(accent,x,y,lean()))break
 }
}

// Extend only live plans. Keep static geometry, interaction rectangles and art together.
function extendProperty(p,reg,reserved,seed,type){
 const x=32,y=80+16*((seed>>>3)%5),w=144,h=160
 const name=type==='Farmhouse'?'Woodshed':type==='Warehouse'?'Gatehouse':type==='Roadside diner'?'Pantry':'Stores'
 const room={name,x,y,w,h,door:y+80,floor:[type==='Farmhouse'?'wood_1':'concrete'],props:[]}
 reserved.push([x,y,w+32,h])
 p.rooms.push(room)
 p.walls.push([x,y,w,8],[x,y+h-8,w,8],[x,y+8,8,h-16],[x+w-8,y+8,8,48],[x+w-8,y+104,8,48])
 p.openings.push([x+w-8,y+56,8,48])
 const stock=type==='Roadside diner'?['shelf','food','box','drum','produce','gas']:type==='Warehouse'?['desk','radio','box','chair','aid','gas']:['shelf','gas','crate','drum','toolbox','tyre']
 for(const [i,kind] of stock.entries()){
  const [key,sw,sh,role]=fieldFurniture[kind],id='field/'+key
  const [u,v]=[[13,12],[99,12],[13,116],[61,117],[98,119],[14,58]][i]
  const a={x:x+u,y:y+v,w:sw,h:sh,sw,sh,key,id,role,angle:0,slot:name+'-'+i}
  room.props.push(a);p.props.push([a.x,a.y,sw,sh,key,0])
 }
 p.links=[]
 // Cut paired walls only where there is clear approach space in both rooms.
 for(const a of p.rooms)for(const b of p.rooms){
  if(a.y+a.h!==b.y||[a,b].some(r=>r.name==='Washroom'))continue
  const left=Math.max(a.x,b.x)+24,right=Math.min(a.x+a.w,b.x+b.w)-72
  for(let u=left;u<=right;u+=8){
   if(p.props.some(o=>MeridianRooms.hits(o,[u,b.y-44,48,88],3)))continue
   const pair=p.walls.filter(([l,t,width])=>(t===b.y-8||t===b.y)&&l<u&&l+width>u+48)
   if(pair.length!==2)continue
   for(const wall of pair){
    const [l,t,width]=wall
    p.walls.splice(p.walls.indexOf(wall),1,[l,t,u-l,8],[u+48,t,l+width-u-48,8])
   }
   p.links.push({id:a.name+' to '+b.name,rect:[u,b.y-8,48,16],open:false})
   break
  }
 }
 // Glazed sections are solid at ground level, with a low destructible sill.
 p.windows=[]
 for(const [i,r] of p.rooms.entries()){
  if(r.name==='Washroom')continue
  const l=p.openings[i][0]===r.x?r.x+r.w-8:r.x
  const wall=p.walls.find(a=>a[0]===l&&a[1]===r.y+8&&a[3]===r.h-16)
  if(!wall)continue
  const t=r.y+r.h/2-24
  p.walls.splice(p.walls.indexOf(wall),1,[l,r.y+8,8,t-r.y-8],[l,t+48,8,r.y+r.h-t-56])
  p.windows.push([l,t,8,48]);p.props.push([l,t,8,48,'site_window',0])
 }
}
function populateSite(p,choice){
 if(!['Empty','Survivors','Raiders','Infected','By history'].includes(choice))throw Error('Unknown encounter')
 if(choice==='By history')choice=({Occupied:'Survivors',Ransacked:'Infected',Abandoned:'Empty',Siege:'Raiders'})[p.dressing.history]
 p.encounter=[]
 if(choice==='Empty')return
 const infected=choice==='Infected',friendly=choice==='Survivors'
 const rooms=p.rooms.filter(r=>(r.kind||r.name)!=='Washroom')
 const obstacles=[...p.walls,...p.props,...p.utilities.doors.map(d=>d.rect)]
 for(let i=0;i<rooms.length&&p.encounter.length<(infected?5:friendly?2:3);i++){
  const r=rooms[(i+p.requestedSeed)%rooms.length]
  for(const [dx,dy] of [[0,8],[0,0],[-20,0],[20,0],[0,28],[0,-28]]){
   const x=r.x+r.w/2+dx,y=r.y+r.h/2+dy
   if(obstacles.some(o=>MeridianRooms.hits(o,[x-12,y-12,24,24])))continue
   const type=infected?'Zombie':friendly?(i?'Medic':'Civilian'):(i?'Rifle':'Scout')
   p.encounter.push({x,y,type,name:(infected?'Infected':friendly?'Survivor':'Raider')+' '+(i+1),side:friendly?'Neutral':'Enemy',mode:friendly?'Civilian':'Hostile'})
   break
  }
 }
}

// Build independent structures in world coordinates. Adjacent rooms share a
// single opening across both wall thicknesses, with one authoritative door.
function siteCompound(seed,type,width,height,road,drive,shell){
 const p={version:5,type,seed,requestedSeed:seed,width,height,road,drive,shell,
  shape:'courtyard',motion:1,density:1,growth:1,spawn:[drive[0]+80,road[1]+112],
  buildings:[],rooms:[],walls:[],props:[],windows:[],openings:[],outside:[],links:[],
  corridors:[],exits:[],ground:[{key:'grass',rect:[0,0,width,height]}]}
 function building(name){
  const group={name,rooms:[]}
  p.buildings.push(group)
  return function room(name,kind,x,y,w,h,floor,opening,other=null,glaze=0){
   const r={name,kind,x,y,w,h,floor:[floor],door:opening[1],props:[]}
   group.rooms.push(name);p.rooms.push(r);p.openings.push(opening)
   for(const edge of [y,y+h-8]){
    const gap=[opening,other].find(d=>d&&d[1]<=edge&&d[1]+d[3]>edge)
    if(!gap)p.walls.push([x,edge,w,8])
    else p.walls.push([x,edge,gap[0]-x,8],[gap[0]+48,edge,x+w-gap[0]-48,8])
   }
   for(const side of [-1,1]){
    const l=side<0?x:x+w-8
    if(side!==glaze)p.walls.push([l,y+8,8,h-16])
    else{
     const t=y+h/2-24
     p.walls.push([l,y+8,8,t-y-8],[l,t+48,8,y+h-t-56])
     p.windows.push([l,t,8,48]);p.props.push([l,t,8,48,'site_window',0])
    }
   }
   return function furnish(kind,u,v,angle=0,mirror=false){
    const [key,sw,sh,role]=fieldFurniture[kind]
    const [w,h]=MeridianRooms.bounds({rect:[0,0,sw,sh]},angle)
    if(mirror){u=r.w-u-w;angle=-angle}
    const a={x:x+u,y:y+v,w,h,sw,sh,key,role,id:'field/'+key,angle,slot:name+'-'+r.props.length}
    r.props.push(a);p.props.push([a.x,a.y,w,h,key,angle])
   }
  }
 }
 return {p,building}
}
function motelSite(reg,seed,history){
 let state=seed^0x1b873593
 const roll=n=>Math.floor((state=Math.imul(state,1664525)+1013904223>>>0)*n/4294967296)
 const {p,building}=siteCompound(seed,'Motel',1280,1056,[0,848,1280,144],[560,560,160,288],[128,144,1024,352])
 const west=!!(seed&1),office=west?128:912
 const ground=(key,rect)=>p.ground.push({key,rect})
 ground('concrete',[96,448,1088,352]);ground('concrete',p.drive);ground('asphalt',p.road)
 p.walks=[];p.bays=[]
 for(const wing of [0,1]){
  const make=building(wing?'East wing':'West wing')
  const left=wing?704:128,y=272+roll(3)*16
  const walk=[left-12,y+192,472,56]
  p.walks.push(walk);ground('tile_8',walk)
  for(const i of [0,1]){
   const x=left+224*i,id=101+wing*2+i
   const front=[x+88,y+184,48,8],inside=[x+88,y-8,48,16]
   const bedroom=make('Room '+id,'Bedroom',x,y,224,192,'wood_1',front,inside,i?1:-1)
   const flip=!!((wing+i+seed)%2)
   const put=(kind,u,v,a)=>bedroom(kind,u,v,a,flip)
   p.rooms.at(-1).flip=flip
   const twin=(id+seed)%3===0
   put(twin?'cot':'bed',13,14)
   if(twin)put('cot',13,58)
   put('wardrobe',149,14);put('desk',142,146)
   put(history==='Ransacked'?'fallen':'chair',157,105,(roll(51)-25)*Math.PI/180)
   put(roll(2)?'plant':'heater',15,146);put(roll(2)?'coffee':'box',38,102)
   put(roll(2)?'radio':'aid',176,55)
   const bathroom=make('Bath '+id,'Washroom',x+24,y-128,176,128,'tile_8',inside)
   const bath=(key,x,y)=>bathroom(key,x,y,0,flip)
   bath('shower',12,12);bath('wash',75,12);bath('wc',135,12)
   bath('tank',12,85);bath('aid',139,89);bath('heater',35,95)
  }
 }
 const rear=[office+96,592,48,8],main=[office+96,792,48,8]
 const lobby=building('Reception')('Reception','Office',office,592,240,208,'wood_1',main,rear,west?-1:1)
 p.links.push({id:'Staff entrance',rect:rear,open:history==='Ransacked'})
 lobby('desk',14,14);lobby('chair',32,52,.12);lobby('counter',14,91)
 lobby('fridge',169,13);lobby('cabinet',168,57);lobby('plant',14,165)
 lobby('table',167,124);lobby('seat',171,171,-.14);lobby('radio',57,165)
 const clear=[...p.props,...p.walls,p.drive,p.road,...p.openings,p.shell,[office,592,240,208]]
 function place(key,x,y,role,angle=0){
  const a=reg.lookup(key),rect=[x,y,...MeridianRooms.bounds(a,angle)]
  if(x<8||y<8||x+rect[2]>p.width-8||y+rect[3]>p.height-8||clear.some(b=>MeridianRooms.hits(rect,b,6)))return
  clear.push(rect);p.outside.push({key,id:a.id,rect,role,angle});p.props.push([...rect,key,angle])
 }
 for(const x of [146,242,414,780,958,1054]){
  if(x>=office&&x<office+240)continue
  p.bays.push([x,624,88,152])
  if(roll(4)||p.bays.length===1)place('car_junk_'+(1+roll(4)),x+12,643+roll(10),'Wreck',(roll(19)-9)*Math.PI/180)
 }
 for(const x of [144,326,902,1062])place('park_bench_1',x,509,'Seating')
 // Plant the gaps between the parking and the buildings, leaving the
 // transverse walkway and the central drive clear.
 for(const x of [west?514:344,west?876:734]){
  ground('grass',[x,612,40,166])
  for(let i=0;i<4;i++)place('bush_3_'+(1+roll(4)),x+3+roll(4),616+i*40+roll(5),'Vegetation',(roll(25)-12)/100)
 }
 for(const x of [598,663])for(let i=0;i<3;i++)place('bush_3_'+(1+roll(4)),x+roll(9),270+i*58+roll(18),'Vegetation',roll(40)/10)

 ground('concrete',[office+72,800,96,48])
 for(let i=0;i<70;i++){
  const x=roll(1260),y=roll(800)
  if(y<80||x<85||x>1184)place(roll(3)?'bush_3_'+(1+roll(4)):'tree_2_2',x,y,'Vegetation',roll(60)/10)
 }
 return p
}

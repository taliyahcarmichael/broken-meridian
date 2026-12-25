// Coordinates are source pixels, top-left origin. Output is an offline draft.
const MeridianRooms=(()=>{
  const recipes={
    Office:['wood_parquet_1','desk','seat','books','locker','sofa'],
    Dormitory:['wood_1','bed','locker','bed','locker','chair'],
    Washroom:['tile_1','sink','wc','sink','locker'],
    Workshop:['concrete','tools','crate','shelf','locker','tools','crate'],
    Grocery:['tile_1','counter','cold','shelf','shelf','crate'],
    Breakroom:['wood_1','cold','sink','sofa','sofa','chair']
  }
  const hits=([x,y,w,h],[a,b,c,d],gap=0)=>x<a+c+gap&&a<x+w+gap&&y<b+d+gap&&b<y+h+gap
  function registry(db){
    const roles=new Map(),names=new Map(),ids=new Map()
    for(const a of db.assets){
      if(ids.has(a.id)||!db.sheets[a.sheet])throw Error(a.id)
      ids.set(a.id,a)
      for(const s of [a.key,...a.aliases]){
        const k=s.toLowerCase()
        if(!names.has(k))names.set(k,a)
        else if(names.get(k)!==a)names.set(k,null)
      }
      if(a.role==='review')continue
      if(!roles.has(a.role))roles.set(a.role,[])
      roles.get(a.role).push(a)
    }
    return {ids,roles,lookup:k=>ids.get(k)||names.get(k.toLowerCase()),spacing:db.spacing}
  }
  function generate(reg,seed,density,style,layoutSeed,type){
    let state=seed>>>0
    state=Math.imul(state^(state>>>16),0x45d9f3b)>>>0
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
    function pick(role){
      const list=reg.roles.get(role)
      if(!list?.length)throw Error('No candidates for '+role)
      let best=-Infinity,asset
      for(const a of list){
        const score=Math.log(random()||1e-10)/(1+Math.log1p(a.samples))
        if(score>best){best=score;asset=a}
      }
      return asset
    }
    // Geometry uses a separate random stream so furnishing retries preserve the shell.
    let ls=(Math.imul(layoutSeed,2654435761)^0x83901)>>>0
    const roll=n=>{ls=(Math.imul(ls,1664525)+1013904223)>>>0;return Math.floor(ls*n/4294967296)}
    const shape=style==='auto'?['linear','cross','offset'][roll(3)]:style
    const hall=64+16*roll(2),width=608+hall
    const plan={version:2,seed:seed>>>0,density,shape,style,width,height:0,rooms:[],walls:[],props:[],openings:[],corridors:[],exits:[]}
    const pool=type?[...types[type]]:['Office','Dormitory','Washroom','Workshop','Grocery','Breakroom'],count=pool.length/2
    const rows=[],junction=1+roll(count-1),shift=roll(2)?32:-32
    let bottom=0,spine=304+(shape==='offset'?shift:0)
    for(let j=0;j<count;j++){
      if(j===junction&&shape!=='linear'){
        const next=shape==='offset'?304-shift:spine
        const left=shape==='cross'||shift>0?0:Math.min(spine,next)-80
        const right=shape==='cross'||shift<0?width:Math.max(spine,next)+hall+80
        plan.corridors.push([left,bottom,right-left,64])
        // Close the junction shoulders. The gaps meet the two spine segments.
        for(const [x,y] of [[spine,bottom],[next,bottom+56]]){
          plan.walls.push([left,y,x-left,8],[x+hall,y,right-x-hall,8])
        }
        for(const [x,side] of [[left,'west'],[right-8,'east']]){
          if(x===0||x===width-8)plan.exits.push({side,rect:[x,bottom+8,8,48],point:[x?width-16:16,bottom+32]})
          else plan.walls.push([x,bottom+8,8,48])
        }
        bottom+=64;spine=next
      }
      const h=176+16*roll(4)
      rows.push({y:bottom,h,spine})
      plan.corridors.push([spine,bottom,hall,h]);bottom+=h
    }
    plan.height=bottom
    for(const [row,y,side] of [[rows[0],0,'north'],[rows[count-1],bottom-8,'south']]){
      const x=row.spine+8+roll(1+(hall-64)/8)*8
      plan.walls.push([row.spine,y,x-row.spine,8],[x+48,y,row.spine+hall-x-48,8])
      plan.exits.push({side,rect:[x,y,48,8],point:[x+24,y?bottom-16:16]})
    }
    plan.entrance=plan.exits[roll(plan.exits.length)].side
    plan.spawn=plan.exits.find(e=>e.side===plan.entrance).point
    for(let i=0;i<count*2;i++){
      const name=pool.splice(type?0:roll(pool.length),1)[0]
      const {y,h:rh,spine}=rows[i>>1],east=i%2
      const [floor,...items]=recipes[name],rw=256+16*roll(1+((east?width-spine-hall:spine)-256)/16)
      const x=east?spine+hall:spine-rw
      const door=y+rh/2+16*(roll(3)-1),side=east?x:x+rw-8
      const room={name,x,y,w:rw,h:rh,floor:reg.roles.get(floor).slice(0,4).map(a=>a.id),props:[],door}
      plan.rooms.push(room)
      plan.walls.push([x,y,rw,8],[x,y+rh-8,rw,8],[east?x+rw-8:x,y+8,8,rh-16],[side,y+8,8,door-y-32],[side,door+24,8,y+rh-32-door])
      plan.openings.push([side,door-24,8,48])
      const mirror=random()<.5,base=()=>x+14+Math.floor(random()*6)
      let cursor=base(),prev
      for(const role of items.slice(0,Math.max(2,Math.ceil(items.length*density)))){
        const asset=pick(role),[w,h]=asset.rect.slice(2),pair=prev?.role+'-'+role
        const distance=reg.spacing[pair]?.[1]
        let u=cursor,v=y+12
        if(role==='seat'){
          if(!prev)break
          u=Math.round(prev.u+(prev.w-w)/2)
          v=y+12+Math.max(prev.h+3,Math.round((distance||30)+(prev.h-h)/2))
        }else if(distance){
          u=Math.max(cursor,Math.round(prev.u+distance+(prev.w-w)/2))
        }
        if(u+w>x+rw-12||v+h>y+88){
          v=y+rh-13-h;u=base()
          while(u+w<=x+rw-12&&room.props.some(p=>hits([u,v,w,h],[p.u,p.y,p.w,p.h],5)))u+=4
        }
        if(u+w>x+rw-12)continue
        const px=mirror?2*x+rw-u-w:u,rect=[px,v,w,h]
        if(hits(rect,[east?x:x+rw-46,door-24,46,48])||room.props.some(p=>hits(rect,[p.x,p.y,p.w,p.h],2)))continue
        const p={id:asset.id,key:asset.key,role,x:px,y:v,w,h,u,slot:name+'-'+room.props.length}
        room.props.push(p);plan.props.push([...rect,asset.key]);prev=p
        if(role!=='seat'&&v===y+12)cursor=u+w+5+Math.floor(random()*5)
      }
      for(const p of room.props)delete p.u
    }
    return plan
  }
  // Flood the walkable space for a 16 x 16 actor, including both corridor exits.
  function validate(p){
    const W=p.width/4,H=p.height/4,grid=new Uint8Array(W*H)
    if(!p.road)grid.fill(1)
    else if([...p.props,...p.walls].some(a=>hits(a,p.road)||hits(a,p.drive)))return false
    for(const [x,y,w,h] of [...p.corridors,...p.rooms.map(r=>[r.x,r.y,r.w,r.h])]){
      for(let j=y/4;j<(y+h)/4;j++)grid.fill(0,j*W+x/4,j*W+(x+w)/4)
    }
    for(const [x,y,w,h] of [...p.walls,...p.props]){
      for(let j=Math.max(0,Math.floor((y-8)/4)+1);j<Math.min(H,(y+h+8)/4);j++)
        for(let i=Math.max(0,Math.floor((x-8)/4)+1);i<Math.min(W,(x+w+8)/4);i++)grid[j*W+i]=1
    }
    const start=p.spawn[1]/4*W+p.spawn[0]/4,q=[start]
    if(grid[start])return false
    grid[start]=2
    for(let n=0;n<q.length;n++){
      for(const k of [q[n]+1,q[n]-1,q[n]+W,q[n]-W]){
        if(grid[k]===0&&k%W>=2&&k%W<=W-2&&k>=2*W&&k<(H-1)*W){grid[k]=2;q.push(k)}
      }
    }
    const reachable=(x,y)=>grid[Math.round(y/4)*W+Math.round(x/4)]===2
    const outsideClear=e=>{
      if(!p.road)return true
      const [x,y,w,h]=e.rect
      const [dx,dy]={south:[0,20],north:[0,-20],west:[-20,0],east:[20,0]}[e.side]
      return reachable(x+w/2+dx,y+h/2+dy)
    }
    return p.exits.every(e=>outsideClear(e)&&reachable(...e.point)&&![...p.props,...p.walls].some(a=>hits(a,e.rect)))&&p.rooms.every(r=>reachable(r.x+r.w/2,r.y+r.h/2+8)&&r.props.every(({x,y,w,h})=>{
      for(let i=x;i<=x+w;i+=4)if(reachable(i,y-12)||reachable(i,y+h+12))return true
      for(let j=y;j<=y+h;j+=4)if(reachable(x-12,j)||reachable(x+w+12,j))return true
      return false
    }))
  }
  function build(reg,seed,density=1,style='auto',type=null){
    if(!['auto','linear','offset','cross'].includes(style)||!(density>0&&density<=1))throw Error('Invalid building options')
    for(let n=0;n<192;n++){
      const p=generate(reg,(seed+Math.imul(n,2654435761))>>>0,density,style,seed>>>0,type)
      if(p.rooms.every(r=>r.props.length===Math.max(2,Math.ceil((recipes[r.name].length-1)*density)))&&validate(p))return {...p,requestedSeed:seed>>>0}
    }
    throw Error('No reachable layout found')
  }
  const types={
    'Petrol station':['Office','Washroom','Workshop','Grocery'],
    'Farmhouse':['Bedroom','Washroom','Kitchen','Lounge'],
    'Warehouse':['Office','Washroom','Stockroom','Workshop','Freight','Dispatch'],
    'Roadside store':['Stockroom','Office','Breakroom','Washroom','Grocery','Checkout']
  }
  Object.assign(recipes,{
    Bedroom:['wood_1','bed','locker','books','chair'],
    Kitchen:['tile_1','cold','sink','counter','chair'],
    Lounge:['wood_parquet_1','sofa','sofa','books','chair'],
    Stockroom:['concrete','shelf','crate','shelf','crate','crate'],
    Freight:['concrete','crate','crate','shelf','tools','crate'],
    Dispatch:['concrete','desk','seat','locker','crate','tools'],
    Checkout:['tile_1','counter','shelf','cold','crate']
  })
  function site(reg,seed,density=1,style='auto',type='Petrol station',growth=1){
    if(!Object.hasOwn(types,type))throw Error('Unknown site type')
    const p=build(reg,seed,density,style,type)
    let s=(seed^0x4611beef)>>>0
    const rand=n=>Math.floor(((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)*n)
    const dx=224+rand(5)*16,dy=160,bottom=dy+p.height
    const translate=a=>{a[0]+=dx;a[1]+=dy}
    p.shell=[dx,dy,p.width,p.height]
    for(const a of [...p.walls,...p.props,...p.openings,...p.corridors])translate(a)
    for(const r of p.rooms){
      r.x+=dx;r.y+=dy;r.door+=dy
      for(const a of r.props){a.x+=dx;a.y+=dy}
    }
    for(const e of p.exits){translate(e.rect);translate(e.point)}
    const front=p.exits.find(e=>e.side==='south'),cx=front.point[0]
    p.entrance='south';p.width+=512;p.height+=dy+512
    const roadY=bottom+304,road=[0,roadY,p.width,144],drive=[cx-80,bottom,160,304]
    const farm=type==='Farmhouse',depot=type==='Warehouse',fuel=type==='Petrol station'
    Object.assign(p,{version:3,type,growth,road,drive,spawn:[cx,roadY+112],outside:[],ground:[]})
    const yard=[dx-64,bottom,p.shell[2]+128,256]
    const tile=(key,rect)=>p.ground.push({key,rect})
    tile('grass',[0,0,p.width,p.height])
    tile('dirt',[dx-32,dy-32,p.shell[2]+64,p.shell[3]+64])
    if(!farm)tile('concrete',yard)
    tile('dirt',[0,roadY-16,p.width,176])
    tile(farm?'dirt':'concrete',drive)
    tile('asphalt',road)
    const reserved=[road,drive,p.shell]
    function add(key,x,y,role){
      const a=reg.lookup(key)
      if(!a)throw Error('Unregistered '+key)
      const rect=[x,y,...a.rect.slice(2)]
      if(x<0||y<0||x+rect[2]>p.width||y+rect[3]>p.height||
        reserved.some(r=>hits(r,rect,8))||p.outside.some(o=>hits(o.rect,rect,6)))return false
      p.outside.push({key:a.key,id:a.id,rect,role});p.props.push([...rect,a.key]);return true
    }
    if(fuel){
      for(const x of [cx-178,cx+136])for(const y of [bottom+50,bottom+164])
        add('pump_1_'+(1+rand(2)),x,y,'Pump')
    }else if(farm){
      add('tractor_1_1',cx-245,bottom+80,'Tractor')
      for(let i=0;i<5;i++)for(let j=0;j<4;j++)add('bush_3_'+(rand(4)+1),cx+124+38*i,bottom+42+42*j,'Garden')
    }else if(depot){
      add('container_big_1',dx-96,bottom+42,'Freight')
      for(let j=0;j<3;j++)for(let i=0;i<4;i++)add('Pallet_1',cx+132+i*40,bottom+40+j*40,'Loading')
    }else{
      for(let i=0;i<2;i++)add('park_bench_1',cx-242+i*84,bottom+20,'Seating')
      add('trash_can_10',cx+120,bottom+24,'Refuse')
    }
    const cars=farm?1:2+rand(3)
    for(let i=0;i<cars;i++){
      const x=cx+(i%2?-1:1)*(fuel?244:130)-24+(i%2?-1:1)*Math.floor(i/2)*72
      const key='car_junk_'+(1+rand(4))
      if(!add(key,x,bottom+132,'Wreck'))add(key,dx-140-i*6,dy+72+i*140,'Wreck')
    }
    for(let i=0;i<Math.round(200*growth);i++){
      const x=rand(p.width),y=rand(p.height)
      if(hits([x,y,96,96],yard,12)||hits([x,y,96,96],p.shell,64))continue
      add(['tree_3_1','tree_2_2','bush_3_1','bush_4_2'][rand(4)],x,y,'Vegetation')
    }
    for(const [name,re] of Object.entries({grass:/^grass_\d+$/,dirt:/^dirt_1_\d+$/,asphalt:/^asphalt_\d+$/,concrete:/^concrete_\d+$/})){
      const ids=[...reg.ids.values()].filter(a=>a.sheet==='bs_floors_walls'&&re.test(a.key)&&a.rect[2]===16&&a.rect[3]===16).slice(0,8).map(a=>a.id)
      if(!ids.length)throw Error(name)
      for(const layer of p.ground)if(layer.key===name)layer.tiles=ids
    }
    if(!validate(p))throw Error('Site access failed')
    return p
  }
  return {registry,build,validate,hits,recipes,site,types}
})()
if(typeof module!=='undefined')module.exports=MeridianRooms

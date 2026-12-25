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
  // Pixel-safe, axis-aligned envelope around the sprite's centre.
  function bounds(a,angle){
    const [w,h]=a.rect.slice(2),c=Math.abs(Math.cos(angle)),s=Math.abs(Math.sin(angle))
    return [Math.ceil(w*c+h*s-1e-8),Math.ceil(w*s+h*c-1e-8)]
  }
  function contains(rect,angle,x,y,w,h){
    const dx=x-rect[0]-rect[2]/2,dy=y-rect[1]-rect[3]/2
    const c=Math.cos(angle),s=Math.sin(angle)
    return Math.abs(dx*c+dy*s)<=w/2&&Math.abs(dy*c-dx*s)<=h/2
  }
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
  function generate(reg,seed,density,style,layoutSeed,type,motion){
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
    const plan={version:5,motion,seed:seed>>>0,density,shape,style,width,height:0,rooms:[],walls:[],props:[],openings:[],corridors:[],exits:[]}
    const pool=type?[...types[type]]:['Office','Dormitory','Washroom','Workshop','Grocery','Breakroom'],count=pool.length/2
    if(reg.furnish&&type)for(let i=0;i<pool.length;i+=2){
      if((layoutSeed>>>(i/2))&1)[pool[i],pool[i+1]]=[pool[i+1],pool[i]]
    }
    // Keep service rooms behind the shop, vary the residential wings.
    if(reg.furnish&&type==='Farmhouse'&&roll(2))pool.push(...pool.splice(0,2))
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
      const h=reg.furnish&&type==='Petrol station'&&j===0?336:reg.furnish?192+16*roll(5)+(j===count-1&&roll(2)?32:0):176+16*roll(4)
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
    // A service wing has two independent hall doors opposite the office.
    const suite=reg.furnish&&type==='Petrol station'
    const serviceSide=pool.indexOf('Washroom')
    for(let i=0;i<count*2+(suite?1:0);i++){
      const extra=i===count*2
      const name=extra?'Stockroom':pool.splice(type?0:roll(pool.length),1)[0]
      const row=rows[extra?0:i>>1],spine=row.spine,east=(extra?serviceSide:i)%2
      const y=row.y+(extra?160:0),rh=extra?176:suite&&name==='Washroom'?160:row.h
      const [floor,...items]=recipes[name],rw=reg.furnish&&name==='Washroom'?(type==='Farmhouse'?176:224):256+16*roll(1+((east?width-spine-hall:spine)-256)/16)
      const x=east?spine+hall:spine-rw
      const door=y+rh/2+(reg.furnish&&name==='Washroom'?0:16*(roll(3)-1)),side=east?x:x+rw-8
      const room={name,x,y,w:rw,h:rh,floor:reg.roles.get(floor).slice(0,4).map(a=>a.id),props:[],door}
      plan.rooms.push(room)
      plan.walls.push([x,y,rw,8],[x,y+rh-8,rw,8],[east?x+rw-8:x,y+8,8,rh-16],[side,y+8,8,door-y-32],[side,door+24,8,y+rh-32-door])
      plan.openings.push([side,door-24,8,48])
      if(reg.furnish){reg.furnish(plan,room,i,random,type,east);continue}
      const mirror=random()<.5,base=()=>x+14+Math.floor(random()*6)
      let cursor=base(),prev
      for(const role of items.slice(0,Math.max(2,Math.ceil(items.length*density)))){
        const asset=pick(role)
        const spread=({chair:36,seat:28,sofa:12,crate:18,tools:32,bed:3})[role]||0
        const angle=(random()*2-1)*spread*motion*Math.PI/180
        const [w,h]=bounds(asset,angle),pair=prev?.role+'-'+role
        const distance=reg.spacing[pair]?.[1]
        let u=cursor,v=y+12
        const loose=['sofa','chair','crate','tools'].includes(role)
        if(loose)v+=Math.floor(random()*25)
        if(role==='seat'){
          if(!prev)break
          u=Math.round(prev.u+(prev.w-w)/2+random()*10-5)
          v=y+12+Math.max(prev.h+3,Math.round((distance||30)+(prev.h-h)/2))
        }else if(distance){
          u=Math.max(cursor,Math.round(prev.u+distance+(prev.w-w)/2))
        }
        if((loose&&room.props.length&&random()<.45)||u+w>x+rw-12||v+h>y+88){

          v=y+rh-13-h-(loose?Math.floor(random()*17):0);u=base()+Math.floor(random()*(rw-w-42))
          while(u+w<=x+rw-12&&room.props.some(p=>hits([u,v,w,h],[p.u,p.y,p.w,p.h],5)))u+=4
        }
        if(u+w>x+rw-12)continue
        const px=mirror?2*x+rw-u-w:u,rect=[px,v,w,h]
        if(hits(rect,[east?x:x+rw-46,door-24,46,48])||room.props.some(p=>hits(rect,[p.x,p.y,p.w,p.h],2)))continue
        const p={id:asset.id,key:asset.key,role,angle,x:px,y:v,w,h,u,slot:name+'-'+room.props.length}
        room.props.push(p);plan.props.push([...rect,asset.key,angle]);prev=p
        if(role!=='seat'&&v<y+55)cursor=u+w+5+Math.floor(random()*5)
      }
      for(const p of room.props)delete p.u
    }
    return plan
  }
  // Flood the walkable space for a 16 x 16 actor, including both corridor exits.
  function validate(p,trim=false){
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
    if(trim){
      // Drop enclosed accessories before the final strict route check.
      const removed=new Set()
      for(const r of p.rooms)r.props=r.props.filter(a=>{
        const {x,y,w,h}=a
        for(let i=x;i<=x+w;i+=4)if(reachable(i,y-12)||reachable(i,y+h+12))return true
        for(let j=y;j<=y+h;j+=4)if(reachable(x-12,j)||reachable(x+w+12,j))return true
        if(['bed','table','wc','shower','counter','desk','cold'].includes(a.role))return true
        removed.add(x+','+y);return false
      })
      p.props=p.props.filter(([x,y])=>!removed.has(x+','+y))
      return
    }
    return p.exits.every(e=>outsideClear(e)&&reachable(...e.point)&&![...p.props,...p.walls].some(a=>hits(a,e.rect)))&&p.rooms.every(r=>reachable(r.x+r.w/2,r.y+r.h/2+8)&&r.props.every(({x,y,w,h})=>{
      for(let i=x;i<=x+w;i+=4)if(reachable(i,y-12)||reachable(i,y+h+12))return true
      for(let j=y;j<=y+h;j+=4)if(reachable(x-12,j)||reachable(x+w+12,j))return true
      return false
    }))
  }
  function build(reg,seed,density=1,style='auto',type=null,motion=1){
    if(!Number.isFinite(motion)||motion<0||motion>1.5)throw Error('Invalid rotation strength')
    if(!['auto','linear','offset','cross'].includes(style)||!(density>0&&density<=1))throw Error('Invalid building options')
    for(let n=0;n<192;n++){
      const p=generate(reg,(seed+Math.imul(n,2654435761))>>>0,density,style,seed>>>0,type,motion)
      if(reg.furnish)validate(p,true)
      if(p.rooms.every(r=>reg.furnish?r.props.length>=6:r.props.length===Math.max(2,Math.ceil((recipes[r.name].length-1)*density)))&&validate(p))return {...p,requestedSeed:seed>>>0}
    }
    throw Error('No reachable layout found')
  }
  const types={
    'Petrol station':['Office','Washroom','Workshop','Grocery'],
    'Farmhouse':['Bedroom','Washroom','Kitchen','Lounge'],
    'Warehouse':['Office','Washroom','Stockroom','Workshop','Freight','Dispatch'],
    'Roadside diner':['Kitchen','Washroom','Dining room','Lunch counter'],
    'Roadside store':['Stockroom','Office','Breakroom','Washroom','Grocery','Checkout']
  }
  Object.assign(recipes,{
    Bedroom:['wood_1','bed','locker','books','chair'],
    Kitchen:['tile_1','cold','sink','counter','chair'],
    Lounge:['wood_parquet_1','sofa','sofa','books','chair'],
    Stockroom:['concrete','shelf','crate','shelf','crate','crate'],
    Freight:['concrete','crate','crate','shelf','tools','crate'],
    Dispatch:['concrete','desk','seat','locker','crate','tools'],
    'Dining room':['wood_1','desk','seat','desk','seat'],
    'Lunch counter':['tile_1','counter','cold','chair','shelf'],
    Checkout:['tile_1','counter','shelf','cold','crate']
  })
  function site(reg,seed,density=1,style='auto',type='Petrol station',growth=1,motion=1){
    if(!Object.hasOwn(types,type))throw Error('Unknown site type')
    const p=build(reg,seed,density,style,type,motion)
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
    Object.assign(p,{version:5,type,growth,road,drive,spawn:[cx,roadY+112],outside:[],ground:[]})
    const yard=[dx-64,bottom,p.shell[2]+128,256]
    const tile=(key,rect)=>p.ground.push({key,rect})
    tile('grass',[0,0,p.width,p.height])
    tile('dirt',[dx-32,dy-32,p.shell[2]+64,p.shell[3]+64])
    if(!farm)tile('concrete',yard)
    tile('dirt',[0,roadY-16,p.width,176])
    tile(farm?'dirt':'concrete',drive)
    tile('asphalt',road)
    const reserved=[road,drive,p.shell]
    reg.extendProperty?.(p,reg,reserved,seed,type)
    function add(key,x,y,role){
      const a=reg.lookup(key)
      if(!a)throw Error('Unregistered '+key)
      const spread=({Wreck:23,Tractor:17,Garden:40,Vegetation:90,Loading:9,Refuse:21})[role]||0
      const angle=(rand(201)-100)*spread*motion*Math.PI/18000
      const rect=[x,y,...bounds(a,angle)]
      if(x<0||y<0||x+rect[2]>p.width||y+rect[3]>p.height||
        reserved.some(r=>hits(r,rect,8))||p.outside.some(o=>hits(o.rect,rect,6)))return false
      p.outside.push({key:a.key,id:a.id,rect,role,angle});p.props.push([...rect,a.key,angle]);return true
    }
    if(fuel){
      for(const x of [cx-178,cx+136])for(const y of [bottom+50,bottom+164])
        add('pump_1_'+(1+rand(2)),x,y,'Pump')
    }else if(farm){
      add('tractor_1_1',cx-245,bottom+80,'Tractor')
      {
        const patches=Array.from({length:4},(_,i)=>[cx+116+rand(70)+106*(i%2),bottom+22+rand(50)+99*(i>>1)])
        for(let k=0,count=0;k<95&&count<15;k++){
          const [x,y]=patches[k%4],angle=rand(628)/100,d=rand(71)
          const u=Math.round(x+d*Math.cos(angle)),v=Math.round(y+d*Math.sin(angle))
          if(v<bottom+16||v>bottom+215||u<cx+100)continue
          if(add('bush_3_'+(1+rand(4)),u,v,'Garden'))count++
        }
      }
    }else if(depot){
      add('container_big_1',dx-96,bottom+42,'Freight')
      for(let j=0;j<3;j++)for(let i=0;i<4;i++)add('Pallet_1',cx+132+i*40,bottom+40+j*40,'Loading')
    }else{
      for(let i=0;i<2;i++)add('park_bench_1',cx-242+i*84,bottom+20,'Seating')
      add('trash_can_10',cx+120,bottom+24,'Refuse')
    }
    if(reg.furnish){
      // Place yard clusters through the same collision checks as parked vehicles.
      const yardProp=(name,x,y,role)=>add('field/'+name,cx+x,bottom+y,role)
      if(farm){
        yardProp('park_bench_3',-176,14,'Seating')
        yardProp('kit_drum',-218,14,'Storage')
        yardProp('basket_tomato_1',-129,50,'Harvest')
        yardProp('basket_potato_1',-162,54,'Harvest')
      }else if(depot){
        yardProp('pallet_jack_1',-244,80,'Loading')
        yardProp('box_wood_3',-244,36,'Loading')
        yardProp('box_wood_1',-195,32,'Loading')
      }else if(fuel){
        yardProp('tire_1',-298,21,'Service')
        yardProp('tire_1',-266,26,'Service')
        yardProp('kit_drum',-230,20,'Service')
      }else{
        yardProp('table_round_big_2',-214,67,'Seating')
        yardProp('chair_2',-249,78,'Seating')
        yardProp('chair_2',-158,80,'Seating')
      }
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
  // Generate candidates in a stable order. Sliders only reveal candidates.
  function dress(reg,p,{clutter=70,wear=40,history='Abandoned'}={}){
    const stories={
      Abandoned:['clothes_1','book_1','trash_bag_2','paper_1'],
      Occupied:['pillow_clutter_1_1','mug_1_top','plates_food_1','book_2'],
      Ransacked:['chair_fell','clothes_2','paper_1','bottle_1_broken_1'],
      Siege:['sandbags_1_1','sandbags_1_2','blood_puddle_small1','glass_shard_1']
    }
    Object.assign(stories,reg.stories)
    if(!Object.hasOwn(stories,history)||![wear,clutter].every(n=>Number.isFinite(n)&&n>=0&&n<=100))throw Error('Invalid dressing options')
    const office=['paper_1','paper_3','book_1','book_2','mug_1_top','paper_4']
    const kitchen=['plates_food_1','cup_1_top','can_small_1','big_bottle_1','mug_1_top']
    const shop=['tools_1','tools_3','tools_4','tools_6','can_middle_1','paper_1']
    const bath=['soap_1','soap_2','towel_black_1','towel_black_2']
    const home=['book_2','clothes_1','pillow_clutter_1_1','clothes_3','book_1']
    const worn=['dirt_dump_1','dirt_dump_2','stain_misc_5','glass_shard_1','bottle_1_broken_1','cup_1_broke','plant_small_1']
    const list=[],damage={}
    function record(key,x,y,layer,room,channel,level,slot,angle=0){
      const a=reg.lookup(key)
      list.push({id:a.id,key:a.key,rect:[x,y,...bounds(a,angle)],angle,layer,room,channel,level,slot})
    }
    for(const [index,r] of p.rooms.entries()){
      let s=(p.requestedSeed^Math.imul(index+1,0x91efac))>>>0
      const rand=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s*n/4294967296)}
      const pick=a=>a[rand(a.length)]
      const tilt=degrees=>(rand(201)-100)*degrees*p.motion*Math.PI/18000
      const pool=({Washroom:bath,Kitchen:kitchen,'Dining room':kitchen,'Lunch counter':kitchen,Grocery:kitchen,Checkout:kitchen,Breakroom:kitchen,Workshop:shop,Freight:shop,Stockroom:shop,Lounge:home,Bedroom:home})[r.kind||r.name]||office
      const blocked=r.props.map(a=>[a.x,a.y,a.w,a.h])
      if(r.name==='Washroom'&&reg.furnish)blocked.push(...p.walls)
      const opening=p.openings[index]
      blocked.push([opening[0]-48,opening[1]-6,104,60],[r.x+r.w/2-48,r.y+r.h/2-2,96,20])
      if(!r.kind&&(pool===home||r.name==='Office'||pool===bath)){
        const rug=pool===bath?'carpet_bathroom1':pick(['carpet_31','carpet_32'])
        record(rug,r.x+52+rand(48),r.y+35+rand(22),'under',r.name,'clutter',12,null,tilt(14))
      }
      for(const a of r.props){
        if(a.role==='sink'&&a.w===16&&a.h===13&&wear>=65)damage[a.slot]=reg.lookup('sink_damaged_1').id
        const items=({desk:office,bed:['pillow_clutter_1_1','book_1','towel_black_2'],counter:kitchen,crate:shop,sofa:['book_1','pillow_clutter_1_1'],sink:['soap_1','soap_2']})[a.role]
        if(!items)continue
        const taken=[]
        for(let i=0;i<32;i++){
          const key=pick(items),angle=a.angle+tilt(52),[w,h]=bounds(reg.lookup(key),angle)
          if(w+4>a.w||h+4>a.h)continue
          const rect=[a.x+2+rand(a.w-w-3),a.y+2+rand(a.h-h-3),w,h]
          const [sw,sh]=reg.ids.get(a.id).rect.slice(2)
          if(![0,w].every(dx=>[0,h].every(dy=>contains([a.x,a.y,a.w,a.h],a.angle,rect[0]+dx,rect[1]+dy,sw-1,sh-1))))continue
          if(taken.some(t=>hits(t,rect,2)))continue
          taken.push(rect);record(key,rect[0],rect[1],'surface',r.name,'clutter',taken.length*13,a.slot,angle)
          if(taken.length===6)break
        }
      }
      // Small piles near furnishings, with an unobstructed central passage.
      function scatter(items,n,channel){
        for(let i=0;i<n;i++){
          const key=items[i%items.length],angle=tilt(key.startsWith('sandbags')?18:155),[w,h]=bounds(reg.lookup(key),angle)
          for(let j=0;j<35;j++){
            const anchor=r.props[(Math.floor(i/4)+Math.floor(j/6))%r.props.length]
            const x=j<18?anchor.x+rand(anchor.w+48)-24:r.x+12+rand(r.w-w-24)
            const y=j<18?anchor.y+rand(anchor.h+48)-24:r.y+12+(rand(2)?r.h-h-56:0)+rand(32)
            const rect=[x,y,w,h]
            if(x<r.x+10||x+w>r.x+r.w-10||y<r.y+10||y+h>r.y+r.h-10||
              (y<r.y+r.h/2+12&&y+h>r.y+r.h/2-12)||blocked.some(b=>hits(rect,b,1)))continue
            blocked.push(rect)
            record(key,x,y,'floor',r.name,channel,Math.ceil((i+1)*100/n),null,angle);break
          }
        }
      }
      scatter(pool,reg.furnish?9:24,'clutter')
      scatter(worn,reg.furnish?7:17,'wear')
      scatter(stories[history],reg.furnish?7:12,'clutter')
    }
    // Irregular patches rather than an unbroken line around the foundations.
    const [x,y,w,h]=p.shell
    let state=(p.requestedSeed^0x2119)>>>0
    const roll=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state*n/4294967296)}
    const keep=[p.drive,p.road,p.shell,...p.props,...p.exits.map(e=>[e.rect[0]-44,e.rect[1]-44,e.rect[2]+88,e.rect[3]+88])]
    for(let i=0;i<18;i++){
      const front=i<5,side=roll(3)
      const ax=front||!side?x+roll(w):side===1?x-32:x+w+28
      const ay=front?y+h+28:!side?y-26:y+roll(h)
      for(let j=0;j<6;j++){
        const key=front?pickStory():pickWear()
        function pickStory(){if(reg.furnish&&history==='Occupied')return pickWear();return history==='Siege'?'sandbags_1_1':stories[history][roll(4)]}
        function pickWear(){return ['dirt_dump_1','plant_small_1','bush_3_1','dirt_dump_2'][roll(4)]}
        const angle=(roll(181)-90)*p.motion*Math.PI/180
        const [bw,bh]=bounds(reg.lookup(key),angle)
        const px=ax+roll(94)-47-Math.floor(bw/2),py=ay+roll(60)-30-Math.floor(bh/2)
        const rect=[px,py,bw,bh]
        if(keep.some(b=>hits(b,rect,2)))continue
        keep.push(rect)
        record(key,px,py,'yard',null,front?'clutter':'wear',1+roll(100),null,angle)
      }
    }
    p.version=5;p.dressing={clutter,wear,history};p.damage=damage
    p.details=list.filter(d=>d.level<=p.dressing[d.channel])
    return p
  }
  return {registry,build,validate,hits,recipes,site,types,dress,contains,bounds}
})()
if(typeof module!=='undefined')module.exports=MeridianRooms

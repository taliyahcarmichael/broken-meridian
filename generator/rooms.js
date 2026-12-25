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
  function generate(reg,seed,density=1){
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
    const plan={version:1,seed:seed>>>0,density,width:576,height:480,rooms:[],walls:[],props:[],openings:[],spawn:[288,464]}
    const pool=Object.keys(recipes)
    for(let i=0;i<6;i++){
      const name=pool.splice(Math.floor(random()*pool.length),1)[0]
      const [floor,...items]=recipes[name],east=i%2,x=east?320:0,y=Math.floor(i/2)*160
      const door=y+80+16*(Math.floor(random()*3)-1),side=east?x:x+248
      const room={name,x,y,floor:reg.roles.get(floor).slice(0,4).map(a=>a.id),props:[],door}
      plan.rooms.push(room)
      plan.walls.push([x,y,256,8],[x,y+152,256,8],[east?x+248:x,y+8,8,144],[side,y+8,8,door-y-32],[side,door+24,8,y+128-door])
      plan.openings.push([side,door-24,8,48])
      // Keep the approach and the entire central aisle free.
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
        if(u+w>x+244||v+h>y+88){
          v=y+147-h;u=base()
          while(u+w<=x+244&&room.props.some(p=>hits([u,v,w,h],[p.u,p.y,p.w,p.h],5)))u+=4
        }
        if(u+w>x+244)continue
        const px=mirror?2*x+256-u-w:u,rect=[px,v,w,h]
        if(hits(rect,[east?x:x+210,door-24,46,48])||room.props.some(p=>hits(rect,[p.x,p.y,p.w,p.h],2)))continue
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
    return reachable(288,16)&&p.rooms.every(r=>reachable(r.x+128,r.y+96)&&r.props.every(({x,y,w,h})=>{
      for(let i=x;i<=x+w;i+=4)if(reachable(i,y-12)||reachable(i,y+h+12))return true
      for(let j=y;j<=y+h;j+=4)if(reachable(x-12,j)||reachable(x+w+12,j))return true
      return false
    }))
  }
  function build(reg,seed,density=1){
    for(let n=0;n<64;n++){
      const p=generate(reg,(seed+Math.imul(n,2654435761))>>>0,density)
      if(p.rooms.every(r=>r.props.length===Math.max(2,Math.ceil((recipes[r.name].length-1)*density)))&&validate(p))return {...p,requestedSeed:seed>>>0}
    }
    throw Error('No reachable layout found')
  }
  return {registry,build,validate,hits,recipes}
})()
if(typeof module!=='undefined')module.exports=MeridianRooms

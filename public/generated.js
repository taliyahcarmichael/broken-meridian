function makeGenerated(plan){
 const {width,height,walls,props,utilities,loot}=plan
 const doors=utilities.doors.map(({id,rect:[x,y,w,h]})=>({id,name:id+' door',x,y,w,h}))
 const y=plan.road[1]+72
 const vehicleStart={x:510,y,a:0,loose:[],radMode:'none',airMode:'none',swift:{x:width-158,y,a:Math.PI,camper:true}}
 const crewStarts=Array.from({length:10},(_,i)=>[plan.drive[0]+20+i%5*30,plan.drive[1]+36+Math.floor(i/5)*32])
 const initialDoors=utilities.doors.reduce((m,d,i)=>d.open?m|1<<i:m,0)
 return {width,height,vehicleStart,crewStarts,initialDoors,layoutKey:'generated-'+[plan.type,plan.requestedSeed,plan.shape,plan.density,plan.growth,plan.motion].join('-'),title:plan.type,
 walls,props:[...props,[...utilities.generator,"generator_medium_1",0]],doors,encounter:[],loot,panels:[],
 lights:utilities.lights.map(([x,y,r])=>[x,y,r,0,0]),
 build(w,p){
  walls.forEach(a=>w(...a))
  this.props.forEach(([x,y,b,h,k],i)=>p(x,y,b,h,k+'_site'+i))
 },
 furniture(canvas,art){
  const roles=new Map(plan.rooms.flatMap(r=>r.props.map(a=>[a.key,a.role])))
  const fallback={chair:'chair_2',seat:'office_chair_1',desk:'table_office_1',counter:'cash_desk_metal_1',tools:'toolbox_1',locker:'locker_series',books:'storeshelf_wood_old_1',shelf:'storeshelf_metal_old_1',cold:'fridge_1_top',bed:'park_bench_1',sofa:'park_bench_1',sink:'street_water_container_1',wc:'chair_2'}
  this.props.forEach(([x,y,w,h,k,a],i)=>{
   const alt=fallback[roles.get(k)]||(/tree/.test(k)?'tree_2_2':/bush/.test(k)?'bush_1_1':/car|tractor/.test(k)?'car_junk_1':/pump/.test(k)?'fire_hydrant_1':'box_wood_1')
   const im=art[k]||art[alt]||art.box_wood_1||art.table_office_1
   art[k+'_site'+i]=canvas(w,h,(_,c)=>{
    c.imageSmoothingEnabled=false;c.translate(w/2,h/2);c.rotate(a)
    const scale=Math.min(w/(Math.abs(Math.cos(a))*im.width+Math.abs(Math.sin(a))*im.height),h/(Math.abs(Math.sin(a))*im.width+Math.abs(Math.cos(a))*im.height))
    c.scale(scale,scale);c.drawImage(im,-im.width/2,-im.height/2)
   })
  })
 },
 paint(c,t,art,rand){
  function fill([x,y,w,h],key){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   for(let u=x;u<x+w;u+=16)for(let v=y;v<y+h;v+=16)c.drawImage(art[key+'_'+(1+rand(5))]||art[key+'_1']||art.concrete_1,u,v,16,16)
   c.restore()
  }
  for(const l of plan.ground)fill(l.rect,l.key==='dirt'?'dirt_1':l.key)
  fill(plan.shell,'concrete')
  for(const r of plan.rooms)fill([r.x,r.y,r.w,r.h],r.floor[0].startsWith('wood')?'wood_1':r.floor[0].startsWith('tile')?'tile_2':'concrete')
 },
 signs(c,t,art){
  for(const {rect:[x,y,w,h],angle,key,channel} of plan.details){
   const im=art[key]||art[channel==='wear'?'dirt_dump_1':'paper_1']
   if(im){c.save();c.translate(x+w/2,y+h/2);c.rotate(angle);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
  }
 }
 }
}

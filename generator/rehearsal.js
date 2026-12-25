;(()=>{
 const dlg=$('#trial'),screen=$('#fieldView'),pen=screen.getContext('2d'),keys=new Set()
 let initial,former,run,cycle=0,elapsed=0,last=0,notice='',until=0,actionAt=0,raf,zoom=2
 const say=t=>{notice=t;until=performance.now()+1900}
 function use(){
  const list=run.choices(),o=list[cycle%list.length]
  if(!o)return
  cycle=0;actionAt=performance.now()
  if(o.action==='cab'){say(run.cabAction());return}
  if(o.action==='loot'){
   const e=ledger.entries[o.i]
   ledger.search(e.id)
   const items=Object.entries(e.items)
   for(const [key,n] of items)ledger.take(e.id,key,n)
   run.p.bag={...ledger.bag}
   say(items.length?'Collected '+items.map(([key,n])=>Salvage.labels[key]+' × '+n).join(', '):'Already empty')
   return
  }
  if(!run.toggle(o.action,o.i)){say('Step clear of the doorway');return}
  draw()
 }
 function keydown(e){
  if(!dlg.open||e.ctrlKey||e.altKey||e.metaKey)return
  const k=e.code
  if(!/^(Key[WASDEQCM]|ShiftLeft|ShiftRight|Space|Arrow(Up|Down|Left|Right))$/.test(k))return
  e.preventDefault();keys.add(k)
  if(e.repeat)return
  if(k==='KeyE'||k==='Space')use()
  if(k==='KeyQ')cycle++
  if(k==='KeyM')$('#mapMode').click()
  if(k==='KeyC'&&!run.seated())run.p.crouch=!run.p.crouch
 }
 function paint(now){
  const {p,v,rig}=run,seat=run.seated(),map=$('#mapMode').checked
  const factor=map?Math.min(screen.width/plan.width,screen.height/plan.height):seat?zoom*.72:zoom
  const w=screen.width/factor,h=screen.height/factor
  const clamp=(x,range,size)=>size<range?(size-range)/2:Math.min(size-range,Math.max(0,x-range/2))
  const x=clamp(p.x,w,plan.width),y=clamp(p.y,h,plan.height)
  pen.setTransform(1,0,0,1,0,0);pen.imageSmoothingEnabled=false
  pen.fillStyle='#090e0d';pen.fillRect(0,0,screen.width,screen.height)
  pen.scale(factor,factor);pen.translate(-x,-y)
  pen.drawImage(c,0,0,plan.width,plan.height)
  rig.paint(pen,v,now,[p],null,0,plan.utilities.lights,{day:plan.utilities.time==='Day'})
  if(!seat){
   pen.save();pen.translate(p.x,p.y);pen.rotate(p.a+Math.PI/2)
   const moving=Math.hypot(p.vx,p.vy)>2,reach=now-actionAt<480
   const pose=reach?'reach':moving?'lowWalk':p.crouch?'crouchIdle':'guard'
   const frame=reach?Math.floor((now-actionAt)/40):Math.floor((moving?p.distance/2.3:now/85)%12)
   pen.scale(.78,.78);pen.drawImage(natashaPoses.frame(pose,frame),-32,-32)
   natashaHead(pen,0,0);pen.restore()
  }
  pen.drawImage(mask,0,0,plan.width,plan.height)
  pen.strokeStyle='#ffe3a8';pen.lineWidth=1.5/factor;pen.beginPath();pen.arc(p.x,p.y,map?17:14,0,Math.PI*2);pen.stroke()
  const list=run.choices(),o=list[cycle%list.length]
  if(o?.rect){pen.strokeStyle='#ffda81';pen.strokeRect(...o.rect)}
  $('#prompt').textContent=now<until?notice:o?'E  '+o.label+(list.length>1?'   ·   Q  '+(cycle%list.length+1)+'/'+list.length:''):'Move close to interact'
  $('#driver').textContent='Natasha  /  '+(seat?(seat===v?'Mastodon + tanker':'Swift')+'   '+seat.fuel.toFixed(2)+' L':p.crouch?'Crouching':'On foot')
  $('#carried').textContent=Object.entries(ledger.bag).map(([k,n])=>Salvage.labels[k]+' × '+n).join('  ·  ')||'Test pack empty'
 }
 function loop(now){
  if(!dlg.open)return
  elapsed+=Math.max(0,Math.min(.1,(now-last)/1000));last=now
  const dx=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
  const dy=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))
  while(elapsed>=1/120){run.step(dx,dy,keys.has('ShiftLeft')||keys.has('ShiftRight'));elapsed-=1/120}
  paint(now);raf=requestAnimationFrame(loop)
 }
 function reset(){
  keys.clear();cycle=0;elapsed=0;last=performance.now();actionAt=-1000;until=0
  plan=structuredClone(initial.plan);ledger=Salvage.open(plan,initial.level,plan.salvage.state)
  focus=null;run=launchField(plan)
  if($('#entry').value==='swift')Object.assign(run.p,{x:run.v.swift.x-31,y:run.v.swift.y+49})
  if($('#entry').value==='front'){
   const [x,y]=plan.exits.find(e=>e.side==='south').point
   Object.assign(run.p,{x,y:y+36})
  }
  draw()
 }
 $('#play').onclick=()=>{
  if(!plan||dlg.open)return
  former={plan,ledger,focus,markers:$('#markers').checked,hot:$('#hot').checked,overlay:$('#overlay').checked}
  initial={plan,level:$('#supply').value}
  for(const k of ['markers','hot','overlay'])$('#'+k).checked=false
  dlg.showModal();reset();raf=requestAnimationFrame(loop)
 }
 $('#entry').onchange=$('#resetField').onclick=reset
 $('#returnField').onclick=()=>dlg.close()
 dlg.onclose=()=>{
  cancelAnimationFrame(raf);keys.clear()
  ;({plan,ledger,focus}=former)
  for(const k of ['markers','hot','overlay'])$('#'+k).checked=former[k]
  run=null;panel();draw()
 }
 screen.onwheel=e=>{e.preventDefault();zoom=Math.min(4,Math.max(1,zoom*Math.exp(-e.deltaY*.001)))}
 window.addEventListener('keydown',keydown)
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',()=>keys.clear())
})()

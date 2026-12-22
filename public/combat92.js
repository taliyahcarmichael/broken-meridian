window.mount77=({map,hud,frame,on,scene,terrain,snap,width,height,gm,choose})=>{
 const box=document.createElement('div')
 box.className='battle77'
 hud.append(box)
 let details88=false,queued88=null
 let focus='',autoEnd=localStorage.getItem('bm.autoEnd')==='1',plan
 const odds=d=>Math.round(100*(1-d.reduce((p,n)=>p*5/n,1)))+'%'
 const valid=p=>p&&!p.blocked&&p.band>=0
 function aimLine(a,t,p){
  if(!details88&&focus!==t?.id)return
  if(p?.blocked||!a||!t||moving||fold||!p||!p.dist)return
  const line=document.createElement('div')
  line.className='line81'+(valid(p)?'':' blocked')
  const dx=t.x-a.x,dy=(t.y-a.y)*height/width
  Object.assign(line.style,{left:a.x+'%',top:a.y+'%',width:Math.hypot(dx,dy)+'%',transform:'rotate('+Math.atan2(dy,dx)+'rad)'})
  const label=document.createElement('em')
  label.textContent=p.dist*10+' m'
  Object.assign(label.style,{left:(a.x+t.x)/2+'%',top:(a.y+t.y)/2+'%'})
  marks.prepend(line,label)
 }
 const popup=document.createElement('div')
 popup.className='orders80';popup.hidden=true;hud.append(popup)
 on(window,'pointerdown',e=>{if(!popup.contains(e.target))popup.hidden=true},true)
 on(window,'keydown',e=>{if(e.key==='Escape'&&!popup.hidden){e.preventDefault();e.stopImmediatePropagation();popup.hidden=true}},true)
 on(window,'wheel',()=>popup.hidden=true,true)
 popup.onclick=e=>{
  const id=e.target.closest('button')?.dataset.order
  if(!id)return
  popup.hidden=true
  box.querySelector('[data-cmd="'+id+'"]')?.click()
 }
 function shoot88(t,pushMiss=false){
  const c=scene.ops,unit=c?.units[c.index],a=actor85()
  if(!a||!c||!t||a.kind===t.kind)return
  if(ride){
   queued88={id:t.id,owner:a.id,pushMiss}
   if(!ride.wait)commit85()
   return
  }
  if(pending)return
  target=t.id;focus='';fold=false;alert=''
  draw()
  const fire=box.querySelector('[data-cmd=fire]')
  if(target===t.id&&fire&&!fire.disabled)return act('fire',{pushMiss})
  alert=!unit.slow?'Shot needs a slow action':unit.jam?'Weapon jammed':!unit.ammo?'Reload first':unit.cover===2?'Leave full cover first':plan?.blocked?'Sight blocked':'Target unavailable'
  draw()
 }
 function inspect(e){
  if(moving||map.matches('.painting74,.measure73')||!frame.contains(e.target))return
  let el=e.target.closest('.piece')
  if(scene.ops&&e.button===0&&e.type==='pointerdown'){
   const a=actor85()
   if(!a)return
   const start=piece85(a.id)?.getBoundingClientRect()
   if(!start)return
   const x=start.left+start.width/2,y=start.top+start.height/2
   const dx=e.clientX-x,dy=e.clientY-y,length=Math.hypot(dx,dy)
   if(length<4)return
   let best=Infinity,hit
   for(const t of scene.tokens){
    if(t.id===a.id||!scene.ops.units.some(v=>v.id===t.id&&!v.down))continue
    const r=piece85(t.id)?.getBoundingClientRect()
    if(!r?.width)continue
    const u=r.left+r.width/2-x,v=r.top+r.height/2-y
    const along=(u*dx+v*dy)/length,across=Math.abs(u*dy-v*dx)/length
    if(along<=0||along>=best||across>Math.max(6,r.width*.53))continue
    hit=t;best=along
   }
   if(!hit)return
   e.preventDefault();e.stopImmediatePropagation()
   const bounds=map.getBoundingClientRect()
   const origin=ride?.point||a
   const ray=map.clip87(origin,dx*best/length*100/bounds.width,dy*best/length*100/bounds.height)
   if(ray<1){alert='Sight blocked';draw();return}
   if(hit.kind===a.kind){alert='Friendly in sight line';draw();return}
   if(e.detail<2)shoot88(hit,e.shiftKey)
   return
  }
  if(!el)return
  if(!scene.ops&&e.type==='click'&&e.button===0&&alert.startsWith('Start combat'))return
  if(!scene.ops&&e.type==='pointerdown'&&e.button===0){
   const chosen=actor85(),hit=scene.tokens.find(t=>t.id===(el.dataset.piece||el.dataset.id))
   if(!chosen||!hit||chosen.kind===hit.kind||!gm||e.shiftKey)return
   e.preventDefault();e.stopImmediatePropagation()
   alert='Start combat to fire · Shift-click to switch sides';draw();return
  }
  e.preventDefault();e.stopImmediatePropagation()
  if(e.type==='dblclick')return
  const t=scene.tokens.find(x=>x.id===(el.dataset.piece||el.dataset.id))
  if(!t)return
  if(scene.ops&&e.button===0){
   if(e.type==='click'&&!e.detail)shoot88(t,e.shiftKey)
   return
  }
  if(e.type==='pointerdown')return
  focus=t.id;fold=false;alert=''
  const c=scene.ops,active=c&&scene.tokens.find(x=>x.id===c.units[c.index].id)
  if(active&&active.kind!==t.kind&&!c.units.find(x=>x.id===t.id)?.down)target=t.id
  draw()
  box.scrollTop=0
  if(e.type==='contextmenu'&&(!c?gm:active)){
   const ids=!c?['start']:active.id===t.id?['move','fire','aim','watch','prone','reload','clearJam','end']:active.kind!==t.kind?['fire','aim']:[] 
   popup.replaceChildren()
   const title=document.createElement('strong')
   title.textContent=t.name
   popup.append(title)
   for(const id of ids){
    const original=box.querySelector('[data-cmd="'+id+'"]')
    if(!original)continue
    const btn=document.createElement('button')
    btn.type='button';btn.textContent=original.textContent;btn.dataset.order=id;btn.disabled=original.disabled
    popup.append(btn)
   }
   if(!popup.querySelector('button')){
    const info=document.createElement('small')
    info.textContent=active?'Turn · '+active.name:'Waiting for GM'
    popup.append(info)
   }
   popup.hidden=false
   popup.style.left=Math.max(5,Math.min(e.clientX+16,innerWidth-popup.offsetWidth-10))+'px'
   popup.style.top=Math.max(56,Math.min(e.clientY-24,innerHeight-popup.offsetHeight-12))+'px'
  }
  box.animate([{boxShadow:'0 0 0 2px #ffd393'},{boxShadow:'0 5px 20px #0008'}],{duration:550})
 }
 for(const event of ['contextmenu','click','dblclick','pointerdown'])on(window,event,inspect,true)
 
 let movingRequest91=false,pending=false,moving=false,fold=false,face=0,target='',alert='',last=''
 let dice=0,split=false,secondary='',profile='rifle',side='Enemy',actor=''
 const planner=hud.querySelector("[data-mode=move]");if(planner)planner.textContent="Plan route"
function night87(s){
 return !!(s.sight?.enabled&&s.sight.dark||(s.lighting?.darkness||0)>=(s.sight?.threshold??65)||s.terrain?.some(r=>r.tool===28&&r.seed===-8401))
}
function reach87(night,v,angle){
 if(!night)return 140
 if(v?.nv===true)return 85
 return v?.lamp===true&&Math.cos(angle-(Number.isFinite(v.angle)?v.angle:0))>=Math.cos(.32)?60:20
}
 const fog=document.createElement('canvas')
 fog.className='fog87'
 fog.width=960;fog.height=640
 fog.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:60'
 const ink=fog.getContext('2d')
 const optics=document.createElement('div')
 optics.style.cssText='display:flex;gap:4px;margin:4px 0'
 hud.querySelector('.fieldBtns73').after(optics)
 const sensor={lamp:false,nv:false,angle:0}
 let preview87=false,lastFog='',lastSend=0,lastAngle=0
 function toggle87(label,title,key){
  const b=document.createElement('button')
  b.textContent=label;b.title=title;b.ariaPressed='false'
  b.style.flex='1'
  b.onclick=()=>{
   if(key==='eye')preview87=!preview87
   else sensor[key]=!sensor[key]
   b.ariaPressed=String(key==='eye'?preview87:sensor[key])
   frame.classList.toggle('optic84',sensor.nv)
   lastFog='';paint87(true);if(scene.ops)draw()
  }
  optics.append(b);return b
 }
 const lamp87=toggle87('Light [3]','Flashlight · 60 m cone','lamp')
 const nv87=toggle87('NV [4]','Night vision · 85 m','nv')
 if(gm)toggle87('Eye','Preview active soldier’s terrain visibility · GM retains roster','eye')
 function eye87(){
  const id=scene.ops?.units[scene.ops.index]?.id||pilot
  return localScene().tokens.find(p=>p.id===id&&(gm||p.own))||scene.tokens.find(p=>p.own)
 }
 on(window,'pointermove',e=>{
  const a=eye87()
  if(!a||!sensor.lamp)return
  const r=map.getBoundingClientRect()
  map.angle87=Math.atan2(e.clientY-r.top-r.height*a.y/100,e.clientX-r.left-r.width*a.x/100)
 })
 function paint87(force=false){
  if(document.hidden||!frame.isConnected)return
  const p=eye87(),down=scene.ops?.units.find(u=>u.id===p?.id)?.down
  const a=p&&!down&&(ride?.id===p.id?ride.point:p)
  const night=night87(scene),now=performance.now()
  map.fogSmoke87=map.effects76?.some(r=>r.tool===43)?(x,y)=>terrain(hex({x,y})).smoke:null
  sensor.angle=map.angle87||0
  if(!gm){
   const directed=night&&sensor.lamp&&!sensor.nv
   const turn=directed&&Math.abs(sensor.angle-lastAngle)>.015&&now-lastSend>180
   if(force||turn||window.vision87?.id!==p?.id||!window.vision87){
    lastAngle=sensor.angle;lastSend=now
    window.vision87={...sensor,id:p?.id,angle:directed?sensor.angle:0}
    if(force||turn)refresh()
   }
  }
  map.beam84=a&&sensor.lamp?{x:a.x*19.2,y:a.y*12.8,angle:sensor.angle}:null
  fog.hidden=gm&&!preview87
  if(fog.hidden)return
  const key=[a?.x,a?.y,night,sensor.nv,night&&!sensor.nv&&sensor.lamp&&sensor.angle,!!map.sample76,scene.ops?.seq].join('/')
  if(lastFog===key)return
  lastFog=key
  ink.globalCompositeOperation='source-over'
  ink.fillStyle='#070c10';ink.fillRect(0,0,960,640)
  if(!a)return
  const x=a.x*9.6,y=a.y*6.4
  ink.globalCompositeOperation='destination-out'
  ink.beginPath()
  for(let i=0;i<480;i++){
   const angle=i*Math.PI/240,r=reach87(night,sensor,angle)*960/width
   const dx=Math.cos(angle)*r,dy=Math.sin(angle)*r
   const f=map.clip87(a,dx/9.6,dy/6.4,true)
   ink.lineTo(x+dx*f,y+dy*f)
  }
  ink.closePath();ink.fill()
 }
 const fogClock=setInterval(paint87,50)
 const marks=document.createElement('div')
 marks.className='marks78';map.append(marks)
 function hex(t){
  const x=t.x*width/100,y=t.y*height/100
  let closest,best=Infinity
  for(let j=Math.floor(y/Math.sqrt(75));j<=Math.ceil(y/Math.sqrt(75));j++){
   const h=hex76(Math.round(x/10-j/2),j),dist=(h.x-x)**2+(h.y-y)**2
   if(dist<best){best=dist;closest=h}
  }
  return closest
 }
 function at(h,t){return !distance76(h,hex(t))}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const refresh=()=>frame.dispatchEvent(new Event('combatResolved',{bubbles:true}))
 const button=(cmd,label,disabled=false)=>'<button type="button" data-cmd="'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
 const soldiers=infantry83(frame,map,on,width,height)
 const sound=audio90(on)
 const effects=effects77(map,soldiers,sound)
 map.width87=width;map.append(fog)
 if(!gm)hud.querySelector('.mini73').style.setProperty('display','none','important')
 // Move locally every frame. Commit once, through the same permissions and
 // action economy as a mouse move. A held key never crosses a turn boundary.
 let pilot='',ride=null,raf85=0,wait85=0
 const held=new Set()
 const step=document.createElement('div')
 step.className='step85';step.hidden=true;map.append(step)
 frame.classList.add('board85')
 function piece85(id){
  return [...frame.querySelectorAll(':scope > .piece')].find(el=>(el.dataset.piece||el.dataset.id)===id)
 }
 // Keep predictions separate from versioned server snapshots. GM saves can
 // return an older waypoint while the player is already on the next leg.
 const predictions=new Map()
 function releasePosition(id){
  const prediction=predictions.get(id)
  if(!prediction)return
  clearTimeout(prediction.timer)
  predictions.delete(id)
  const el=piece85(id)
  if(el)delete el.dataset.predicted
 }
 function pinPosition(id,p){
  releasePosition(id)
  const timer=setTimeout(()=>{releasePosition(id);refresh();repaint85()},5000)
  predictions.set(id,{...p,timer})
  pinStyle(id,p)
 }
 function pinStyle(id,p){
  const el=piece85(id)
  if(!el)return
  el.dataset.predicted=''
  el.style.setProperty('--px86',map.offsetLeft+p.x*map.offsetWidth/100+'px')
  el.style.setProperty('--py86',map.offsetTop+p.y*map.offsetHeight/100+'px')
 }
 function localScene(){
  if(!predictions.size)return scene
  return {...scene,tokens:scene.tokens.map(p=>{const at=predictions.get(p.id);return at?{...p,x:at.x,y:at.y}:p})}
 }
 function reconcile(next){
  for(const [id,p] of predictions){
   const t=next.tokens.find(v=>v.id===id)
   if(next.ops||!permitted85(t)||Math.hypot(t.x-p.x,t.y-p.y)<.001)releasePosition(id)
   else pinStyle(id,p)
  }
 }
 function permitted85(p){
  return p&&(gm||p.own)&&!p.locked&&!p.vehicleId
 }
 function actor85(){
  const c=scene.ops,u=c?.units[c.index]
  if(c&&(u.down||c.pending||c.duel||c.shot))return
  const p=localScene().tokens.find(t=>t.id===(c?u.id:pilot))
  return permitted85(p)?p:null
 }
 function repaint85(){
  const c=scene.ops,p=actor85()
  soldiers.sync(localScene(),p,c&&p?target:null,!!p)
  if(ride)soldiers.drive(ride.id,ride.point,ride.angle,!ride.wait&&!!held.size)
  for(const el of frame.querySelectorAll(':scope > .piece')){
   const id=el.dataset.piece||el.dataset.id
   el.classList.toggle('active80',!!c&&id===c.units[c.index].id)
   el.classList.toggle('target80',!!c&&!!p&&(details88||focus===id)&&target===id)
  }
 }
 function stop85(confirmed=false){
  queued88=null;held.clear();cancelAnimationFrame(raf85);clearTimeout(wait85)
  if(!ride)return
  const r=ride;ride=null;step.hidden=true
  soldiers.confirm(r.id,confirmed?r.point:null)
 }
 function commit85(){
  const r=ride
  if(!r||r.wait)return
  if(scene.ops&&!r.moved)return stop85()
  if(scene.ops&&!r.sent&&!r.trail.length)return stop85(true)
  r.wait=true
  soldiers.drive(r.id,r.point,r.angle,false)
  if(!scene.ops){
   const el=piece85(r.id)
   const ok=el?.walk85?.(r.point.x,r.point.y)
   if(ok)pinPosition(r.id,r.point)
   stop85(!!ok);return
  }
  flush91()
 }
 // Only one trail is sent at once. Continue integrating input into a fresh
 // trail from the last submitted endpoint while the previous leg is in flight.
 function flush91(){
  const r=ride
  if(!r||pending||r.sent||!r.trail.length||!frame.isConnected)return
  r.published=performance.now()
  r.sent={...r.point}
  const trail=r.trail
  r.trail=[]
  wait85=setTimeout(()=>{if(ride===r){stop85();refresh()}},5000)
  act('move',{trail,extend92:!!r.extended})
 }
 function vector85(){
  return [Number(held.has('KeyD'))-Number(held.has('KeyA')),Number(held.has('KeyS'))-Number(held.has('KeyW'))]
 }
// Integrate each leg in metres. The combat grid only supplies terrain costs.
function stride88(a,b,width,prone,sample){
 const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy/1.5)*width/100
 if(!Number.isFinite(length)||length>20.001||b.x<0||b.x>100||b.y<0||b.y>100)return Infinity
 const n=Math.max(1,Math.ceil(length/.4))
 let prev=sample(a),cost=0
 for(let i=1;i<=n;i++){
  const h=sample({x:a.x+dx*i/n,y:a.y+dy*i/n})
  const wet=h.id===6||h.id===7
  if(h.id===8||h.id===12||prone&&wet)return Infinity
  cost+=length/n*(wet||h.high&&!prev.high?2:1)
  prev=h
 }
 return cost
}
 let extend92=false,run92=40
 const allowance92=u=>(scene.ops?.run92||20)/(u.prone?2:1)
 // Store geometric legs, not one server waypoint per animation frame.
 function record92(r,p,i,j,cost,d){
  const last=r.trail.at(-1),rate=cost/d
  if(last&&r.dx===i&&r.dy===j&&Math.abs(r.rate-rate)<.00001&&r.leg+d<.395){
   last[0]=p.x;last[1]=p.y;r.leg+=d
  }else{
   r.trail.push([p.x,p.y]);r.dx=i;r.dy=j;r.rate=rate;r.leg=d
  }
 }
 function advance85(now){
  const r=ride
  if(!r||r.wait)return
  if(!frame.isConnected||document.hidden||map.matches('.painting74,.measure73')||actor85()?.id!==r.id)return stop85()
  const dt=Math.min(50,Math.max(1,now-r.time));r.time=now
  const [x,y]=vector85()
  if(!x&&!y){
   if(!r.moved)return stop85()
   if(!scene.ops||now-(r.pause??=now)>42){
    if(scene.ops&&!r.sent&&!r.trail.length)return stop85(true)
    return commit85()
   }
   soldiers.drive(r.id,r.point,r.angle,false)
   raf85=requestAnimationFrame(advance85);return
  }
  r.pause=null
  const speed=(scene.ops?(r.prone ? .0038 : .008):.022)*Math.min(1,(now-r.start+47)/110)
  function travel(i,j){
   const len=Math.hypot(i,j)
   if(!len)return false
   let d=Math.min(dt*speed,r.left)
   for(let attempt=0;attempt<3;attempt++){
    const p={x:r.point.x+i*d*100/width/len,y:r.point.y+j*d*100/height/len}
    if(p.x<0||p.y<0||p.x>100||p.y>100)return false
    const cost=scene.ops?stride88(r.point,p,width,r.prone,t=>terrain(hex(t))):d
    if(!Number.isFinite(cost))return false
    if(cost>r.left+.000001){d*=r.left/cost;continue}
    if(map.clip87(r.point,p.x-r.point.x,p.y-r.point.y,false,true)<1||[8,12].includes(map.sample76?.(p.x*19.2,p.y*12.8)))return false
    r.angle=Math.atan2(j,i)*180/Math.PI
    r.point=p;r.left-=cost;r.moved=true
    if(scene.ops)record92(r,p,i,j,cost,d)
    return true
   }
   return false
  }
  if(!travel(x,y)&&!(x&&y&&(travel(x,0)||travel(0,y)))){
   if(r.moved)return commit85()
   stop85();alert='Path blocked';draw();return
  }
  soldiers.drive(r.id,r.point,r.angle,true)
  const meter=box.querySelector('.metres88')
  if(meter){
   const metres=Math.max(0,r.left).toFixed(1)+' m'
   if(meter.textContent!==metres)meter.textContent=metres
   if(r.left<=.02&&!(extend92&&r.reserve&&!r.extended)){
    const hint=box.querySelector('.hint89')
    if(hint)hint.textContent=r.reserve&&!r.extended?'Fire or tap WASD for a second move':'Movement spent · End turn [E]'
   }
  }
  if(r.left<=.02){
   if(extend92&&r.reserve&&!r.extended){
    r.extended=true;r.left=r.reserve
    const hint=box.querySelector('.hint89')
    if(hint)hint.textContent='Continuing on slow action · No shot'
   }else return commit85()
  }
  if(r.trail.length>=512)return commit85()
  if(scene.ops&&!r.sent&&now-(r.published??r.start)>360)flush91()
  raf85=requestAnimationFrame(advance85)
 }
 function canReach85(from,dest,prone){
  if(dest.x<0||dest.y<0||dest.x>width||dest.y>height)return false
  const check=evaluate76(trace76(from,dest,false).map(terrain),{prone})
  return check.at<0&&check.costs.at(-1)<=(prone?1:2)
 }
 on(window,'keydown',e=>{
  if(e.key==='Shift')extend92=true
  if(e.key==='Escape'&&ride&&!ride.wait){stop85();draw();e.preventDefault();e.stopImmediatePropagation();return}
  const shortcut=scene.ops&&({KeyO:'details88',KeyE:'end',KeyR:'reload',KeyC:'prone',KeyV:'watch'})[e.code]
  if(!shortcut&&!['KeyW','KeyA','KeyS','KeyD','Digit1','Digit2','Digit3','Digit4'].includes(e.code)||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||
     e.target.closest?.('textarea,input,select,[contenteditable=true],[role=textbox],dialog:not(#gmTable.wide)')||
     [...document.querySelectorAll('dialog[open]:not(#gmTable.wide),:popover-open')].some(el=>el.getClientRects().length&&!el.contains(frame))||map.matches('.painting74,.measure73')||!map.getClientRects().length)return
  const p=actor85(),c=scene.ops,u=c?.units[c.index]
  if(shortcut){
   const btn=box.querySelector('[data-cmd="'+shortcut+'"]')
   if(!btn||pending||ride)return
   e.stopImmediatePropagation();e.preventDefault()
   if(!e.repeat&&!e.shiftKey)btn.click()
   return
  }
  if(e.code.startsWith('Digit')){
   if(e.repeat)return
   e.preventDefault();e.stopImmediatePropagation()
   if(e.code==='Digit3')return lamp87.click()
   if(e.code==='Digit4')return nv87.click()
   if(p&&u)box.querySelector('[data-cmd=slot'+(Number(e.code.slice(-1))-1)+']')?.click()
   return
  }
  if(!p||!piece85(p.id)?.classList.contains('troop83'))return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.repeat||queued88||moving==='watch'||(pending&&!ride&&!movingRequest91)||(u&&!u.fast&&!u.slow&&!u.walk88))return
  extend92=e.shiftKey
  if(ride?.wait){
   if(ride.left<=.02&&ride.reserve&&!ride.extended){
    ride.extended=true;ride.left=ride.reserve
   }
   if(ride.left<=.02||ride.trail.length>=512)return
   ride.wait=false;ride.pause=null;ride.time=performance.now();ride.start=ride.time-100
   cancelAnimationFrame(raf85);raf85=requestAnimationFrame(advance85)
  }
  held.add(e.code)
  if(ride)return
  popup.hidden=true
  if(moving||alert){moving=false;alert='';draw()}
  const now=performance.now()
  ride={id:p.id,point:{x:p.x,y:p.y},start:now,time:now,prone:u?.prone,origin:hex(p),angle:0,range:1}
  ride.reserve=u?.slow&&(u.fast||u.walk88)?allowance92(u):0
  ride.trail=[];ride.left=u?(u.walk88||allowance92(u)):Infinity
  raf85=requestAnimationFrame(advance85)
 },true)
 on(window,'keyup',e=>{
  if(e.key==='Shift')extend92=false
  if(!held.has(e.code))return
  if(ride&&(!ride.moved||(!ride.wait&&!ride.trail.length&&scene.ops&&!ride.sent))){
   cancelAnimationFrame(raf85);advance85(performance.now()+16)
  }
  held.delete(e.code)
 },true)
 on(window,'blur',()=>{extend92=false;if(!ride?.wait)stop85()})
 on(document,'visibilitychange',()=>{if(document.hidden&&!ride?.wait)stop85()})
 on(window,'pointerdown',e=>{
  if(ride&&!ride.wait&&frame.contains(e.target)){if(scene.ops&&ride.moved)commit85();else stop85()}
  if(scene.ops||e.button||!frame.contains(e.target))return
  const el=e.target.closest('.piece'),id=el?.dataset.piece||el?.dataset.id
  if(id&&predictions.has(id)&&el)pinStyle(id,predictions.get(id))
  pilot=permitted85(scene.tokens.find(t=>t.id===id))?id:''
  repaint85()
 },true)
 const poll=setInterval(()=>{
  if(scene.ops&&gm&&!document.hidden&&!pending&&!ride&&!movingRequest91)refresh()
 },500)
 function grid(){
  let data=''
  const cols=Math.ceil(width/10)+2
  for(let j=0;j<=Math.ceil(height/Math.sqrt(75));j++)for(let i=0;i<cols;i++){
   const h=terrain(hex76(i-Math.floor(j/2),j))
   data+=String.fromCharCode(35+h.id+16*Number(h.high)+32*Number(h.smoke))
  }
  return data
 }
 function draw(){
  const c=scene.ops,u=c?.units[c.index],mine=gm||scene.tokens.some(t=>t.own&&t.id===u?.id)
  box.classList.toggle('active77',!!c&&!fold)
  const edit=hud.querySelector('.edit74')
  if(edit)edit.disabled=!!c
  frame.classList.toggle('fighting77',!!c)
  map.classList.toggle('moving77',moving)
  box.hidden=!gm&&!c
  let html=''
  marks.replaceChildren();plan=null
  if(!c&&gm)html=(scene.drill78?'<small>Practice · GM controls both squads. Choose Start combat below to enable attacks.</small>':'')+'<div><select aria-label="NPC class">'+['rifle','scout','gunner','recruit'].map(k=>'<option '+(profile===k?'selected':'')+'>'+k+'</option>').join('')+'</select><select aria-label="NPC side"><option>Enemy</option><option '+(side==='Ally'?'selected':'')+'>Ally</option></select>'+button('enemy','+ NPC')+button('start','Start combat')+'</div>'
  if(c&&actor!==u.id){details88=false;fold=false;actor=u.id;target="";dice=0;secondary='';split=false}
  if(c){
   const a=scene.tokens.find(t=>t.id===u.id)
   html='<div><b>Round '+c.round+' · '+esc(u.name)+'</b>'+button('fold',fold?'Show':'−')+'</div>'
   if(!fold){
    html+='<div class="order77">'+[...c.units.slice(c.index),...c.units.slice(0,c.index)].map((v,i)=>'<span class="'+(i===0?'active':'')+'">'+(v.suppressed?'↓ ':v.down?'× ':v.card?v.card+' ':'')+esc(v.name)+'</span>').join('')+'</div>'
    for(const v of c.units){
     const t=scene.tokens.find(t=>t.id===v.id)
     if(!t)continue
     const marker=(x,y,label,cls)=>{
      const d=document.createElement('span');d.style.left=x+'%';d.style.top=y+'%';d.textContent=label;d.className=cls;marks.append(d)
     }

     if(!v.watch||!v.slow||c.pending||c.shot||c.duel)continue
     marker(v.watch.x*100/width,v.watch.y*100/height,'◎','watch')
     const targets=scene.tokens.filter(o=>o.kind!==t.kind&&at(v.watch,o)&&c.units.some(z=>z.id===o.id&&!z.down))
     html+='<div class="reaction78"><small>'+esc(v.name)+' · Watching</small>'+targets.map(o=>button('react:'+v.id+':'+o.id,'Fire → '+esc(o.name))).join('')+'</div>'
    }
    if(moving===true&&a){
     const from=hex(a)
     const steps=allowance92(u)/10
     for(let j=-steps;j<=steps;j++)for(let i=-steps;i<=steps;i++){
      const dest=hex76(from.col+i,from.row+j)
      if(!distance76(from,dest)||distance76(from,dest)>steps||dest.x<0||dest.y<0||dest.x>width||dest.y>height)continue
      const check=evaluate76(trace76(from,dest,false).map(terrain),{prone:u.prone})
      if(check.at>=0||check.costs.at(-1)>steps)continue
      const d=document.createElement('i')
      d.style.cssText='left:'+dest.x*100/width+'%;top:'+dest.y*100/height+'%;width:'+1000/width+'%;height:'+1154.7/height+'%'
      marks.append(d)
     }
    }
    if(c.shot||c.duel){
     const d=c.shot||c.duel
     if(d.waiting)html+='<small>Waiting for the opposing fighter…</small>'
     else if(c.shot){
      const ones=[...d.roll.rolls,...d.burst].filter(n=>n===1).length
      html+='<b>'+esc(d.name)+' → '+esc(d.victim)+'</b><div class="roll79">'+esc(d.roll.text)+' · '+(d.roll.hits?d.roll.hits+' successes':'Miss')+'</div>'
      if(d.burst.length)html+='<small>Ammo dice · '+d.burst.join(' / ')+'</small>'
      html+='<small>'+(d.canPush?'Push rerolls 2–5 once. Each 1 costs reliability. Two jam the weapon. Locked ones · '+ones:'All dice locked. Keep to resolve.')+'</small><div>'+button('keep','Keep roll')+button('push','Push attack',!d.canPush)+'</div>'
     }else if(d.ask)html+='<small>Mutual overwatch · Oppose with Ranged Combat to decide who fires first.</small><div>'+button('contest','Contest shot')+button('yield79','Hold fire')+'</div>'
     else html+='<div>'+button('duelFire','Roll shot · '+esc(c.units.find(o=>o.id===d.owner)?.name))+'</div>'
     if(gm)html+='<div>'+button('cancel79','GM cancel roll')+'</div>'
    }else if(c.pending){
     const d=c.pending
     html+='<small>Overwatch · '+esc(u.name)+' declared '+esc(d.action.cmd)+'</small><div>'
     if(!d.ready&&d.watcher)html+=button('react:'+d.watcher+':'+u.id,'Fire first')+button('pass:'+d.watcher+':'+u.id,'Hold fire')
     else if(d.ready&&mine)html+=button('resolve','Resolve declaration')+(gm?button('void','GM cancel'):'')
     else html+='<small>Waiting for response…</small>'
     html+='</div>'
    }else if(mine&&!u.down&&a){
     const can=u.fast||u.slow
     if(u.weapons87?.length>1)html+='<div>'+u.weapons87.map((name,i)=>button('slot'+i,(i+1)+' '+esc(name)+(i===(u.slot87||0)?' •':' · Fast'),!can||i===(u.slot87||0))).join('')+'</div>'
     html+='<div>'+button('fast',u.fast?'Fast •':'Fast spent',!u.fast)+button('slow',u.slow?'Slow •':'Slow spent',!u.slow)+'<small>Damage '+u.damage+'/'+u.cap+'</small></div>'
     html+='<div>'+button('move',moving?'Cancel move':(u.prone?'Crawl':'Run')+' ≤'+allowance92(u)+' m',!can)+button('prone',u.prone?'Stand':'Go prone',u.prone&&!can)
     html+='<select aria-label="Cover direction">'+['East','SE','SW','West','NW','NE'].map((d,i)=>'<option '+(i===face?'selected':'')+'>'+d+'</option>').join('')+'</select>'+button('partial','Partial',!can||u.prone)+button(u.cover===1?'duck':'full','Full',u.prone||!can&&u.cover!==1)+'</div>'
     if(u.watch)html+='<small>Overwatch set · End turn to keep watch</small>';if(moving==='watch')html+='<small>Pick a visible hex · Fast action · Keep slow for fire</small>';else if(moving)html+='<small>Click a destination · '+('up to '+allowance92(u)/10+' hexes')+' · 1 fast</small>'
     if(u.cover)html+='<small>'+['','Partial','Full'][u.cover]+' cover · '+['East','SE','SW','West','NW','NE'][u.face]+'</small>'
     const byId=id=>c.plans?.find(p=>p.id===id)
     const rank=t=>{const p=byId(t.id);return (valid(p)?0:1000)+(p?.dist??999)}
     const targets=scene.tokens.filter(t=>t.kind!==a.kind&&c.units.some(v=>v.id===t.id&&!v.down)).sort((x,y)=>rank(x)-rank(y))
     if(!targets.some(t=>t.id===target))target=targets[0]?.id||''
     plan=byId(target)
     aimLine(a,targets.find(t=>t.id===target),plan)
     const ready=(!plan||valid(plan))&&!u.jam&&u.rel!==0&&u.slow&&u.ammo&&target&&u.cover!==2
     html+='<div class="readout84"><svg viewBox="0 0 64 22" shape-rendering="crispEdges" aria-hidden="true"><path fill="#bd7255" d="M1 7h15V5h10V3h9v2h-4v2h15v2h16v2H44v2H32l3 6h-6l-3-6h-6l-2 5h-4l2-7-15 4Z"/><path fill="#ffb98a" d="M2 7h11v2H2zm15 0h12v2H17zm17 1h11v2H34z"/></svg><section><strong>'+esc(u.weapon||'Unarmed')+' · '+(u.ammo||0)+'</strong><i title="Health" style="--tone:#e75455;--amount:'+Math.max(0,100-u.damage*100/u.cap)+'%"></i><i title="Stress" style="--tone:#5dc1d0;--amount:'+Math.max(0,(u.stress||0)*100/Math.max(1,u.cap))+'%"></i></section></div>'
     html+='<small>'+(u.weapon?'Reliability '+(u.rel??4)+' · short '+u.range*10+' m':'')+'</small>'
     dice=Math.min(dice,u.rof||0,u.ammo||0)
     html+='<div>'+button('watch',moving==='watch'?'Cancel':'Overwatch',u.jam||u.rel===0||!u.fast||!u.slow||!u.ammo||u.cover===2)+'<select aria-label="Ammo dice">'+Array.from({length:Math.min(u.rof||0,u.ammo||0)+1},(_,i)=>'<option '+(i===dice?'selected':'')+'>'+(i?i+' ammo D6':'Single')+'</option>').join('')+'</select><small>Stress '+(u.stress||0)+'</small></div>'
     if(dice){
      const main=targets.find(t=>t.id===target)
      const others=targets.filter(t=>main&&t!==main&&at(hex(main),t))
      if(!others.some(o=>o.id===secondary))secondary=''
      html+='<div><select aria-label="Ammo successes"><option>Extra damage</option><option '+(split?'selected':'')+'>Extra hits</option></select>'+(split&&others.length?'<select aria-label="Secondary target"><option value="">Same target</option>'+others.map(t=>'<option value="'+esc(t.id)+'" '+(t.id===secondary?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select>':'')+'</div>'
     }
     if(u.rel===0)html+='<small class="error77">Broken · repair required</small>'
     else if(u.jam)html+='<div class="error77">Jammed'+button('clearJam','Clear jam · Slow',!u.slow)+'</div>'
     if(u.weapon&&!u.ammo)html+='<div>'+button('reload','Reload · '+u.spares+' spare',!can||!u.spares)+'</div>'
     html+='<div><select aria-label="Attack target">'+(targets.map(t=>'<option value="'+esc(t.id)+'" '+(t.id===target?'selected':'')+'>'+esc(t.name)+'</option>').join('')||'<option>No targets</option>')+'</select>'+button('fire','Quick shot',!ready)+button('aim','Aim + fire',!ready||!u.fast)+'</div>'
    }
    if(!mine&&!c.pending&&!c.shot&&!c.duel)html+='<small>Waiting for '+esc(u.name)+' to act</small>'
    if(mine&&!c.pending&&!c.shot&&!c.duel&&!u.slow)html+='<small>'+(u.walk88?u.walk88.toFixed(1)+' m remaining':u.fast?'Fast action remaining':'Actions spent · End turn')+'</small>'
    for(const e of c.log.slice(0,3))html+='<small class="report77">'+esc(e.text)+'</small>'
    html+='<div>'+(gm?button('stop','End combat'):'')+(mine&&!c.pending&&!c.shot&&!c.duel?button('end','End turn'):'')+'</div>'
   }
  }
  box.innerHTML=html+(alert?'<small class="error77">'+esc(alert)+'</small>':'')
  const fire=box.querySelector('[data-cmd=fire]')?.parentElement
  if(fire){
   fire.className='attack79'
   const move=box.querySelector('[data-cmd=move]').parentElement
   move.before(fire)
   fire.insertAdjacentHTML('afterend','<small>WASD move · Mouse aims · Left click shoots · Right click locks</small>')
   if(plan){
    const label=document.createElement('div');label.className='range81'
    label.textContent=plan.dist*10+' m   /   '+(plan.blocked?'Sight blocked':plan.band<0?'Out of range':['Short','Medium','Long','Extreme'][plan.band]+' range')
    if(!valid(plan))label.classList.add('bad81')
    fire.firstElementChild.after(label)
    for(const [key,pool] of [['fire',plan.quick],['aim',plan.aim]]){
     const b=fire.querySelector('[data-cmd='+key+']')
     if(valid(plan)){
      const rate=document.createElement('strong')
      rate.textContent=' '+odds(pool)
      b.append(rate)
      b.title=(key==='aim'?'Fast + slow':'Slow')+' · '+pool.map(n=>'D'+n).join(' + ')+' · chance to hit before pushing'
     }
    }
   }
   if(!u.weapon||!u.ammo||u.cover===2||!target)fire.insertAdjacentHTML('afterend','<small class="error77">'+(!u.weapon?'Equip a ranged weapon':!u.ammo?'Reload to fire':u.cover===2?'Switch to partial cover to shoot':'No visible targets')+'</small>')
  }
  const t=scene.tokens.find(x=>x.id===focus)
  const current=c?.units[c.index]
  repaint85()
  const caption=document.createElement('div')
  caption.className='title80'
  caption.textContent=c?'Combat  /  '+(mine?'Your turn':'On watch'):(scene.drill78?scene.name.split(' · ')[0]+' / Practice':'Combat setup')
  box.prepend(caption)
  if(!c&&gm){
   box.querySelector('small')?.remove()
   const start=box.querySelector('[data-cmd=start]')
   start.textContent=scene.drill78?'Start practice combat':'Start combat'
   caption.after(start)
   const pace=document.createElement('label')
   pace.style.cssText='display:flex;align-items:center;justify-content:space-between;margin:6px 0;gap:6px'
   pace.innerHTML='Movement <select aria-label="Movement per action"><option value="40">40 m · House rule</option><option value="20">20 m · Standard</option></select>'
   pace.lastChild.value=String(run92)
   start.before(pace)
   start.insertAdjacentHTML('afterend','<small>Setup only · Start combat to shoot. Initiative picks the first soldier.</small>')
  }
  if(t&&!fold&&(!c||t.id!==target&&t.id!==current.id)){
   const text=document.createElement('small')
   text.className='info80'
   text.textContent=t.name+(c?t.id===current.id?' · Acting now':scene.tokens.find(x=>x.id===current.id)?.kind===t.kind?' · Waiting for turn':' · '+(target===t.id?'Target selected':'Unavailable'):' · '+t.kind)
   caption.after(text)
  }
  for(const el of frame.querySelectorAll(':scope > .piece')){
   const id=el.dataset.piece||el.dataset.id
   el.classList.toggle('active80',id===current?.id)
   el.classList.toggle('target80',!!c&&(details88||focus===id)&&target===id&&mine)
  }
  if(c&&!fold){
   const end=box.querySelector('[data-cmd=end]')
   if(end){
    const row=end.parentNode
    row.className='finish81'
    const toggle=document.createElement('label')
    toggle.innerHTML='<input type="checkbox" aria-label="Auto end turn" '+(autoEnd?'checked':'')+'> Auto-end'
    toggle.title='Advance when both actions are spent. Leave off to use free actions first.'
    end.before(toggle)
   }
   const budget=box.querySelector('[data-cmd=fast]')?.parentNode
   if(budget){
    budget.className='budget81'
    for(const b of budget.querySelectorAll('button')){
     b.title='Record a manual action'
     b.textContent=(b.disabled?'○ ':'● ')+(b.dataset.cmd==='fast'?'Fast':'Slow')
    }
   }
   const cover=box.querySelector('[data-cmd=partial]')
   if(cover){
    const cell=terrain(hex(scene.tokens.find(t=>t.id===current.id)))
    for(const b of [cover,box.querySelector('[data-cmd=full],[data-cmd=duck]')]){
     if(!cell.type[3]){b.disabled=true;b.title='No cover in this hex'}
    }
   }
  }
  const interrupt=c&&(c.pending||c.shot||c.duel||box.querySelector('.reaction78'))
  const compact=c&&!details88&&!interrupt&&!moving
  hud.classList.toggle('slim88',!!compact)
  if(c){
   hud.classList.remove('compact73')
   if(compact){
    const free=ride?.id===u.id?ride.left:u.walk88||((u.fast||u.slow)?allowance92(u):0)
    const badge=u.jam?'Jammed':u.down?'Down':u.ammo===0?'Empty':u.watch?'Watching':u.prone?'Prone':''
    const row=document.createElement('section')
    row.className='bar88'
    row.innerHTML='<header><b>'+esc(u.name)+'</b><span>R'+c.round+'</span></header>'+
     (mine?'<div><span>'+esc(u.weapon||'Unarmed')+' · '+(u.ammo||0)+'</span><b class="metres88">'+free.toFixed(1)+' m</b></div>'+
     '<div><span class="'+(u.fast?'on88':'')+'">● Fast</span><span class="'+(u.slow?'on88':'')+'">● Slow</span><em>'+badge+'</em></div>':'<div>Waiting for turn</div>')+
     '<footer>'+button('details88','Orders')+button('lamp88','Light')+button('nv88','NV')+(box.querySelector('[data-cmd=end]')?button('end','End turn'):'')+'</footer>'
    if(mine){
     const hint=document.createElement('small')
     hint.className='hint89'
     hint.textContent='Aim along sight · Click fires · Shift pushes'
     const lastShot=c.log[0]
     if(!u.fast&&!u.slow)hint.textContent=u.walk88?'WASD · Finish your move or end turn [E]':'Movement spent · End turn [E]'
     else if(!u.fast&&u.slow&&!u.walk88)hint.textContent='Fire or tap WASD for a second move'
     else if(u.slow)hint.textContent='Hold Shift + WASD to continue instead of firing'
     if(lastShot?.shots&&lastShot.ids[0]===u.id&&lastShot.impacts?.length){
      const dmg=lastShot.impacts[0][1]
      hint.textContent=(lastShot.pushed?'Push · ':'')+(dmg===null?'Miss':dmg===0?'Blocked':dmg+' damage')+' · '+(u.walk88?'WASD to finish move':u.fast?'WASD to move':'End turn [E]')
     }
     hint.title='Push rerolls eligible dice once. Each 1 costs reliability. Two or more jam the gun.'
     row.querySelector('footer').before(hint)
    }
    row.querySelector('[data-cmd=lamp88]').ariaPressed=String(sensor.lamp)
    row.querySelector('[data-cmd=nv88]').ariaPressed=String(sensor.nv)
    if(alert){
     const warn=document.createElement('small')
     warn.className='error77';warn.textContent=alert;row.append(warn)
    }
    box.prepend(row)
   }else if(!interrupt){
    const tuck=document.createElement('button')
    tuck.dataset.cmd='details88';tuck.textContent='Compact [O]'
    caption.append(tuck)
   }
  }
  if(c&&details88){
   const mix=document.createElement('label')
   mix.style.cssText='display:flex;align-items:center;gap:8px'
   mix.innerHTML='Weapon volume <input aria-label="Weapon volume" type="range" min="0" max="100" value="'+sound.volume()+'">'
   mix.querySelector('input').oninput=e=>sound.set(e.target.value)
   caption.after(mix)
  }
  const keys={details88:'O',lamp88:'3',nv88:'4',end:'E',prone:'C',watch:'V',reload:'R'}
  for(const b of box.querySelectorAll('button[data-cmd]')){
   const key=keys[b.dataset.cmd]
   if(!key||b.textContent.includes('['+key+']'))continue
   b.setAttribute('aria-keyshortcuts',key)
   const k=document.createElement('kbd');k.textContent=key;b.append(k)
  }
  box.inert=pending
 }
 async function act(cmd,extra={}){
  if(pending||ride&&cmd!=='move')return
  pending=true;movingRequest91=cmd==='move';alert='';moving=false;box.inert=true
  try{
   const response=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'battle',cmd,vision87:{...sensor,angle:map.angle87||0},autoEnd,preview:false,scene:scene.id,seq:scene.ops?.seq,target,face,dice,split,secondary:split&&dice?secondary:"",...extra})})
   const data=await response.json()
   if(response.ok&&data.turn90&&frame.isConnected&&scene.ops){
    const {points,ops}=data.turn90
    const byId=new Map(points.map(p=>[p.id,p]))
    // New contacts require a normal frame refresh to build their sprites.
    if(gm||points.length===scene.tokens.length&&scene.tokens.every(t=>byId.has(t.id))){
     const tokens=scene.tokens.map(t=>{
      const p=byId.get(t.id)
      return p?{...t,x:p.x,y:p.y}:t
     })
     sync({...scene,tokens,ops})
    }else if(data.result89)effects.sync({...scene,ops:{log:[data.result89]}})
   }
   if(!response.ok){stop85();alert=data.error||'Action unavailable'}
   refresh()
  }catch{stop85();alert='Connection lost. Check the turn before retrying.'}
  finally{pending=false;movingRequest91=false;box.inert=false;if(alert||map.matches('.moving77'))draw();if(ride?.wait)flush91()}
 }
 box.onchange=e=>{
  const el=e.target
  switch(el.ariaLabel){
   case 'Movement per action':run92=Number(el.value);break
   case 'Auto end turn':autoEnd=el.checked;localStorage.setItem('bm.autoEnd',autoEnd?'1':'0');break
   case 'Cover direction':face=el.selectedIndex;break
   case 'Ammo dice':dice=el.selectedIndex;break
   case 'Ammo successes':split=!!el.selectedIndex;break
   case 'NPC class':profile=el.value;break
   case 'NPC side':side=el.value;break
   case 'Secondary target':secondary=el.value;break
   default:target=el.value
  }
  draw()
 }
 box.onclick=e=>{
  const cmd=e.target.closest('[data-cmd]')?.dataset.cmd
  if(!cmd)return
  alert=''
  if(/^(react|pass):/.test(cmd)){const [op,watcher,victim]=cmd.split(':');return act(op,{watcher,target:victim,dice:0,secondary:''})}
  if(cmd==='details88'){details88=hud.classList.contains('slim88');fold=false;moving=false;draw();box.scrollTop=0;return}
  if(cmd==='lamp88')return lamp87.click()
  if(cmd==='nv88')return nv87.click()
  if(cmd.startsWith('slot'))return act('equip',{slot:Number(cmd.slice(-1))})
  if(cmd==='watch'){choose('');moving=moving==='watch'?false:'watch';return draw()}
  if(cmd==='enemy'){const r=map.getBoundingClientRect();return window.addEnemy77({clientX:r.left+r.width*(side==="Enemy"?.58:.42),clientY:r.top+r.height*(.5+scene.tokens.length%4*.035)},profile,side)}
  if(cmd==='stop'&&e.target.dataset.confirm!=='yes'){
   const btn=e.target;btn.textContent='Confirm end';btn.dataset.confirm='yes'
   setTimeout(()=>{btn.textContent='End combat';delete btn.dataset.confirm},3500);return
  }
  if(cmd==='fold'){details88=false;fold=false;moving=false;return draw()}
  if(cmd==='move'){choose('');moving=moving===true?false:true;return draw()}
  if(cmd==='start'){document.querySelector('#personnel69:popover-open')?.hidePopover();return act(cmd,{run92,grid:grid(),terrain:JSON.stringify(scene.terrain||[])})}
  act(cmd,{pushMiss:e.shiftKey&&['fire','aim'].includes(cmd)})
 }
 on(map,'pointerdown',e=>{
  if(!moving||e.button)return
  e.stopImmediatePropagation();e.preventDefault()
  const h=snap(e)
  if(h)act(moving==='watch'?'watch':'move',{row:h.row,col:h.col})
 },true)
 on(window,'keydown',e=>{if(moving&&e.key==='Escape'){moving=false;draw()}},true)
 // Keep token centres on the same map rectangle as the movement grid after resize.
 function align(){
  for(const [id,p] of predictions)pinStyle(id,p)
  if(!scene.ops)return
  const pieces=frame.querySelectorAll(':scope > .piece')
  const w=map.offsetWidth,h=map.offsetHeight,l=map.offsetLeft,t=map.offsetTop
  for(const el of pieces){
   const p=scene.tokens.find(v=>v.id===(el.dataset.piece||el.dataset.id))
   if(!p)continue
   el.style.setProperty('--x79',l+p.x*w/100+'px')
   el.style.setProperty('--y79',t+p.y*h/100+'px')
   el.style.setProperty('--w79',w*p.size/100+'px')
   el.classList.add('aligned79')
  }
 }
 const resize79=new ResizeObserver(align)
 resize79.observe(map);resize79.observe(frame)
 const pieces79=new MutationObserver(()=>{
  align()
  if([...frame.querySelectorAll(':scope > .piece')].some(el=>!el.querySelector('.rig83')))repaint85()
 })
 pieces79.observe(frame,{childList:true})
 function sync(next){
  // A watch request started before the POST may arrive after the committed turn.
  if(next.ops&&scene.ops&&(next.ops.rev90||0)<(scene.ops.rev90||0)){align();repaint85();return}
  if(ride&&scene.ops?.seq!==next.ops?.seq){
   const t=next.tokens.find(v=>v.id===ride.id)
   const arrived=ride.sent&&t&&Math.hypot(t.x-ride.sent.x,t.y-ride.sent.y)<.001
   const same=next.ops?.units[next.ops.index]?.id===ride.id&&!next.ops.pending&&!next.ops.duel&&!next.ops.shot
   if(arrived&&same&&(ride.trail.length||!ride.wait)){
    clearTimeout(wait85);ride.sent=null
    if(!ride.trail.length&&!held.size)stop85(true)
   }else{
   const shot=queued88
   if(arrived&&shot&&next.ops?.units[next.ops.index]?.id===shot.owner)requestAnimationFrame(()=>{if(actor85()?.id===shot.owner)shoot88(scene.tokens.find(v=>v.id===shot.id),shot.pushMiss)})
   stop85(arrived)
   }
  }
  if(JSON.stringify(next.sight)!==JSON.stringify(scene.sight))lastFog='';reconcile(next);scene=next;align();effects.sync(next)
  const key=JSON.stringify([next.ops?.seq,next.tokens.map(t=>[t.id,t.own,t.x,t.y])])
  if(last===key){
   if(frame.querySelector(':scope > .piece[data-infantry85]:not(:has(.rig83))'))repaint85()
   return
  }
  last=key;popup.hidden=true;moving=false;alert='';focus='';draw();box.scrollTop=0
  if(ride?.wait&&!ride.sent)flush91()
 }
 sync(scene)
 paint87()
 return {sync,destroy(){clearInterval(fogClock);delete window.vision87;frame.classList.remove('optic84');for(const id of predictions.keys())releasePosition(id);stop85();frame.classList.remove("board85");for(const el of frame.querySelectorAll(".active80,.target80"))el.classList.remove("active80","target80");resize79.disconnect();pieces79.disconnect();effects.stop();sound.close();soldiers.stop();frame.classList.remove('optic84');clearInterval(poll);frame.classList.remove('fighting77')}}
}
// One noise buffer per scene, shared by the muzzle blast, reflected tail and impacts.
function audio90(on){
 let ac,bus,noise
 const pref='bm.weapon.volume'
 let volume=Math.max(0,Math.min(100,Number(localStorage.getItem(pref)??48)))
 function unlock(){
  if(!window.AudioContext||!volume)return
  if(!ac){
   ac=new AudioContext({latencyHint:'interactive'})
   bus=ac.createGain();bus.gain.value=volume/100
   const limiter=ac.createDynamicsCompressor()
   limiter.threshold.value=-10;limiter.ratio.value=8;limiter.attack.value=.002
   bus.connect(limiter).connect(ac.destination)
   noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }
 on(window,'pointerdown',unlock,true)
 on(window,'keydown',unlock,true)
 function fire(v,b){
  if(!ac&&navigator.userActivation?.hasBeenActive)unlock()
  if(!volume||!ac||ac.state!=='running')return
  const pan=ac.createStereoPanner()
  const lateral=(b.left+b.width*v.x/1920)/innerWidth-.5
  pan.pan.value=Math.max(-.82,Math.min(.82,lateral*1.45))
  pan.connect(bus)
  const pitch=v.pitch,kick=v.kick
  function layer(time,duration,gain,hz,finish){
   const env=ac.createGain()
   let source
   if(finish){
    source=ac.createOscillator()
    source.frequency.setValueAtTime(hz,time)
    source.frequency.exponentialRampToValueAtTime(finish,time+duration*.68)
    source.connect(env)
   }else{
    source=ac.createBufferSource();source.buffer=noise
    const filter=ac.createBiquadFilter()
    filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.66
    source.connect(filter).connect(env)
   }
   env.gain.setValueAtTime(.0001,time)
   env.gain.linearRampToValueAtTime(gain,time+.0016)
   env.gain.exponentialRampToValueAtTime(.0001,time+duration)
   env.connect(pan)
   if(finish)source.start(time)
   else source.start(time,.3*Math.random())
   source.stop(time+duration+.005)
  }
  const start=ac.currentTime+.006
  if(v.mechanical){
   const beats=v.mechanical==='reload'?[0,.12,.42,.55]:[0,.085]
   for(const [i,beat] of beats.entries()){
    layer(start+beat,.08,.25,i%2?3300:1050)
    layer(start+beat,.058,.085,i%2?520:240,100)
   }
   return
  }
  for(let i=0;i<v.count;i++){
   const time=start+i*v.gap,p=pitch*(.95+Math.random()*.1)
   layer(time,.072,1.05,3100*p)
   layer(time+.002,.24,.96*kick,640*p)
   layer(time+.003,.165,.46*kick,185*p,49*p)
   layer(time+.041,.06,.24,4600)
   layer(time+.075,.49,.25,950*p)
   layer(time+.146,.63,.18,430*p)
   const end=v.ends[i%v.ends.length]
   const hit=time+Math.min(.23,.075+Math.hypot(v.x-end.x,v.y-end.y)*.00032)
   layer(hit,.13,.34,end.damage===null?1700:470)
   if(end.damage===0)layer(hit,.22,.11,3200,1250)
   if(i%2===0){
    layer(time+.29,.073,.045,3260,3050)
    layer(time+.355,.045,.024,3750,3650)
   }
  }
 }
 return {fire,volume:()=>volume,set(value){
  volume=Number(value);localStorage.setItem(pref,String(volume));unlock()
  if(bus)bus.gain.setTargetAtTime(volume/100,ac.currentTime,.015)
 },close(){ac?.close().catch(()=>{})}}
}

function effects77(map,soldiers,sound){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=960;canvas.height=640;ctx.scale(0.5,0.5);canvas.className='fx77';map.append(canvas)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let heard90=0,frame=0,previous=-100,trees=[],ripples=[],smoke=[],volleys=[],seen=null
 const tau=Math.PI*2
 // Reuse feathered stamps so billowing smoke doesn't allocate gradients every frame.
 function stamp(color){
  const c=document.createElement('canvas'),p=c.getContext('2d')
  c.width=c.height=96
  const g=p.createRadialGradient(48,48,0,48,48,48)
  g.addColorStop(0,color);g.addColorStop(.45,color+'99');g.addColorStop(1,color+'00')
  p.fillStyle=g;p.fillRect(0,0,96,96)
  return c
 }
 const fog=stamp('#deded2'),shadow=stamp('#323832'),dust=stamp('#c4a275'),glow=stamp('#ff992d')
 function puff(sprite,x,y,r,alpha){
  ctx.globalAlpha=Math.max(0,Math.min(1,alpha))
  ctx.drawImage(sprite,x-r,y-r,r*2,r*2)
  ctx.globalAlpha=1
 }
 const atlas=document.createElement('canvas'),brush=atlas.getContext('2d')
 atlas.width=1280;atlas.height=1280
 const feather=brush.createRadialGradient(32,32,13,32,32,32)
 feather.addColorStop(0,'#fff');feather.addColorStop(1,'#fff0')
 function rebuild(){
  const source=map.querySelector('canvas:not(.fx77)')
  if(!source)return
  brush.clearRect(0,0,1280,1280)
  ripples=[]
  for(let i=1;i<=4600;i++){
   const x=i*113.75%1900+10,y=i*417.37%1250+15
   if([7,12].includes(map.sample76?.(x,y))&&[7,12].includes(map.sample76(x,y+9)))ripples.push([x,y])
  }
  const crowns=map.trees77||[]
  trees=crowns.filter((_,i)=>i%Math.max(1,Math.ceil(crowns.length/400))===0).map(([x,y,size],i)=>{
   const s=size*.89,u=i%20*64,v=Math.floor(i/20)*64
   brush.save();brush.translate(u,v)
   brush.drawImage(source,x-s/2,y-s/2,s,s,0,0,64,64)
   brush.globalCompositeOperation='destination-in';brush.fillStyle=feather;brush.fillRect(0,0,64,64);brush.restore()
   return {x,y,s,u,v}
  })
  smoke=(map.effects76||[]).filter(r=>r.tool===43).flatMap(r=>{
   const points=[]
   for(let i=0;i<r.p.length;i+=2){
    const x=r.p[i],y=r.p[i+1]
    const h=hex76(Math.round(x/40-Math.round(y/Math.sqrt(1200))/2),Math.round(y/Math.sqrt(1200)))
    if(map.smoke77?.(h))points.push([x,y,r.size*2])
   }
   return points
  }).slice(0,100)
  wake()
 }
 function wind(t){
  ctx.fillStyle='#cbefdf'
  for(const [x,y] of ripples){
   const f=(t*.5+x*.037+y*.019)%1
   ctx.globalAlpha=.46*Math.sin(f*Math.PI)**3
   ctx.fillRect(x+2*Math.cos(f*6),y+f*9,3+4*f,1.6)
  }
  ctx.globalAlpha=1
  for(const {x,y,s,u,v} of trees){
   const phase=t*2.8-x*.019+y*.009,gust=.5+.5*Math.sin(t*1.25-x*.009-y*.002)
   const lean=s*(.024+gust*.055)*(.58+Math.sin(phase)*.78+.22*Math.cos(phase*2.3+y))
   ctx.drawImage(atlas,u,v,64,64,x-s/2+lean,y-s/2-lean*.38+s*.02*Math.sin(phase+y),s,s)
   if(gust>.58&&v%256===0){
    const f=(t*.28+x*.003)%1
    ctx.fillStyle='#cfb568';ctx.globalAlpha=.75*Math.sin(f*Math.PI)
    ctx.fillRect(x+f*76,y-f*22+8*Math.sin(f*14+x),3,1.7);ctx.globalAlpha=1
   }
  }
  for(const [x,y,r] of smoke)for(let j=0;j<9;j++){
   const f=(t/6+j/9+x*.01)%1,a=Math.sin(f*Math.PI)
   const px=x+r*(f*1.5+.38*Math.sin(j*7+f*5)),py=y-r*(f*.76+.36*Math.cos(j*4+f*7))
   puff(shadow,px-6,py+10,r*(.8+f),.32*a)
   puff(fog,px,py,r*(.65+f),.6*a)
  }
 }
 function line(x,y,u,v,w,color){
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 }
 function trajectory89({x,y},end,i){
  const dx=end.x-x,dy=end.y-y
  if(end.damage!==null)return {dx,dy}
  // Pass to one side of the silhouette, then carry on to cover or open ground.
  const length=Math.hypot(dx,dy)||1
  const offset=(i%2?-1:1)*Math.min(length*.72,Math.max(22,end.radius*1.45)+i%3*5)
  const extend=1+Math.min(300,length*.6)/length
  const u=(dx-dy/length*offset)*extend,v=(dy+dx/length*offset)*extend
  const stop=map.clip87({x:x/19.2,y:y/12.8},u/19.2,v/12.8)
  return {dx:u*stop,dy:v*stop}
 }
 function fire(volley,now){
  // Start on the first painted frame, even after a slow scene refresh.
  if(volley.start==null){
   soldiers.volley(volley)
   volley.paths=Array.from({length:volley.count},(_,i)=>trajectory89(volley,volley.ends[i%volley.ends.length],i))
  }
  volley.start??=now-25
  const {x,y,ends,count,start}=volley
  const age=(now-start)/1000
  for(let i=0;i<count;i++){
   const t=age-i*volley.gap
   if(t<0||t>1.6)continue
   const end=ends[i%ends.length],{dx,dy}=volley.paths[i]
   const d=Math.hypot(dx,dy),flight=Math.min(.23,.075+d*.00032)
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx))
   const muzzle=Math.min(19,d*.24)
   if(t<.42){
    const f=t/.42
    const sx=muzzle*.52+f*24,sy=6+f*65-f*f*22
    ctx.save();ctx.translate(sx,sy);ctx.rotate(20*t+i)
    ctx.globalAlpha=1-f;ctx.fillStyle='#facc72';ctx.fillRect(-3,-1.5,6,3)
    ctx.fillStyle='#fff2bb';ctx.fillRect(-3,-1.5,2,3);ctx.restore()
   }
   if(t<.087){
    const power=volley.kick*(1-t/.087)
    ctx.globalCompositeOperation='lighter'
    puff(glow,muzzle,0,116*volley.kick,.34*power)
    for(let j=-1;j<=1;j++){
     const flare=(j===0?48:27)*power
     line(muzzle,0,muzzle+flare,j*flare*.56,4,'#ffab52')
    }
    ctx.globalCompositeOperation='lighter'
    puff(glow,muzzle,0,39,1-t*10)
    ctx.globalAlpha=1-t*10;ctx.fillStyle='#ffefb2'
    ctx.beginPath();ctx.moveTo(muzzle-7,0);ctx.lineTo(muzzle+7,-6);ctx.lineTo(muzzle+35-i%3*6,0);ctx.lineTo(muzzle+7,6);ctx.fill()
    line(muzzle+5,-13,muzzle+5,13,2,'#fff7ce')
   }
   if(t<flight){
    const head=muzzle+(d-muzzle)*t/flight,tail=Math.max(muzzle,head-d*.38)
    ctx.globalAlpha=1
    line(tail,0,head,0,7,'#ff8b3166');line(tail,0,head,0,2.6,'#fff5af')
   }
   ctx.restore()
   const f=t-flight
   if(f>=0){
    const px=x+dx,py=y+dy
    if(f<.4)for(let k=0;k<8;k++){
     const a=k*2.4+i,s=11+f*(45+k*9)
     ctx.globalAlpha=1-f/.4
     line(px+Math.cos(a)*s,py+Math.sin(a)*s+100*f*f,px+Math.cos(a)*(s+5),py+Math.sin(a)*(s+5)+100*f*f,2,end.damage===0?'#ffe699':'#604531')
    }
    puff(dust,px+f*20,py-f*13,14+f*26,.85-f*.62)
   }
  }
  const last=age-(count-1)*volley.gap
  for(let j=0;j<9;j++){
   const t=age-j*(.027+count*.009)
   if(t<0||t>3.1)continue
   const end=ends[j%ends.length],a=Math.atan2(end.y-y,end.x-x)
   const px=x+Math.cos(a)*(20+j*2)+t*32+Math.sin(j*4+t*3)*(5+t*5)
   const py=y+Math.sin(a)*(20+j*2)-t*17+Math.cos(j*3+t*4)*(6+t*4)
   const fade=(1-t/3.1)**2*(count===1 ? .31 : .55)
   puff(shadow,px-5,py+7,13+t*15,fade*.7)
   puff(fog,px,py,10+t*14,fade)
  }
  if(last>.24&&last<1.95)for(const end of ends){
   if(end.damage===undefined)continue
   const text=(end.pushed?'PUSH · ':'')+(end.damage===null?'MISS':end.damage===0?'BLOCKED':'−'+end.damage)
   ctx.save();ctx.translate(end.x,end.y-29-last*11)
   ctx.globalAlpha=Math.min(1,(1.95-last)*2)
   ctx.font='bold 17px monospace';ctx.textAlign='center';ctx.lineWidth=5
   ctx.strokeStyle='#191810';ctx.fillStyle=end.damage?'#ffb182':'#fff2d9'
   ctx.strokeText(text,0,0);ctx.fillText(text,0,0);ctx.restore()
  }
  return last<3.5
 }
 function yardLight(t){
  ctx.save()
  ctx.globalCompositeOperation='lighter'
  puff(glow,1068,706,93,.1+.04*Math.cos(5*t))
  puff(fog,1350,628,82,.09+.02*Math.sin(9*t))
  for(let i=0;i<56;i++){
   const f=(t*.13+i*.617)%1
   ctx.globalAlpha=.44*Math.sin(f*Math.PI)**2
   ctx.fillStyle=i%3?'#8a9baf':'#ffbe7a'
   ctx.fillRect((i*397)%1780+f*115,330+i*281%600-f*58+9*Math.sin(i+t*1.2),2,2)
  }
  ctx.globalAlpha=1
  if(map.beam84){
   const {x,y,angle}=map.beam84
   ctx.beginPath();ctx.moveTo(x,y)
   for(let i=-32;i<=32;i++){
    const a=angle+i*.01,dx=Math.cos(a),dy=Math.sin(a)
    const reach=60*1920/(map.width87||480)
    const d=reach*map.clip87({x:x/19.2,y:y/12.8},reach*dx/19.2,reach*dy/12.8,true)
    ctx.lineTo(x+d*dx,y+d*dy)
   }
   ctx.closePath();ctx.clip()
   const radius=60*1920/(map.width87||480),lamp=ctx.createRadialGradient(x,y,20,x,y,radius)
   lamp.addColorStop(0,'#fff7b014');lamp.addColorStop(.44,'#fff6c13d');lamp.addColorStop(1,'#fffcbb00')
   ctx.fillStyle=lamp;ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
  }
  ctx.restore()
 }
 function wake(){
  if(!frame&&!reduce.matches&&!document.hidden&&(map.yard84||trees.length||ripples.length||smoke.length||volleys.length))frame=requestAnimationFrame(render)
 }
 function render(now){
  frame=0
  if(now-previous<(volleys.length?15:map.beam84?32:70)){wake();return}
  previous=now;ctx.clearRect(0,0,1920,1280)
  if(map.getClientRects().length){
   if(map.yard84)yardLight(now/1000)
   wind(now/1000)
   volleys=volleys.filter(v=>fire(v,now))
  }
  wake()
 }
 function reset(){
  cancelAnimationFrame(frame);frame=0;volleys=[];ctx.clearRect(0,0,1920,1280);wake()
 }
 function sync(s){
  const events=(s.ops?.log||[]).filter(e=>e.event&&(e.shots||e.mechanical))
  if(seen&&!document.hidden){
   const token=id=>s.tokens.find(t=>t.id===id)
   for(const e of events.filter(e=>!seen.has(e.event)).reverse()){
    const a=token(e.ids[0])
    if(!a||e.rev90&&e.rev90<=heard90)continue
    if(e.mechanical){
     sound.fire({mechanical:e.mechanical,x:a.x*19.2},map.getBoundingClientRect())
     continue
    }
    const ends=[]
    for(const [id,damage] of e.impacts||[[e.ids[1],undefined]]){
     const b=token(id)
     if(b)ends.push({id,x:b.x*19.2,y:b.y*12.8,damage,radius:(b.size||2)*9.6,pushed:e.pushed})
    }
    if(ends.length){
     const [gap,kick,pitch]=({heavy:[.094,1.24,.78],compact:[.072,.76,1.25],pistol:[.15,.68,1.54],rifle:[.112,1,1]})[e.profile90]||[.112,1,1]
     const v={id:a.id,x:a.x*19.2,y:a.y*12.8,ends,count:Math.min(12,e.shots),gap,kick,pitch}
     sound.fire(v,map.getBoundingClientRect())
     if(!reduce.matches)volleys.push(v)
    }
   }
   volleys=volleys.slice(-8);wake()
  }
  if(!s.ops){heard90=0;seen=null;volleys=[];return}
  heard90=Math.max(heard90,s.ops.rev90||0)
  seen=new Set([...(seen||[]),...events.map(e=>e.event)].slice(-64))
 }
 map.addEventListener('terrain76',rebuild)
 reduce.addEventListener('change',reset)
 document.addEventListener('visibilitychange',reset)
 rebuild()
 return {sync,stop(){
  cancelAnimationFrame(frame);map.removeEventListener('terrain76',rebuild)
  reduce.removeEventListener('change',reset);document.removeEventListener('visibilitychange',reset);canvas.remove()
 }}
}
window.yardDrill84=()=>{
 const recipe={tool:28,seed:-8401,p:[0,0,0,0,0,0],angle:0,size:1}
 const positions=window.drill78().positions.map((p,i)=>{
  const row=4+2*(i%3),col=i<3?5:11,h=hex76(col-row/2,row)
  return {...p,x:h.x/1.6,y:h.y*1.5/1.6,size:3.25}
 })
 return {name:'Blackwater Yard · Night shift',recipe,positions,live:true,yard:true}
}
window.drill78=()=>{
 const p=[['Mara · Scout','scout',19,16],['Ivo · Gunner','gunner',18,18],['Nell · Rifle','rifle',19,20],['Orsa · Rifle','rifle',27,16],['Bran · Gunner','gunner',28,18],['Tavi · Recruit','recruit',27,20]]
 const recipe={tool:28,seed:394266,p:[52,2,30,2,1,88],angle:0,size:1}
 const rows=[recipe]
 const positions=p.map(([name,profile78,col,row],i)=>{
  const h=hex76(col-row/2,row)
  return {id:crypto.randomUUID(),hero:'',kind:i<3?'Ally':'Enemy',profile78,name,art:'/assets/'+(i<3?'west':'east')+'79.svg',combat:'',x:h.x/4.8,y:h.y/3.2,size:2.15}
 })
 function paint(tool,size,...p){rows.push({tool,size,seed:78,angle:0,p:p.map(Math.round)})}
 paint(29,60,670,622,1180,622)
 paint(6,5,606,439,700,620,924,640,1170,622,1260,421)
 for(const t of positions){
  const x=t.x*19.2,y=t.y*12.8
  paint(26,9,x,y)
  paint(40,10,x,y)
 }
 paint(20,12,900,570);paint(20,9,1020,665)
 paint(24,11,844,682);paint(21,9,990,534)
 return {name:'Kestrel Road · Practice',recipe,rows,positions,live:true}
}

window.mount77=({map,hud,frame,on,scene,terrain,snap,width,height,gm,choose})=>{
 const box=document.createElement('div')
 box.className='battle77'
 hud.append(box)
 let focus='',autoEnd=localStorage.getItem('bm.autoEnd')==='1',plan
 const odds=d=>Math.round(100*(1-d.reduce((p,n)=>p*5/n,1)))+'%'
 const valid=p=>p&&!p.blocked&&p.band>=0
 function aimLine(a,t,p){
  if(!a||!t||moving||fold||!p||!p.dist)return
  const line=document.createElement('div')
  line.className='line81'+(valid(p)?'':' blocked')
  const dx=t.x-a.x,dy=(t.y-a.y)*height/width
  Object.assign(line.style,{left:a.x+'%',top:a.y+'%',width:Math.hypot(dx,dy)+'%',transform:'rotate('+Math.atan2(dy,dx)+'rad)'})
  const label=document.createElement('em')
  label.textContent=p.dist*10+' m'
  Object.assign(label.style,{left:(a.x+t.x)/2+'%',top:(a.y+t.y)/2+'%'})
  marks.prepend(line,label)
 }
 function centre(){
  const el=frame.querySelector('.piece.active80')
  if(!el||!frame.bmNavigate)return
  const r=el.getBoundingClientRect(),b=box.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
  if(x<b.right+40||x>innerWidth-160||y<95||y>innerHeight-75)
   frame.bmNavigate((innerWidth+b.right)*.45-x,innerHeight*.48-y)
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
 function inspect(e){
  const el=e.target.closest('.piece')
  if(!el||!frame.contains(el)||moving||map.matches('.painting74,.measure73'))return
  if(!scene.ops&&e.type==='pointerdown'&&e.button===0)return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.type==='pointerdown'||e.type==='dblclick')return
  const t=scene.tokens.find(x=>x.id===(el.dataset.piece||el.dataset.id))
  if(!t)return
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
 
 let pending=false,moving=false,fold=false,face=0,target='',alert='',last=''
 let dice=0,split=false,secondary='',profile='rifle',side='Enemy',actor=''
 const planner=hud.querySelector("[data-mode=move]");if(planner)planner.textContent="Plan route"
 const marks=document.createElement('div')
 marks.className='marks78';map.append(marks)
 function hex(t){
  const y=t.y*height/100,row=Math.round(y/Math.sqrt(75))
  return hex76(Math.round(t.x*width/1000-row/2),row)
 }
 function at(h,t){return !distance76(h,hex(t))}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const refresh=()=>frame.dispatchEvent(new Event('combatResolved',{bubbles:true}))
 const button=(cmd,label,disabled=false)=>'<button type="button" data-cmd="'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
 const effects=effects77(map)
 const poll=setInterval(()=>{
  if(scene.ops&&gm&&!document.hidden&&!pending)refresh()
 },1800)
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
  if(c&&actor!==u.id){actor=u.id;target="";dice=0;secondary='';split=false}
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
     marker(t.x,t.y,(v.suppressed?'↓ SUPPRESSED · ':v.down?'× DOWN · ':'')+v.name.split(' · ')[0],v.suppressed?'suppressed':v.id===u.id?'current':'')
     if(!v.watch||!v.slow||c.pending||c.shot||c.duel)continue
     marker(v.watch.x*100/width,v.watch.y*100/height,'◎','watch')
     const targets=scene.tokens.filter(o=>o.kind!==t.kind&&at(v.watch,o)&&c.units.some(z=>z.id===o.id&&!z.down))
     html+='<div class="reaction78"><small>'+esc(v.name)+' · Watching</small>'+targets.map(o=>button('react:'+v.id+':'+o.id,'Fire → '+esc(o.name))).join('')+'</div>'
    }
    if(moving===true&&a){
     const from=hex(a)
     for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
      const dest=hex76(from.col+i,from.row+j)
      if(!distance76(from,dest)||distance76(from,dest)>2||dest.x<0||dest.y<0||dest.x>width||dest.y>height)continue
      const check=evaluate76(trace76(from,dest,false).map(terrain),{prone:u.prone})
      if(check.at>=0||check.costs.at(-1)>(u.prone?1:2))continue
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
     html+='<div>'+button('fast',u.fast?'Fast •':'Fast spent',!u.fast)+button('slow',u.slow?'Slow •':'Slow spent',!u.slow)+'<small>Damage '+u.damage+'/'+u.cap+'</small></div>'
     html+='<div>'+button('move',moving?'Cancel move':u.prone?'Crawl':'Run',!can)+button('prone',u.prone?'Stand':'Go prone',u.prone&&!can)
     html+='<select aria-label="Cover direction">'+['East','SE','SW','West','NW','NE'].map((d,i)=>'<option '+(i===face?'selected':'')+'>'+d+'</option>').join('')+'</select>'+button('partial','Partial',!can||u.prone)+button(u.cover===1?'duck':'full','Full',u.prone||!can&&u.cover!==1)+'</div>'
     if(u.watch)html+='<small>Overwatch set · End turn to keep watch</small>';if(moving==='watch')html+='<small>Pick a visible hex · Fast action · Keep slow for fire</small>';else if(moving)html+='<small>Click a destination · '+(u.prone?'1 hex':'up to 2 hexes')+' · 1 fast</small>'
     if(u.cover)html+='<small>'+['','Partial','Full'][u.cover]+' cover · '+['East','SE','SW','West','NW','NE'][u.face]+'</small>'
     const byId=id=>c.plans?.find(p=>p.id===id)
     const rank=t=>{const p=byId(t.id);return (valid(p)?0:1000)+(p?.dist??999)}
     const targets=scene.tokens.filter(t=>t.kind!==a.kind&&c.units.some(v=>v.id===t.id&&!v.down)).sort((x,y)=>rank(x)-rank(y))
     if(!targets.some(t=>t.id===target))target=targets[0]?.id||''
     plan=byId(target)
     aimLine(a,targets.find(t=>t.id===target),plan)
     const ready=(!plan||valid(plan))&&!u.jam&&u.rel!==0&&u.slow&&u.ammo&&target&&u.cover!==2
     html+='<small>'+esc(u.weapon||'No ranged weapon')+(u.weapon?' · '+u.ammo+' loaded · REL '+(u.rel??4)+' · short '+u.range*10+' m':'')+'</small>'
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
    if(mine&&!c.pending&&!c.shot&&!c.duel&&!u.slow)html+='<small>'+(u.fast?'Fast action remaining':'Actions spent · End turn')+'</small>'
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
  const caption=document.createElement('div')
  caption.className='title80'
  caption.textContent=c?'Combat  /  '+(mine?'Your turn':'On watch'):(scene.drill78?'Kestrel Road  /  Practice':'Combat setup')
  box.prepend(caption)
  if(!c&&gm){
   box.querySelector('small')?.remove()
   const start=box.querySelector('[data-cmd=start]')
   start.textContent=scene.drill78?'Start practice combat':'Start combat'
   caption.after(start)
   start.insertAdjacentHTML('afterend','<small>'+(scene.drill78?'Play both squads solo or at an open table. ':'')+'Initiative decides who acts first.</small>')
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
   el.classList.toggle('target80',!!c&&target===id&&mine)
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
  box.inert=pending
 }
 async function act(cmd,extra={}){
  if(pending)return
  pending=true;alert='';moving=false;draw()
  try{
   const response=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'battle',cmd,autoEnd,preview:true,scene:scene.id,seq:scene.ops?.seq,target,face,dice,split,secondary:split&&dice?secondary:"",...extra})})
   const data=await response.json()
   if(!response.ok)alert=data.error||'Action unavailable'
   refresh()
  }catch{alert='Connection lost. Check the turn before retrying.'}
  finally{pending=false;draw()}
 }
 box.onchange=e=>{
  const el=e.target
  switch(el.ariaLabel){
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
  if(cmd==='watch'){choose('');moving=moving==='watch'?false:'watch';return draw()}
  if(cmd==='enemy'){const r=map.getBoundingClientRect();return window.addEnemy77({clientX:r.left+r.width*(side==="Enemy"?.58:.42),clientY:r.top+r.height*(.5+scene.tokens.length%4*.035)},profile,side)}
  if(cmd==='stop'&&e.target.dataset.confirm!=='yes'){
   const btn=e.target;btn.textContent='Confirm end';btn.dataset.confirm='yes'
   setTimeout(()=>{btn.textContent='End combat';delete btn.dataset.confirm},3500);return
  }
  if(cmd==='fold'){fold=!fold;moving=false;return draw()}
  if(cmd==='move'){choose('');moving=moving===true?false:true;return draw()}
  if(cmd==='start'){document.querySelector('#personnel69:popover-open')?.hidePopover();return act(cmd,{grid:grid(),terrain:JSON.stringify(scene.terrain||[])})}
  act(cmd)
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
 const pieces79=new MutationObserver(align)
 pieces79.observe(frame,{childList:true})
 function sync(next){
  scene=next;align();effects.sync(next)
  const key=JSON.stringify([next.ops?.seq,next.tokens.map(t=>[t.id,t.own])])
  if(last===key)return
  const changed=actor!==next.ops?.units[next.ops.index]?.id;last=key;popup.hidden=true;moving=false;alert='';focus='';draw();box.scrollTop=0;if(changed&&next.ops)requestAnimationFrame(centre)
 }
 sync(scene)
 return {sync,destroy(){for(const el of frame.querySelectorAll(".active80,.target80"))el.classList.remove("active80","target80");resize79.disconnect();pieces79.disconnect();effects.stop();clearInterval(poll);frame.classList.remove('fighting77')}}
}
function effects77(map){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=1920;canvas.height=1280;canvas.className='fx77';map.append(canvas)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0,previous=-1,lastEvent,shot=null,trees=[],smoke=[],paint
 function rebuild(){
  const source=map.querySelector('canvas:not(.fx77)')
  if(!source)return
  trees=(map.trees77||[]).filter((_,i)=>i%Math.max(1,Math.ceil(map.trees77.length/160))===0)
  smoke=(map.effects76||[]).filter(r=>r.tool===43).flatMap(r=>{
   const points=[]
   for(let i=0;i<r.p.length;i+=2){
    const x=r.p[i],y=r.p[i+1]
    const h=hex76(Math.round(x/40-Math.round(y/Math.sqrt(1200))/2),Math.round(y/Math.sqrt(1200)))
    if(map.smoke77?.(h))points.push([x,y,r.size*2])
   }
   return points
  }).slice(0,100)
  paint=source;wake()
 }
 function wake(){if(!frame&&!reduce.matches)frame=requestAnimationFrame(render)}
 function haze(x,y,r,alpha,color){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'rgba('+color+','+alpha+')');g.addColorStop(1,'rgba('+color+',0)')
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function render(now){
  frame=0
  if(reduce.matches){ctx.clearRect(0,0,1920,1280);return}
  if(now-previous<(shot?16:85)){wake();return}
  previous=now;ctx.clearRect(0,0,1920,1280)
  if(map.getClientRects().length){
   ctx.globalAlpha=.74
   for(const [x,y,size] of trees){
    const s=size*.68,bend=Math.sin(now*.0024-x*.015+y*.006)*s*.045
    ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.arc(0,0,s*.46,0,Math.PI*2);ctx.clip()
    ctx.rotate(bend*.016);ctx.drawImage(paint,x-s/2,y-s/2,s,s,-s/2+bend,-s/2+bend*.24,s,s);ctx.restore()
   }
   ctx.globalAlpha=1
   for(const [x,y,r] of smoke)for(let j=0;j<4;j++){
    const t=(now/5400+j/4+x*.01)%1
    haze(x+t*r,y-t*r*.42+Math.sin(t*8)*6,r*(.8+t),Math.sin(t*Math.PI)*.65,'198,201,188')
   }
  }
  if(shot){
   const {x,y,dx,dy,start,shots}=shot,age=(now-start)/1000,t=age-Math.min(shots-1,Math.floor(age/.105))*.105
   if(t<.18){
    const a=Math.min(1,t*8)
    ctx.strokeStyle='#ffcf80';ctx.lineWidth=2.3;ctx.beginPath()
    ctx.moveTo(x+dx*Math.max(0,a-.3),y+dy*Math.max(0,a-.3));ctx.lineTo(x+dx*a,y+dy*a);ctx.stroke()
    ctx.globalCompositeOperation='lighter';haze(x,y,34,1-t*5,'255,159,39');haze(x,y,13,1,'255,236,166');ctx.globalCompositeOperation='source-over'
   }
   if(t>.1)haze(x+dx+t*9,y+dy-t*6,8+t*21,Math.max(0,.72-t*.55),'178,151,108')
   haze(x+t*16,y-t*14,7+18*t,Math.max(0,.8-t*.45),'215,213,198')
   if(t>1.9)shot=null
  }
  if(trees.length||smoke.length||shot)wake()
 }
 map.addEventListener('terrain76',rebuild);rebuild()
 function sync(s){
  const event=s.ops?.log.find(e=>e.shots&&e.ids.length>=2)
  if(lastEvent!==undefined&&event?.event&&lastEvent!==event.event&&event.ids.length===2&&!reduce.matches){
   const [a,b]=event.ids.map(id=>s.tokens.find(t=>t.id===id))
   if(a&&b){shot={x:a.x*19.2,y:a.y*12.8,dx:(b.x-a.x)*19.2,dy:(b.y-a.y)*12.8,shots:Math.min(6,event.shots||1),start:performance.now()};wake()}
  }
  lastEvent=event?.event||null
 }
 return {sync,stop(){cancelAnimationFrame(frame);map.removeEventListener('terrain76',rebuild);canvas.remove()}}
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

// Top-down rig. Coordinates are local to the hips, with the barrel along +X.
let serial83=0
function soldier83(enemy,weapon){
 const id='kit83_'+(++serial83), team=enemy?'#ff936e':'#78d6ff'
 const gunner=/gunner|machine|lmg/i.test(weapon),short=/scout|smg|carbine|recruit|pistol/i.test(weapon)
 const tip=gunner?85:short?58:73
 const coat=enemy?['#b19b7e','#755744','#382d28']:['#ada987','#626947','#303728']
 const grad=(key,colors)=>'<linearGradient id="'+id+key+'" x2=".15" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const fill=k=>'url(#'+id+k+')'
 const path=(d,c,w=1.6)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+w+'"/>'
 const steel=fill('metal'),cloth=fill('cloth'),strap=fill('belt')
 const boot=side=>`<g transform="scale(1 ${side})"><g class="stride83">
 ${path('M-6 3L-19 6 -30 14 -29 24 -15 23 5 16Z',cloth)}
 ${path('M-23 13L-34 16Q-44 20 -39 26L-23 24 -19 18Z',steel)}
 ${path('M-31 15L-29 24M-35 17L-33 25','none',1)}
 </g></g>`
 const arm=side=>`<g transform="scale(1 ${side})">
 ${path('M-17 18Q-17 36 -3 39L17 34 15 19 2 16Z',cloth)}
 ${path('M-12 30L-2 34 1 21 -9 19Z',team)}
 ${path('M-3 18L3 39 10 36 6 17Z',strap)}
 ${path(side===1?'M10 20L23 2 33 9 21 31 12 34Z':'M9 19L39 -6 47 5 20 34 11 34Z',cloth)}
 ${path(side===1?'M18 10L25 0 35 3 31 14 24 17Z':'M32 2L39 -12 49 -10 48 3 39 9Z',strap)}
 </g>`
 return `<svg class="rig83" aria-hidden="true" viewBox="-50 -50 100 100" stroke="#161815" stroke-linejoin="round" stroke-linecap="round">
 <defs>${grad('cloth',coat)+grad('metal',['#9c9e95','#484947','#141613','#30322f'])+grad('belt',['#988464','#584932','#32291e'])}
 <radialGradient id="${id}helm" cx=".34" cy=".26" r=".8"><stop stop-color="#d3c9a4"/><stop offset=".36" stop-color="${coat[0]}"/><stop offset=".78" stop-color="${coat[1]}"/><stop offset="1" stop-color="#25251e"/></radialGradient></defs>
 <path class="bracket83" fill="none" stroke-width="4" d="M-55 -34V-55H-34 M34 -55H55V-34 M55 34V55H34 M-34 55H-55V34"/>
 <g class="legs83">${boot(1)+boot(-1)}</g>
 <g class="turn83"><g class="chest83">
 ${path('M-21 -23L5 -28 16 -12 15 16 4 27 -21 21Z',cloth)}
 ${path('M-19 -21L-28 -18 -31 14 -24 22 -14 21 -10 -20Z',strap)}
 ${path('M-28 -12L-13 -12M-29 11L-14 11M-25 -16L-26 14','none',2)}
 ${gunner?path('M-32 -14L-27 -13 -28 15 -34 14Z',cloth):''}
 <g class="hands83">${arm(-1)+arm(1)}
 <g class="barrel83">
 ${path('M-3 13L17 6 31 6 31 14 12 14 -2 21Z',strap)}
 ${path('M31 8H'+tip+'V11H31Z',steel)}
 ${path('M17 4H40V15H17Z',steel)}
 ${path('M37 6H53V13H37Z',gunner?steel:strap)}
 ${path('M22 3H34V8H22ZM'+(tip-6)+' 6h8v7h-8Z',steel)}
 ${path('M39 7V12M43 7V12M47 7V12M51 7V12','none',1)}
 ${gunner?path('M30 13H43V25H30ZM67 11L58 18M67 8L58 1',cloth):''}
 </g></g>
 <g class="head83">
 ${path('M8 -11L21 -10 25 -2 21 10 8 11Z','#a67a52')}
 <ellipse rx="18" ry="19" fill="${fill('helm')}" stroke-width="2.4"/>
 ${path('M10 -16Q18 0 10 16L15 14Q21 0 15 -14Z',steel)}
 ${path('M-10 -15Q-16 0 -10 15M-13 -8L-5 -11M-13 8L-5 11','none',1)}
 ${path('M-6 -21H5V-16H-6ZM-6 16H5V21H-6Z',steel)}
 ${path('M-8 -6L-1 -6 -1 6 -8 6Z',team,1)}
 ${short?path('M-16 -9Q-9 -12 -7 1L-13 11 -18 6Z',cloth):''}
 ${gunner?path('M-13 -14L-5 -18 -4 18 -13 15Z',strap):''}
 </g></g></g></svg>`
}
function infantry83(frame,map,on,width,height){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const sight=document.createElement('div')
 sight.className='sight83';sight.hidden=true;map.append(sight)
 let scene,active,selected,allow,preview=false
 const rigs=new Map()
 const bearing=(a,b)=>Math.atan2((b.y-a.y)*height,(b.x-a.x)*width)*180/Math.PI
 function rotate(r,d,legs=false){
  const k=legs?'course':'bearing'
  r[k]+=((d-r[k])%360+540)%360-180
  r.svg.style.setProperty('--'+k,r[k]+'deg')
 }
 function animate(el,frames,ms,count=1){
  if(!reduce.matches)el.animate(frames,{duration:ms,iterations:count,easing:'ease-in-out'})
 }
 function pose(r){
  const {u,p}=r
  if(u.down)return
  const enemy=p.id===active?.id&&scene.tokens.find(t=>t.id===selected)
  const watch=u.watch&&{x:u.watch.x*100/width,y:u.watch.y*100/height}
  const d=watch?bearing(p,watch):enemy?bearing(p,enemy):u.cover?u.face*60:r.rest
  rotate(r,d)
  if(!r.walk?.playState||r.walk.playState==='finished')rotate(r,d,true)
 }
 function cancel(){
  if(preview&&active&&rigs.has(active.id))pose(rigs.get(active.id))
  sight.hidden=true;preview=false
 }
 function track(e){
  const r=rigs.get(active?.id)
  if(!allow||!r||!frame.contains(e.target)||map.matches('.painting74,.measure73')||e.buttons)return cancel()
  const node=e.target.closest('.piece'),other=rigs.get(node?.dataset.piece||node?.dataset.id)
  if(!e.shiftKey&&!map.classList.contains('moving77')&&(!other||other.p.kind===r.p.kind))return cancel()
  const b=map.getBoundingClientRect(),a=r.p
  const dx=e.clientX-b.left-b.width*a.x/100,dy=e.clientY-b.top-b.height*a.y/100
  const d=Math.atan2(dy,dx)*180/Math.PI
  preview=true
  if(map.classList.contains('moving77')&&selected&&!r.u.prone){
   sight.hidden=true;rotate(r,d,true);return
  }
  rotate(r,d)
  if(r.u.prone)rotate(r,d,true)
  sight.hidden=false
  Object.assign(sight.style,{left:a.x+'%',top:a.y+'%',width:Math.hypot(dx,dy)*100/b.width+'%',transform:'rotate('+d+'deg)'})
 }
 on(window,'pointermove',track,true)
 on(window,'keyup',e=>{if(e.key==='Shift')cancel()})
 on(window,'blur',cancel)
 function clear(r){
  r.walk?.cancel();r.svg.remove();r.el.classList.remove('troop83')
 }
 function sync(s,who,target,can){
  cancel();scene=s;active=who;selected=target;allow=can
  const used=new Set()
  if(s.ops)for(const el of frame.querySelectorAll(':scope > .piece')){
   const id=el.dataset.piece||el.dataset.id,p=s.tokens.find(t=>t.id===id),u=s.ops.units.find(t=>t.id===id)
   if(!p||!u)continue
   used.add(id)
   let r=rigs.get(id)
   if(!r||r.el!==el||!r.svg.isConnected){
    const prev=r?.p
    if(r)clear(r)
    const enemy=p.kind==='Enemy',rest=r?.rest??(enemy?180:0)
    el.insertAdjacentHTML('beforeend',soldier83(enemy,u.weapon||p.profile78||p.name))
    r={el,svg:el.querySelector('.rig83'),p:prev||p,rest,course:rest,bearing:rest}
    rigs.set(id,r)
   }
   el.classList.add('troop83')
   const before=r.p,svg=r.svg
   if(u.ammo>r.u?.ammo&&!u.down){
    animate(svg.querySelector('.hands83'),[{rotate:'0deg'},{rotate:'38deg',translate:'-6px 0px',offset:.28},{rotate:'34deg',translate:'-6px 0px',offset:.74},{rotate:'0deg'}],860)
    animate(svg.querySelector('.barrel83'),[{translate:'0px 0px'},{translate:'-10px 0px'},{translate:'0px 0px'}],740)
   }
   r.p={x:p.x,y:p.y,id,kind:p.kind};r.u=u
   svg.classList.toggle('down83',!!u.down);svg.classList.toggle('low83',!!u.prone)
   svg.classList.toggle('cover83',!!u.cover&&!u.prone)
   const dx=(before.x-p.x)*map.offsetWidth/100,dy=(before.y-p.y)*map.offsetHeight/100
   if(Math.hypot(dx,dy)>.1&&!reduce.matches&&!u.down){
    const ms=u.prone?880:Math.hypot(dx,dy)>map.offsetWidth*15/width?680:440
    r.rest=bearing(before,p);rotate(r,r.rest,true)
    r.walk?.cancel()
    r.walk=el.animate([{translate:dx+'px '+dy+'px'},{translate:'0px 0px'}],{duration:ms,easing:'cubic-bezier(.28,.1,.62,1)'})
    r.walk.onfinish=()=>{if(rigs.get(id)===r)pose(r)}
    const steps=u.prone?2:ms>500?3:2
    svg.querySelectorAll('.stride83').forEach((foot,i)=>{
     const n=i?-1:1,b=u.prone?-17:0
     animate(foot,[0,1,0,-1,0].map(v=>({transform:'translateX('+(b+n*v*(u.prone?7:17))+'px)'})),ms/steps,steps)
    })
    animate(svg.querySelector('.chest83'),[{rotate:'0deg'},{rotate:'7deg'},{rotate:'-6deg'},{rotate:'0deg'}],ms/steps,steps)
   }
   pose(r)
   if(u.prone&&r.walk?.playState==='running')rotate(r,r.rest)
  }
  for(const [id,r] of rigs)if(!used.has(id)){clear(r);rigs.delete(id)}
 }
 function volley(v){
  const r=rigs.get(v.id)
  if(!r)return
  const to=v.ends[0]
  r.rest=Math.atan2(to.y-v.y,to.x-v.x)*180/Math.PI
  rotate(r,r.rest)
  animate(r.svg.querySelector('.hands83'),[{translate:'-8px 0px',rotate:'-5deg'},{translate:'0px 0px',rotate:'0deg'}],99,v.count)
  animate(r.svg.querySelector('.chest83'),[{translate:'-4px 0px'},{translate:'0px 0px'}],99,v.count)
  for(const end of v.ends){
   const hit=rigs.get(end.id)
   if(hit&&end.damage)animate(hit.svg,[{translate:'0px 0px'},{translate:Math.cos(r.rest*Math.PI/180)*4+'px '+Math.sin(r.rest*Math.PI/180)*4+'px'},{translate:'0px 0px'}],275)
  }
 }
 return {sync,volley,stop(){for(const r of rigs.values())clear(r);sight.remove()}}
}

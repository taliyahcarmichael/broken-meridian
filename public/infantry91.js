// Each glyph is a single pigment in the sprite. Keep moving layers independent.
function soldier83(enemy,weapon,nat=false){
 const palette={k:'#090c16',s:'#191c29',a:'#303445',m:'#585b65',h:'#a3afb0',l:'#ecdfa6',t:'#be7950',b:'#77543e',r:'#503837',c:enemy?'#ff7354':'#51d3fe',d:enemy?'#48292e':'#273737',u:enemy?'#815049':'#4f6252',v:enemy?'#b37d64':'#8e9872',w:enemy?'#dfa780':'#c0c99f'}
 if(nat)Object.assign(palette,{v:"#dbbe8e",u:"#9b7751",w:"#ffebbd",d:"#644936",c:"#c39749"})
 function pix(x,y,lines){
  const paths={}
  lines.split('/').forEach((row,j)=>[...row].forEach((k,i)=>{
   if(palette[k])paths[k]=(paths[k]||'')+'M'+(x+i)+' '+(y+j)+'h1v1h-1z'
  }))
  return Object.entries(paths).map(([k,d])=>'<path fill="'+palette[k]+'" d="'+d+'"/>').join('')
 }
 const gun=/machine|gunner|lmg/i.test(weapon),short=/scout|smg|carbine|pistol|recruit/i.test(weapon)
 const boot=pix(-13,1,'......kkkkkkk/...kkkduvuudk/..ksamsduvudk/.ksamasdduuk/ksamsksdddk/ksasakkkkk/.kkkk')
 return `<svg class="rig83" aria-hidden="true" shape-rendering="crispEdges" viewBox="-16 -16 32 32">
 <path class="bracket83" fill="none" stroke-width="1" d="M-17 -12V-17H-12 M12 -17H17V-12 M17 12V17H12 M-12 17H-17V12"/>
 <g class="legs83"><g class="stride83">${boot}</g><g transform="scale(1 -1)"><g class="stride83">${boot}</g></g></g>
 <g class="turn83"><g class="chest83">
 ${pix(-11,-8,'...kkkkkkkkkkk/..kbbhtbuvuvvdk/.kvubrbksuuuudk/ksvudrrksddusdk/ksuudkkkdkddssk/kbbbkrsksdudssk/kruudvbksdudssk/kruudubksdudssk/kruudubksdudssk/krrudubksdudssk/kbbbkrsksdudssk/ksuudkkkdkddssk/ksuudrrksddusdk/.kuubrbksuuuudk/..kbbbtbuvuvvdk/...kkkkkkkkkkk')}
 <g class="hands83">
 ${pix(-5,-11,'..kkkkkkk/.kuvwwvuvkk/kudvuvvuuuvkk/kccduuudduuuvkk/kccdussskkduuvkk/ksuddkkk..kduuvkk/.kkkk......kduuvk/............kdbttk/.............ksbtk/..............kkk')}
 ${pix(-5,3,'............kkkk/.kkkkk.....kbtuk/kuuddukkkkkbsdk/kccduuuvvuuudk/kccduvuuuuddk/kuduvuuuddkk/.kduudddkk/..kkkkkk')}
 <g class="barrel83">
 ${pix(0,0,'.......kkkkk/......kammmak/..kkkkkkkkkkkkkkkk/krrbbtksamhammsbrrk/krrbbbskaaaaasbttbk/kssrrrkkssksksrrrbk/kkkkkk..kkkakk.kkk/..........ksak/...........kk')}
 ${pix(17,2,gun?'kkkkkkkkkkk/mahhmmaahmk/sssssssskak/........kkk':short?'kkkk/mmak/sssk':'kkkkkkkk/mahmmhmk/sssssak/.....kk')}
 ${gun?pix(10,6,'kkkkkk/kbttbk/kbrbbk/kbrbbk/kkkkkk'):''}
 </g></g>
 <g class="head83">${nat?(()=>{Object.assign(palette,{"k":"#24191d","z":"#522129","r":"#9e3430","o":"#d05b39","h":"#ffa962","b":"#583822","g":"#d6a04c","q":"#b5d8a3","w":"#32524a"});return '<g transform="rotate(90)">'+pix(-8,-8,"..kkk......kkk../.kzrrkk..kkrrzk./.kzorrrrrrrrozk./..krooohhooork../..kzroooooorzk../..kzrrroorrrzk../..kbbgbbbgbbbk../..kbgqgbbgqgbk../..kbgwgbbgwgbk../..kbbbbbbbbbbk../..kroorrrroork../..kooohroohook../..kzrooorrorzk../..kzzrrrrrrzzk../.kzkkzzzzzzkkzk./..k..kkkkkk..k..")+'</g>'})():pix(-6,-6,'....kkkkkk/...kvwwvvvkk/..kvwwvvuvudk/.kavvvudvvvdk/ksmuuvuuuudsmk/ksavvududdkshtk/ksauuuudddkshtk/ksamudddudksbk/.ksuddududskk/..kduudddsk/...ksddssk/....kkkkk')}
 ${short&&!nat?pix(-5,-5,'..kk/kudd/kduc/kdsu'):''}</g></g></g></svg>`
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
  map.beam84=null;sight.hidden=true;preview=false
 }
 let cursor=null,aimFrame=0,offset=null,settle90=false
 const requestAim=()=>{if(!aimFrame&&(cursor||settle90))aimFrame=requestAnimationFrame(track)}
 // Camera target is measured from the viewport centre, never from the moving
 // character's screen position. This keeps the pointer from chasing itself.
 const area=frame.parentElement
 const follow=document.createElement('button')
 follow.textContent='Follow';follow.title='Follow soldier and look toward cursor · Right-drag to detach'
 follow.setAttribute('aria-pressed',String(!reduce.matches))
 area.querySelector('.fieldBtns73')?.append(follow)
 let lastTick=0
 follow.onclick=()=>{
  follow.setAttribute('aria-pressed',String(follow.ariaPressed!=='true'))
  if(follow.ariaPressed==='true')requestAim()
 }
 on(area,'pointerdown',e=>{if(e.button===2&&!e.target.closest('.piece,.field73'))follow.setAttribute('aria-pressed','false')},true)
 function followCamera(b,a,now){
  if(!frame.bmNavigate||follow.ariaPressed!=='true'||document.hidden)return
  const view=area.getBoundingClientRect(),cx=view.left+view.width*.5,cy=view.top+view.height*.5
  const x=cursor?cursor.x-cx:0,y=cursor?cursor.y-cy:0,length=Math.hypot(x,y)
  const reach=Math.min(30*b.width/width,view.width*.23,view.height*.28)
  const f=length?Math.min(reach,Math.max(0,length-22)*.48)/length:0
  const dx=cx-x*f-b.left-a.x*b.width/100,dy=cy-y*f-b.top-a.y*b.height/100
  const dt=Math.min(44,Math.max(1,now-lastTick));lastTick=now
  if(Math.hypot(dx,dy)<.65){settle90=false;return}
  const k=reduce.matches?1:Math.min(1-Math.exp(-dt/112),Math.min(54,dt*2.4)/Math.hypot(dx,dy))
  frame.bmNavigate(dx*k,dy*k)
  const next=map.getBoundingClientRect()
  if(next.left!==b.left||next.top!==b.top)requestAim();else settle90=false
 }
 // Returns a fraction along the segment in map space. Check thin GM walls
 // exactly, then sample the painted collision mask in its native pixels.
 function clip(a,x,y,fog=false,walk=false){
  let limit=1
  if(scene.sight?.enabled)for(const [l,t,r,b] of scene.sight.walls||[]){
   const u=r-l,v=b-t,det=x*v-y*u
   if(Math.abs(det)<1e-9)continue
   const hit=((l-a.x)*v-(t-a.y)*u)/det,across=((l-a.x)*y-(t-a.y)*x)/det
   if(hit>0&&across>=0&&across<=1)limit=Math.min(limit,hit)
  }
  const n=Math.ceil(Math.hypot(x*19.2,y*12.8))
  for(let i=1;i<n*limit;i++){
   const f=i/n,u=a.x+x*f,v=a.y+y*f
   if(u<0||v<0||u>100||v>100)return f
   const type=map.sample76?.(u*19.2,v*12.8)
   if(type===8||(!walk&&type===5)||(walk&&type===12)||fog&&i%6===1&&map.fogSmoke87?.(u,v))return f
  }
  return limit
 }
 map.clip87=clip
 function track(now){
  aimFrame=0
  const r=rigs.get(active?.id)
  if(!allow||!r||map.matches('.painting74,.measure73'))return cancel()
  const b=map.getBoundingClientRect()
  if(!b.width||!b.height)return
  const a=offset||r.p
  if(!cursor){cancel();if(settle90)followCamera(b,a,now);return}
  const dx=cursor.x-b.left-b.width*a.x/100,dy=cursor.y-b.top-b.height*a.y/100
  const d=Math.atan2(dy,dx)*180/Math.PI
  const limit=clip(a,dx*100/b.width,dy*100/b.height)
  sight.classList.toggle("blocked86",limit<1)
  preview=true
  rotate(r,d)
  if(r.u.prone&&!offset)rotate(r,d,true)
  sight.hidden=false
  map.angle87=d*Math.PI/180
  Object.assign(sight.style,{left:a.x+'%',top:a.y+'%',width:limit*Math.hypot(dx,dy)*100/b.width+'%',transform:'rotate('+d+'deg)'})
  followCamera(b,a,now)
 }
 function leave(){cursor=null;cancel()}
 on(window,'pointermove',e=>{
  if(e.pointerType==='touch'||e.buttons||e.target.closest('.field73,dialog:not(.wide),input,textarea,[contenteditable=true]'))return leave()
  const view=area.getBoundingClientRect()
  if(e.clientX<view.left||e.clientX>view.right||e.clientY<view.top||e.clientY>view.bottom)return leave()
  cursor={x:e.clientX,y:e.clientY};requestAim()
 },true)
 on(window,'pointerout',e=>{if(!e.relatedTarget)leave()})
 on(area,'wheel',requestAim,true)
 on(window,'blur',leave)
 function drive(id,p,angle,walking){
  const r=rigs.get(id)
  if(!r)return
  offset=p
  r.el.classList.toggle('walk85',walking)
  if(p){
   r.walk?.cancel()
   r.rest=angle;rotate(r,angle,true)
   if(!cursor)rotate(r,angle)
   r.el.style.translate=((p.x-r.p.x)*map.offsetWidth/100)+'px '+((p.y-r.p.y)*map.offsetHeight/100)+'px'
  }else{
   r.el.style.translate=''
   pose(r)
  }
  requestAim()
 }
 function clear(r){
  r.el.style.translate='';r.el.classList.remove('walk85','pilot85');delete r.el.dataset.infantry85
  const clip=r.el.querySelector('video')
  if(clip&&clip.autoplay&&r.el.isConnected)clip.play().catch(()=>{})
  r.label?.remove();r.walk?.cancel();r.svg.remove();r.el.classList.remove('troop83')
 }
 function sync(s,who,target,can){
  if(who?.id!==active?.id){
   offset=null;settle90=!!(who&&s.ops&&follow.ariaPressed==='true')
   lastTick=performance.now()-16
  }
  if(!can||who?.id!==active?.id)cancel();scene=s;active=who;selected=target;allow=can
  const used=new Set()
  for(const el of frame.querySelectorAll(':scope > .piece')){
   const id=el.dataset.piece||el.dataset.id,p=s.tokens.find(t=>t.id===id),u=s.ops?s.ops.units.find(t=>t.id===id):p&&(p.profile78||p.hero||p.kind==="Ally"||p.kind==="Enemy")?{}:null
   if(!p||!u)continue
   used.add(id)
   let r=rigs.get(id)
   if(!r||r.el!==el||!r.svg.isConnected||r.u?.weapon!==u.weapon){
    const prev=r?.p
    if(r)clear(r)
    el.glide?.cancel();el.dataset.infantry85=""
    const enemy=p.kind==='Enemy',rest=r?.rest??(enemy?180:0)
    el.insertAdjacentHTML('beforeend',soldier83(enemy,u.weapon||p.profile78||p.name,/^Natalia Dmitrievna|^Natasha\b/i.test(u.name||p.name||p.title||"")))
    r={el,svg:el.querySelector('.rig83'),p:prev||p,rest,course:rest,bearing:rest}
    rotate(r,rest);rotate(r,rest,true);rigs.set(id,r)
   }
   const clip=el.querySelector('video')
   if(clip&&!clip.paused)clip.pause()
   if(!el.classList.contains('troop83'))el.classList.add('troop83');el.classList.toggle('pilot85',!s.ops&&p.id===who?.id)
   if(id===who?.id&&r.walk?.playState==='running')r.walk.cancel()
   if(s.ops){
    if(!r.label?.isConnected){
     r.label=document.createElement('bm-label')
     r.label.setAttribute('aria-hidden','true')
     el.append(r.label)
    }
    r.label.textContent=(u.suppressed?'↓ SUPPRESSED · ':u.down?'× DOWN · ':'')+u.name.split(' · ')[0]
    r.label.classList.toggle('suppressed',!!u.suppressed)
   }else r.label?.remove()
   const before=r.p,svg=r.svg
   const arrived=offset&&p.id===active?.id&&Math.abs(p.x-offset.x)<.001&&Math.abs(p.y-offset.y)<.001
   if(u.ammo>r.u?.ammo&&!u.down){
    animate(svg.querySelector('.hands83'),[{rotate:'0deg'},{rotate:'38deg',translate:'-2px 0px',offset:.28},{rotate:'34deg',translate:'-2px 0px',offset:.74},{rotate:'0deg'}],860)
    animate(svg.querySelector('.barrel83'),[{translate:'0px 0px'},{translate:'-3px 0px'},{translate:'0px 0px'}],740)
   }
   r.p={x:p.x,y:p.y,id,kind:p.kind};r.u=u
   svg.classList.toggle('down83',!!u.down);svg.classList.toggle('low83',!!u.prone)
   svg.classList.toggle('cover83',!!u.cover&&!u.prone)
   const dx=(before.x-p.x)*map.offsetWidth/100,dy=(before.y-p.y)*map.offsetHeight/100
   if(id!==who?.id&&!arrived&&Math.hypot(dx,dy)>.1&&!reduce.matches&&!u.down){
    const ms=Math.min(430,Math.max(85,Math.hypot(dx,dy)*width/Math.max(1,map.offsetWidth)*(u.prone?78:38)))
    r.rest=bearing(before,p);rotate(r,r.rest,true)
    r.walk?.cancel()
    r.walk=el.animate([{translate:dx+'px '+dy+'px'},{translate:'0px 0px'}],{duration:ms,easing:'cubic-bezier(.28,.1,.62,1)'})
    r.walk.onfinish=()=>{if(rigs.get(id)===r)pose(r)}
    const steps=u.prone?2:ms>500?3:2
    svg.querySelectorAll('.stride83').forEach((foot,i)=>{
     const n=i?-1:1,b=u.prone?-6:0
     animate(foot,[0,1,0,-1,0].map(v=>({transform:'translateX('+(b+n*v*(u.prone?3:6))+'px)'})),ms/steps,steps)
    })
    animate(svg.querySelector('.chest83'),[{rotate:'0deg'},{rotate:'7deg'},{rotate:'-6deg'},{rotate:'0deg'}],ms/steps,steps)
   }
   if(!cursor||active?.id!==id)pose(r)
   if(u.prone&&r.walk?.playState==='running')rotate(r,r.rest)
  }
  requestAim()
  for(const [id,r] of rigs)if(!used.has(id)){clear(r);rigs.delete(id)}
 }
 function volley(v){
  const r=rigs.get(v.id)
  if(!r)return
  const to=v.ends[0]
  r.rest=Math.atan2(to.y-v.y,to.x-v.x)*180/Math.PI
  rotate(r,r.rest)
  const kick=v.kick,cycle=v.gap*1000
  animate(r.svg.querySelector('.hands83'),[{translate:'0 0'},{translate:-4*kick+'px 0',rotate:-5*kick+'deg',offset:.14},{translate:'0 0',rotate:'0deg'}],cycle,v.count)
  animate(r.svg.querySelector('.barrel83'),[{translate:'0 0'},{translate:-2*kick+'px 0',offset:.1},{translate:'0 0',offset:.62}],cycle,v.count)
  animate(r.svg.querySelector('.chest83'),[{translate:'0 0'},{translate:-2*kick+'px 0',rotate:3*kick+'deg',offset:.22},{translate:'0 0',rotate:'0deg'}],cycle,v.count)
  for(const end of v.ends){
   const hit=rigs.get(end.id)
   if(hit&&end.damage)animate(hit.svg,[{translate:'0px 0px'},{translate:Math.cos(r.rest*Math.PI/180)*4+'px '+Math.sin(r.rest*Math.PI/180)*4+'px'},{translate:'0px 0px'}],275)
  }
 }
 function confirm(id,p){
  const r=rigs.get(id)
  if(r&&p)Object.assign(r.p,p)
  drive(id,null,0,false)
 }
 return {sync,volley,drive,confirm,stop(){follow.remove();cancelAnimationFrame(aimFrame);for(const r of rigs.values())clear(r);sight.remove()}}
}

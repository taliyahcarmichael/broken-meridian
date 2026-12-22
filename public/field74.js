(()=>{
'use strict'
let current
window.field73=(frame,scene,mode,save)=>{
 const enabled=scene?.kind==='tactical'&&mode==='Tactical'&&['/assets/crossing.webp','/assets/meadow.webp'].includes(scene.art)
 if(enabled&&current?.map.isConnected&&current.id===scene.id&&current.scale===scene.feetWide)return current.sync(scene)
 current?.destroy()
 current=enabled?mount(frame,scene,save):null
}
function mount(frame,scene,save){
 const area=frame.parentElement, image=frame.querySelector(':scope > img')
 if(!image)return
 const map=document.createElement('div'),hud=document.createElement('div')
 const width=scene.feetWide*.3048,height=width*2/3,step=10,r=step/Math.sqrt(3)
 const round=v=>Math.round(v*1000)/1000
 const polygon=(x,y)=>Array.from({length:6},(_,i)=>{
  const a=Math.PI*(i/3+1/6)
  return round(x+Math.cos(a)*r)+','+round(y+Math.sin(a)*r)
 }).join(' ')
 map.className='terrain73'
 map.innerHTML=`<div class="shade73"></div><svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
 <defs><pattern id="hex73" width="10" height="${3*r}" patternUnits="userSpaceOnUse">
 <path d="M0 ${r}L5 ${r/2}V0 M5 ${r/2}L10 ${r}M0 ${r}v${r}l5 ${r/2}V${3*r}M5 ${2.5*r}L10 ${2*r}" fill="none" stroke="#fff3c2" stroke-opacity=".55" stroke-width=".28"/></pattern></defs>
 <rect class="grid73" width="100%" height="100%" fill="url(#hex73)"/>
 <g class="path73"></g><polygon class="hover73" points="${polygon(0,0)}"/></svg>`
 frame.append(map)
 hud.className='field73'
 hud.innerHTML=`<div class="survey73">
 <button class="mini73" aria-label="Centre camera on overview" title="Click or drag to pan"><i></i></button>
 <div class="scale73"><i></i><span></span></div></div>
 <div class="deck73"><div class="line73"><b>Mill Crossing</b> <small>${Math.round(width)} × ${Math.round(height)} m</small></div>
 <div class="fieldBtns73"><button aria-pressed="false" title="10 metre hexes">⬡ Hexes</button><button aria-pressed="false" title="Plot a private measurement">Measure</button><button aria-label="Toggle cloud shadows" title="Moving cloud shadows" aria-pressed="true">☁</button><button aria-label="Minimise map tools">−</button></div>
 <output>Wheel to zoom · Right-drag to pan</output></div>`
 area.append(hud)
 const [mini,grid,tape,cloud,fold]=hud.querySelectorAll('button'), read=hud.querySelector('output'), cursor=map.querySelector('.hover73'), path=map.querySelector('.path73')
 let points=[],hover,measuring=false,showGrid=false,raf=0
 const stop=new AbortController(),on=(el,event,fn,capture=false)=>el.addEventListener(event,fn,{signal:stop.signal,capture})
 function layout(){
  raf=0
  const w=frame.clientWidth,h=frame.clientHeight
  if(!w||!h)return
  const px=(getComputedStyle(image).objectFit==='cover'?Math.max:Math.min)(w/width,h/height)
  Object.assign(map.style,{width:px*width+'px',height:px*height+'px',left:(w-px*width)/2+'px',top:(h-px*height)/2+'px'})
  const box=map.getBoundingClientRect(), view=area.getBoundingClientRect()
  if(!box.width)return
  const x=(view.left-box.left)/box.width,y=(view.top-box.top)/box.height
  Object.assign(mini.firstChild.style,{left:100*x+'%',top:100*y+'%',width:100*view.width/box.width+'%',height:100*view.height/box.height+'%'})
  const size=[100,50,25,10,5,1].find(m=>box.width*m/width<112)||1
  hud.querySelector('.scale73 span').textContent=size+' m'
  hud.querySelector('.scale73 i').style.width=size*box.width/width+'px'
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(layout)}
 const changes=new MutationObserver(schedule)
 for(const el of [image,frame])changes.observe(el,{attributes:true,attributeFilter:['style']})
 const resize=new ResizeObserver(schedule)
 resize.observe(frame);resize.observe(area);schedule()
 function pan(e){
  const m=mini.getBoundingClientRect(),v=area.getBoundingClientRect(),b=map.getBoundingClientRect()
  frame.bmNavigate(v.left+v.width/2-b.left-b.width*(e.clientX-m.left)/m.width,v.top+v.height/2-b.top-b.height*(e.clientY-m.top)/m.height)
 }
 mini.onpointerdown=e=>{if(!e.button){mini.setPointerCapture(e.pointerId);pan(e)}}
 mini.onpointermove=e=>{if(mini.hasPointerCapture(e.pointerId))pan(e)}
 const pressed=(el,value)=>el.setAttribute('aria-pressed',String(value))
 function update(){
  pressed(grid,showGrid);pressed(tape,measuring)
  map.classList.toggle('hex73',showGrid||measuring)
  map.classList.toggle('measure73',measuring)
  tape.textContent=measuring?'Done':'Measure'
  draw()
 }
 function snap(e){
  const b=map.getBoundingClientRect(),x=width*(e.clientX-b.left)/b.width,y=height*(e.clientY-b.top)/b.height
  if(!(x>=0&&x<=width&&y>=0&&y<=height))return
  let best,dist=Infinity
  for(let row=Math.floor(y/(1.5*r));row<=Math.ceil(y/(1.5*r));row++){
   const col=Math.round(x/10-row/2),cx=(col+row/2)*10,cy=row*1.5*r,d=Math.hypot(cx-x,cy-y)
   if(d<dist){dist=d;best={x:cx,y:cy,col,row}}
  }
  return best
 }
 function draw(){
  const pts=hover?[...points,hover]:points
  cursor.style.display=hover?'':'none'
  if(hover)cursor.setAttribute('transform',`translate(${hover.x} ${hover.y})`)
  path.innerHTML=pts.length?`<polyline points="${pts.map(p=>p.x+','+p.y).join(' ')}"/>`+points.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="1.5"/>`).join(''):''
  let count=0,metres=0
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],dx=b.col-a.col,dy=b.row-a.row
   count+=Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dx+dy))
   metres+=Math.hypot(b.x-a.x,b.y-a.y)
  }
  read.textContent=points.length?Math.round(metres)+' m · '+count+' hex'+(count===1?'':'es')+' · Esc clears':measuring?'Select start and waypoints · Esc clears':showGrid?'10 m per hex · Right-drag to pan':'Wheel to zoom · Right-drag to pan'
 }
 grid.onclick=()=>{showGrid=!showGrid;update()}
 tape.onclick=()=>{measuring=!measuring;hover=null;points=[];update()}
 cloud.onclick=()=>pressed(cloud,!map.classList.toggle('clear73'))
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)cloud.click()
 fold.onclick=()=>{if(measuring)tape.click();fold.textContent=hud.classList.toggle('compact73')?'⬡':'−';fold.ariaLabel=fold.textContent==='−'?'Minimise map tools':'Show map tools'}
 on(map,'pointermove',e=>{if(!measuring||e.buttons)return;hover=snap(e);draw()})
 on(map,'pointerleave',()=>{if(hover){hover=null;draw()}})
 on(map,'pointerdown',e=>{if(!measuring||e.button)return;e.preventDefault();e.stopPropagation();const p=snap(e);if(p){points.push(p);hover=null;draw()}})
 on(window,'keydown',e=>{
  if(!measuring||e.key!=='Escape'||!hud.getClientRects().length)return
  e.preventDefault();e.stopImmediatePropagation()
  if(points.length){points=[];hover=null;draw()}else tape.click()
 },true)
 update()
 const editor=window.cartography74({scene,map,hud,mini,save,on,tape,fold})
 return {sync:editor.sync,id:scene.id,scale:scene.feetWide,map,destroy(){editor.destroy();stop.abort();changes.disconnect();resize.disconnect();cancelAnimationFrame(raf);map.remove();hud.remove()}}
}
})()

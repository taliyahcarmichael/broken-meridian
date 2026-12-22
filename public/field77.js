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
 let drag=null
 function anchor(el){
  const b=frame.getBoundingClientRect()
  return snap({clientX:b.left+b.width*parseFloat(el.style.left)/100,clientY:b.top+b.height*parseFloat(el.style.top)/100})
 }
 on(frame,'pointerdown',e=>{
  if(e.button||measuring||tape.disabled)return
  const el=e.target.closest('.piece')
  if(!el)return
  const origin=anchor(el)
  if(origin)drag={el,origin,id:e.pointerId,x:e.clientX,y:e.clientY}
 },true)
 on(window,'pointermove',e=>{
  if(!drag||drag.id!==e.pointerId||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return
  const end=anchor(drag.el)
  if(!end||!distance76(end,drag.origin))return
  map.classList.add('hex73')
  path.innerHTML=''
  analysis([drag.origin,end])
 },true)
 const release=e=>{if(drag?.id===e.pointerId){drag=null;update()}}
 on(window,'pointerup',release,true);on(window,'pointercancel',release,true)
 const panel=document.createElement('div')
 panel.className='plan76'
 panel.innerHTML=`<div><button data-mode="move">Move</button><button data-mode="sight">Sight</button><button data-mode="inspect">Terrain</button></div>
 <div class="options76" hidden><label><input type="checkbox"> Prone</label><label><input type="checkbox"> Pack</label>
 <select title="Target cover · seek cover for one fast action" aria-label="Target cover"><option>No cover</option><option>Partial</option><option>Full</option></select>
 <select title="Direction of target cover" aria-label="Target facing"><option>East</option><option>SE</option><option>SW</option><option>West</option><option>NW</option><option>NE</option></select>
 <button title="Remove last point">Undo</button></div>`
 read.before(panel)
 const opts=panel.lastElementChild,[prone,pack]=opts.querySelectorAll('input'),[cover,face]=opts.querySelectorAll('select')
 const overlay=document.createElementNS('http://www.w3.org/2000/svg','g')
 path.before(overlay)
 let mode='',cache=new Map()
 function terrain(h){
  const key=h.col+'/'+h.row
  if(cache.has(key))return cache.get(key)
  const x=h.x*1920/width,y=h.y*1280/height
  const id=map.sample76?.(x,y)||0
  let high=false,smoke=false
  for(const {tool,p,size} of map.effects76||[]){
   for(let i=0;i<p.length;i+=2){
    const ax=p[i],ay=p[i+1],dx=(p[i+2]??ax)-ax,dy=(p[i+3]??ay)-ay
    const t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)))
    if(Math.hypot(x-ax-t*dx,y-ay-t*dy)>size*2)continue
    if(tool===42)high=true
    if(tool===43)smoke=true
    if(tool===44)high=smoke=false
    break
   }
  }
  const cell={...h,id,type:tactical76.types[id],high,smoke}
  cache.set(key,cell);return cell
 }
 function layer(){
  let html=''
  const inspect=mode==='inspect'||map.matches('.painting74.rulesPaint')
  map.classList.toggle('overlay76',inspect)
  if(inspect||map.effects76?.length){
   for(let row=0;row<=height/Math.sqrt(75);row++)for(let col=-Math.floor(row/2);col<=width/10-row/2;col++){
    const cell=terrain(hex76(col,row)),{x,y,id,type,smoke,high}=cell
    if(inspect&&id||smoke||high)html+='<polygon points="'+polygon(x,y)+'" fill="'+(smoke?'#bbc1c2':high?'#f2c15d':type[5])+'" opacity="'+(smoke?.85:.41)+'"/>'
    if(smoke||high)html+='<text x="'+x+'" y="'+(y+1.4)+'" text-anchor="middle" fill="#181914" font-size="4">'+(smoke?'S':'▲')+'</text>'
   }
  }
  overlay.innerHTML=html
 }
 function choose(next){
  if(tape.disabled)return
  mode=next;measuring=!!mode;points=[];hover=null
  panel.querySelectorAll('[data-mode]').forEach(b=>pressed(b,b.dataset.mode===mode))
  opts.hidden=!['move','sight'].includes(mode)
  pack.parentNode.hidden=mode!=='move'
  cover.hidden=face.hidden=mode!=='sight'
  prone.parentNode.title=mode==='sight'?'Target prone':'Crawl instead of run'
  layer();update()
 }
 panel.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>choose(b.dataset.mode===mode?'':b.dataset.mode))
 opts.onchange=()=>{cover.disabled=face.disabled=prone.checked;draw()}
 opts.lastElementChild.onclick=()=>{points.pop();hover=null;draw()}
 on(map,'terrain76',()=>{cache.clear();layer();draw()})
 function analysis(pts){
  const sight=mode==='sight'
  const last=pts.at(-1)
  if(!last){read.textContent=mode==='inspect'?'Hover a hex to inspect terrain':sight?'Select observer, then target · Esc clears':'Select start, then waypoints · Esc clears';return}
  const {type,high,smoke,id}=terrain(last)
  if(mode==='inspect'||pts.length===1){
   read.textContent=type[0]+(high?' · Hill':'')+(smoke?' · Smoke':'')+' · '+(type[3]?'Cover armor '+type[3]:'No cover')+'\nMobility '+type[1]+' · Ranged '+type[2]+' · Infiltration '+type[4]+([6,7].includes(id)?'\nWade only · 1 hex per fast action':id===8?'\nBlocks movement and sight':id===12?'\nSwimming required':id===5?'\nBlocks sight through this hex':id===4?'\nThree intervening forest hexes block sight':'')
   return
  }
  let cells=[pts[0]]
  for(let i=1;i<pts.length;i++)cells.push(...trace76(pts[i-1],pts[i],sight).slice(1))
  cells=cells.map(terrain)
  const {at,costs,lines}=evaluate76(cells,{sight,prone:prone.checked,pack:pack.checked,cover:cover.selectedIndex,face:face.selectedIndex})
  const dist=sight?distance76(pts[0],last):cells.length-1
  read.textContent=dist*10+' m · '+lines.join('\n')
  read.style.color=at>=0?'#ffb59a':'#d5e8cd'
  path.innerHTML=cells.map(({x,y},i)=>'<polygon points="'+polygon(x,y)+'" style="stroke-width:.32;stroke:'+(at>=0&&i>=at?'#ff8966':sight?'#a4ebcf':costs[i]>(prone.checked?1:2)?'#ffce78':'#99f0c8')+';fill:currentColor;fill-opacity:.14"/>').join('')+path.innerHTML
  if(sight&&cover.selectedIndex&&type[3]&&!prone.checked){
   const edge=d=>[last.x+15*Math.cos(d*Math.PI/3),last.y+15*Math.sin(d*Math.PI/3)].join(' ')
   path.innerHTML+='<path style="fill:#ffd98142;stroke:#ffda8a;stroke-width:.45" d="M'+last.x+','+last.y+'L'+edge(face.selectedIndex-1)+'A15 15 0 0 1 '+edge(face.selectedIndex+1)+'Z"/>'
  }
 }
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
  read.style.color=''
  const pts=hover&&!(mode==='sight'&&points.length===2)&&!(mode==='inspect'&&points.length)?[...points,hover]:points
  cursor.style.display=hover?'':'none'
  if(hover)cursor.setAttribute('transform',`translate(${hover.x} ${hover.y})`)
  path.innerHTML=pts.length?`<polyline points="${pts.map(p=>p.x+','+p.y).join(' ')}"/>`+points.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="1.5"/>`).join(''):''
  if(measuring&&mode!=="measure")return analysis(pts)
  let count=0,metres=0
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],dx=b.col-a.col,dy=b.row-a.row
   count+=Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dx+dy))
   metres+=Math.hypot(b.x-a.x,b.y-a.y)
  }
  read.textContent=points.length?Math.round(metres)+' m · '+count+' hex'+(count===1?'':'es')+' · Esc clears':measuring?'Select start and waypoints · Esc clears':showGrid?'10 m per hex · Right-drag to pan':'Wheel to zoom · Right-drag to pan'
 }
 grid.onclick=()=>{showGrid=!showGrid;update()}
 tape.onclick=()=>choose(measuring?'':'measure')
 cloud.onclick=()=>pressed(cloud,!map.classList.toggle('clear73'))
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)cloud.click()
 fold.onclick=()=>{if(measuring)tape.click();fold.textContent=hud.classList.toggle('compact73')?'⬡':'−';fold.ariaLabel=fold.textContent==='−'?'Minimise map tools':'Show map tools'}
 on(map,'pointermove',e=>{if(!measuring||e.buttons)return;hover=snap(e);draw()})
 on(map,'pointerleave',()=>{if(hover){hover=null;draw()}})
 on(map,'pointerdown',e=>{if(!measuring||e.button)return;e.preventDefault();e.stopPropagation();const p=snap(e);if(p){if(mode==="sight"&&points.length===2||mode==="inspect")points=[];points.push(p);hover=null;draw()}})
 on(window,'keydown',e=>{
  if(!measuring||e.key!=='Escape'||!hud.getClientRects().length)return
  e.preventDefault();e.stopImmediatePropagation()
  if(points.length){points=[];hover=null;draw()}else tape.click()
 },true)
 update()
 const editor=window.cartography74({scene,map,hud,mini,save,on,tape,fold})
 map.smoke77=h=>terrain(h).smoke
 const combat=window.mount77({map,hud,frame,on,scene,terrain,snap,width,height,gm:!!save,choose,editor})
 return {sync(next){editor.sync(next);combat.sync(next)},id:scene.id,scale:scene.feetWide,map,destroy(){combat.destroy();editor.destroy();stop.abort();changes.disconnect();resize.disconnect();cancelAnimationFrame(raf);map.remove();hud.remove()}}
}
})()

(()=>{
const atlas=new Image()
atlas.src='/assets/props74.webp'
const names=['Meadow','Mud','Wheat','Stream','Forest','Road','Dirt track','Stone wall','Hedge','Trench','Railway','Erase','Oak','Birch','Bush','Pine','Cottage','Farmhouse','Shed','Ruin','Crater','Rocks','Crates','Logs','Truck','Tank wreck','Sandbags','Well']
const sizes=[28,18,30,14,36,7,4,2,4,3,4,18,14,12,6,12,18,19,21,19,11,7,4,6,9,10,6,5]
function dice(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
const fills=[]
function texture(c,n){
 if(fills[n])return fills[n]
 const tile=document.createElement('canvas'),rand=dice(n)
 tile.width=tile.height=128
 const ctx=tile.getContext('2d'),pixels=ctx.createImageData(128,128)
 const rgb=[[119,122,62],[100,77,52],[190,148,79],[48,74,66],[67,75,40],[105,100,91],[161,128,87],[121,112,95],[59,66,41],[73,56,38],[83,72,60]][n]
 for(let i=0;i<16384;i++){
  const x=i%128,y=i>>7
  const noise=(rand()-.5)*55+9*Math.sin(x*.196+Math.sin(.098*y))+6*Math.cos(y*.098)+(n===2?14*Math.sin(x*.785):0)
  pixels.data.set([...rgb.map(v=>v+noise),255],4*i)
 }
 ctx.putImageData(pixels,0,0)
 return fills[n]=c.createPattern(tile,'repeat')
}
function stamp(c,i,x,y,s,a){
 if(!atlas.naturalWidth)return
 const k=atlas.naturalWidth/4
 c.save();c.translate(x,y);c.rotate(a)
 c.shadowColor='#120e06aa';c.shadowBlur=s*.07;c.shadowOffsetX=s*.085;c.shadowOffsetY=s*.1
 c.drawImage(atlas,(i%4)*k+2,Math.floor(i/4)*k+2,k-4,k-4,-s/2,-s/2,s,s)
 c.restore()
}
const cache75=new WeakMap()
const masks=new WeakMap(),wind77=new WeakMap()
function paint(c,row,mask){
 if(row.tool>=29)return

 const {tool:n,p,size,angle,seed}=row
 if(n===28){
  if(!atlas.naturalWidth)return
  let buffer=cache75.get(row)
  if(!buffer){
   buffer=document.createElement('canvas');buffer.width=1920;buffer.height=1280
   const baseMask=tactical76.createMask()
   const crowns=[],record=baseMask.prop;wind77.set(row,crowns);baseMask.prop=(i,x,y,s)=>{if(i<4&&i!==2)crowns.push([x,y,s]);record(i,x,y,s)}
   window.generate75(buffer.getContext('2d'),row,{stamp,dice,texture,mask:baseMask})
   masks.set(row,baseMask.c)
   cache75.set(row,buffer)
  }
  if(mask)mask.c.getContext("2d").drawImage(masks.get(row),0,0);c.drawImage(buffer,0,0);return
 }
 const rand=dice(seed),s=size*4
 if(n>=12)return stamp(c,n-12,p[0],p[1],s,angle*Math.PI/180)
 c.save()
 const path=new Path2D()
 path.moveTo(p[0],p[1])
 for(let i=2;i<p.length-2;i+=2)path.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2)
 path.lineTo(p.at(-2)+.01,p.at(-1))
 c.lineJoin=c.lineCap='round'
 function line(width,color,dashes=[]){c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dashes);c.stroke(path)}
 if(n===11){c.globalCompositeOperation='destination-out';line(s,'black')}
 else{
  const fill=texture(c,n)
  if(n<=4){
   line(s*1.12,n===3?'#5d542ebd':'#65552642')
   line(s,fill)
   if(n===3){line(s*.9,'#172e273f');line(s*.75,'#0d2b245c')}
  }
  if(n===5||n===6){
   line(s+7,'#38281455');line(s+3,'#ad9570');line(s,fill)
   if(n===5)line(.85,'#eadbaa90',[7,11])
   else line(s*.42,'#735c3d77')
  }
  if(n===7||n===9||n===10){
   c.shadowColor='#1c160ed9';c.shadowOffsetY=3;c.shadowBlur=3
   line(s+2,'#433426');c.shadowColor='transparent';line(s,fill)
   if(n===7)line(s*.86,'#b8ab92aa',[6,1])
   if(n===9){line(s*.63,'#291d16');line(s*.47,'#665441',[4,1])}
   if(n===10){line(s,'#392914',[2,3]);line(s*.69,'#b7afa1');line(s*.49,'#332d24')}
  }
  if(n===8)line(s,fill)
  if(n<=4||n===8){
   let budget=1000
   for(let i=0;i<p.length&&budget>0;i+=2){
    const dx=(p[i+2]??p[i])-p[i],dy=(p[i+3]??p[i+1])-p[i+1]
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(n===8?s*.38:8)))
    for(let j=0;j<steps&&budget>0;j++){
     const x=p[i]+dx*j/steps,y=p[i+1]+dy*j/steps
     if(n===8){stamp(c,2,x,y,s*(1+rand()*.38),rand()*6);budget--;continue}
     const count=n===4?Math.ceil(s/34):6
     for(let t=0;t<count;t++){
      const r=rand()*6.28,d=n===4?s*Math.sqrt(rand())*.45:s*(.41+rand()*.1)
      const u=x+Math.cos(r)*d,v=y+Math.sin(r)*d
      if(n===4){stamp(c,Math.floor(rand()*4),u,v,Math.min(45,s)*(.7+rand()*.8),rand()*6);budget--}
      else{c.fillStyle=fill;c.globalAlpha=.52;c.beginPath();c.arc(u,v,rand()*Math.min(s*.09,6),0,7);c.fill()}
     }
    }
   }
  }
 }
 c.restore()
}
window.preview75=async (existing,save)=>{
 const d=document.createElement('dialog')
 d.id='generator75'
 d.innerHTML=`<header><b>Battlefield survey</b><small>480 × 320 m · 10 m hexes</small><button aria-label="Close preview">×</button></header>
 <div class="split75"><section><canvas width="1920" height="1280"></canvas><p>Private preview · Creates a new scene and keeps your current map intact.</p></section>
 <div class="inputs75">
 <label>Scene name<input maxlength="72" value="Kestrel Vale"></label>
 <label>Seed<div><input inputmode="numeric" maxlength="9"><button title="Random seed">Reroll</button></div></label>
 <label>Settlement<select><option>None</option><option>Farmstead</option><option>Hamlet</option><option>Village</option></select></label>
 <label>Water<select><option>Dry land</option><option>Creek</option><option>River</option></select></label>
 <label>Roads<select><option>Main road</option><option>Crossroads</option></select></label>
 <label>Woodland <span></span><input type="range"></label>
 <label>Farmland <span></span><input type="range"></label>
 <label>Battle damage <span></span><input type="range"></label>
 </div></div><footer><output>Preparing map…</output><button>Save to library</button><button>Save & open</button></footer>`
 document.body.append(d);d.showModal()
 const [name,seed,tree,farm,damage]=d.querySelectorAll('input')
 const [town,water,road]=d.querySelectorAll('select')
 const [close,roll,library,live]=d.querySelectorAll('button')
 const ctx=d.querySelector('canvas').getContext('2d'),message=d.querySelector('output')
 const grass=new Image();grass.src='/assets/meadow.webp'
 let pending=false,timer,recipe
 const random=()=>String(Math.floor(1e8+Math.random()*9e8))
 const preset=existing?.tool===28?existing:null
 seed.value=preset?.seed??random()
 const [a,b,c,w,r,f]=preset?.p||[42,2,18,2,1,70]
 tree.value=a;town.selectedIndex=b;damage.value=c;water.selectedIndex=w;road.selectedIndex=r;farm.value=f
 close.onclick=()=>d.close()
 d.oncancel=e=>{if(pending)e.preventDefault()}
 d.onclose=()=>{clearTimeout(timer);d.remove()}
 d.onkeydown=e=>e.stopPropagation()
 function refresh(){
  clearTimeout(timer);recipe=null;library.disabled=live.disabled=true
  for(const input of [tree,farm,damage])input.previousElementSibling.textContent=input.value+'%'
  if(!/^\d{1,9}$/.test(seed.value)){message.textContent='Enter a seed of 1 to 9 digits.';return}
  if(!grass.naturalWidth||!atlas.naturalWidth)return
  message.textContent='Drawing terrain…'
  timer=setTimeout(()=>{
   recipe={tool:28,size:1,angle:0,seed:Number(seed.value),p:[+tree.value,town.selectedIndex,+damage.value,water.selectedIndex,road.selectedIndex,+farm.value]}
   ctx.drawImage(grass,0,0,1920,1280);paint(ctx,recipe)
   message.textContent='Seed '+recipe.seed;library.disabled=live.disabled=false
  },100)
 }
 roll.onclick=()=>{seed.value=random();refresh()}
 d.oninput=e=>{if(e.target!==name)refresh()}
 async function commit(open){
  if(!recipe||pending)return
  pending=true;d.inert=true;message.textContent='Saving…'
  try{
   if(!await save({name:name.value.trim()||'Sector '+recipe.seed,recipe,live:open}))throw Error()
   d.close()
  }catch{message.textContent='Could not save. Check the scene limit and retry.'}
  finally{pending=false;d.inert=false}
 }
 live.onclick=()=>commit(true);library.onclick=()=>commit(false)
 try{await Promise.all([grass.decode(),atlas.decode()]);if(d.open)refresh()}
 catch{message.textContent='Terrain assets unavailable. Reopen to retry.'}
}

window.cartography74=({scene,map,hud,mini,save,on,tape,fold})=>{
 const canvas=()=>{const c=document.createElement('canvas');c.width=1920;c.height=1280;return c}
 const layer=canvas(),ghost=canvas(),ctx=layer.getContext('2d'),preview=ghost.getContext('2d')
 map.prepend(layer,ghost)
 const thumb=document.createElement('canvas')
 thumb.width=312;thumb.height=208;mini.append(thumb)
 mini.style.setProperty('background-image','url('+scene.art+')','important')
 const title=hud.querySelector('b')
 title.textContent=scene.name.split(' · ').pop()
 let rows=scene.terrain||[],base=JSON.stringify(rows),redo=[],open=false,pending=false,tool=4,stroke,frame,editor,button
 const key='bm.terrain.'+scene.id
 function dirty(){return JSON.stringify(rows)!==base}
 function render(){
  ctx.clearRect(0,0,1920,1280)
  const mask=tactical76.createMask()
  if(scene.art.includes('crossing'))mask.crossing()
  for(const row of rows){paint(ctx,row,mask);if(row.tool<42)mask.apply(row)}
  map.sample76=mask.finish()
  map.trees77=rows.flatMap(row=>row.tool===28?wind77.get(row)||[]:[12,13,15].includes(row.tool)?[[row.p[0],row.p[1],row.size*4]]:[]).filter(([x,y])=>map.sample76(x,y)===4)
  map.effects76=rows.filter(row=>row.tool>=42)
  map.dispatchEvent(new Event('terrain76'))
  const m=thumb.getContext('2d');m.clearRect(0,0,312,208);m.drawImage(layer,0,0,312,208)
 }
 if(!atlas.complete)on(atlas,'load',render)
 render()
 const api={sync(next){
  title.textContent=next.name.split(' · ').pop()
  const updated=JSON.stringify(next.terrain||[])
  if(updated===base||save&&dirty()&&!pending)return
  base=updated;rows=next.terrain||[];render()
 },destroy(){cancelAnimationFrame(frame);editor?.remove();button?.remove()}}
 if(!save)return api
 button=document.createElement('button')
 button.textContent='Edit terrain';button.className='edit74'
 hud.querySelector('.line73').append(button)
 editor=document.createElement('div')
 editor.className='box74';editor.hidden=true
 hud.append(editor)
 editor.innerHTML=`<div class="head74"><b>Terrain editor</b><button data-close aria-label="Close editor">×</button></div>
 <div class="palette74"></div><label>Size <input type="range" min="1" max="60"><span></span></label>
 <label>Angle <input type="range" min="0" max="360" step="15" value="0"><span></span></label>
 <div class="row74"><button data-undo>Undo</button><button data-redo>Redo</button><button data-reset>Discard draft</button></div>
 <output></output><button data-publish>Publish terrain</button>`
 const q=s=>editor.querySelector(s),[size,angle]=editor.querySelectorAll('input'),note=q('output')
 function status(){
  q('[data-undo]').disabled=!rows.length||rows.at(-1)?.tool===28;q('[data-redo]').disabled=!redo.length
  q('[data-publish]').disabled=!dirty()||pending;q('[data-reset]').disabled=!dirty()
  note.textContent=(dirty()?'Private draft':'Published')+' · '+rows.length+' edits'
 }
 function change(next){
  if(next.length>500||JSON.stringify(next).length>90000){note.textContent='Map limit reached. Undo an edit first.';return}
  rows=next;render();status()
  try{if(dirty())sessionStorage.setItem(key,JSON.stringify({base,rows}));else sessionStorage.removeItem(key)}catch{note.textContent='Draft in memory only'}
 }
 function select(n){
  tool=n;map.classList.toggle("rulesPaint",n>=29);map.dispatchEvent(new Event("terrain76"));size.value=sizes[n];angle.parentNode.hidden=n<12||n>=29
  editor.querySelectorAll('[data-tool]').forEach(b=>b.ariaPressed=String(+b.dataset.tool===n))
  size.oninput();angle.oninput()
 }
 size.oninput=()=>size.nextElementSibling.textContent=size.value+' m'
 angle.oninput=()=>angle.nextElementSibling.textContent=angle.value+'°'
 names.forEach((name,i)=>{
  const b=document.createElement('button');b.dataset.tool=i;b.textContent=name
  b.title=i<12?'Drag to paint '+name:'Click to place '+name
  if(i>=12){
   const icon=document.createElement('i')
   icon.style.backgroundPosition=((i%4)*100/3)+'% '+Math.floor((i-12)/4)*100/3+'%'
   b.prepend(icon)
  }
  b.onclick=()=>{rules.value="";select(i)};q('.palette74').append(b)
 })
 const rules=document.createElement('select')
 rules.className='override76'
 rules.innerHTML='<option value="">Rules layer · choose brush</option>'+[...tactical76.types.map(t=>t[0]),'Hill +1','Smoke','Clear hill & smoke'].map((label,i)=>'<option value="'+(29+i)+'">'+label+'</option>').join('')
 rules.onchange=()=>{if(rules.value){sizes[+rules.value]=12;select(+rules.value)}else select(4)}
 q('.palette74').after(rules)
 function cancel(){stroke=null;cancelAnimationFrame(frame);preview.clearRect(0,0,1920,1280)}
 function toggle(){
  if(pending)return
  if(tape.ariaPressed==='true')tape.click()
  open=!open;editor.hidden=!open;button.ariaPressed=String(open)
  map.classList.toggle('painting74',open);tape.disabled=open;fold.disabled=open;cancel()
  if(open){
   try{const saved=JSON.parse(sessionStorage.getItem(key));if(saved?.base===base)rows=saved.rows}catch{}
   render();status()
  }else{
   button.textContent=dirty()?'Resume draft':'Edit terrain'
   rows=JSON.parse(base);redo=[];render()
  }
 }
 button.onclick=q('[data-close]').onclick=toggle
 q('[data-undo]').onclick=()=>{redo.push(rows.at(-1));change(rows.slice(0,-1))}
 q('[data-redo]').onclick=()=>change([...rows,redo.pop()])
 q('[data-reset]').onclick=()=>{redo=[];change(JSON.parse(base))}
 q('[data-publish]').onclick=async()=>{
  pending=true;editor.inert=true;note.textContent='Publishing…'
  try{
   if(!await save(rows,base))throw Error('Save failed. Check the connection and retry.')
   base=JSON.stringify(rows);sessionStorage.removeItem(key);button.textContent='Edit terrain';redo=[]
  }catch(e){note.textContent=e.message;return}
  finally{pending=false;editor.inert=false}
  status()
 }
 function xy(e){
  const b=map.getBoundingClientRect()
  return [Math.round(1920*Math.min(1,Math.max(0,(e.clientX-b.left)/b.width))),Math.round(1280*Math.min(1,Math.max(0,(e.clientY-b.top)/b.height)))]
 }
 function entry(p){return {tool,size:+size.value,angle:+angle.value,seed:Date.now()%2147483647,p}}
 on(map,'pointerdown',e=>{
  if(!open||pending||e.button!==0)return
  e.stopPropagation();e.preventDefault();cancel();map.setPointerCapture(e.pointerId);stroke=entry(xy(e))
 })
 on(map,'pointermove',e=>{
  if(!open||pending)return
  const p=xy(e)
  if(stroke&&(stroke.tool<12||stroke.tool>=29)&&stroke.p.length<600&&Math.hypot(stroke.p.at(-2)-p[0],stroke.p.at(-1)-p[1])>=6)stroke.p.push(...p)
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>{
   preview.clearRect(0,0,1920,1280)
   if(tool>=29){preview.strokeStyle="#ffe2a1";preview.lineWidth=3;preview.beginPath();preview.arc(...p,+size.value*2,0,7);preview.stroke()}else if(stroke&&tool!==11)paint(preview,stroke)
   else if(tool>=12)paint(preview,entry(p))
   else{preview.strokeStyle='#ffe2a1';preview.lineWidth=2;preview.beginPath();preview.arc(...p,+size.value*2,0,7);preview.stroke()}
  })
 })
 on(map,'pointerleave',()=>{if(!stroke)cancel()})
 on(map,'pointercancel',cancel)
 on(map,'pointerup',e=>{
  if(!stroke||e.button!==0)return
  const item=stroke;cancel();redo=[];change([...rows,item])
 })
 select(4)
 return api
}
})()

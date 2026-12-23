function quartermaster196(target,grant){
 const {list}=stores196(),mime='application/x-meridian-store'
 const drawer=document.createElement('aside')
 drawer.id='stores196';drawer.popover='manual'
 drawer.setAttribute('aria-label','Twilight 2000 items')
 drawer.innerHTML=`<div class="cap196"><div><small>TWILIGHT 2000 &nbsp; / &nbsp; 4E</small><strong>Quartermaster</strong></div><button aria-label="Close items">×</button></div>
 <div class="filter196"><input type="search" placeholder="Search items or calibre" aria-label="Search items"><select aria-label="Category"><option value="">All categories</option><option value="arms">All weapons</option><option value="gear">All equipment</option></select></div>
 <div class="line196"><label>Supply qty <input type="number" min="1" max="99" value="1"></label><span></span></div>
 <div class="list196"></div><footer><div>Drop onto a sheet or click to issue. Weapons issued singly.</div><output role="status"></output></footer>`
 const find=s=>drawer.querySelector(s)
 const search=find('[type=search]'),filter=find('select'),qty=find('[type=number]'),rows=find('.list196'),status=find('output')
 for(const g of [...new Set(list.map(i=>i.group))].sort())filter.add(new Option(g,g))
 function render(){
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
  const matches=list.filter(i=>(!filter.value||[i.group,i.key].includes(filter.value))&&norm([i.group,...i.row].join(' ')).includes(norm(search.value)))
  find('.line196 span').textContent=matches.length+' / '+list.length+' items'
  rows.innerHTML=matches.map(i=>{
   const r=i.row
   const details=i.key==='arms'?r[2]+' · Mag '+r[4]+' · ROF '+r[6]+' · Dmg '+r[7]+' · Crit '+r[8]+' · Range '+r[10]+' · Rel '+r[5]+' · Armour '+r[11]+(r[9]!=='—'?' · Blast '+r[9]:''):r.slice(3).filter(Boolean).join(' · ')
   return '<button type="button" draggable="true" data-store="'+i.id+'"><small>'+i.group+(i.meridian?' · Meridian':'')+'</small><b>'+i.name+'</b><em>'+i.units+' U</em><span>'+details+'</span></button>'
  }).join('')||'<p>No matches. Try another category.</p>'
  rows.scrollTop=0
 }
 let busy=false
 async function give(id,to){
  if(busy)return
  const item=list.find(i=>i.id===id)
  if(!item)return
  const count=item.key==='arms'?1:qty.valueAsNumber
  if(!Number.isInteger(count)||count<1||count>99){status.textContent='Choose 1 to 99 supplies.';return}
  busy=true
  try{
   status.textContent='Issuing…'
   const name=await grant(item,count,to)
   status.textContent=count+' × '+item.name+' → '+name
  }catch(e){status.textContent=e.message}
  finally{busy=false}
 }
 rows.onclick=e=>give(e.target.closest('[data-store]')?.dataset.store)
 rows.ondragstart=e=>{
  const id=e.target.closest('[data-store]')?.dataset.store
  if(!id)return
  e.dataTransfer.setData(mime,id);e.dataTransfer.effectAllowed='copy'
 }
 const accepts=e=>e.dataTransfer.types.includes(mime)
 target.addEventListener('dragover',e=>{
  if(!accepts(e))return
  e.preventDefault();e.stopPropagation();e.dataTransfer.dropEffect='copy'
  target.classList.add('over196')
 },true)
 target.addEventListener('dragleave',e=>{if(!target.contains(e.relatedTarget))target.classList.remove('over196')})
 drawer.ondragend=()=>target.classList.remove('over196')
 target.addEventListener('drop',e=>{
  if(!accepts(e))return
  e.stopImmediatePropagation();e.preventDefault();target.classList.remove('over196')
  give(e.dataTransfer.getData(mime),e.target.closest('.person69')?.dataset.val)
 },true)
 search.oninput=filter.onchange=render
 const close=()=>drawer.hidePopover()
 find('button').onclick=close
 drawer.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}}
 return function open(root=document.body){
  if(drawer.matches(':popover-open'))return close()
  root.append(drawer)
  render();status.textContent='';drawer.showPopover();search.focus()
 }
}

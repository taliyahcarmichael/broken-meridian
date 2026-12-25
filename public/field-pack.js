// The grid organises stacks. Counts, usable equipment and transfers always come from the field server.
(()=>{
 const art={
  natalia:[175,151,200,469],helmet:[44,170,106,94],face:[46,283,104,101],cartridge:[46,400,104,95],
  vest:[403,171,102,94],torso:[403,282,102,102],legs:[407,399,94,97],feet:[402,515,105,95],
  gun0:[50,669,354,113],ak:[571,331,60,104],med:[852,335,135,102],geiger:[1007,331,63,103],
  food:[575,205,63,57],fresh:[633,205,76,53],parts:[996,501,73,69],cell:[1322,290,61,58],
  tools:[786,581,183,66],suppressor:[1388,213,138,58],ammo:[1326,210,44,62],
  flare:[844,200,56,67],intel:[1473,283,77,62],smoke:[995,853,44,65],aid:[1399,851,76,62],
  scope:[1559,207,84,56],filter:[54,405,90,88],bag:[563,504,208,202]
 }
 const alias={flak:'vest',pistol:'ammo',shell:'ammo',medbag:'med',face1:'face',spoiled:'fresh',splint:'aid',outer:'torso',gun3:'flare',gun4:'smoke'}
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const icon=(key,label)=>{
  const k=alias[key]||key,a=art[k]||art[alias[k.replace(/\d$/,'')]||k.replace(/\d$/,'')]
  if(!a&&key.startsWith('gun')&&weaponArt)return weaponArt(+key.slice(3))
  if(!a)return '<strong>'+esc(label.slice(0,9))+'</strong>'
  const [x,y,w,h]=a
  return '<i class="pic-'+k+'"><u style="width:min(100cqw,'+(100*w/h)+'cqh);aspect-ratio:'+w+'/'+h+';background-size:'+167200/w+'% '+94100/h+'%;background-position:'+100*x/(1672-w)+'% '+100*y/(941-h)+'%"></u></i>'
 }
 let weaponArt,root,view,selected='',prefs,identity,dragging,refresh
 window.fieldPack=ctx=>{
  const {host,p,f,items,guns,clothes,weight,source,stock,send,close,open,used,limit,enabled,gear,footer}=ctx
  weaponArt=ctx.weaponArt
  if(!root){
    root=host.attachShadow({mode:'open'})
    root.innerHTML='<link rel="stylesheet" href="'+location.origin+'/field-pack.css?v=1"><div class="sheet"></div>'
    view=root.querySelector('.sheet')
    new MutationObserver(()=>{if(host.hidden){selected='';dragging=null;parent.document.querySelector('#fieldTools')?.style.removeProperty('visibility')}}).observe(host,{attributes:true,attributeFilter:['hidden']})
  }
  if(dragging){refresh=()=>window.fieldPack(ctx);return}
  parent.document.querySelector('#fieldTools')?.style.setProperty('visibility','hidden')
  host.onclick=null
  const key='meridian.pack.1.'+(p.file200||ctx.name||f.id)
  if(identity!==key){
    identity=key;selected=''
    prefs=null
   try{prefs=JSON.parse(localStorage.getItem(key))}catch{}
    prefs??={positions:{},quick:['gun0','med','food','cell','gun1','suppressor']}
  }
  const redraw=()=>window.fieldPack(ctx)
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}redraw()}
  const list=[],worn=[],near=[],groups=[[],[],[]]
  const item=(key,label,n,place='carry',info='')=>({key,label,n,place,info,id:place+'-'+key})
  const weapon=(idx,place,obj)=>item('gun'+idx,guns[idx].name,obj.loaded+'/'+guns[idx].cap,place,obj.reserve+' reserve')
  for(const [k,v] of Object.entries(items)){
    const slot=v[2],n=slot==null?p.bag[k]:slot===3||slot===4?p.loaded[slot]:p.reserve[slot]
    if(n)list.push(item(k,v[0],n))
    if(stock?.[k])near.push(item(k,v[0],stock[k],'loot'))
  }
  for(const [i,g] of guns.entries()){
    if(p.owned[i]&&i!==3&&i!==4)list.push(weapon(i,'carry',{loaded:p.loaded[i],reserve:p.reserve[i]}))
    if(stock&&f.loot.arms?.[i])near.push(weapon(i,'loot',f.loot.arms[i]))
  }
  const current=list.find(t=>t.key==='gun'+p.slot)||list.find(t=>t.key===(p.slot===3?'flare':'smoke'))
  worn.push(item('helmet','Steel helmet',p.helmet,'worn'),item(p.plate?'vest':'flak',p.plate?'Plate vest':'Flak jacket',p.vest,'worn'))
  for(const k of ['face','torso','outer','legs','feet']){
    const n=p.outfit?.[k]||0,c=clothes?.[k]?.[n]
    if(c)worn.push(item(k,c[0],n||'','worn',k==='face'&&n?'Filter '+Math.ceil(p.filterLife/1.2)+'%':'Warmth '+c[1]+' · Cooling '+c[2]+' · Rain '+c[3]+'%'))
  }
  for(const t of list){
    if(t===current)continue
    const g=/^(food|fresh|cell|intel|cartridge|geiger|med|remedy)$/.test(t.key)?0:/^(gun|ak|pistol|shell|smoke|flare|suppressor)/.test(t.key)?1:2
    groups[prefs.positions[t.key]?.g??g].push(t)
  }
  const all=[...list,...worn,...near]
  const focus=all.find(t=>t.id===selected)||near[0]||current||list[0]||worn[0]
  selected=focus.id
  const tile=(t,cls='')=>'<button class="tile '+cls+(focus.id===t.id?' active':'')+'" data-id="'+t.id+'" title="'+esc(t.label)+'" aria-label="'+esc(t.label+' '+t.n)+'" draggable="'+(t.place!=='worn')+'">'+((cls==='slot'&&!t.n&&['helmet','flak','vest','outer','face'].includes(t.key))?'<small>'+esc(t.key==='face'?'No mask':t.key==='outer'?'No jacket':t.key==='helmet'?'Head':'Armour')+'</small>':icon(t.key,t.label))+(t.n!==''&&cls!=='slot'?'<b>'+esc(t.n)+'</b>':'')+'</button>'
  const grid=(arr,g,min)=>{
    const cells=[]
    for(const t of arr){
      const pos=prefs.positions[t.key]
      if(pos?.g===g&&pos.i<48&&!cells[pos.i])cells[pos.i]=t
    }
    for(const t of arr)if(!cells.includes(t)){let i=0;while(cells[i])i++;cells[i]=t}
    return '<div class="grid" data-group="'+g+'">'+Array.from({length:Math.max(min,Math.ceil(cells.length/6)*6)},(_,i)=>'<div data-cell="'+i+'">'+(cells[i]?tile(cells[i]):'')+'</div>').join('')+'</div>'
  }
  const action=(op,label,k=focus.key,disabled=false)=>'<button data-op="'+op+'" data-key="'+esc(k)+'" '+(disabled||!enabled?'disabled':'')+'>'+esc(label)+'</button>'
  const k=focus.key,gun=k.startsWith('gun'),idx=+k.slice(3),mod=f.stealth
  let commands='',detail=focus.info
  if(focus.place==='loot')commands+=action('take','Take',k,gun&&p.owned[idx])
  else if(focus.place==='worn'){
    if(clothes?.[k]&&p.outfit?.[k])commands+=action('garment','Remove',k+':0')
    if(k==='face'&&p.outfit?.face)commands+=action('garment','Replace filter','filter:1',!p.bag.cartridge)
    if(k==='vest'&&p.plate&&p.vest===1)commands+=action('repair','Patch plate',k,!p.bag.parts)
  }else{
    if(gun&&(!current||focus!==current||p.holstered))commands+=action('equip','Equip')
    if(gun&&focus===current)commands+=action('reload','Reload',k,!p.reserve[idx]||p.loaded[idx]>=guns[idx].cap)
    if(['smoke','flare'].includes(k))commands+=action('equip','Equip','gun'+items[k][2])
    if(['food','fresh','spoiled','cell'].includes(k))commands+=action('use',k==='cell'?'Replace battery':k==='spoiled'?'Eat · illness risk':'Eat')
    if(k==='spoiled')commands+=action('use','Discard one','discard')
    if(['helmet','vest','flak'].includes(k))commands+=action('wear','Fit')
    const garment=k.match(/^(face|legs|torso|outer|feet)(\d)$/)
    if(garment)commands+=action('garment','Wear',garment[1]+':'+garment[2])
    if(k==='med')detail='Used automatically during Medical Aid'
    if(k==='cartridge')commands+=action('garment','Replace filter','filter:1',!p.outfit?.face)
    if((k==='suppressor'||focus===current)&&mod&&(mod.mod||mod.spares)){
      const life=mod.mod?.life||mod.nextLife
      detail+=(detail?' · ':'')+'Suppressor '+(life||0)+'/80'
      commands+=action('toggleCan',mod.mod?.on?'Remove suppressor':'Fit to '+mod.weapon,k,!mod.fit)
    }
    if(stock&&(!gun||idx>=5))commands+=action('store',source?.bay?'Store · Shift stack':'Store',k,gun&&!!f.loot.arms?.[idx])
  }
  const operator=p.sprite==='natasha'||/natasha|natalia/i.test(ctx.name)
  const prev=[...view.querySelectorAll('.scroll')].map(el=>el.scrollTop)
  view.innerHTML=`<div class="top"><h1>FIELD <em>/</em> INVENTORY</h1><span>${esc(ctx.name)}</span><button data-op="close">ESC ×</button></div>
  <main><section><h2>Equipped</h2><div class="gear">${operator?icon('natalia','Natalia'):icon('bag','Field pack')}${worn.map(t=>tile(t,'slot')).join('')}</div>
  ${current?tile(current,'gun'):''}<div class="stats">HP ${p.health}/4 · STA ${Math.ceil(p.energy)}% · BAT ${Math.ceil(p.power)}%</div></section>
  <section><h2>Carried <small>PACK ${used} / ${limit}</small></h2><div class="scroll">${groups.map((arr,i)=>'<h3>'+['Pockets','Vest','Backpack'][i]+'</h3>'+grid(arr,i,[6,12,12][i])).join('')}<p>Drag stacks to organise · Drop on a shortcut to pin</p></div></section>
  <aside><section><h2>Nearby</h2><div class="scroll" data-loot>
  ${f.loot.options.map(o=>'<button class="source '+(source?.id===o.id?'active':'')+'" data-source="'+o.id+'">'+esc(o.name)+'</button>').join('')}
  ${source?(source.bay?gear:'')+'<div class="loot">'+near.map(t=>tile(t)).join('')+'</div>'+(near.length?action('take','Take all [A]','all'):stock?'<p>Empty</p>':'<p>Searching…</p>'):f.loot.options.length?'':'<p>Move closer to a container, body or loose supplies.</p>'}
  </div></section><section><h2>Item inspector</h2><div class="scroll"><div class="inspect">${icon(k,focus.label)}<div><strong>${esc(focus.label)}</strong><p>${esc(detail||('Quantity '+focus.n))}</p></div></div>${commands}${k==='intel'?footer:''}</div></section></aside></main>
  <footer><div><strong>${weight?weight.kg+' / '+weight.limit+' kg':used+' / '+limit+' slots'}</strong><progress max="${weight?.limit||limit}" value="${weight?.kg??used}"></progress></div><span>Quick slots<small>1–6 select</small></span>
  ${prefs.quick.map((key,i)=>{const t=list.find(a=>a.key===key);return '<div data-pin="'+i+'"><small>'+(i+1)+'</small>'+(t?tile(t):'')+'</div>'}).join('')}</footer>`
  view.querySelectorAll('.scroll').forEach((el,i)=>el.scrollTop=prev[i]||0)
  const run=(op,key,shift=false)=>{
    if(op==='close')return close()
    if(!enabled)return
    if(op==='equip'){close();return ctx.equip(+key.slice(3))}
    if(op==='unload198'){close();return send({cmd:'tractor',key:'unload:'+key})}
    if(op==='garment')return send({cmd:'tractor',key:'wear:'+key})
    if(op==='take'||op==='store'){
      if(stock)send({cmd:op,item:key,stack:!!source.bay&&shift,source:source.id,version:source.version})
    }else send({cmd:op,item:key})
  }
  view.oncontextmenu=e=>{
    const pin=e.target.closest('[data-pin]')
    if(!pin)return
    e.preventDefault();prefs.quick[+pin.dataset.pin]=null;save()
  }
  view.onclick=e=>{
    const el=e.target.closest('button')
    if(!el||el.disabled)return
    const d=el.dataset
    if(d.source!=null)return open(f.loot.options.find(o=>o.id===+d.source))
    if(d.id){selected=d.id;redraw();return}
    run(d.op||d.action,d.key,e.shiftKey)
  }
  view.ondragstart=e=>{
    const id=e.target.closest('[data-id]')?.dataset.id
    dragging=all.find(t=>t.id===id)
    if(dragging)e.dataTransfer.setData('text/plain',id)
  }
  view.ondragover=e=>{if(dragging)e.preventDefault()}
  view.ondrop=e=>{
    e.preventDefault()
    const t=dragging
    if(!t)return
    const pin=e.target.closest('[data-pin]'),cell=e.target.closest('[data-cell]')
    if(t.place==='loot'&&cell)run('take',t.key)
    else if(t.place==='carry'){
      if(pin)prefs.quick[+pin.dataset.pin]=t.key
      else if(cell&&t!==current){
        const other=cell.querySelector('[data-id]'),swap=all.find(a=>a.id===other?.dataset.id)
        const from=view.querySelector('.grid [data-id="'+t.id+'"]')?.parentElement
        if(swap&&from)prefs.positions[swap.key]={g:+from.parentElement.dataset.group,i:+from.dataset.cell}
        prefs.positions[t.key]={g:+cell.parentElement.dataset.group,i:+cell.dataset.cell}
      }else if(e.target.closest('[data-loot]')&&(!t.key.startsWith('gun')||+t.key.slice(3)>=5))run('store',t.key,e.shiftKey)
    }
    dragging=null;save();const update=refresh;refresh=null;update?.()
  }
  view.ondragend=()=>{dragging=null;(refresh||redraw)();refresh=null}
 }
})()

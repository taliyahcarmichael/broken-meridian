// The grid organises stacks. Counts, usable equipment and transfers always come from the field server.
(()=>{
 const art={
  natalia:[175,151,200,469],helmet:[44,170,106,94],face:[46,283,104,101],cartridge:[46,400,104,95],
  vest:[403,171,102,94],torso:[403,282,102,102],legs:[407,399,94,97],feet:[402,515,105,95],
  gun0:[50,669,354,113],ak:[571,331,60,104],med:[852,335,135,102],geiger:[1007,331,63,103],
  food:[575,205,63,57],fresh:[633,205,76,53],parts:[996,501,73,69],cell:[1322,290,61,58],
  tools:[786,581,183,66],suppressor:[1388,213,138,58],ammo:[1326,210,44,62],
  flare:[844,200,56,67],intel:[1473,283,77,62],smoke:[1051,850,42,61],aid:[1399,851,76,62],
  scope:[1559,207,84,56],filter:[54,405,90,88],bag:[563,504,208,202]
 }
 const alias={scoutPack:"bag",expeditionPack:"bag",fieldPack:"bag",flak:'vest',pistol:'ammo',shell:'ammo',medbag:'med',face1:'face',spoiled:'fresh',splint:'aid',outer:'torso',gun3:'flare',gun4:'smoke'}
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const icon=(key,label)=>{
  if(key.startsWith('mag'))key=/^mag(1|5|6)_/.test(key)?'ammo':'ak'
  else if(key==='ak')key='ammo'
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
    root.innerHTML='<link rel="stylesheet" href="'+location.origin+'/field-pack.css?v=2"><div class="sheet"></div><div class="tip" role="tooltip" hidden></div>'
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
  const names={scoutPack:'Scout pack',fieldPack:'Field pack',expeditionPack:'Expedition pack'}
  const pack=f.packing,layout=f.loot.layout
  function fill(a,layout,loot){
    if(!layout)return
    const base=new Map(a.map(t=>[t.key,t]))
    a.length=0
    for(const [uid,n,w,h,g,i,r] of layout.entries){
      const k=uid.split('~')[0],m=/^mag(\d+)_(\d+)$/.exec(k)
      let t=base.get(k)
      if(m){
        const slot=+m[1],mag=+m[2],rounds=(loot?f.loot.mags:p.mags)?.[slot]?.[mag]
        const loose=p.reserve[slot]-(p.mags?.[slot]||[]).reduce((s,v)=>s+v,0)
        t={...item(k,guns[slot].name+' magazine',rounds+'/'+guns[slot].cap,loot?'loot':'carry','Mag '+(mag+1)+' · '+loose+' loose rounds'),slot,mag,rounds,loose}
      }
      t??=item(k,names[k]||items[k]?.[0]||k,n,loot?'loot':'carry')
      a.push({...t,n:m||k.startsWith('gun')?t.n:n,id:t.place+'-'+uid,uid,g,i,w:r?h:w,h:r?w:h,r})
    }
    if(!loot)for(const key of ['gun0','gun1'])if(base.has(key))a.push(base.get(key))
  }
  fill(list,pack,false)
  if(stock)fill(near,layout,true)
  const holster=list.filter(t=>['gun0','gun1'].includes(t.key))
  const overflow=list.filter(t=>t.g===-1)
  const active=list.find(t=>t.key===current?.key)||current
  const usedSpace=pack?.used.reduce((s,n)=>s+n,0)??used,maxSpace=pack?.rows.reduce((s,n)=>s+6*n,0)??limit
  for(const t of list){
    if(pack){if(t.g>=0)groups[t.g].push(t);continue}
    if(t===current)continue
    const g=/^(food|fresh|cell|intel|cartridge|geiger|med|remedy)$/.test(t.key)?0:/^(gun|ak|pistol|shell|smoke|flare|suppressor)/.test(t.key)?1:2
    groups[prefs.positions[t.key]?.g??g].push(t)
  }
  const all=[...list,...worn,...near]
  const focus=all.find(t=>t.id===selected)||near[0]||active||list[0]||worn[0]
  selected=focus.id
  const tile=(t,cls='')=>'<button class="tile '+cls+(focus.id===t.id?' active':'')+'" data-id="'+t.id+'" aria-label="'+esc(t.label+' '+t.n)+'" draggable="'+(t.place!=='worn')+'">'+((cls==='slot'&&!t.n&&['helmet','flak','vest','outer','face'].includes(t.key))?'<small>'+esc(t.key==='face'?'No mask':t.key==='outer'?'No jacket':t.key==='helmet'?'Head':'Armour')+'</small>':icon(t.key,t.label))+(t.n!==''&&cls!=='slot'?'<b>'+esc(t.n)+'</b>':'')+'</button>'
  const grid=(arr,g,min,layout=pack)=>{
    const rows=layout?.rows[g]||Math.ceil(Math.max(arr.length,min)/6)
    const cells=Array.from({length:rows*6},(_,i)=>'<div class="cell" data-cell="'+i+'" style="grid-column:'+((i%6)+1)+';grid-row:'+(Math.floor(i/6)+1)+'"></div>').join('')
    const tiles=arr.map((t,index)=>{
      const i=t.i??index
      return '<div class="piece" data-cell="'+i+'" style="grid-column:'+((i%6)+1)+' / span '+(t.w||1)+';grid-row:'+(Math.floor(i/6)+1)+' / span '+(t.h||1)+'">'+tile(t)+'</div>'
    }).join('')
    return '<div class="grid" data-group="'+g+'">'+cells+tiles+'</div>'
  }
  const tip=root.querySelector('.tip')
  const describe=t=>[t.info,t.w?t.w+' × '+t.h+' cells':'',names[t.key]?({scoutPack:12,fieldPack:24,expeditionPack:36})[t.key]+' cells when worn':'',
    t.key==='suppressor'&&t.place==='carry'?(f.stealth?.mod?.life||f.stealth?.nextLife||0)+'/80 uses':'',
    ({food:'Eat to restore energy and reduce hunger',cell:'Restores flashlight battery',med:'Used during medical aid',parts:'Equipment and vehicle repairs',ak:'Loose rifle ammunition',pistol:'Loose pistol ammunition'})[t.key]].filter(Boolean).join(' · ')
  function hover(e){
    const el=e.target.closest('[data-id]'),t=all.find(a=>a.id===el?.dataset.id)
    if(!t||dragging){tip.hidden=true;return}
    tip.innerHTML='<strong>'+esc(t.label)+(t.n!==''?' · '+esc(t.n):'')+'</strong><div>'+esc(describe(t))+'</div>'
    tip.hidden=false
    const rect=el.getBoundingClientRect(),x=e.clientX||rect.right,y=e.clientY||rect.top
    tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-10,x+15))+'px'
    tip.style.top=Math.max(8,y+tip.offsetHeight+20>innerHeight?y-tip.offsetHeight-10:y+16)+'px'
  }
  tip.hidden=true;view.onpointermove=hover;view.onfocusin=hover
  view.onpointerleave=view.onfocusout=()=>tip.hidden=true
  const nearHTML=layout&&near.length?grid(near.filter(t=>t.g>=0),0,6,{rows:[source.bay?layout.rows[0]:Math.max(1,...near.map(t=>Math.floor(t.i/6)+t.h))]})+'<div class="loot">'+near.filter(t=>t.g<0).map(t=>tile(t)).join('')+'</div>':'<div class="loot">'+near.map(t=>tile(t)).join('')+'</div>'
  const carryHTML=(overflow.length?'<h3>Overflow · move or store</h3><div class="loot">'+overflow.map(t=>tile(t)).join('')+'</div>':'')+groups.map((arr,i)=>'<h3>'+['Pockets','Vest',names[p.packType]||'Field pack'][i]+' <small>'+(pack?pack.used[i]+' / '+6*pack.rows[i]:'')+'</small></h3>'+grid(arr,i,[6,12,12][i])).join('')
  const action=(op,label,k=focus.key,disabled=false)=>'<button data-op="'+op+'" data-key="'+esc(k)+'" '+(disabled||!enabled?'disabled':'')+'>'+esc(label)+'</button>'
  const k=focus.key,gun=k.startsWith('gun'),idx=+k.slice(3),mod=f.stealth
  let commands='',detail=focus.info
  if(focus.place==='loot')commands+=action('take','Take',k,gun&&p.owned[idx])
  else if(focus.mag!=null){
    if(focus.slot===p.slot)commands+=action('swapMag','Reload with this',k,!focus.rounds||p.holstered)
    commands+=action('loadMag','Fill',k,focus.loose<=0||focus.rounds>=guns[focus.slot].cap)
    if([0,1].includes(focus.slot))commands+=action('emptyMag','Unload',k,!focus.rounds)
    if(stock)commands+=action('store','Store')
  }
  else if(focus.place==='worn'){
    if(clothes?.[k]&&p.outfit?.[k])commands+=action('garment','Remove',k+':0')
    if(k==='face'&&p.outfit?.face)commands+=action('garment','Replace filter','filter:1',!p.bag.cartridge)
    if(k==='vest'&&p.plate&&p.vest===1)commands+=action('repair','Patch plate',k,!p.bag.parts)
  }else{
    if(names[k])commands+=action('swapPack','Wear pack',k,p.packType===k)
    if(gun&&(!current||focus!==active||p.holstered))commands+=action('equip','Equip')
    if(gun&&focus===active)commands+=action('reload','Reload',k,!p.reserve[idx]||p.loaded[idx]>=guns[idx].cap)
    if(['smoke','flare'].includes(k))commands+=action('equip','Equip','gun'+items[k][2])
    if(['food','fresh','spoiled','cell'].includes(k))commands+=action('use',k==='cell'?'Replace battery':k==='spoiled'?'Eat · illness risk':'Eat')
    if(k==='spoiled')commands+=action('use','Discard one','discard')
    if(['helmet','vest','flak'].includes(k))commands+=action('wear','Fit')
    const garment=k.match(/^(face|legs|torso|outer|feet)(\d)$/)
    if(garment)commands+=action('garment','Wear',garment[1]+':'+garment[2])
    if(k==='med')detail='Used automatically during Medical Aid'
    if(k==='cartridge')commands+=action('garment','Replace filter','filter:1',!p.outfit?.face)
    if((k==='suppressor'||focus===active)&&mod&&(mod.mod||mod.spares)){
      const life=mod.mod?.life||mod.nextLife
      detail+=(detail?' · ':'')+'Suppressor '+(life||0)+'/80'
      commands+=action('toggleCan',mod.mod?.on?'Remove suppressor':'Fit to '+mod.weapon,k,!mod.fit)
    }
    if(stock&&(!gun||idx>=5))commands+=action('store',source?.bay?'Store · Shift stack':'Store',k,gun&&!!f.loot.arms?.[idx])
  }
  if(focus.place==='carry'&&focus.w!==focus.h&&focus.g>=0)commands+=action('rotate','Rotate')
  const operator=p.sprite==='natasha'||/natasha|natalia/i.test(ctx.name)
  const prev=[...view.querySelectorAll('.scroll')].map(el=>el.scrollTop)
  view.innerHTML=`<div class="top"><h1>FIELD <em>/</em> INVENTORY</h1><span>${esc(ctx.name)}</span><button data-op="close">ESC ×</button></div>
  <main><section><h2>Equipped</h2><div class="gear">${operator?icon('natalia','Natalia'):icon('bag','Field pack')}${worn.map(t=>tile(t,'slot')).join('')}</div>
  <div class="sling">${holster.map(t=>tile(t,'gun')).join('')}</div><div class="stats">HP ${p.health}/4 · STA ${Math.ceil(p.energy)}% · BAT ${Math.ceil(p.power)}%</div></section>
  <section><h2>Carried <small>${usedSpace} / ${maxSpace} CELLS</small></h2><div class="scroll">${carryHTML}${action('arrange','Auto-pack')} <small>Drag to move or pin · Hover for details</small></div></section>
  <aside><section><h2>Nearby</h2><div class="scroll" data-loot>
  ${f.loot.options.map(o=>'<button class="source '+(source?.id===o.id?'active':'')+'" data-source="'+o.id+'">'+esc(o.name)+'</button>').join('')}
  ${source?(source.bay?gear:'')+nearHTML+(near.length?action('take','Take all [A]','all'):stock?'<p>Empty</p>':'<p>Searching…</p>'):f.loot.options.length?'':'<p>Move closer to a container, body or loose supplies.</p>'}
  </div></section><section><h2>Actions</h2><div class="scroll"><div class="inspect">${icon(k,focus.label)}<div><strong>${esc(focus.label)}</strong><p>${esc(detail||describe(focus)||('Quantity '+focus.n))}</p></div></div>${commands}${k==='intel'?footer:''}</div></section></aside></main>
  <footer><div><strong>${weight?weight.kg+' / '+weight.limit+' kg':used+' / '+limit+' slots'}</strong><progress max="${weight?.limit||limit}" value="${weight?.kg??used}"></progress></div><span>Quick slots<small>1–6 select</small></span>
  ${prefs.quick.map((key,i)=>{const t=list.find(a=>a.key===key);return '<div data-pin="'+i+'"><small>'+(i+1)+'</small>'+(t?tile(t):'')+'</div>'}).join('')}</footer>`
  view.querySelectorAll('.scroll').forEach((el,i)=>el.scrollTop=prev[i]||0)
  const run=(op,key,shift=false)=>{
    if(op==='close')return close()
    if(!enabled)return
    if(op==='rotate')return send({cmd:'moveStack',item:focus.uid,group:focus.g,cell:focus.i,rotate:!focus.r})
    if(['swapMag','loadMag','emptyMag'].includes(op))return send({cmd:op==='swapMag'?'reload':op,weapon:focus.slot,mag:focus.mag})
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
    tip.hidden=true
    dragging=all.find(t=>t.id===id)
    if(dragging)e.dataTransfer.setData('text/plain',id)
  }
  view.ondragover=e=>{if(dragging)e.preventDefault()}
  view.ondrop=e=>{
    e.preventDefault()
    const t=dragging
    if(!t)return
    const pin=e.target.closest('[data-pin]'),cell=e.target.closest('[data-cell]')
    if(t.place==='loot'&&cell&&!e.target.closest('[data-loot]'))run('take',t.key)
    else if(t.place==='carry'){
      if(pin)prefs.quick[+pin.dataset.pin]=t.key
      else if(e.target.closest('[data-loot]')&&(!t.key.startsWith('gun')||+t.key.slice(3)>=5))run('store',t.key,e.shiftKey)
      else if(cell&&t.uid)send({cmd:'moveStack',item:t.uid,group:+cell.parentElement.dataset.group,cell:+cell.dataset.cell,rotate:!!t.r})
    }
    dragging=null;save();const update=refresh;refresh=null;update?.()
  }
  view.ondragend=()=>{dragging=null;(refresh||redraw)();refresh=null}
 }
})()

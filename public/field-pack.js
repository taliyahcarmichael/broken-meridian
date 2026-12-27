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
 const alias={damagedVest:"vest",scoutPack:"bag",expeditionPack:"bag",fieldPack:"bag",flak:'vest',pistol:'ammo',shell:'ammo',medbag:'med',face1:'face',spoiled:'fresh',splint:'aid',outer:'torso',gun3:'flare',gun4:'smoke'}
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 // Side profiles in pixel units. Shared materials keep small hardware legible at slot scale.
 const profiles={}
 function profile(id,w,h,paint){
  let paths=''
  const steel=['#9da7a8','#555f66','#293039'],wood=['#e39a57','#a9552c','#542915'],black=['#6d7273','#34383e','#191b21'],silver=['#f9efd6','#b7b3a9','#6b6860']
  function block(x,y,a,b,c=steel,skew=0){
   paths+='<g transform="translate('+x+' '+y+') skewX('+skew+')">'
   const rect=(x,y,w,h,f)=>paths+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>'
   rect(-1,-1,a+2,b+2,'#0b0d10')
   rect(0,0,a,b,c[2]);rect(0,0,a,b-1,c[1]);rect(1,0,a-1,1,c[0])
   if(b>4)rect(1,1,1,b-3,c[0])
   paths+='</g>'
  }
  function rib(x,y,n,h){for(let j=0;j<n;j++)block(x+j*3,y,1,h,black)}
  paint(block,rib,steel,wood,black,silver)
  profiles[id]='<svg aria-hidden="true" viewBox="-2 -2 '+(w+4)+' '+(h+4)+'" shape-rendering="crispEdges">'+paths+'</svg>'
 }
 profile('slungAK',104,32,(b,r,s,w,k)=>{
  b(1,11,25,7,w,-9);b(0,11,3,12,k);b(24,9,37,9,k)
  b(32,17,6,12,w,15);b(44,17,8,9,w,-10);b(44,23,9,6,w,-28)
  b(59,10,18,6,w);b(62,6,11,4,w);b(76,10,27,3,k);b(94,4,3,6,k);b(40,6,16,3)
 })
 for(const [id,len,height] of [[1,39,25],[5,33,23],[6,28,21]]){
  profile('gun'+id,len+4,height,(b,r,s,w,k,l)=>{
   b(10,7,12,7,k);b(12,8,8,4);b(13,7,2,4,k,22)
   b(6,8,10,height-10,k,-16);b(2,height-2,11,2)
   b(3,6,len-6,4,id===5?s:k);b(len,3,3,3)
   b(3,0,3,2,k);b(len-5,0,2,2,k)
   b(1,2,len-1,5,id===1?s:id===5?l:k);r(4,3,3,3)
   b(16,3,7,2,s)
   if(id===1)b(24,9,10,2,k)
  })
 }
 for(const [id,len] of [[2,92],[10,45],[11,96],[12,89]]){
  profile('gun'+id,len,19,(b,r,s,w,k)=>{
   const short=id===10,auto=id===11,tac=id===12,x=short?13:28,c=tac?k:w
   b(3,short?9:8,x-2,short?6:9,c,-9);b(1,short?10:8,2,short?6:9,k)
   b(x-9,6,13,6,c);b(x,9,8,5,k);b(x+2,10,4,2,s)
   b(x+10,5,len-x-10,3,s);b(len-4,3,2,2,tac?s:w)
   b(x+10,9,short?19:tac?42:29,3,k)
   b(x,auto?3:5,16,auto?8:6,tac?s:k);b(x+6,6,8,2,s)
   b(x+17,8,short?11:auto?26:19,5,c)
   if(!auto)r(x+19,9,short?3:5,3)
   if(tac){b(29,10,5,9,k,-22);b(30,2,4,3);b(66,4,3,8)}
  })
 }
 for(const id of [7,8,9]){
  const u=id===8,m=id===9
  profile('gun'+id,u?49:m?91:69,28,(b,r,s,w,k)=>{
   b(1,8,24,u?3:7,k);b(1,8,3,11,k)
   b(22,13,6,12,k,-14);b(28,12,8,6,k);b(30,13,4,3)
   b(u?23:37,13,7,14,s,u?0:12)
   b(32,8,u?17:m?59:37,3);b(21,6,u?20:25,9,s)
   b(25,8,11,2,k);b(21,3,3,3)
   b(u?35:46,7,u?9:m?25:16,7,k);r(u?36:48,8,u?3:m?7:4,4)
   b(u?39:m?70:61,3,3,5)
   if(m){b(27,1,15,2);b(40,2,2,4);b(28,2,2,4);b(85,7,6,5,k)}
   if(u)b(29,3,4,3)
  })
 }
 profile('shortMag',12,23,(b,r,s,w,k)=>{b(4,1,6,21,s,-10);b(0,21,8,2,k);r(5,4,1,10)})
 for(const id of ['remedy','radmed'])profile(id,16,22,(b,r,s,w,k,l)=>{
  b(4,1,9,4,l);b(2,6,13,16,w);b(2,10,13,8,id==='remedy'?l:['#ffe695','#e0aa35','#87651d']);b(7,11,3,6,k);b(5,13,7,2,k)
 })
 profile('thermometer',32,10,(b,r,s,w,k,l)=>{b(1,4,18,3);b(13,2,18,7,l);b(16,3,8,4,k);b(27,4,2,2,w)})
 const icon=(key,label)=>{
  if(key.startsWith('mag'))key=/^mag(1|5|6)_/.test(key)?'shortMag':'ak'
  else if(key==='ak')key='ammo'
  if(profiles[key])return profiles[key]
  const k=alias[key]||key,a=art[k]||art[alias[k.replace(/\d$/,'')]||k.replace(/\d$/,'')]
  if(!a&&key.startsWith('gun')&&weaponArt)return weaponArt(+key.slice(3))
  if(!a)return '<strong>'+esc(label.slice(0,9))+'</strong>'
  const [x,y,w,h]=a
  return '<i class="pic-'+k+'"><u style="width:min(100cqw,'+(100*w/h)+'cqh);aspect-ratio:'+w+'/'+h+';background-size:'+167200/w+'% '+94100/h+'%;background-position:'+100*x/(1672-w)+'% '+100*y/(941-h)+'%"></u></i>'
 }
 let weaponArt,root,view,selected='',prefs,identity,dragging,refresh
 // Shared by the field shadow root and Personnel. Coordinates match the 793x1983 plates.
 function equipmentModel(p,name){
  if(p.sprite==='pc01'||/^nikolai\s+morozov$/i.test(String(name).trim()))return '<svg class="model" viewBox="0 0 720 1728" aria-label="Field portrait"><image width="720" height="1728" href="'+location.origin+'/assets/pc01/inventory.webp"/></svg>'
  const standard=window.standardUniform?.(p.bodyTemplate,p.outfit,p)
  if(standard&&p.sprite!=='natasha'&&p.sprite!=='tereza'&&!/^(Tereza Vladimirovna|Natalia Dmitrievna)\b/i.test(name))return standard
  if(p.sprite!=='tereza'&&!/^tereza\s+vladimirovna\b/i.test(String(name).trim()))return model(p,p.sprite==='natasha'||/natasha|natalia/i.test(name))
  const o=p.outfit||{},layers=[]
  const layer=(id,svg)=>layers.push('<g data-layer="'+id+'">'+svg+'</g>')
  const plate=(name,style='')=>'<image width="793" height="1983" href="'+location.origin+'/tereza-'+name+'.webp" style="'+style+'"/>'
  const cut=(id,points,filter='',source='kit')=>layer(id,plate(source,'clip-path:polygon('+points.split(' ').map(pair=>pair.split(',').map(x=>x+'px').join(' ')).join(',')+');filter:'+filter))
  layer('base',plate('base'))
  const tint=['','sepia(.8) brightness(1.5)','grayscale(.75) brightness(.78)','']
  if(o.torso)cut('shirt','291,374 311,361 336,404 384,437 423,437 451,414 445,368 468,385 526,509 537,556 520,592 518,700 551,815 458,840 273,820 319,687 276,554 315,492 324,428',['','sepia(1) brightness(3.2)','brightness(1.5)','sepia(1) hue-rotate(20deg) brightness(1.8) saturate(1.6)'][o.torso],'shirt')
  if(o.legs||o.outer===3)cut('trousers','222,824 269,823 283,762 528,762 620,1020 620,1628 380,1628 382,1300 392,1140 318,1350 292,1630 85,1630 85,1118 220,1118 213,970 218,950',o.outer===3?'sepia(1) brightness(1.7)':tint[o.legs])
  if(o.feet)cut('boots','40,1616 640,1616 640,1983 40,1983',tint[o.feet])
  if(o.outer)cut('outer','95,370 241,376 318,329 423,314 575,377 650,754 571,790 514,769 291,759 240,742 121,768',['','','grayscale(.65) brightness(1.4)','sepia(1) brightness(2)'][o.outer])
  // Trace each wearable in native coordinates. The sleeve and hair occlude the pack.
  const fit=(id,path,filter='')=>cut(id,path,filter,'rig')
  if(p.packType){
   fit('pack','8,285 165,286 153,348 137,421 121,488 129,619 155,590 149,635 133,662 145,690 126,720 129,765 146,777 144,826 5,828')
   fit('pack-strap','213,374 249,352 285,350 314,415 320,473 296,571 253,684 265,569 275,483 267,409 245,382')
  }
  if(p.vest)fit('armour','226,364 257,346 284,345 311,360 383,453 402,466 476,464 474,421 453,377 472,364 503,446 533,513 548,584 557,598 569,737 535,745 527,789 306,773 315,630 358,512 356,475 296,411 270,376',p.plate?'':'grayscale(.65)')
  if(p.owned?.[0]&&Number(p.slot)===0){
   fit('weapon','550,34 630,34 577,383 617,542 662,704 724,830 646,877 604,763 615,746 598,699 594,593 549,446 520,398 509,347 527,290')
   fit('sling','467,343 496,350 524,375 565,453 616,548 650,694 622,665 582,563 505,392')
  }
  if(o.face)fit('mask','277,182 325,164 359,145 429,133 474,142 474,201 461,233 481,224 523,241 526,275 496,327 449,314 436,319 389,309 313,265 283,225')
  if(p.helmet)fit('helmet','187,0 509,0 504,153 492,190 474,195 473,149 453,136 405,135 360,145 301,171 275,187 207,209 187,194')
  return '<svg class="model" aria-label="Tereza · current equipment" viewBox="-260 -64 1320 2070"><rect x="-260" y="-64" width="1320" height="2070" fill="#041218"/>'+layers.join('')+'</svg>'
 }
 window.meridianEquipment={model:equipmentModel,icon:(key,label)=>Object.hasOwn(profiles,key)||Object.hasOwn(art,key)||Object.hasOwn(alias,key)?icon(key,label):''}
 function model(p,natalia){
  const o=p.outfit||{},src=location.origin+'/field-pack.webp'
  const art=(x,y,w,h,sx,sy,sw,sh,clip='',filter='') =>'<foreignObject x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"><div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;background:url('+src+') '+100*sx/(1672-sw)+'% '+100*sy/(941-sh)+'% / '+167200/sw+'% '+94100/sh+'% no-repeat;clip-path:'+clip+';filter:'+filter+'"></div></foreignObject>'
  const body=(clip='',filter='')=>art(0,0,200,469,175,151,200,469,clip,filter)
  const tint=['grayscale(1) brightness(.62)','sepia(.7) brightness(1.25)','saturate(.45) brightness(.72)','']
  let layers='<rect y="-19" width="200" height="488" fill="#09151b"/> '+body()
  if(natalia&&!p.helmet)layers+=art(0,-12,200,14,175,139,200,14,'polygon(38% 100%,43% 63%,48% 44%,56% 42%,62% 62%,67% 100%)')
  if(!natalia)layers+='<path fill="#0b1519" d="M54 0H150V57H100L91 135H73L70 66H54Z"/><path fill="#736c57" stroke="#312e26" stroke-width="5" d="M81 12L105 3L125 12L131 33L124 54L106 62L87 51Z"/>'
  const outer=['','hue-rotate(60deg) saturate(.65)','grayscale(.75) brightness(1.35)','sepia(1) saturate(3) brightness(1.35)'][o.outer]||tint[o.torso]||''
  if(outer)layers+=body('polygon(12% 36%,23% 18%,36% 14%,51% 22%,69% 15%,81% 23%,85% 36%,76% 37%,73% 27%,34% 29%,28% 36%)',outer)
  if(!p.vest)layers+=art(61,73,106,103,435,299,41,73,'polygon(12% 0,27% 0,42% 10%,76% 4%,91% 14%,99% 100%,1% 100%,5% 50%)',outer)
  else if(!p.plate||p.vest===1)layers+=body('polygon(36% 20%,74% 19%,82% 36%,33% 36%)','grayscale(.7) brightness(.78)')
  if(o.outer===2)layers+='<path d="M65 74L73 58L88 54L103 68L129 69L136 57L147 79L116 92L89 82Z" fill="#90816b" stroke="#352d23" stroke-width="5"/><path d="M70 75L78 61L90 63L113 79L139 70" stroke="#cab896" stroke-width="6" fill="none"/>'
  if(o.outer===3||o.legs!==3)layers+=body('polygon(32% 40%,73% 40%,81% 58%,76% 69%,79% 84%,54% 84%,53% 52%,33% 85%,10% 85%,18% 72%)',o.outer===3?outer:tint[o.legs])
  if(o.feet===1||o.feet===2)layers+=body('polygon(0 85%,100% 85%,100% 100%,0 100%)',o.feet===1?'sepia(.9) brightness(1.8)':'grayscale(1) brightness(1.45)')
  if(o.feet===0)layers+='<path fill="#0a151a" d="M9 394H58V469H9ZM103 392H190V469H103Z"/><path fill="#57554b" stroke="#24241e" stroke-width="4" d="M35 395H52L49 430L55 447L51 455H23L24 445L32 428ZM122 393H143L144 426L164 439L173 441L175 449H147L118 441L119 426Z"/><path stroke="#8a8470" stroke-width="4" d="M34 404H50M123 402H141M28 442H50M147 439L151 446"/>'
  if(o.face)layers+=art(91,17,59,58,46,283,104,101,'polygon(5% 24%,24% 6%,75% 5%,91% 18%,92% 42%,100% 54%,98% 78%,77% 99%,31% 94%,10% 68%,0 44%)')
  if(p.helmet)layers+=art(59,-8,86,53,44,170,106,94,'polygon(3% 96%,9% 48%,25% 15%,48% 4%,73% 6%,90% 23%,100% 50%,74% 50%,49% 66%,33% 88%)')
  return '<svg class="model" aria-label="Current equipment" viewBox="0 -19 200 488">'+layers+'</svg>'
 }
 function preferences(p,name,id){
  const key='meridian.pack.1.'+(p.file200||name||id)
  if(identity!==key){
    identity=key;selected='';prefs=null
    try{prefs=JSON.parse(localStorage.getItem(key))}catch{}
    if(!Array.isArray(prefs?.quick)||prefs.quick.length!==6)prefs={quick:['gun0','med','food','cell','gun1','suppressor']}
  }
  return key
 }
 function count(p,k){
   if(!k)return ''
   if(/^gun\d+$/.test(k))return p.owned[+k.slice(3)]?p.loaded[+k.slice(3)]:''
   const m=/^mag(\d+)_(\d+)$/.exec(k)
   if(m)return p.mags?.[m[1]]?.[m[2]]??''
   if(k==='flare'||k==='smoke')return p.loaded[k==='flare'?3:4]||''
   if(['ak','pistol','shell'].includes(k)){
    const i=['ak','pistol','shell'].indexOf(k)
    return p.reserve[i]-(p.mags?.[i]||[]).reduce((a,n)=>a+n,0)||''
   }
   return p.bag[k]||''
 }
 function usePin(k,{p,send,equip,close,inspect,hint}){
   if(!k||count(p,k)==='')return hint('Empty quick slot')
   if(p.action||p.drag||p.carrying>=0)return hint('Hands busy')
   if(/^gun\d+$/.test(k)||['flare','smoke'].includes(k)){
     close();return equip(k==='flare'?3:k==='smoke'?4:+k.slice(3))
   }
   let cmd
   const m=/^mag(\d+)_(\d+)$/.exec(k)
   if(m&&+m[1]===p.slot&&count(p,k)&&!p.holstered)cmd={cmd:'reload',weapon:p.slot,mag:+m[2]}
   else if(['food','fresh','cell','med'].includes(k))cmd={cmd:'use',item:k}
   else if(k==='suppressor')cmd={cmd:'toggleCan',item:k}
   else if(k==='cartridge')cmd={cmd:'tractor',key:'wear:filter:1'}
   else if(/^(helmet|flak|vest|damagedVest|(face|outer|torso|legs|feet)\d)$/.test(k))cmd={cmd:'wear',item:k}
   else if(k.endsWith('Pack'))cmd={cmd:'swapPack',item:k}
   else return inspect(k)
   close();send(cmd)
 }
 let hud,signature,live
 window.fieldQuickUse=i=>{
   if(!live||!live.ready())return
   usePin(prefs.quick[i],live)
 }
 window.fieldQuickHUD=ctx=>{
   live=ctx;weaponArt=ctx.weaponArt
   const {p,name,id,host,items,guns}=ctx
   preferences(p,name,id)
   if(!hud){
     // The legacy field emblem styles bare i elements as striped triangles.
     const mount=document.createElement('div')
     mount.id='quick26'
     const bar=mount.attachShadow({mode:'open'})
     bar.innerHTML='<link rel="stylesheet" href="'+location.origin+'/field-quick.css?v=1"><div role="group" aria-label="Quick slots"></div>'
     hud=bar.querySelector('div')
     host.append(mount)
     host.classList.add('pinned')
     hud.onclick=e=>{
       const b=e.target.closest('[data-quick]')
       if(b)window.fieldQuickUse(+b.dataset.quick)
     }
   }
   const sig=identity+'|'+p.slot+'|'+p.holstered+'|'+prefs.quick.map(k=>k+':'+count(p,k)).join('|')
   if(signature===sig)return
   signature=sig
   hud.innerHTML=prefs.quick.map((k,i)=>{
     const n=count(p,k),label=k?(items[k]?.[0]||guns[+k.slice(3)]?.name||(/^mag/.test(k)?'Magazine':k)):'Unassigned'
     return '<button data-quick="'+i+'" title="'+esc(label)+'" aria-label="'+(i+1)+' '+esc(label)+'" class="'+(k==='gun'+p.slot&&!p.holstered?'chosen':'')+'" '+(n===''?'disabled':'')+'><kbd>'+(i+1)+'</kbd>'+(k?icon(k,label):'')+'<b>'+n+'</b></button>'
   }).join('')
 }
 const bodies=new Map()
 window.fieldPack=ctx=>{
  const {host,p,f,items,guns,clothes,weight,source,stock,send,close,open,used,limit,enabled,gear,footer}=ctx
  weaponArt=ctx.weaponArt
  if(!root){
    root=host.attachShadow({mode:'open'})
    root.innerHTML='<link rel="stylesheet" href="'+location.origin+'/field-pack.css?v=7"><div class="sheet"></div><div class="tip" role="tooltip" hidden></div>'
    view=root.querySelector('.sheet')
    new MutationObserver(()=>{if(host.hidden){selected='';dragging=null;parent.document.querySelector('#fieldTools')?.style.removeProperty('visibility')}}).observe(host,{attributes:true,attributeFilter:['hidden']})
  }
  if(dragging){refresh=()=>window.fieldPack(ctx);return}
  parent.document.querySelector('#fieldTools')?.style.setProperty('visibility','hidden')
  host.onclick=null
  const key=preferences(p,ctx.name,f.id)
  if(window.readBodyTemplate&&!bodies.has(key)){
   bodies.set(key,'')
   window.readBodyTemplate(p.file200,ctx.name).then(body=>{
    bodies.set(key,body)
    if(body&&identity===key&&!host.hidden){
     const figure=view.querySelector('.gear>.model')
     if(figure)figure.outerHTML=equipmentModel({...p,bodyTemplate:body},ctx.name)
    }
   }).catch(()=>bodies.delete(key))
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
  for(const t of worn){
    if(!t.n)continue
    t.removable=t.key==='vest'&&p.vest===1?'damagedVest':clothes?.[t.key]?t.key+t.n:t.key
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
  const tile=(t,cls='')=>'<button class="tile '+cls+(focus.id===t.id?' active':'')+'" data-id="'+t.id+'" aria-label="'+esc(t.label+' '+t.n)+'" draggable="'+(t.place!=='worn'||!!t.removable)+'">'+((cls==='slot'&&!t.n)?'<small>'+esc(['feet','torso','legs'].includes(t.key)?t.label:t.key==='face'?'No mask':t.key==='outer'?'No jacket':t.key==='helmet'?'Head':'Armour')+'</small>':icon(t.key,t.label))+(t.n!==''&&cls!=='slot'?'<b>'+esc(t.n)+'</b>':'')+'</button>'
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
  const signed=n=>n>0?'+'+n:String(n)
  const climate=ctx.comfort?.(p.outfit)
  const stat=(label,value)=>'<div>'+label+'<b>'+esc(value)+'</b></div>'
  const totals=(climate?stat('Warmth',signed(19-climate.low))+stat('Cooling',signed(climate.high-28))+stat('Rain',climate.rain+'%'):'')+
    stat('Head AL',p.helmet||0)+stat('Torso AL',p.vest||0)+stat('Load',weight?Math.round(100*weight.kg/weight.limit)+'%':'—')
  const compare=t=>{
    if(t.place==='worn')return ''
    const match=/^(face|torso|outer|legs|feet)([1-9])$/.exec(t.key)
    if(match&&climate&&clothes[match[1]]?.[+match[2]]){
      const next=ctx.comfort({...p.outfit,[match[1]]:+match[2]})
      return 'If worn · Warmth '+signed(climate.low-next.low)+' · Cooling '+signed(next.high-climate.high)+' · Rain '+signed(next.rain-climate.rain)+' percentage points · Comfort '+next.low+' to '+next.high+'°C'
    }
    if(['helmet','vest','flak','damagedVest'].includes(t.key)){
      const head=t.key==='helmet'
      return (head?'Head':'Torso')+' armour '+((head?p.helmet:p.vest)||0)+' → '+(t.key==='vest'?2:1)
    }
    return ''
  }
  const describe=t=>[t.info,compare(t),t.w?t.w+' × '+t.h+' cells':'',names[t.key]?({scoutPack:12,fieldPack:24,expeditionPack:36})[t.key]+' cells when worn':'',
    t.key==='suppressor'&&t.place==='carry'?(f.stealth?.mod?.life||f.stealth?.nextLife||0)+'/80 uses':'',
    ({food:'Eat to restore energy and reduce hunger',cell:'Restores flashlight battery',med:'Self-treatment · 3 seconds · +1 HP',parts:'Equipment and vehicle repairs',ak:'Loose rifle ammunition',pistol:'Loose pistol ammunition'})[t.key]].filter(Boolean).join(' · ')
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
    if(focus.removable)commands+=action('unwear','Remove',focus.removable)
    if(k==='face'&&p.outfit?.face)commands+=action('garment','Replace filter','filter:1',!p.bag.cartridge)
    if(k==='vest'&&p.plate&&p.vest===1)commands+=action('repair','Patch plate',k,!p.bag.parts)
  }else{
    if(names[k])commands+=action('swapPack','Wear pack',k,p.packType===k)
    if(gun&&(!current||focus!==active||p.holstered))commands+=action('equip','Equip')
    if(gun&&focus===active)commands+=action('reload','Reload',k,!p.reserve[idx]||p.loaded[idx]>=guns[idx].cap)
    if(['smoke','flare'].includes(k))commands+=action('equip','Equip','gun'+items[k][2])
    if(['food','fresh','spoiled','cell'].includes(k))commands+=action('use',k==='cell'?'Replace battery':k==='spoiled'?'Eat · illness risk':'Eat')
    if(k==='spoiled')commands+=action('use','Discard one','discard')
    if(['helmet','vest','flak','damagedVest'].includes(k))commands+=action('wear','Fit')
    const garment=k.match(/^(face|legs|torso|outer|feet)(\d)$/)
    if(garment)commands+=action('garment','Wear',garment[1]+':'+garment[2])
    if(k==='med'){
      detail='Self-treatment · 3 seconds · +1 HP. Bleeding requires stabilization.'
      commands+=action('use',p.bleed?'Stabilize':'Apply dressing',k,!p.bleed&&p.health>=4)
    }
    if(k==='cartridge')commands+=action('garment','Replace filter','filter:1',!p.outfit?.face)
    if((k==='suppressor'||focus===active)&&mod&&(mod.mod||mod.spares)){
      const life=mod.mod?.life||mod.nextLife
      detail+=(detail?' · ':'')+'Suppressor '+(life||0)+'/80'
      commands+=action('toggleCan',mod.mod?.on?'Remove suppressor':'Fit to '+mod.weapon,k,!mod.fit)
    }
    if(stock&&(!gun||idx>=5))commands+=action('store',source?.bay?'Store · Shift stack':'Store',k,gun&&!!f.loot.arms?.[idx])
  }
  if(focus.place==='carry'&&focus.w!==focus.h&&focus.g>=0)commands+=action('rotate','Rotate')
  const prev=[...view.querySelectorAll('.scroll')].map(el=>el.scrollTop)
  view.innerHTML=`<div class="top"><h1>FIELD <em>/</em> INVENTORY</h1><span>${esc(ctx.name)}</span><small class="vitals">HP ${p.health}/4 · STA ${Math.ceil(p.energy)}% · BAT ${Math.ceil(p.power)}%</small><button data-op="close">ESC ×</button></div>
  <main><section><h2>Equipped</h2><div class="gear">${equipmentModel({...p,bodyTemplate:bodies.get(key)||p.bodyTemplate},ctx.name)}${worn.map(t=>tile(t,'slot')).join('')}</div>
  <div class="sling">${holster.map(t=>tile(t,'gun')).join('')}</div><div class="stats" aria-label="Equipment totals">${totals}</div>
  <div class="climate">${climate?'Comfort '+climate.low+' to '+climate.high+'°C':'Protection'} · ${weight?.over?'Overloaded':weight?(weight.limit-weight.kg).toFixed(1)+' kg free':'HP '+p.health+'/4'}</div></section>
  <section class="carried"><h2>Carried <small>${usedSpace} / ${maxSpace} CELLS</small></h2><div class="scroll">${carryHTML}${action('arrange','Auto-pack')} <small>Drag to move or pin · Hover for details</small></div></section>
  <aside><section><h2>Nearby</h2><div class="scroll" data-loot>
  ${f.loot.options.map(o=>'<button class="source '+(source?.id===o.id?'active':'')+'" data-source="'+o.id+'">'+esc(o.name)+'</button>').join('')}
  ${source?(source.bay?gear:'')+nearHTML+(near.length?action('take','Take all [A]','all'):stock?'<p>Empty</p>':'<p>Searching…</p>'):f.loot.options.length?'':'<p>Move closer to a container, body or loose supplies.</p>'}
  </div></section><section><h2>Actions</h2><div class="scroll">${p.notice?'<small role="status">'+esc(p.notice)+'</small>':''}<div class="inspect">${icon(k,focus.label)}<div><strong>${esc(focus.label)}</strong><p>${esc(detail||describe(focus)||('Quantity '+focus.n))}</p></div></div>${commands}${k==='intel'?footer:''}</div></section></aside></main>
  <footer><div><strong>${weight?weight.kg+' / '+weight.limit+' kg':used+' / '+limit+' slots'}</strong><progress class="${weight?.over?'over':''}" max="${weight?.limit||limit}" value="${weight?.kg??used}"></progress></div><span>Quick slots<small>1–6 use</small></span>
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
    if(d.id&&el.closest('[data-pin]')&&enabled){
      return usePin(prefs.quick[+el.closest('[data-pin]').dataset.pin],{...ctx,hint:()=>{},inspect:k=>{selected=list.find(t=>t.key===k)?.id;redraw()}})
    }
    if(d.id){selected=d.id;redraw();return}
    run(d.op||d.action,d.key,e.shiftKey)
  }
  const zone=k=>['flak','vest','damagedVest'].includes(k)?'vest':k.replace(/\d$/,'')
  const highlight=()=>view.querySelectorAll('.target').forEach(el=>el.classList.remove('target'))
  view.ondragstart=e=>{
    const id=e.target.closest('[data-id]')?.dataset.id
    tip.hidden=true
    dragging=all.find(t=>t.id===id)
    if(!dragging||dragging.place==='worn'&&!dragging.removable){dragging=null;e.preventDefault();return}
    e.dataTransfer.setData('text/plain',id)
    const target=dragging.place==='worn'?'.carried':null
    if(target)view.querySelector(target).classList.add('target')
    else for(const el of view.querySelectorAll('.slot')){
      const slot=worn.find(t=>t.id===el.dataset.id)
      if(slot&&zone(slot.key)===zone(dragging.key))el.classList.add('target')
    }
  }
  view.ondragover=e=>{if(dragging)e.preventDefault()}
  view.ondrop=e=>{
    e.preventDefault()
    const t=dragging
    if(!t)return
    highlight()
    const pin=e.target.closest('[data-pin]'),cell=e.target.closest('[data-cell]')
    const slot=e.target.closest('.slot'),nearby=e.target.closest('[data-loot]')
    const container=stock&&source?{source:source.id,version:source.version}:null
    if(enabled){
      if(t.place==='worn'){
        if(nearby&&container)send({cmd:'unwear',item:t.removable,...container})
        else if(e.target.closest('.carried'))send({cmd:'unwear',item:t.removable,...(cell?{group:+cell.parentElement.dataset.group,cell:+cell.dataset.cell}:{})})
      }else if(slot||e.target.closest('.gear')){
        const dest=worn.find(a=>a.id===slot?.dataset.id)
        if(!slot&&names[t.key]&&t.place==='carry')run('swapPack',t.key)
        else if((!slot||dest&&zone(dest.key)===zone(t.key))&&worn.some(a=>zone(a.key)===zone(t.key))&&(t.place==='carry'||container))
          send({cmd:'wear',item:t.key,...(t.place==='loot'?container:{})})
      }else if(t.place==='loot'&&cell&&!nearby)run('take',t.key)
      else if(t.place==='carry'){
        if(pin)prefs.quick[+pin.dataset.pin]=t.key
        else if(nearby&&(!t.key.startsWith('gun')||+t.key.slice(3)>=5))run('store',t.key,e.shiftKey)
        else if(cell&&t.uid)send({cmd:'moveStack',item:t.uid,group:+cell.parentElement.dataset.group,cell:+cell.dataset.cell,rotate:!!t.r})
      }
    }
    dragging=null;save();const update=refresh;refresh=null;update?.()
  }
  view.ondragend=()=>{dragging=null;(refresh||redraw)();refresh=null}
 }
})()

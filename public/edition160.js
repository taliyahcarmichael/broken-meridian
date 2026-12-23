// One preference per browser, shared across the table, nested views and other tabs.
window.bmEdition=(()=>{
 const key='bm.edition',callbacks=new Set()
 const read=()=>{try{return localStorage.getItem(key)!=='classic'}catch{return true}}
 let current=read()
 function sync(pixel){
  if(current===pixel)return
  current=pixel
  for(const fn of callbacks)fn(pixel)
 }
 window.addEventListener('storage',e=>{if(e.key===key||!e.key)sync(read())})
 window.addEventListener('pageshow',e=>{if(e.persisted)sync(read())})
 return {get current(){return current},watch(fn){callbacks.add(fn);fn(current)},select(pixel){
  try{localStorage.setItem(key,pixel?'current':'classic')}catch{}
  sync(pixel)
 }}
})()

// Render the built-in collection in indexed colour. Keep original URLs in the
// records, including the stock photo path used for imports and exports.
;(()=>{
 const root=document.documentElement,room=root.dataset.room
 if(!['archives','office'].includes(room)&&!document.body?.classList.contains('station'))return
 const archive=room==='archives',office=room==='office'
 const style=document.createElement('style')
 style.textContent=`
  [data-ink160],.arc154 #leaves .photo{image-rendering:pixelated!important;filter:none!important}
  .arc154 #leaves .idpic,.arc154 #leaves .photo{filter:none!important;transform:none;border:3px solid #30251f;box-shadow:0 0 0 2px #b6a37e,3px 5px #503c2066!important}
  .arc154 #leaves .portrait span{background:#26221e;color:#ecd4a5;font:14px/1.25 OrsaGrid,monospace;padding:5px}
  .arc154 #leaves .photo{background-image:var(--plate160,url(/plates.webp))}
  .field150 .photo img[data-ink160],.field150 #jphoto img[data-ink160]{background:#19181c;outline:2px solid #332721;outline-offset:-2px}
  .field150 svg.art[data-ink160]{mix-blend-mode:multiply}
 `
 document.head.append(style)
 const cache=new Map()
 const skin=[0x111216,0x201b25,0x38212e,0x602e38,0x93484a,0xba675a,0xe29a79,0xf4c899,0xffe7b9,0xfff0d3]
 const cloth=[0x101214,0x1a1b21,0x292932,0x403944,0x584c50,0x756563,0x99857a,0xbba597,0xdcc5ab,0xffebc2]
 const brass=[0x101115,0x211b21,0x39262c,0x604034,0x865736,0xa87846,0xc69d62,0xdfbb7d,0xf0da9b,0xffedc6]
 const paper=[0x18151a,0x35232b,0x493434,0x684738,0x835e46,0xa2805d,0xbda17b,0xd4bf96,0xecddb9,0xffffff]
 function print(img,kind){
  const face=kind==='face',portrait=face||kind==='uniform',gear=kind==='kit',crest=kind==='badge'
  const w={face:84,uniform:108,badge:104,kit:576,plate:432}[kind]
  const h=Math.round(w*img.naturalHeight/img.naturalWidth)
  const c=document.createElement('canvas');c.width=w;c.height=h
  const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,w,h)
  const frame=ctx.getImageData(0,0,w,h),d=frame.data,l=new Float32Array(w*h)
  for(let j=0;j<l.length;j++)l[j]=.32*d[j*4]+.56*d[j*4+1]+.12*d[j*4+2]
  const order=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
  for(let j=0;j<l.length;j++){
   const x=j%w,y=j/w|0,i=j*4,r=d[i],g=d[i+1],b=d[i+2]
   const a=l[j],avg=x&&x<w-1&&y&&y<h-1?(l[j-1]+l[j+1]+l[j-w]+l[j+w])/4:a
   const tone=a+(a-avg)*(portrait?1.28:.95)
   const dot=(order[(x&3)+4*(y&3)]-7.5)/16
   const value=(portrait?Math.pow(Math.max(0,tone-12)/(face?181:174),.84)*9:(tone-8)*1.15/24)+dot*(portrait?.78:.75)
   const level=Math.max(0,Math.min(9,Math.round(value)))
   let rgb
   if(crest||gear){
    const quant=v=>Math.max(0,Math.min(255,Math.round((v+(tone-a)+dot*14)/24)*24))
    rgb=gear&&a>242?0xffffff:quant(r)<<16|quant(g)<<8|quant(b)
   }else{
    const central=face&&Math.hypot((x/w-.5)*2.9,(y/h-.38)*2.45)<1
    const palette=!portrait?paper:central&&(r>g+5||a>54)?skin:r>g+18&&g>b*1.37?brass:r-g>35&&b>g*.82?skin:cloth
    rgb=palette[level]
   }
   d[i]=rgb>>16;d[i+1]=rgb>>8&255;d[i+2]=rgb&255
  }
  ctx.putImageData(frame,0,0)
  return c.toDataURL()
 }
 function asset(src,kind){
  if(!cache.has(src)){
   const work=new Promise(resolve=>{
    const img=new Image()
    img.onload=()=>{try{resolve(print(img,kind))}catch{resolve(null)}}
    img.onerror=()=>resolve(null)
    img.src=src
   })
   cache.set(src,work)
  }
  return cache.get(src)
 }
 const selector='img[src="/signal.webp"]'+(archive?',.idpic img':office?',img.badge,svg.art image':'')
 function render(el){
  const svg=el.localName==='image',attr=svg?'href':'src',src=el.getAttribute(attr)
  if(!src)return
  const kind=svg?'kit':el.matches('.device img,.badge')?'badge':src.startsWith('/portraits/')?'uniform':'face'
  if(svg&&src!=='/stores.webp')return
  if(!bmEdition.current)return
  asset(src,kind).then(url=>{
   if(!url||!el.isConnected||!bmEdition.current||el.getAttribute(attr)!==src)return
   if(svg){el.parentNode.dataset.ink160='kit';el.setAttribute('href',url)}
   else{el.dataset.ink160=kind;el.srcset=url+' 1x'}
  })
 }
 function scan(node){
  if(node.nodeType!==1)return
  if(node.matches(selector))render(node)
  node.querySelectorAll(selector).forEach(render)
 }
 new MutationObserver(changes=>{
  for(const change of changes){
   if(change.type==='attributes'){
    const img=change.target
    if(img.hasAttribute('data-ink160')){img.removeAttribute('srcset');delete img.dataset.ink160}
    if(img.matches(selector))render(img)
   }else change.addedNodes.forEach(scan)
  }
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']})
 bmEdition.watch(pixel=>{
  if(pixel){
   if(archive)asset('/plates.webp','plate').then(url=>{if(url)root.style.setProperty('--plate160','url('+url+')')})
   scan(document.body)
  }else document.querySelectorAll('[data-ink160]').forEach(el=>{
   if(el.localName==='svg')el.querySelector('image').setAttribute('href','/stores.webp')
   else el.removeAttribute('srcset')
   delete el.dataset.ink160
  })
 })
})()

;(()=>{
 const label=document.createElement('label')
 label.id='stock151'
 label.textContent='Paper '
 const choice=document.createElement('select')
 for(const [key,name] of Object.entries({olive:'Olive file',kraft:'Kraft ledger',carbon:'Carbon copy',original:'Build 150'})){
  choice.add(new Option(name,key))
 }
 label.append(choice)
 document.querySelector('#printSwitch150').before(label)
 const pref='bm.office.paper151'
 try{choice.value=localStorage.getItem(pref)||'olive'}catch{}
 function change(){
  if(!choice.value)choice.selectedIndex=0
  document.documentElement.dataset.stock=choice.value
 }
 choice.onchange=()=>{
  change()
  try{localStorage.setItem(pref,choice.value)}catch{}
 }
 change()
})()

;(()=>{
 // Seven-pixel stamps in dossier section order.
 const icons=['1c3e3e1c003e7f','0105095125457d','1c1c7f7f7f1c1c','1c227f415d417f','01412214081422','414122141c3e1c','7f41495d49417f','3e62426e42623e','081c3e6b080808']
 const markers=document.querySelector('.markers'),folder=document.querySelector('.folder')
 function stamp(){
  for(const tab of markers.querySelectorAll('[data-tab]')){
   const bits=icons[tab.dataset.tab]
   if(!bits)continue
   let path=''
   bits.match(/../g).forEach((row,y)=>{
    for(let x=0;x<7;x++)if(parseInt(row,16)&(64>>x))path+='M'+x+' '+y+'h1v1h-1Z'
   })
   const icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7"><path d="'+path+'"/></svg>'
   tab.style.setProperty('--tabSprite','url("data:image/svg+xml,'+encodeURIComponent(icon)+'")')
  }
 }
 stamp()
 new MutationObserver(stamp).observe(markers,{childList:true})
 let turn
 const motion=matchMedia('(min-width:741px) and (prefers-reduced-motion:no-preference)')
 markers.addEventListener('click',e=>{
  const next=e.target.closest('[data-tab]'),prev=markers.querySelector('[aria-current=true]')
  if(!next||!prev||next===prev||!motion.matches||!document.documentElement.matches('.field150:not([data-stock=original])'))return
  turn?.remove()
  const sheet=document.createElement('div')
  turn=sheet
  sheet.setAttribute('aria-hidden','true')
  const forward=Number(next.dataset.tab)>Number(prev.dataset.tab)
  sheet.style.cssText='position:absolute;pointer-events:none;z-index:2;top:10px;bottom:20px;left:50%;width:calc(50% - 12px);transform-origin:0 50%;background:var(--page);border:3px solid var(--line);box-shadow:inset 6px 0 var(--stripe),inset -4px 0 var(--well);clip-path:polygon(0 0,80% 0,80% 3px,95% 3px,95% 6px,100% 6px,100% calc(100% - 6px),95% calc(100% - 6px),95% 100%,0 100%)'
  folder.append(sheet)
  const frames=[.88,.68,.47,.25,.08,-.08,-.25,-.47,-.68,-.88].map((x,i)=>({
   transform:'scaleX('+x+') skewY('+(-4*Math.sin(i*Math.PI/9))+'deg)',
   opacity:[0,.45,.85,1,1,1,1,.85,.45,0][i],backgroundColor:i===4||i===5?"var(--stripe)":"var(--page)"
  }))
  const anim=sheet.animate(frames,{duration:260,easing:'steps(10,end)',direction:forward?'normal':'reverse'})
  anim.onfinish=anim.oncancel=()=>sheet.remove()
 })
})()

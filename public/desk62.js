// The shared Archives are already mounted in the surrounding tabletop.
document.addEventListener('click',event=>{
 const button=event.target.closest?.('.vdesk .bar button,section>header button')
 if(button?.textContent.trim()!=='Lore')return
 const archives=parent.document.querySelector('[data-open="archives"]')
 if(archives){event.preventDefault();event.stopPropagation();archives.click()}
},true)
for(const strip of document.querySelectorAll('.vdesk .bar,body>section>header')){
 strip.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||strip.scrollWidth<=strip.clientWidth)return
  e.preventDefault()
  strip.scrollLeft+=e.deltaY
 },{passive:false})
}
// Keep the scene visible on phones and allow each drawer to be reopened normally.
const narrow=matchMedia('(max-width: 970px)')
function compactDesk(){
 if(!narrow.matches)return
 const chat=document.querySelector('.conversation')
 if(!chat?.shadowRoot||chat.hidden)return
 if(!chat.classList.contains('mini'))chat.shadowRoot.querySelector('[aria-label="Minimise chat"]')?.click()
 const rail=document.querySelector('.libraryPanel')
 if(rail&&!rail.hidden)document.querySelector('.vdesk .bar > button')?.click()
 document.querySelector('.table-social.showing')?.shadowRoot?.querySelector('.tabs button.on')?.click()
 return true
}
narrow.addEventListener('change',compactDesk)
if(narrow.matches&&!compactDesk()){
 const onReady=new MutationObserver(()=>{if(compactDesk())onReady.disconnect()})
 onReady.observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true})
 setTimeout(()=>onReady.disconnect(),15000)
}

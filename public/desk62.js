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

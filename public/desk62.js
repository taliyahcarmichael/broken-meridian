// The shared Archives are already mounted in the surrounding tabletop.
document.addEventListener('click',event=>{
 const button=event.target.closest?.('.vdesk .bar button,section>header button')
 if(button?.textContent.trim()!=='Archives')return
 const archives=parent.document.querySelector('[data-open="archives"]')
 if(archives){event.preventDefault();event.stopPropagation();archives.click()}
},true)
for(const strip of document.querySelectorAll('.vdesk .bar,body>section>header')){
 for(const button of strip.querySelectorAll('button')){if(button.textContent.trim()==='Lore')button.textContent='Archives'}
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
// Shadow controls share typography and colour tokens without changing their idle opacity.
const typeSheet=new CSSStyleSheet()
typeSheet.replaceSync(`
 :host(.conversation) .panel:is(:hover,:focus-within){background:var(--pane)!important;border-color:#d8c69c3b!important}
 :host(.conversation) .panel:is(:hover,:focus-within) :is(header,form,.composer,.tabs){background:#17191359!important;border-color:#d9c89d2b!important}
 :host(.conversation) .empty b{font:18px var(--label);letter-spacing:.045em;color:var(--accent)}
 :host(.table-social) aside:has(.chat:not([hidden])):is(:hover,:focus-within){background:var(--pane)!important}
 :host{color:var(--ivory);accent-color:var(--accent)}
 :is(header,footer,.tabs,.controls,.audience,.toolbar,.musicHead,.quick,nav) button,button.launcher,button.send,dialog button:not(.icon,.die,.seal){
  font:14px var(--label);letter-spacing:.035em;color:var(--ivory)
 }
 .tabs button:is(.on,[aria-selected=true]),button:is(.primary,.send,.go),.chat .audience button[aria-pressed=true]{color:#ffda9c;background-color:#ba78332b;border-color:#dca45866;box-shadow:inset 0 -2px #dda758}
 :is(h2,h3,.eyebrow,header strong,.contextHead,.musicHead,dialog header b){font-family:var(--label);letter-spacing:.065em;text-transform:uppercase;color:var(--accent)}
 :is(.stamp,time,.typing,.scope,.from,.audience label){font-family:var(--readout)}
 dialog:not(.tokenMenu),:host(aside),.panel:is(:hover,:focus-within),aside:has(.chat):is(:hover,:focus-within){background-color:rgba(24,26,21,.84);border-color:#d8c69c3b;backdrop-filter:var(--frost)}
 :is(input:not([type=range],[type=color]),textarea,select){color:var(--ivory);caret-color:var(--accent)}
 option{background:#20211b;color:var(--ivory)}
`)
function applyType(node){
 if(!node.shadowRoot||node.shadowRoot.adoptedStyleSheets.includes(typeSheet))return
 const root=node.shadowRoot
 root.adoptedStyleSheets=[...root.adoptedStyleSheets,typeSheet]
 watchControls(root)
}
function watchControls(root){
 for(const el of root.querySelectorAll('*'))applyType(el)
 new MutationObserver(records=>{
  for(const record of records)for(const el of record.addedNodes){
   if(el.nodeType!==1)continue
   applyType(el)
   for(const child of el.querySelectorAll('*'))applyType(child)
  }
 }).observe(root,{subtree:true,childList:true})
}
watchControls(document)

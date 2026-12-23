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
 const handout=root.querySelector('dialog[aria-label="Player handouts"]')
 root.adoptedStyleSheets=[...root.adoptedStyleSheets,typeSheet]
 if(handout)root.adoptedStyleSheets=[...root.adoptedStyleSheets,dossier170]
 if(node.matches(".conversation,.table-social"))root.adoptedStyleSheets=[...root.adoptedStyleSheets,fieldPanels]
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
const fieldPanels=window.meridianPanels
function mount144(){
 
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar)return
 for(const b of bar.querySelectorAll("button:not([data-glyph145])")){const label=b.textContent.trim().toLowerCase();b.dataset.glyph145=label.includes("gm roll")?"roll":label.includes("toolbox")?"toolbox":label.split(" ")[0]}
}
mount144()
new MutationObserver(records=>{if(records.some(r=>r.target.closest?.(".bar,header")||[...r.addedNodes].some(n=>n.matches?.(".bar,header")||n.querySelector?.(".bar,header"))))mount144()}).observe(document.body,{subtree:true,childList:true})

const dossier170=new CSSStyleSheet()
dossier170.replaceSync(`
 dialog[aria-label="Player handouts"]{border:6px solid #4b5030!important;border-radius:0!important;background:#85874b!important;box-shadow:inset 0 0 0 2px #aaad66,0 4px #272a19,0 12px 36px #000b!important;padding:0 12px 14px;color:#222118!important;backdrop-filter:none!important}
 dialog[aria-label="Player handouts"]::backdrop{background:#070905aa}
 dialog[aria-label="Player handouts"] *{font:16px/1.4 OrsaGrid,monospace!important;color:#252418!important;border-radius:0!important;letter-spacing:0!important}
 dialog header{padding:14px 4px 12px;border:0}
 dialog header strong{font-size:22px!important;text-transform:uppercase}
 dialog header strong:before{content:'PO / 10';display:inline-block;font-size:13px;color:#ddd1a9;background:#303424;padding:4px 7px;margin-right:10px;vertical-align:middle}
 dialog section,dialog footer,dialog output{background:#cec09b repeating-conic-gradient(#21190c08 0 25%,transparent 25% 50%) 0 0/6px 6px!important;border-inline:2px solid #615639;box-shadow:0 3px #92825d,0 6px #504932}
 dialog section{border-top:3px solid #ecdbb3;min-height:200px;padding:clamp(12px,3vw,30px)}
 dialog footer{border-top:1px solid #97835e}
 dialog section h1{font-size:30px!important;color:#393c24!important;text-transform:uppercase;border-bottom:3px double #796c4e}
 dialog section p{font-size:18px!important;line-height:1.55!important}
 dialog section small,dialog output{color:#762e1d!important;text-transform:uppercase;font-size:14px!important}
 dialog section :is(input,textarea){border:1px solid #8a7854;background:#e0d3af!important;caret-color:#292714!important;box-shadow:inset 2px 2px #b8a783}
 dialog section input::placeholder,dialog section textarea::placeholder{color:#67583e}
 dialog[aria-label] button:not(.entry){background:#303421!important;color:#f1dfb0!important;border:1px solid #272819;box-shadow:inset 0 2px #58593c,0 2px #242418!important;text-transform:uppercase}
 dialog[aria-label] button.primary{background:#743420!important}
 dialog button.entry{background:#d9cba6;border:0;border-bottom:1px dashed #796e4f;margin:0;box-shadow:none}
 dialog button.entry:before{content:'▤';color:#57472b;font-size:18px}
 dialog[aria-label] button:hover:enabled{background:#ab8648!important;color:#171610!important}
 dialog :focus-visible{outline:2px solid #873e24;outline-offset:1px}
 @media(max-width:570px){dialog header strong:before{display:none}dialog header{gap:4px}dialog[aria-label] header strong{font-size:16px!important}dialog header button{padding:6px}}
`)
watchControls(document)

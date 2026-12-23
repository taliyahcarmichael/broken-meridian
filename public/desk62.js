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
// Optional local tabletop skin. Empty adopted sheets restore the original cascade.
const fieldPanels=new CSSStyleSheet(), fieldDesk=new CSSStyleSheet()
document.adoptedStyleSheets=[...document.adoptedStyleSheets,fieldDesk]
const chrome144=`
 --ink:#dbe9eb;--ice:#96ded5;--amber:#ffcd86;--edge:#34535f;
 --mono:Consolas,"Liberation Mono",monospace;
 color:var(--ink);accent-color:var(--ice);scrollbar-color:#476a74 #091219;
`
const plate144=`
 background:#09161df5!important;border:1px solid #456772!important;
 border-radius:0!important;box-shadow:0 0 0 2px #040a10,4px 5px 0 #02080c77,inset 3px 0 #70bdb7!important;
`
const key144=`
 background:#10212b!important;border:1px solid #304955!important;border-radius:0!important;
 color:#c8dade!important;box-shadow:inset 0 -2px #071118!important;text-shadow:none!important;
 font:700 12px/1.25 var(--mono)!important;letter-spacing:0!important;
`
const lit144='background:#b6d7d5!important;color:#091a21!important;border-color:#b6d7d5!important;box-shadow:inset 3px 0 #ffc779!important'
const hover144='background:#203c48!important;color:white!important;border-color:#78b9bd!important'
const stripe144='content:"";display:inline-block;width:15px;height:10px;margin-right:8px;background:repeating-linear-gradient(115deg,var(--amber) 0 3px,transparent 3px 5px)'
const dock144=':is(#gmTable .vdesk .bar,body.station>section>header)'
const frame144=':is(#personnel69,#gmTable .vdesk .rail,#gmTable .vdesk .tools,body.station>section>footer)'
const deskRules=`
 html body.station ${dock144},html body.station ${frame144}{${chrome144}}
 html body.station ${dock144}{background:#09151df7!important;border-bottom:1px solid #44616c!important;box-shadow:inset 0 -2px #040a10!important;gap:4px;overflow-x:auto;justify-content:safe center;flex-wrap:nowrap}
 html body.station ${dock144}>*{flex-shrink:0}
 html body.station ${dock144} strong,html body.station ${frame144} strong{color:var(--ice)!important;font:700 14px var(--mono)!important;letter-spacing:1px;text-transform:uppercase}
 html body.station ${dock144} button,html body.station ${frame144} button{${key144}}
 html body.station ${dock144} button{padding:7px 9px!important;text-transform:uppercase;white-space:nowrap}
 html body.station ${dock144} button[data-skin144]{color:var(--amber)!important;border-color:#84663e!important}
 html body.station :is(${dock144},${frame144}) button:enabled:hover{${hover144}}
 html body.station :is(${dock144},${frame144}) button:where(:not(.track69 button)):is(.on,[aria-pressed=true],[aria-selected=true]){${lit144}}
 html body.station ${frame144}{${plate144}font:14px/1.4 var(--mono)}
 html body.station #personnel69{width:min(414px,calc(100vw - 28px));box-sizing:border-box}
 #personnel69 .top69{background:#09161d;border-color:var(--edge)}
 #personnel69 .top69 strong:before{${stripe144}}
 #personnel69 .id69{padding:9px;background:#10242d;border-left:2px solid var(--ice)}
 html body.station #personnel69 .id69 strong{font-size:19px!important;color:var(--amber)!important;text-transform:none}
 #personnel69 .id69 img{border-radius:0;image-rendering:pixelated}
 #personnel69 :is(small,p){color:#b6cbd0;font:13px/1.4 var(--mono)}
 #personnel69 :is(h4,.track69 b){color:var(--ice)}
 html body.station #personnel69 .track69 button{min-height:16px;background:#081116!important}
 html body.station #personnel69 .track69 button[aria-pressed=true]{background:#e36453!important;border-color:#ff9882!important;box-shadow:inset 0 -3px #ad433d!important}
 html body.station #personnel69 .track69+.track69 button[aria-pressed=true]{background:#e8ad58!important;border-color:#ffd296!important;box-shadow:inset 0 -3px #946235!important}
 html body.station #personnel69 .row69 button{padding:6px;overflow-wrap:anywhere;min-width:0}
 html body.station #personnel69 .tests69 button{font-size:13px!important;font-weight:400!important;min-height:31px;padding:5px 7px}
 html body.station #personnel69 .tests69 button:first-child{background:#19343d!important;color:var(--ice)!important;font-weight:bold!important;border-left:3px solid var(--ice)!important}
 #personnel69 button :is(small,span,em){color:var(--amber);font:700 11px var(--mono)}
 #personnel69 .tests69 button:hover{outline:1px solid var(--ice)}
`
const panelRules=`
 :host :is(header,form .bar,.identity,.tools,.tabs button:enabled,.controls,.audience,.scope),:host aside>button,:host .history:empty:after{opacity:1!important}
 :host .tabs button[data-n]{border-bottom:2px solid var(--amber)!important}
 :host .history:empty:after{color:#95adb6!important;font:13px/1.5 var(--mono)}
 :host{${chrome144}--ivory:var(--ink);--accent:var(--amber);--label:var(--mono);--readout:var(--mono);font:14px/1.4 system-ui}
 :host(.conversation) .panel,:host(.conversation) .panel:is(:hover,:focus-within),:host(.table-social) aside,:host(.table-social) aside:has(.chat:not([hidden])):is(:hover,:focus-within){${plate144}}
 :host(.conversation) .panel :is(header,form,.composer,.tabs),:host(.conversation) .panel:is(:hover,:focus-within) :is(header,form,.composer,.tabs){background:#0e2029!important;border-color:var(--edge)!important}
 header strong,.empty b,.scope,.from,.stamp,time{font:700 12px/1.4 var(--mono)!important;color:var(--ice)!important}
 header strong:before{${stripe144}}
 :is(header,.tabs,.controls,.audience,.toolbar,.quick,form) button,button:is(.launcher,.send),aside>button{${key144}}
 :is(.tabs,.audience,.quick) button{padding:6px 5px;min-width:0}
 :host(.table-social) .tabs button,button.launcher{padding:7px 10px;text-transform:uppercase}
 :host button:enabled:hover{${hover144}}
 :host :is(.tabs,.audience) button:is(.on,[aria-selected=true],[aria-pressed=true]),:host button.send{${lit144}}
 :host .audience button:is([value=gm],[value=private])[aria-pressed=true]{background:var(--amber)!important}
 :host :is(textarea,select,input:not([type=range],[type=checkbox],[type=color]),[contenteditable=true]){background:#060f16!important;border:1px solid var(--edge)!important;border-radius:0!important;color:var(--ink)!important;caret-color:var(--amber)}
 :host :focus-visible{outline:2px solid var(--amber);outline-offset:-2px}
 .history,.stream{scrollbar-color:#476a74 transparent}
 .history .line{border-color:#2a414a;font-family:var(--mono)}
`
const key='bm.table.field144'
let enabled=false
try{enabled=localStorage.getItem(key)==='1'}catch{}
const skin=document.createElement('button')
skin.type='button'
skin.dataset.skin144=''
skin.style.cssText='pointer-events:auto;white-space:nowrap;flex-shrink:0'
function paint144(){
 fieldPanels.replaceSync(enabled?panelRules:'')
 fieldDesk.replaceSync(enabled?deskRules:'')
 skin.textContent=enabled?'Classic UI':'Field UI'
 skin.title=enabled?'Restore the original tabletop':'Preview the pixel combat style on this browser'
}
skin.onclick=e=>{
 e.stopPropagation()
 enabled=!enabled
 try{localStorage.setItem(key,enabled?'1':'0')}catch{}
 paint144()
}
paint144()
function mount144(){
 if(skin.isConnected)return
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(bar)bar.append(skin)
}
mount144()
new MutationObserver(mount144).observe(document.body,{subtree:true,childList:true})

watchControls(document)

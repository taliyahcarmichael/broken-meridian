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
 --ink:#efe6d3;--ice:#efd09a;--amber:#ffcd86;--edge:#514d3d;
 --mono:Consolas,"Liberation Mono",monospace;
 color:var(--ink);accent-color:var(--ice);scrollbar-color:#766747 #171813;
`
const plate144=`
 background:#171813f5!important;border:1px solid #766747!important;
 border-radius:0!important;box-shadow:0 0 0 2px #0e0f0c,4px 5px 0 #0e0f0c77,inset 3px 0 #b2834e!important;
`
const key144=`
 background:#252720!important;border:1px solid #514d3d!important;border-radius:0!important;
 color:#efe6d3!important;box-shadow:inset 0 -2px #0e0f0c!important;text-shadow:none!important;
 font:700 12px/1.25 var(--mono)!important;letter-spacing:0!important;
`
const lit144='background:#e4b779!important;color:#211b13!important;border-color:#e4b779!important;box-shadow:inset 3px 0 #ffc779!important'
const hover144='background:#373426!important;color:white!important;border-color:#b2834e!important'
const stripe144='content:"";display:inline-block;width:15px;height:10px;margin-right:8px;background:repeating-linear-gradient(115deg,var(--amber) 0 3px,transparent 3px 5px)'
const dock144=':is(#gmTable .vdesk .bar,body.station>section>header)'
const frame144=':is(#personnel69,#gmTable .vdesk .rail,#gmTable .vdesk .tools,body.station>section>footer)'
const deskRules=`
 @font-face{font-family:OrsaGrid;src:url(data:font/woff;base64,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) format("woff")}

 html body.station ${dock144},html body.station ${frame144}{${chrome144}}
 html body.station ${dock144}{background:#171813f7!important;border-bottom:1px solid #766747!important;box-shadow:inset 0 -2px #0e0f0c!important;gap:4px;overflow-x:auto;justify-content:safe center;flex-wrap:nowrap}
 html body.station ${dock144}>*{flex-shrink:0}
 html body.station ${dock144} strong,html body.station ${frame144} strong{color:var(--ice)!important;font:700 14px var(--mono)!important;letter-spacing:1px;text-transform:uppercase}
 html body.station ${dock144} button,html body.station ${frame144} button{${key144}}
 html body.station ${dock144} button{padding:7px 9px!important;text-transform:uppercase;white-space:nowrap}
 html body.station ${dock144} button[data-skin144]{color:var(--amber)!important;border-color:#84663e!important}
 html body.station :is(${dock144},${frame144}) button:enabled:hover{${hover144}}
 html body.station :is(${dock144},${frame144}) button:where(:not(.track69 button)):is(.on,[aria-pressed=true],[aria-selected=true]){${lit144}}
 html body.station ${frame144}{${plate144}font:14px/1.4 var(--mono)}
 html body.station #personnel69{width:min(414px,calc(100vw - 28px));box-sizing:border-box}
 #personnel69 .top69{background:#171813;border-color:var(--edge)}
 #personnel69 .top69 strong:before{${stripe144}}
 #personnel69 .id69{padding:9px;background:#252720;border-left:2px solid var(--ice)}
 html body.station #personnel69 .id69 strong{font-size:19px!important;color:var(--amber)!important;text-transform:none}
 #personnel69 .id69 img{border-radius:0;image-rendering:pixelated}
 #personnel69 :is(small,p){color:#c6baa0;font:13px/1.4 var(--mono)}
 #personnel69 :is(h4,.track69 b){color:var(--ice)}
 html body.station #personnel69 .track69 button{min-height:16px;background:#0e0f0c!important}
 html body.station #personnel69 .track69 button[aria-pressed=true]{background:#e36453!important;border-color:#ff9882!important;box-shadow:inset 0 -3px #ad433d!important}
 html body.station #personnel69 .track69+.track69 button[aria-pressed=true]{background:#e8ad58!important;border-color:#ffd296!important;box-shadow:inset 0 -3px #946235!important}
 html body.station #personnel69 .row69 button{padding:6px;overflow-wrap:anywhere;min-width:0}
 html body.station #personnel69 .tests69 button{font-size:13px!important;font-weight:400!important;min-height:31px;padding:5px 7px}
 html body.station #personnel69 .tests69 button:first-child{background:#373426!important;color:var(--ice)!important;font-weight:bold!important;border-left:3px solid var(--ice)!important}
 #personnel69 button :is(small,span,em){color:var(--amber);font:700 11px var(--mono)}
 #personnel69 .tests69 button:hover{outline:1px solid var(--ice)}
`
const panelRules=`
 :host :is(header,form .bar,.identity,.tools,.tabs button:enabled,.controls,.audience,.scope),:host aside>button,:host .history:empty:after{opacity:1!important}
 :host .tabs button[data-n]{border-bottom:2px solid var(--amber)!important}
 :host .history:empty:after{color:#c6baa0!important;font:13px/1.5 var(--mono)}
 :host{${chrome144}--ivory:var(--ink);--accent:var(--amber);--label:var(--mono);--readout:var(--mono);font:14px/1.4 system-ui}
 :host(.conversation) .panel,:host(.conversation) .panel:is(:hover,:focus-within),:host(.table-social) aside,:host(.table-social) aside:has(.chat:not([hidden])):is(:hover,:focus-within){${plate144}}
 :host(.conversation) .panel :is(header,form,.composer,.tabs),:host(.conversation) .panel:is(:hover,:focus-within) :is(header,form,.composer,.tabs){background:#252720!important;border-color:var(--edge)!important}
 header strong,.empty b,.scope,.from,.stamp,time{font:700 12px/1.4 var(--mono)!important;color:var(--ice)!important}
 header strong:before{${stripe144}}
 :is(header,.tabs,.controls,.audience,.toolbar,.quick,form) button,button:is(.launcher,.send),aside>button{${key144}}
 :is(.tabs,.audience,.quick) button{padding:6px 5px;min-width:0}
 :host(.table-social) .tabs button,button.launcher{padding:7px 10px;text-transform:uppercase}
 :host button:enabled:hover{${hover144}}
 :host :is(.tabs,.audience) button:is(.on,[aria-selected=true],[aria-pressed=true]),:host button.send{${lit144}}
 :host .audience button:is([value=gm],[value=private])[aria-pressed=true]{background:var(--amber)!important}
 :host :is(textarea,select,input:not([type=range],[type=checkbox],[type=color]),[contenteditable=true]){background:#0e0f0c!important;border:1px solid var(--edge)!important;border-radius:0!important;color:var(--ink)!important;caret-color:var(--amber)}
 :host :focus-visible{outline:2px solid var(--amber);outline-offset:-2px}
 .history,.stream{scrollbar-color:#766747 transparent}
 .history .line{border-color:#514d3d;font-family:var(--mono)}
`
// Eight by eight stencils for field controls. Keep labels in the native buttons.
const glyphs145={
 actors:'183c3c18003c7e7e',scenes:'ff81a5818995a1ff',session:'3c4281999981423c',
 toolbox:'3c24ff81ff9981ff',focus:'815a2424245a8100',archives:'7e425a425a427e00',
 handouts:'7c465e424e427e00',roll:'ff81a58181a581ff',music:'0f090909397b7200',
 items:'183c7edb99423c18',spells:'081c7f1c08220000',trades:'0422ff4020ff4400',
 exploration:'183c7edbdb7e3c18',combat:'0081412214284482',theatre:'ff81a58199817e00',
 chat:'00ff81bd81ff2060',damage:'0066ffff7e3c1800',stress:'061c387e0c183000'
}
function icon145(name){
 let d=''
 glyphs145[name].match(/../g).forEach((r,y)=>{for(let x=0;x<8;x++)if(parseInt(r,16)&128>>x)d+='M'+x+' '+y+'h1v1h-1Z'})
 return `content:"";display:inline-block;width:16px;height:16px;margin-right:6px;vertical-align:-3px;background:currentColor;mask:url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path d="'+d+'"/></svg>')}") center/contain no-repeat`
}
const grid145='font:400 16px/1.1 OrsaGrid,monospace!important;text-transform:uppercase;letter-spacing:0!important;-webkit-text-stroke:.25px currentColor'
const extra145=`
 html body.station #personnel69,html body.station #gmTable .vdesk .libraryPanel{clip-path:polygon(0 6px,3px 6px,3px 3px,6px 3px,6px 0,calc(100% - 6px) 0,calc(100% - 6px) 3px,calc(100% - 3px) 3px,calc(100% - 3px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 6px) calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 6px),0 calc(100% - 6px))}
 html body.station ${dock144} button{font:400 15px/18px OrsaGrid,monospace!important;padding:6px 7px!important;box-shadow:inset 0 2px #ffffff12,inset 0 -3px #0005!important}
 html body.station ${dock144} button[aria-pressed=true]{background:#e4b779!important;color:#211b13!important;border-color:#fff0c6!important;box-shadow:inset 0 -3px #b2834e!important}
 @media(min-width:1650px){
 ${Object.keys(glyphs145).map(k=>`html body.station ${dock144} button[data-glyph145="${k}"]:before{${icon145(k)}}`).join('\n')}
 }
 html body.station aside#personnel69 .top69 strong:first-child,html body.station #gmTable .vdesk .libraryPanel>b,html body.station aside#personnel69 .row69.tabs69 button{${grid145};color:var(--ice)}
 html body.station #personnel69 .top69 strong:before{${icon145('actors')}}
 html body.station #gmTable .vdesk .libraryPanel>b:before{${icon145('scenes')}}
 html body.station #personnel69 .track69 b:before{${icon145('damage')};color:#ff7966}
 html body.station #personnel69 .track69+.track69 b:before{${icon145('stress')};color:#ffcb74}
 html body.station #personnel69 .track69 b{letter-spacing:0;width:73px}
 html body.station #personnel69 .track69 button{box-shadow:inset 0 2px #0007!important}
 html body.station #personnel69 .track69 button[aria-pressed=true]{box-shadow:inset 0 3px #fff3,inset 0 -3px #0004!important}
 html body.station #personnel69 .id69 img{outline:2px solid #b2834e;outline-offset:2px}
 html body.station #gmTable .vdesk .libraryPanel .tools{background:#252720!important;box-shadow:none!important;border:1px solid #514d3d!important}
 html body.station #gmTable .vdesk .libraryPanel .tools button{font-size:11px!important;padding-inline:2px!important}
 html body.station #gmTable .vdesk .libraryPanel .list .entry span{font:700 14px var(--mono);color:white;text-shadow:1px 1px 2px black}
 html body.station #gmTable .vdesk .libraryPanel .list .entry[aria-pressed=true]{border-color:var(--ice)!important;box-shadow:inset 4px 0 var(--amber)!important;background:#373426!important}
 html body.station #gmTable .vdesk .libraryPanel .list .entry em{color:#efd09a;font:12px var(--mono)}
 html body.station #gmTable .vdesk .libraryPanel .list .entry:before{background:linear-gradient(90deg,#171813fa,#17181344)}
 @media(max-width:1649px){html body.station ${dock144} button{font-size:13px!important;padding-inline:5px!important}}
`
const social145=`
 :host(.conversation) .tabs button{flex:1 1 auto;white-space:normal;overflow-wrap:anywhere;padding-inline:3px}
 :host(.conversation) .tabs{flex-wrap:wrap}
 :host(.conversation) .tabs button[data-n]:after{font:700 11px monospace;border-radius:0}
 :host header strong,:host .tabs button,:host button.launcher{${grid145};font-size:15px!important}
 :host header strong:before{${icon145('chat')}}
 :host(.table-social) .tabs button:first-child:before{${icon145('roll')}}
 :host .from img,:host .avatar,:host article img.avatar{border-radius:0!important;image-rendering:pixelated}
 :host .from{color:#ffcd86!important}
 :host .quick button{font:700 13px var(--mono)!important;border-bottom:3px solid #766747!important}
 :host .controls{border-top:1px solid #514d3d;padding-top:5px}
`

const key='bm.table.field144'
let enabled=true
try{enabled=localStorage.getItem(key)!=='0'}catch{}
const skin=document.createElement('button')
skin.type='button'
skin.dataset.skin144=''
skin.style.cssText='pointer-events:auto;white-space:nowrap;flex-shrink:0'
function paint144(){
 fieldPanels.replaceSync(enabled?panelRules+social145:'')
 fieldDesk.replaceSync(enabled?deskRules+extra145:'')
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
 
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar)return
 if(!skin.isConnected)bar.append(skin)
 for(const b of bar.querySelectorAll("button:not([data-glyph145])")){const label=b.textContent.trim().toLowerCase();b.dataset.glyph145=label.includes("gm roll")?"roll":label.includes("toolbox")?"toolbox":label.split(" ")[0]}
}
mount144()
new MutationObserver(records=>{if(!skin.isConnected||records.some(r=>r.target.closest?.(".bar,header")))mount144()}).observe(document.body,{subtree:true,childList:true})

watchControls(document)

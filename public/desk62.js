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
 :host(.conversation) :is(article .text,.stream .text,.text p,.text li,.composer textarea,.composer [contenteditable],.empty),:host(.table-social) :is(.history .line,.history .rollCard,.history .rollCard p){font:400 16px/1.42 OrsaGrid,monospace!important;letter-spacing:0!important}
 :host(.table-social) .history:empty:after{font:400 16px/1.42 OrsaGrid,monospace!important;color:#d5c49e!important}
 :host(.conversation) :is(.identity,.from b,.from time,.stamp,.avatar,.from .name,.typing),:host(.table-social) :is(.scope,.controls button,.audience button){font:400 14px/1.25 OrsaGrid,monospace!important}
 :host(.conversation) .text strong,:host(.conversation) .text b{-webkit-text-stroke:.5px}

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

const skin=document.createElement('button')
skin.type='button'
skin.dataset.skin144=''
skin.style.cssText='pointer-events:auto;white-space:nowrap;flex-shrink:0'
for(const [prop,value] of Object.entries({'font-size':'12px','padding':'3px 6px','min-width':'0'}))skin.style.setProperty(prop,value,'important')
bmEdition.watch(enabled=>{
 fieldPanels.replaceSync(enabled?panelRules+social145:'')
 fieldDesk.replaceSync(enabled?deskRules+extra145:'')
 skin.textContent=enabled?'Classic':'Current'
 skin.title=enabled?'Classic (not recommended)':'Current (pixel style)'
 skin.setAttribute('aria-label','Switch to '+skin.title)
})
skin.onclick=e=>{
 e.stopPropagation()
 bmEdition.select(!bmEdition.current)
}
function mount144(){
 
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar)return
 if(!skin.isConnected)bar.append(skin)
 for(const b of bar.querySelectorAll("button:not([data-glyph145])")){const label=b.textContent.trim().toLowerCase();b.dataset.glyph145=label.includes("gm roll")?"roll":label.includes("toolbox")?"toolbox":label.split(" ")[0]}
}
mount144()
new MutationObserver(records=>{if(!skin.isConnected||records.some(r=>r.target.closest?.(".bar,header")))mount144()}).observe(document.body,{subtree:true,childList:true})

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

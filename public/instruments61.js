// Share one finish sheet across the isolated controls, including editors created on demand.
const sheet=new CSSStyleSheet()
sheet.replaceSync(`
:host{font-family:dispatch,monospace;scrollbar-color:#946f45 #150f09;accent-color:#c5904b}
*{scrollbar-color:#946f45 #150f09;scrollbar-width:thin}
:is(dialog,.studio,.popup,.palette,.context,.help,.launcher,.flash,.combatBox,.choose,.areaHint),aside:not(:has(.chat:not([hidden]))),aside:has(.chat:not([hidden])):is(:hover,:focus-within),.panel:is(:hover,:focus-within,:has(.popup:not([hidden]))),:host(aside),:host(.lightPanel),section:has(.vault),.vault{
 background:var(--casing)!important;background-blend-mode:soft-light!important;color:#eddfbf!important;border:2px solid #876843!important;border-radius:7px!important;box-shadow:var(--rim)!important
}
dialog::backdrop{background:#100906a1;backdrop-filter:blur(3px)}
dialog :is(header,.musicHead,.toolbar),dialog>footer,.panel:is(:hover,:focus-within) header,:host(aside) :is(header,footer),.chat .controls,.combatBox header{
 background:var(--veneer)!important;color:#ebcf94!important;border-color:#77582f!important;box-shadow:inset 0 1px #edcc894d,0 2px 5px #0905018f
}
dialog nav,dialog main,dialog section,.panel:is(:hover,:focus-within) :is(form,.composer),.chat .history:not(:empty):hover,dialog .sets,.panel:is(:hover,:focus-within) .tabs{
 background:linear-gradient(125deg,#28261fdf,#12130eea),var(--grain)!important;color:#e7d5b3!important;border-color:#80633f!important
}
h1,h2,h3,.eyebrow,.musicHead,.contextHead,dialog header b,:host(aside) header{font-family:stamp!important;letter-spacing:.08em;text-transform:uppercase;color:#ebc887!important}
h2,h3{font-size:21px}
button,select{cursor:pointer}
button:not(.seal,.picture,.option,.resize,.move,.stamp,.portrait,.die,.face,.swatch,.chip,.colour,.color,.icon,[style*="background"]),.tabs button,.launcher,.send{
 background:var(--keyface)!important;background-blend-mode:soft-light!important;border:1px solid #161009!important;box-shadow:var(--cap)!important;border-radius:4px!important;color:#f1dfb8!important;text-shadow:0 1px 2px black
}
:is(.tabs,.audience,.quick,.controls,.toolbar,footer,.musicHead,.studio,header,dialog) button,.launcher,.send,.newSet{
 font-family:stamp!important;font-size:15px!important;text-transform:uppercase;letter-spacing:.04em!important
}
.tabs button,.launcher{min-height:32px}
button:enabled:hover{filter:brightness(1.24)}
button:enabled:active{box-shadow:var(--recess)!important}
button:is(.on,.primary,.send,.go,.active,[aria-pressed=true],[aria-selected=true],#save,[type=submit]):not(.swatch,.die,.option,.seal,.chip),.tabs button:is([aria-selected=true],.on){
 background:var(--gold)!important;background-blend-mode:soft-light!important;color:#231508!important;text-shadow:0 1px #ffe5af70!important
}
input:not([type=range],[type=radio],[type=checkbox],[type=color],[type=file]),select,textarea{background:#171a11!important;color:#f1dfb4!important;border-color:#745a34!important;box-shadow:var(--recess)!important;font-family:dispatch,monospace!important;border-radius:3px!important}
input::placeholder,textarea::placeholder{color:#b1a588}
option{background:#242119;color:#f0d09a}
:focus-visible{outline:2px solid #ce9755;outline-offset:2px}
:host(.conversation) .panel:not(:hover,:focus-within,:has(.popup:not([hidden]))) :is(.tabs button:not([data-n]),.send,textarea),:host(.table-social) aside:has(.chat:not([hidden])):not(:hover,:focus-within) .controls{background:transparent!important;box-shadow:none!important;border-color:transparent!important;color:#dbcaa6!important}
:host(.conversation) .panel:is(:hover,:focus-within) .tabs button{font-size:14px!important}
:host(.conversation) .panel:is(:hover,:focus-within) .tabs button[aria-selected=true]{box-shadow:inset 0 -2px #765124!important}
:host(.conversation) article{font-family:dispatch,monospace;font-size:13px}
:host(.conversation) .panel:is(:hover,:focus-within) article{color:#e6d8be;border-color:#ae90533b}
:host(.conversation) .panel :is(.from,.name){color:#e7bf7e}
:host(.table-social) aside .controls :is(input,button),:host(.table-social) .quick button{font-size:13px!important}
:host(.table-social) .rollCard{border-color:#745933!important}
:host(.table-social) .tabs button:not(.on){opacity:.77!important}
:host(aside) label{font-size:13px;color:#e5d3b1}
.wood{background:var(--veneer)!important;border-color:#a07d4f!important;box-shadow:var(--rim)!important}
.felt{background:var(--screen)!important;box-shadow:var(--recess)!important}
:host(.conversation) .panel:is(:hover,:focus-within) .stream{
 background:repeating-linear-gradient(0deg,#04080012 0 1px,transparent 1px 4px),radial-gradient(ellipse at 50% 25%,#363a25,#161910 85%);box-shadow:inset 0 3px 15px #040500bf;color:#efe5af
}
:host(.conversation) .panel:is(:hover,:focus-within) .stream .empty{color:#e2d6a5}
:host(.conversation) .panel:not(:hover,:focus-within) .tabs button[role=tab]:not([data-n]){background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:#f3ddae!important;text-shadow:0 1px 2px #000!important}
:host(.conversation) .tabs button{min-width:0;padding-inline:4px;letter-spacing:.03em!important}
:host(.conversation) .panel header button,.composer button{font-size:13px!important}
:host(.conversation) .panel button:not(.send,.launcher,[role=tab]):not(:hover){box-shadow:none!important;background:transparent!important;border-color:transparent!important;text-shadow:0 1px #000}
:host(.table-social) .chat .history:not(:empty):hover{background:transparent!important}
:host(.table-social) aside:has(.chat:not([hidden])):is(:hover,:focus-within),:host(.conversation) .panel:is(:hover,:focus-within),:host(aside){background:linear-gradient(120deg,#1c191382,#14120cda),var(--grain)!important;background-blend-mode:normal!important}
dialog:not(.studio),dialog.studio{background:linear-gradient(120deg,#1c191382,#14120cda),var(--grain)!important;background-blend-mode:normal!important}
dialog:is(.studio,[aria-label]) .mast,dialog.studio .musicHead,dialog>header{background:var(--veneer)!important;box-shadow:inset 0 1px #f0c48388,0 3px 5px #0008}
dialog.studio .newSet,dialog .primary,button.send,button.go{background:var(--gold)!important;color:#201209!important;text-shadow:none}
:host(aside) details{background-color:#181711c9!important;border-color:#745634!important}
:host(aside) :is(h2,h3,summary){color:#ecc789!important}
:host(aside) button:is([aria-pressed=true],.active){background:var(--gold)!important}
`)
const mounted=new WeakSet()
function mount(element){
 const root=element.shadowRoot
 if(!root||mounted.has(root))return
 mounted.add(root)
 root.adoptedStyleSheets=[...root.adoptedStyleSheets,sheet]
 observe(root)
}
function visit(element){
 if(element.nodeType!==1)return
 mount(element)
 for(const child of element.querySelectorAll('*'))mount(child)
}
function observe(root){
 new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)visit(node)}).observe(root,{childList:true,subtree:true})
 for(const child of root.querySelectorAll('*'))mount(child)
}
observe(document)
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

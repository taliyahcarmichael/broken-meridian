'use strict'
const $=id=>document.getElementById(id)
const seatKey='bm.seat.v1'
let key=localStorage.getItem(seatKey)||'',user,active='paper',seq=0,drag=false,previous='',pending=false
const tools=['chart','archives','office','post','studio']
const tabs=[...document.querySelectorAll('[data-open]')]
document.addEventListener('contextmenu',e=>e.preventDefault())
function frame(room,hash=''){
 const f=document.createElement('iframe')
 f.title=room==='terminal'?'Field terminal':room
 f.id=room;f.src='/'+room+hash
 f.onload=()=>{
  const doc=f.contentDocument
  if(!doc)return
  if(room==='terminal')floatCase(f,doc)
  doc.addEventListener('click',e=>{
   const a=e.target.closest('a[href]')
   if(!a||a.origin!==location.origin)return
   const page=a.pathname.slice(1)||(/radio post/i.test(a.textContent)?'post':'')
   if(!page||page==='terminal'||tools.includes(page)&&page!==room){
    e.preventDefault();e.stopImmediatePropagation()
    if(page==='terminal')terminal(true)
    else {if(room==='terminal')terminal(false);openView(page||'paper',a.hash)}
   }
  },true)
 }
 return f
}
function openView(room,hash=''){
 if(room==='table'&&!user){if(key){restore(true);return}login();return}
 if(!['paper','table',...tools].includes(room))return
 $(active).hidden=true
 if(!$(room))$('desk').append(frame(room,hash))
 else if(hash&&$(room).contentWindow)$(room).contentWindow.location.hash=hash
 active=room;$(room).hidden=false
 document.body.classList.toggle('atTable',room==='table'&&!!toolButton)
 tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.open===active))
 if(room==='table'&&!$('table').hasAttribute('src'))$('table').src=user.role==='GM'?'/gm':'/play'
}
tabs.forEach(t=>t.onclick=()=>openView(t.dataset.open))
const device=$('device')
function terminal(on){
 if(on&&!$('terminal'))device.append(frame('terminal'))
 device.hidden=!on;$('radio').setAttribute('aria-pressed',on)
 $('deploy').textContent=on?'Stow Field Terminal':'Field Terminal'
 toolButton?.classList.toggle('lit',on)
 if(!on&&active==='table')toolButton?.focus({preventScroll:true})
}
$('listen').onclick=()=>terminal(true)
$('radio').onclick=()=>terminal(device.hidden)
$('hide').onclick=()=>terminal(false)
$('expand').onclick=()=>{
 const full=device.classList.toggle('full')
 device.removeAttribute('style')
 $('expand').title=$('expand').ariaLabel=full?'Restore':'Expand'
 $('expand').textContent=full?'↙':'⛶'
}
let offset
$('grip').onpointerdown=e=>{
 if(e.target.closest('button')||device.classList.contains('full'))return
 offset=[e.clientX-device.offsetLeft,e.clientY-device.offsetTop]
 $('grip').setPointerCapture(e.pointerId)
}
$('grip').onpointermove=e=>{
 if(!offset||!$('grip').hasPointerCapture(e.pointerId))return
 device.style.margin='0';device.style.right='auto'
 device.style.left=Math.max(0,Math.min(innerWidth-device.clientWidth,e.clientX-offset[0]))+'px'
 device.style.top=Math.max(0,Math.min(innerHeight-device.clientHeight-36,e.clientY-offset[1]))+'px'
}
onresize=()=>device.removeAttribute('style')
const action=$('action')
action.onchange=()=>{
 const join=action.value==='join',resume=action.value==='resume'
 $('nameRow').hidden=resume;$('name').required=!resume
 $('codeRow').hidden=action.value==='create';$('code').required=!$('codeRow').hidden
 $('codeRow').firstChild.nodeValue=resume?'Personal return key':'Crew invitation code'
 $('code').type=resume?'password':'text';$('code').value=''
 $('help').textContent=resume?'Use your own key on a new browser.':join?'Ask the table creator for the invitation code.':'You’ll receive a crew code to share and a personal key to keep.'
}
function login(){$('error').textContent='';$('login').showModal()}
function account(){
 $('callsign').textContent=user.role+" · "+user.name
 $('invite').value=user.crew;$('personal').value=key
 $('seat').querySelector('details').open=false;$('seat').showModal()
}
$('who').onclick=()=>user?account():login()
$('enter').onclick=()=>openView('table')
$('play').onclick=()=>{$('seat').close();openView('table')}
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close()
for(const id of ['invite','personal'])$(id).onclick=()=>$(id).select()
$('logout').onclick=()=>{localStorage.removeItem(seatKey);location.reload()}
async function api(body,auth=key){
 const headers={'Content-Type':'application/json'}
 if(auth)headers.Authorization='Bearer '+auth
 const r=await fetch('/api/table',{headers,method:body?'POST':'GET',body:body&&JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(12000)})
 const row=await r.json()
 if(!r.ok)throw Error(row.error||'Connection failed')
 return row
}
$('access').onsubmit=async e=>{
 e.preventDefault();$('submit').disabled=true
 try{
  const crew=$('code').value.trim()
  const token=action.value==='resume'?crew:(await api({action:action.value,crew,name:$('name').value},'')).key
  const row=await api(null,token)
  key=token;localStorage.setItem(seatKey,key);$('login').close();$('code').value='';render(row);account()
 }catch(e){$('error').textContent=e.message}finally{$('submit').disabled=false}
}

function render(row){
 user=row
 $('who').textContent=row.role+' · '+row.name
 $('enter').textContent=row.role==='GM'?'Open GM desk ↗':'Join tabletop ↗'
 $('play').textContent=$('enter').textContent; $('seat').querySelector('p').textContent=row.role==='GM'?'Share the crew code below. In the GM desk, select Open session, then Open table.':'Your GM opens the live session. Use this crew code to invite fellow players.'
}
async function restore(enter=false){
 const token=key
 try{const row=await api(null,token);if(token!==key)return;render(row);if(enter)openView('table')}
 catch(e){if(token!==key)return;key='';$('error').textContent=e.message;$('login').showModal()}
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==$('table').contentWindow)return
 if(e.data==='exit'){openView('paper');$('table').removeAttribute('src')}
 if(e.data==='crew')account()
 if(e.data==='office')openView('office')
})
window.addEventListener('storage',e=>{if(e.key===seatKey&&e.newValue!==key)location.reload()})
let toolButton
const kit=$('kit')
function mountKit(doc,bar){
 const button=doc.createElement('button')
 button.type='button';button.id='toolbox';button.setAttribute('aria-expanded','false')
 button.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4h8v3M2 13h20M8 11v4m8-4v4"/></svg> Toolbox'
 const style=doc.createElement('style')
 style.textContent=`
 #toolbox{display:inline-flex;gap:5px;align-items:center;white-space:nowrap;flex:none}
 body.station #toolbox,body.station #gmTable .bar #toolbox{color:var(--accent);border-color:#bf915357;background:#d89e490d}
 body.station #toolbox:is(.lit,:hover),body.station #gmTable .bar #toolbox:is(.lit,:hover){background:#c88a3829;border-color:#dbaa65b0}
 #toolbox.lit svg{filter:drop-shadow(0 0 4px #ffae43)}
 @media(max-width:1150px){#toolbox{position:sticky;left:0;order:-2;z-index:4;background:#22241f!important;box-shadow:0 0 0 5px #171a16!important}}
 `
 doc.head.append(style)
 // Keep the original control order used by the GM desk and the player header.
 bar.insertBefore(button,bar.querySelector(':scope > button:nth-of-type(4)')||bar.lastElementChild)
 toolButton=button
 button.classList.toggle('lit',!device.hidden)
 button.onclick=()=>{
  if(kit.matches(':popover-open'))return kit.hidePopover()
  const bounds=button.getBoundingClientRect()
  kit.style.left=Math.max(6,Math.min(innerWidth-218,bounds.left))+'px'
  kit.style.top=(bounds.bottom+7)+'px'
  kit.showPopover()
  $('deploy').focus({preventScroll:true})
 }
 doc.addEventListener('pointerdown',e=>{
  if(!button.contains(e.target)&&kit.matches(':popover-open'))kit.hidePopover()
 },true)
 if(active==='table')document.body.classList.add('atTable')
}
$('table').addEventListener('load',()=>{
 const doc=$('table').contentDocument
 toolButton=null
 if(!doc||doc.URL==='about:blank')return
 const attach=()=>{
  const bar=doc.querySelector('.vdesk .bar,body>section>header')
  if(!bar)return false
  mountKit(doc,bar);return true
 }
 if(!attach()){
  const observer=new MutationObserver(()=>{if(attach())observer.disconnect()})
  observer.observe(doc.body,{subtree:true,childList:true})
 }
})
kit.addEventListener('toggle',()=>toolButton?.setAttribute('aria-expanded',kit.matches(':popover-open')))
kit.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 kit.hidePopover()
 if(b===$('deploy'))terminal(device.hidden)
 else if(b===$('crewAccess'))account()
 else if(b.dataset.view)openView(b.dataset.view)
})
function floatCase(frame,doc){
 const main=doc.querySelector('main')
 const style=doc.createElement('style')
 style.textContent=`
 html,body,body main{background:transparent!important;min-height:0}
 body main{display:block;height:100dvh}
 main>header,main>footer,#desk:before{display:none!important}
 #desk{height:100%}
 body main #desk #rig{width:min(84vw,93dvh)}
 body main.air #desk #rig{width:min(74vw,88dvh);left:21%}
 #card::backdrop,dialog::backdrop{background:transparent;backdrop-filter:none}
 `
 doc.head.append(style)
 const sound=doc.getElementById('sound')
 $('audio65').onclick=()=>{sound.click();$('audio65').textContent=sound.getAttribute('aria-pressed')==='true'?'♪':'♪̸'}
 const syncCase=()=>{
  device.classList.toggle('unfolded',main.classList.contains('open')||!!doc.querySelector('dialog[open]'))
 }
 new MutationObserver(syncCase).observe(main,{attributes:true,attributeFilter:['class']})
 syncCase()
 doc.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!e.defaultPrevented&&!doc.querySelector('dialog[open]'))terminal(false)
 })
 frame.style.visibility='visible'
}
action.onchange();openView('paper');if(key)restore()

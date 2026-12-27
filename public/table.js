'use strict'
const $=id=>document.getElementById(id)
const seatKey='bm.seat.v1'
let key=localStorage.getItem(seatKey)||'',user,active='paper',seq=0,drag=false,previous='',pending=false
const tools=['chart','archives','office','studio']
const tabs=[...document.querySelectorAll('[data-open]')]
function roomHeader(doc){
 const header=doc.querySelector('header')
 if(!header||header.querySelector("#home213"))return
 header.querySelectorAll('a[href]').forEach(a=>a.remove())
 const back=doc.createElement('button')
 back.type='button'
 back.id='returnTable'
 back.textContent=roomActive?'↩ Campaign room':'↩ Return to tabletop'
 back.setAttribute('aria-label',back.textContent)
 back.onclick=()=>{openView('table');toolButton?.focus({preventScroll:true})}
 const style=doc.createElement('style')
 style.textContent=`
 header #returnTable{display:inline-flex;align-items:center;justify-content:center;flex:none;
 margin-left:auto;padding:7px 11px;white-space:nowrap;cursor:pointer;
 font:bold 12px/1.15 'Courier New',monospace;letter-spacing:.45px;text-transform:uppercase;
 color:#f2d197;background:linear-gradient(#443e32,#24231f);border:1px solid #a38250;
 border-radius:3px;box-shadow:inset 0 1px #ffedcc29,0 2px 4px #0008}
 header #returnTable:is(:hover,:focus-visible){color:#ffedc6;border-color:#efb86d;background:#514434}
 @media(max-width:750px){
 header #returnTable{font-size:10px;letter-spacing:0;padding:6px}
 header{flex-wrap:wrap}
 }
 @media(max-width:500px){
 header #returnTable{white-space:normal;width:85px;padding:3px}
 header>svg,header .brand,header .wide{display:none!important}
 }`
 doc.head.append(style)
 header.append(back)
}
document.addEventListener('contextmenu',e=>e.preventDefault())
// Tools can return as soon as their headers parse, even while assets are loading.
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.data!=='campaign-home'||!tools.includes(active)||e.source!==$(active)?.contentWindow)return
 if(!user){openView('paper');return}
 openView('table')
 campaignRoom(true)
})
function frame(room,hash=''){
 const f=document.createElement('iframe')
 f.title=room==='terminal'?'Field terminal':room
 if(room==='terminal')f.style.cssText='background:#100f0c;color-scheme:dark;visibility:hidden'
 f.id=room;f.src='/'+room+hash
 f.onload=()=>{
  const doc=f.contentDocument
  if(!doc)return
  if(room==='terminal')floatCase(f,doc)
  else if(tools.includes(room))roomHeader(doc)
  doc.addEventListener('click',e=>{
   const a=e.target.closest('a[href]')
   if(!a||a.id==="home213"||a.origin!==location.origin)return
   const page=a.pathname.slice(1)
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
 document.body.classList.toggle('reading',room==='paper')
 if(room==='office'&&hash!=='#watch')$('office').contentWindow?.refreshDossier?.(hash.slice(1))
 if(room==='paper'&&user){
  $(user.role==='GM'?'gmLogin':'playerLogin').textContent=roomActive?'Campaign room':user.role==='GM'?'Open GM desk':'Enter tabletop'
  loadNews()
 }
 if(tools.includes(room)){
  const back=$(room).contentDocument?.querySelector('#returnTable')
  if(back){back.textContent=roomActive?'↩ Campaign room':'↩ Return to tabletop';back.setAttribute('aria-label',back.textContent)}
 }
 document.body.classList.toggle('atTable',tools.includes(room)||room==="table"&&!!toolButton)
 tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.open===active))
 if(room==='table'&&!$('table').hasAttribute('src'))$('table').src=user.role==='GM'?'/gm':'/play'
}
tabs.forEach(t=>t.onclick=()=>openView(t.dataset.open))
const device=$('device')
function terminal(on){
 if(on&&!$('terminal'))device.append(frame('terminal','?v=crew3'))
 if(on){
  if(active==='table'&&innerWidth<=970)watchDoc?.querySelector('.conversation:not(.mini):not([hidden])')?.shadowRoot?.querySelector('[aria-label="Minimise chat"]')?.click()
  sizeTerminal()
 }
 device.hidden=!on;$('radio').setAttribute('aria-pressed',on)
 $('deploy').textContent=on?'Stow Field Terminal':'Field Terminal'
 toolButton?.classList.toggle('lit',on)
 if(!on&&active==='table')toolButton?.focus({preventScroll:true})
}

$('radio').onclick=()=>terminal(device.hidden)
$('hide').onclick=()=>terminal(false)
function sizeTerminal(){
 const chat=active==='table'&&watchDoc?.querySelector('.conversation:not([hidden])')
 const rect=chat&&chat.getBoundingClientRect()
 const visible=rect&&rect.width&&rect.height
 const compact=visible&&(chat.classList.contains('mini')||innerWidth<=970)
 device.classList.toggle('compactChat',!!compact)
 device.classList.toggle('behindChat',!!compact&&!chat.classList.contains('mini'))
 const reserve=visible&&!compact?Math.max(0,innerWidth-rect.left+8):0
 device.style.setProperty('--chatSpace',reserve+'px')
}
window.addEventListener('resize',sizeTerminal)
function studio(){
 if(user?.role!=='GM'||active!=='table')return
 terminal(false)
 openView('studio')
}
const action=$('action')
action.onchange=()=>{
 const password=action.value==='password',valoria=action.value==='valoria'
 $('chooseValoriaCrew').hidden=true;$('valoriaCrew').value=''
 $('linkExisting').hidden=!valoria;$('oldSeatKey').value=''
 $('nameRow').firstChild.nodeValue=password?'Username':valoria?'Valoria player name':'Callsign'
 $('name').maxLength=valoria?80:28
 const join=action.value==='join',resume=action.value==='resume'
 $('nameRow').hidden=resume;$('name').required=!resume
 $('codeRow').hidden=action.value==='create';$('code').required=!$('codeRow').hidden
 $('codeRow').firstChild.nodeValue=password?'Password':valoria?'Valoria player code':resume?'Personal return key':'Crew invitation code'
 $('code').type=password||resume||valoria?'password':'text';$('code').value=''
 $('name').autocomplete=password?'username':'nickname';$('code').autocomplete=password?'current-password':'off'
 $('help').textContent=password?'Enter your campaign username and password.':valoria?'Use the name and code you use at the Valoria table.':resume?'Use your own key on a new browser.':join?'Ask the table creator for the invitation code.':'You’ll receive a crew code to share and a personal key to keep.'
}
let requestedRole
function login(role){
 requestedRole=role
 $('login').querySelector('h3').textContent=role?role+' login':'Table access'
 for(const option of action.options)option.hidden=role==='GM'?['join','valoria','password'].includes(option.value):role==='Player'&&option.value==='create'
 action.value=role==='GM'?'create':'password'
 action.onchange()
 $('error').textContent=''
 $('login').showModal()
}
function account(){
 $('callsign').textContent=user.role+" · "+user.name
 $('invite').value=user.crew;$('personal').value=key
 $('seat').querySelector('details').open=false;$('seat').showModal()
}
$('who').onclick=()=>user?account():login()
for(const role of ['GM','Player']){
 $(role==='GM'?'gmLogin':'playerLogin').onclick=async()=>{
  if(key&&!user)await restore()
  if(user?.role===role)openView('table')
  else if(user)account()
  else login(role)
 }
}
$('play').onclick=()=>{$('seat').close();openView('table')}
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close()
for(const id of ['invite','personal'])$(id).onclick=()=>$(id).select()
$('logout').onclick=()=>{localStorage.removeItem(seatKey);location.reload()}
async function api(body,auth=key){
 const headers={'Content-Type':'application/json'}
 if(auth)headers.Authorization='Bearer '+auth
 const r=await fetch('/api/table',{headers,method:body?'POST':'GET',body:body&&JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(12000)})
 const row=await r.json()
 if(!r.ok)throw Object.assign(Error(row.error||'Connection failed'),{status:r.status,needsCrew:row.needsCrew===true})
 return row
}
async function signInWithValoria(code){
 const response=await fetch('https://veloria-4fk.pages.dev/api/meridian-player',{
  method:'POST',credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000),
  headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('name').value,code})
 })
 const identity=await response.json().catch(()=>null)
 if(!response.ok||!identity?.pass)throw Error(identity?.error||'Valoria sign-in is temporarily unavailable.')
 const seat=await api({action:'valoria',pass:identity.pass,returnKey:$('oldSeatKey').value,crewCode:$('valoriaCrew').value},'')
 return seat.key
}
$('access').onsubmit=async e=>{
 e.preventDefault();$('submit').disabled=true
 try{
  const crew=$('code').value.trim()
  const token=action.value==='password'?(await api({action:'password',name:$('name').value,password:$('code').value},'')).key:action.value==='valoria'?await signInWithValoria(crew):action.value==='resume'?crew:(await api({action:action.value,crew,name:$('name').value},'')).key
  const row=await api(null,token)
  if(requestedRole&&row.role!==requestedRole)throw Error('That key belongs to a '+row.role+' seat. Use '+row.role+' login.')
  key=token;localStorage.setItem(seatKey,key);$('login').close();$('code').value='';$('oldSeatKey').value='';render(row);newSeat=['join','create'].includes(action.value);openView('table')
 }catch(e){$('error').textContent=e.message;if(e.needsCrew){$('chooseValoriaCrew').hidden=false;$('valoriaCrew').focus()}}finally{$('submit').disabled=false}
}

function render(row){
 user=row
 document.querySelector('#kit [data-view="paper"]').style.display=row.role==="GM"?"":"none"
 $('who').textContent=row.role+' · '+row.name
 $('gmLogin').textContent=row.role==='GM'?'Open GM desk':'My account'
 $('playerLogin').textContent=row.role==='Player'?'Enter tabletop':'My account'
 $('editIssue').hidden=row.role!=='GM'
 loadNews()
 $('play').textContent=row.role==='GM'?'Open GM desk':'Enter tabletop'; $('seat').querySelector('p').textContent=row.role==='GM'?'Share the crew code below. Choose Edit Gazette to publish news, or open the GM desk to start play.':'Your GM opens the live session. Use this crew code to invite fellow players.'
}
async function restore(enter=false){
 const token=key
 try{const row=await api(null,token);if(token!==key)return;render(row);if(enter)openView('table')}
 catch(e){
  if(token!==key)return
  if(e.status===401||e.status===403)key=''
  login();action.value=token.startsWith('b3f3d3')?'valoria':'resume';action.onchange()
  $('error').textContent=key?'Could not verify your seat. Reload to retry. Your saved key is unchanged.':action.value==='valoria'?'Sign in again with your Valoria code.':'Sign in with your personal return key to continue.'
 }
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==$('table').contentWindow)return
 if(e.data==='exit'){terminal(false);watch=null;roomActive=false;openView('paper');$('table').removeAttribute('src')}
 if(e.data==='crew')account()
 if(e.data==='office')openView('office')
 if(e.data?.dossier&&/^[a-f0-9-]{36}$/.test(e.data.dossier))openView('office','#'+e.data.dossier)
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
 mountWatch(doc)
 const attach=()=>{
  const bar=doc.querySelector('.vdesk .bar,body>section>header')
  if(!bar)return false
  mountKit(doc,bar);mountStation219(doc,bar);return true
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
 if(b===$('toWatch'))campaignRoom(true)
 else if(b===$('deploy'))terminal(device.hidden)
 else if(b===$('crewAccess'))account()
 else if(b.dataset.view)openView(b.dataset.view)
})
function floatCase(frame,doc){
 const style=doc.createElement('style')
 style.textContent=`
 html,body,body main{background:#100f0c!important;color-scheme:dark;min-height:0}
 body main #desk{background:radial-gradient(ellipse at center,#28251c,#100f0c 80%)!important}
 body main{display:block;height:100dvh}
 main>header,main>footer,#desk:before{display:none!important}
 #desk{height:100%}
 body main #desk #rig{width:min(84vw,93dvh)}
 body main.air #desk #rig{width:min(74vw,88dvh);left:21%}
 #card::backdrop,dialog::backdrop{background:transparent;backdrop-filter:none}
 `
 doc.head.append(style)
 doc.addEventListener('contextmenu',event=>{
  event.preventDefault()
  if(!event.target.closest('input,textarea'))studio()
 })
 doc.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!e.defaultPrevented&&!doc.querySelector('dialog[open]'))terminal(false)
 })
 frame.style.visibility='visible'
}
const sections=[
 ['Lead story','.lead .slug span','.lead h2','.dek','.lead figcaption','.copy'],
 ['Left column','.patrol .slug','.patrol h3','.patrol p','.notice b','.notice span'],
 ['Right column','.wire .slug','.wire h3','.wire p:first-of-type','.wire p:last-of-type']
]
const names=['Section','Headline','Subheading','Photo caption','Report','Section','Headline','Report','Notice title','Notice','Section','Headline','Report','Closing line']
const limits=[28,72,130,110,800,28,65,400,30,130,28,65,400,120]
const fields=sections.flatMap(([, ...selectors])=>selectors.map(sel=>document.querySelector('#paper '+sel)))
let revision=1,newsRequest=0
async function news(body){
 const response=await fetch('/api/gazette',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},cache:'no-store',body:body&&JSON.stringify(body)})
 const result=await response.json()
 if(!response.ok)throw Error(result.error||'Edition unavailable')
 return result
}
// Older servers can return the original stock paper before the GM publishes.
const stockCopy=["Harbour report","Lamps to burn until noon","Third morning of fog leaves just two berths open at Port Sava","Port Sava / The eastern quay before the fog rolled in.","Low Cairn — The keepers had their hands on the switches at first light when the order came through. For the third day running, the lamps are to stay lit until noon. We heard a ship’s bell a hundred yards from the harbour wall. We could see nothing of the ship. The harbour office is taking payment in clean water. Ask for the man in the yellow scarf.","Northern patrol","Convoy held at the quarry","Pike reports the bridge is down. The last truck across lost its rear axle on the far bank. Drivers have orders to hold at the quarry until the patrol finds a crossing.","Road notice","Leave the south approach clear for recovery vehicles.","From the wire","Leave your clocks on the platform","At Orsa, passengers boarding Train Seven have been asked to leave all clocks on the platform. One passenger counted forty watches on the bench beneath the timetable.","The station clock still reads midnight."]
function edition(data){
 if(!data.fields||data.rev<revision)return
 if(data.rev===1 && data.fields.length===stockCopy.length &&
    data.fields.every((value,i)=>value.replace(/\s+/g,' ').trim()===stockCopy[i]))return
 revision=data.rev
 $('issueNo').textContent=String(revision).padStart(2,'0')
 fields.forEach((field,i)=>{
  if(field.matches('.copy')){
   field.replaceChildren(...data.fields[i].split(/\n+/).map(line=>{
    const p=document.createElement('p');p.textContent=line;return p
   }))
  }else field.textContent=data.fields[i]
 })
}
async function loadNews(){
 const n=++newsRequest
 try{const data=await news();if(n===newsRequest)edition(data);return true}
 catch{return false}
}
let editing
$('editIssue').onclick=async()=>{
 if(user?.role!=='GM')return
 $('editIssue').disabled=true
 const ok=await loadNews()
 $('editIssue').disabled=false
 if(!$('seat').open)return
 $('seat').close()
 $('stories').replaceChildren()
 $('pressError').textContent=ok?'':'Could not load the current edition. Please reopen the editor.'
 $('publish').disabled=!ok
 editing=revision
 let i=0
 for(const [title,...selectors] of sections){
  const head=document.createElement('h4');head.textContent=title;$('stories').append(head)
  for(const sel of selectors){
   const label=document.createElement('label'),el=document.createElement(limits[i]>110?'textarea':'input')
   label.textContent=names[i];el.required=true;el.maxLength=limits[i]
   el.value=sel==='.copy'?Array.from(fields[i].children,p=>p.textContent).join('\n\n'):fields[i].textContent
   if(el.tagName==='TEXTAREA')el.rows=limits[i]>400?7:3
   label.append(el);$('stories').append(label);i++
  }
 }
 $('editor').showModal();$('editor').scrollTop=0
}
$('pressForm').onsubmit=async e=>{
 e.preventDefault();$('publish').disabled=true
 try{
  const fields=Array.from($('stories').querySelectorAll('input,textarea'),el=>el.value.trim())
  const data=await news({fields,rev:editing})
  edition(data);$('editor').close();openView('paper');$('paper').scrollTop=0
 }catch(err){$('pressError').textContent=err.message}
 finally{$('publish').disabled=false}
}
window.addEventListener('focus',()=>{if(user&&active==='paper'&&!$('editor').open)loadNews()})

// Keep the live tabletop and its chat mounted while the operator is at the desk.
let watch,watchDoc,roomActive=false,newSeat=false
function watchHint(watchStatus){
 if(newSeat)watchStatus='Save your return key in Account'
 watch?.contentWindow?.postMessage({watchStatus},location.origin)
}
function campaignRoom(show){
 if(!watch?.isConnected)return
 roomActive=show
 watch.hidden=!show
 const home=watchDoc.getElementById('home163')
 if(home)home.setAttribute('aria-current',show?'page':'false')
 watchDoc.querySelector('.conversation')?.toggleAttribute('data-watch',show)
 watchDoc.documentElement.classList.toggle('nightWatch',show)
 if(show)watch.focus()
 else $('table').contentWindow.focus()
}
function mountModes(doc,gm){
 const bar=doc.querySelector('.vdesk .bar,body>section>header')
 if(!bar)return
 const modes=bar.querySelector('.modes')||bar
 const home=doc.createElement('button')
 home.type='button';home.id='home163';home.textContent='Home';home.title='Return to the campaign room'
 home.onclick=e=>{e.stopPropagation();campaignRoom(true)}
 if(gm){
  const theatre=modes.querySelector('[data-mode=Roleplay]')
  const field=bar.querySelector('[data-field163]')
  modes.prepend(home)
  const archive=Array.from(bar.querySelectorAll('button')).find(b=>b.textContent.trim()==='Archives')
  if(archive)archive.dataset.archive163=''
  if(field&&theatre)theatre.after(field)
  const size=()=>doc.documentElement.style.setProperty('--bar163',bar.offsetHeight+'px')
  new ResizeObserver(size).observe(bar);size()
  // Only an explicit mode choice should dismiss Home.
  bar.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(roomActive&&b===theatre)campaignRoom(false)
  },true)
 }else bar.append(home)
}

// Keep the station outside the tabletop frame so it also works at the home desk.
function mountStation219(doc,bar){
 if(bar.dataset.station)return
 bar.dataset.station='1'
 const gm=user.role==='GM'
 const entry=doc.createElement('button')
 entry.type='button'
 const label=gm?'◆ GM Roll':'Rolls'
 entry.textContent=label
 const old=[...bar.querySelectorAll('button')].find(b=>b.textContent.includes('GM Roll'))
 if(old){old.style.setProperty('display','none','important');old.after(entry)}
 else bar.append(entry)
 const tray=document.createElement('dialog')
 tray.style.cssText='padding:0;border:1px solid #a98854;background:#14150f;width:min(1280px,98vw);max-width:100vw;height:96dvh;max-height:100dvh;overflow:hidden'
 const screen=document.createElement('iframe')
 screen.title='Rolling Station'
 screen.style.cssText='width:100%;height:100%;display:block;position:static;border:0'
 tray.append(screen);document.body.append(tray)
 const badge=document.createElement('button')
 badge.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2100000;background:#e5bb78;color:#161710;padding:14px;border:4px double #393523;font:14px monospace;cursor:pointer'
 badge.hidden=true;document.body.append(badge)
 let rev=-1,latest,muted=-1
 function open(){
  if(!tray.open)tray.show()
  fitRoller()
  if(!screen.hasAttribute('src'))screen.src='/rolling-station?live=1&v=220'
  else screen.contentWindow.refreshStation?.()
  badge.hidden=true
 }
 function fitRoller(){
  if(!tray.open)return
  const chat=[...doc.querySelectorAll('.conversation:not([hidden])')].find(el=>el.getBoundingClientRect().width)
  const rect=chat?.getBoundingClientRect()
  const edge=$('table').getBoundingClientRect()
  const left=rect?edge.left+rect.left:innerWidth
  const stacked=rect&&left<380
  const available=stacked?innerWidth:Math.min(innerWidth,left)
  const wide=Math.min(1280,available-16)
  Object.assign(tray.style,{position:'fixed',zIndex:2100010,inset:'auto',margin:'0',left:Math.max(4,(available-wide)/2)+'px',width:wide+'px',top:'1dvh',height:stacked?'47dvh':'98dvh'})
 }
 const timerFit=setInterval(()=>{if(!tray.isConnected)clearInterval(timerFit);else if(active!=='table'&&tray.open)tray.close();else fitRoller()},300)
 tray.addEventListener('keydown',e=>{if(e.key==='Escape')tray.close()})
 screen.addEventListener('load',()=>screen.contentDocument?.addEventListener('keydown',e=>{if(e.key==='Escape')tray.close()}))
 window.openStation220=open
 entry.onclick=badge.onclick=open
 tray.onclose=()=>{badge.hidden=true;muted=screen.contentWindow.stationRevision?.()??rev}
 async function watch(){
  if(doc!==watchDoc||!bar.isConnected){tray.remove();badge.remove();return}
  if(active!=='table'||tray.open||document.hidden){
   badge.hidden=true
  }else try{
   const r=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'station219',action:'watch',rev})})
   if(!r.ok)throw Error()
   const data=await r.json()
   if(!data.unchanged){latest=data;rev=data.rev}
   const s=latest?.state,p=s?.members?.[s.index]
   const pending=p&&!s.cancelled
   entry.textContent=label+(pending?' •':'')
   if(!pending||muted===rev||tray.open||active!=='table')badge.hidden=true
   else{
    badge.textContent=(latest.canRoll?'ROLL REQUESTED · ':'WATCH · '+p.call+' · ')+s.skill.toUpperCase()
    badge.hidden=false
   }
  }catch{badge.hidden=true}
  setTimeout(watch,tray.open?3000:2400)
 }
 watch()
}

function mountWatch(doc){
 watchDoc=doc
 const gm=doc.querySelector('#gmTable')
 const style=doc.createElement('style')
 style.textContent=`
 #watch162{position:fixed;inset:0;z-index:1000000;width:100vw;height:100dvh;max-width:none;display:block;border:0;background:#000;pointer-events:auto}
 #watch162[hidden]{display:none!important}
 html.nightWatch body.station :is(.vdesk,section)>.conversation:not([hidden]){
 position:fixed!important;top:8px!important;right:8px!important;left:auto!important;bottom:auto!important;z-index:1000001!important;display:block!important;pointer-events:auto!important;--fill:calc(100dvh - 16px - var(--bar163,0px))!important}
 html.nightWatch body.station :is(.vdesk,section)>.conversation:not(.mini):not([hidden]){width:min(334px,calc(100vw - 16px))!important}
 html.nightWatch body.station :is(.vdesk,section)>.conversation.mini:not([hidden]){top:auto!important;bottom:6px!important;width:auto!important}
 @media(min-width:971px){
 html.nightWatch:has(.conversation:not(.mini):not([hidden])) #watch162{width:calc(100vw - 350px);box-shadow:350px 0 #000}
 }
 html.nightWatch body.station .table-social{visibility:hidden}
 html.nightWatch body.station .conversation:not(.mini):not([hidden]){background:#161710}
 html.nightWatch #gmTable.wide .vdesk>.rail{visibility:hidden}
 #waitReturn{position:fixed;bottom:16px;right:16px;z-index:8}
 html.nightWatch #waitReturn,body:has(>section:not([hidden])) #waitReturn{display:none}
 html.nightWatch body.station #gmTable .vdesk .bar [data-archive163]{display:none!important}
 html.nightWatch body.station>section>header{visibility:hidden}
 html.nightWatch #gmTable.wide .vdesk>.bar{z-index:1000004!important;position:relative!important;visibility:visible}
 html.nightWatch #gmTable #watch162{top:var(--bar163,48px);height:calc(100dvh - var(--bar163,48px))}
 html.nightWatch body.station #gmTable .vdesk>.conversation:not([hidden]):not(.mini){top:calc(8px + var(--bar163,48px))!important}
 html body.station #gmTable .vdesk .bar .modes button:is([data-mode=Exploration],[data-mode=Tactical]){display:none!important}
 html.nightWatch body.station #gmTable .vdesk .bar .modes #home163{background:#dfb277!important;color:#201a10!important;border-color:#edc483!important}
 html.nightWatch body.station #gmTable .vdesk .bar .modes button[data-mode=Roleplay]{background:#292b20!important;color:#dfdac6!important;box-shadow:none!important;border-color:#575342!important}
 html body.station>section>header #home163{order:-5;position:sticky;left:0;z-index:6}

 html.nightWatch body.station{background:#000}
 `
 doc.head.append(style)
 watch=doc.createElement('iframe')
 watch.title='Campaign room · Port Sava'
 watch.id='watch162';watch.src='/watch162?v=garage1'
 watch.onload=()=>{
  watch.contentDocument.addEventListener('keydown',e=>{
   if(watch.contentDocument.querySelector('#motorPool[open]')||e.key!=='F8'||e.defaultPrevented||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return
   const field=doc.querySelector('[data-field163]')
   if(field?.textContent.startsWith('Resume field')){e.preventDefault();field.click()}
  })
  watch.contentDocument.body.classList.toggle('gm163',!!gm)
  const chat=doc.querySelector('.conversation')
  watchHint(!chat||chat.hidden||chat.closest('section[hidden]')?'Waiting for table · '+user.name:user.name+' · '+user.role)
 }
 if(!gm){
  const back=doc.createElement('button')
  back.id='waitReturn';back.textContent='↩ Campaign room';back.onclick=()=>campaignRoom(true);doc.body.append(back)
 }
 const host=gm?.querySelector('.vdesk')||gm||doc.body
 host.append(watch)
 mountModes(doc,gm)
 doc.addEventListener('meridianFieldHome',()=>campaignRoom(true))
 doc.addEventListener('meridianSceneEnter',()=>campaignRoom(false))
 campaignRoom(gm||!doc.querySelector('.theatreOpen'))
 const chatStyle=doc.createElement('style')
 chatStyle.textContent='@media(min-width:971px){:host(.conversation[data-watch]:not(.mini)) .panel{height:calc(100dvh - 16px - var(--bar163,0px))!important;max-height:calc(100dvh - 16px - var(--bar163,0px))!important}}'
 const update=()=>{
  const chat=doc.querySelector('.conversation')
  if(!chat||watchDoc!==doc)return
  chat.toggleAttribute('data-watch',roomActive)
  if(chat.shadowRoot&&!chatStyle.isConnected)chat.shadowRoot.append(chatStyle)
  const waiting=chat.hidden||chat.closest('section[hidden]')
  watchHint(waiting?'Waiting for table · '+user.name:user.name+' · '+user.role)
 }
 const conversation=doc.querySelector('.conversation')
 if(conversation)new ResizeObserver(()=>{if(watchDoc===doc&&!device.hidden)sizeTerminal()}).observe(conversation)
 update()
 new MutationObserver(update).observe(doc.body,{subtree:true,attributeFilter:['hidden']})
 gm?.addEventListener('cancel',e=>{if(roomActive)e.preventDefault()})
}
async function fromDesk(action){
 if(typeof action!=='string')return
 if(action==='stage-theatre'){if(user.role==='GM'&&!watchDoc.querySelector('.theatreOpen'))watchDoc.querySelector('[data-mode=Roleplay]')?.click();return}
 if(action==='seat'){newSeat=false;watchHint(user.name+' · '+user.role);account();return}
 if(action==='table'){
  if(user.role==='GM'){
   const response=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'campaignScene',scene:'theatre'})}).catch(()=>null)
   if(!response?.ok){watchHint('Could not set Theatre of Mind. Try again.');return}
  }
  campaignRoom(false);if(!watchDoc.querySelector('.theatreOpen'))watchDoc.querySelector('[data-mode=Roleplay]')?.click();return
 }
 if(action.startsWith('join-scene-')){
  const scene=action.slice(11)
  if(!['arrival','highway-stop','theatre'].includes(scene)&&!/^gen-[a-f0-9-]{36}$/.test(scene))return
  $('table').contentWindow.dispatchEvent(new ($('table').contentWindow.CustomEvent)('campaign-join',{detail:scene}))
  return
 }
 if(action==='studio'){studio();return}
 if(action==='handouts'){
  const bar=watchDoc.querySelector('.vdesk .bar,body>section>header')
  const button=Array.from(bar?.querySelectorAll('button')||[]).find(b=>b.textContent.trim()==='Handouts')
  if(!button||button.disabled||bar.closest('section[hidden]')){watchHint('Handouts available when the table opens');return}
  button.click()
  return
 }
 if(action==='terminal'){
  terminal(true)
  const open=()=>{
   const doc=$('terminal').contentDocument
   if(!device.hidden&&!doc.querySelector('main.open'))doc.querySelector('#cover')?.click()
  }
  if($('terminal').contentDocument?.querySelector('#cover'))open()
  else $('terminal').addEventListener('load',open,{once:true})
  return
 }
 if(action==='combat'){
  const bar=watchDoc.querySelector('.vdesk .bar,body>section>header')
  const field=bar?.querySelector('[data-field163]')
  if(!field){watchHint('Field controls unavailable · Open Tabletop');return}
  field.click()
  return
 }
 if(action==='office'||action==='kit'){
  let target=''
  try{
   const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({op:'list'}),signal:AbortSignal.timeout(5000)})
   if(!res.ok)throw Error()
   const data=await res.json()
   const mine=data.actors.filter(a=>a.seat===data.id&&a.canEdit)
   if(mine.length>1){
    const picker=$('watchFiles'),list=picker.querySelector('div')
    list.replaceChildren()
    for(const actor of mine){
     const pick=document.createElement('button')
     pick.textContent=actor.name||'Unnamed'
     pick.onclick=()=>{picker.close();deskFile(actor.id,action)}
     list.append(pick)
    }
    picker.showModal();return
   }
   target=mine[0]?.id||''
  }catch{watchHint('Register unavailable · Opening local files')}
  if(active==='table'&&roomActive)deskFile(target,action)
  return
 }
 if(['paper','chart','archives'].includes(action))openView(action)
}
function deskFile(target,action){
 openView('office','#watch')
 const f=$('office')
 const start=()=>{
  const w=f.contentWindow
  const show=()=>w.openWatchFile(target,action==='kit'?3:0)
  if(w.openWatchFile)show()
  else w.addEventListener('watchready',show,{once:true})
 }
 if(f.contentDocument?.querySelector('#jacket'))start()
 else f.addEventListener('load',start,{once:true})
}
window.addEventListener('message',e=>{
 if(e.origin===location.origin&&e.source===$('table').contentWindow&&e.data?.meridianTheatre){campaignRoom(false);return}
 if(e.origin!==location.origin||!watch||e.source!==watch.contentWindow||active!=='table'||!roomActive)return
 fromDesk(e.data?.watch162)
})

action.onchange();openView('paper')
if(key)restore(true)
else if(new URLSearchParams(location.search).get('enter')==='table'){
 login()
 action.value='resume';action.onchange()
}

;(()=>{
 let last='',sent=0,busy=false,panel,display,info,who,rows=[],mini=false,next=0,muted=false
 function fitMonitor(){
  if(!panel||panel.hidden)return
  sizeTerminal()
  const space=device.style.getPropertyValue('--chatSpace')||'0px'
  Object.assign(panel.style,mini?{inset:'auto auto 12px 12px',width:'min(355px,92vw)',height:'auto',background:'#151811'}:
   {inset:'0 auto auto 0',width:'calc(100vw - '+space+')',height:device.classList.contains('compactChat')?'calc(100dvh - 56px)':'100dvh',background:'#080706ed'})
 }
 window.addEventListener('resize',fitMonitor)
 function paint(){
  if(!rows.length){hideMonitor();mini=false;return}
  if(!panel){
   panel=document.createElement('aside')
   panel.style.cssText='position:fixed;z-index:2099999;color:#f3d38b;font:14px monospace'
   panel.innerHTML='<div style="display:flex;gap:5px;align-items:center"><b>FIELD TERMINAL</b><select aria-label="Watch player" style="min-width:0;flex:1"></select><button type="button" aria-label="Toggle monitor">−</button></div><div style="padding:5px 0"></div>'
   who=panel.querySelector('select');info=panel.lastElementChild
   display=document.createElement('iframe')
   display.title='Read-only tuner';display.inert=true
   display.style.cssText='width:100%;height:100%;position:absolute;inset:0;border:none;pointer-events:none;background:#100f0c;color-scheme:dark;visibility:hidden'
   display.onload=()=>{floatCase(display,display.contentDocument);paint()}
   display.src='/terminal?monitor=1&v=crew3'
   const strip=document.createElement('div')
   strip.style.cssText='position:relative;z-index:1;max-width:355px;background:#151811;border:1px solid #947345;padding:6px;box-shadow:0 5px 18px #0009'
   strip.style.colorScheme='dark'
   strip.append(...panel.children)
   const sound=document.createElement('button')
   sound.type='button';sound.textContent='Audio';sound.title='Enable or mute receiver audio'
   sound.onclick=()=>{
    const win=display.contentWindow
    muted=win?.monitorPlaying?.()?true:false
    win?.monitorSound?.(!muted)
    sound.textContent=muted?'Unmute':'Mute'
   }
   strip.firstElementChild.append(sound)
   panel.append(display,strip);document.body.append(panel)
   who.onchange=paint
   panel.querySelector('button').onclick=e=>{mini=!mini;e.currentTarget.textContent=mini?'+':'−';paint()}
  }
  panel.hidden=false
  display.style.display=mini?'none':'block'
  panel.querySelector('button').textContent=mini?'+':'−'
  fitMonitor()
  if([...who.options].map(o=>o.text).join('|')!==rows.map(r=>r.name).join('|')){
   const prev=who.value
   who.replaceChildren(...rows.map(r=>new Option(r.name,r.name)))
   if(rows.some(r=>r.name===prev))who.value=prev
  }
  const s=rows[who.selectedIndex]||rows[0]
  info.textContent=s.mode+' · B'+(s.band+1)+' · '+((s.coarse+s.fine)/100).toFixed(2)+' MHz · '+s.strength+'%'
  const win=display.contentWindow
  win?.showTuner?.(s)
  win?.monitorSound?.(!muted)
  const sound=panel.querySelectorAll('button')[1]
  sound.textContent=muted?'Unmute':win?.monitorPlaying?.()?'Mute':'Audio'
 }
 function hideMonitor(){
  if(panel){panel.hidden=true;display.contentWindow?.monitorSound?.(false)}
 }
 async function sync(){
  if(busy||!user||!key)return
  const visible=active==='table'&&!document.hidden
  const watching=visible&&device.hidden
  if(!watching)hideMonitor()
  const reading=visible&&!device.hidden?$('terminal')?.contentWindow?.tunerSnapshot?.()||null:null
  const now=Date.now(),hash=reading?JSON.stringify({...reading,offset:0}):''
  const send=hash!==last||!!hash&&now-sent>3000
  if(!send&&(!watching||now<next))return
  busy=true
  try{
   const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({op:'tunerWatch',watch:!send,close:send&&!reading,reading}),signal:AbortSignal.timeout(5000)})
   if(!res.ok)throw Error()
   if(!send){
    rows=(await res.json()).players||[]
    if(active==='table'&&device.hidden&&!document.hidden)paint()
    next=Date.now()+(rows.length?500:2300)
   }else{last=hash;sent=now;next=0}
  }catch{next=Date.now()+3000;hideMonitor()}
  finally{busy=false}
 }
 setInterval(sync,350)
})()

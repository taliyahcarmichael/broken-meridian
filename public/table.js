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
 tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.open===active))
 if(room==='table'&&!$('table').hasAttribute('src'))$('table').src=user.role==='GM'?'/gm':'/play'
}
tabs.forEach(t=>t.onclick=()=>openView(t.dataset.open))
const device=$('device')
function terminal(on){
 if(on&&!$('terminal'))device.append(frame('terminal'))
 device.hidden=!on;$('radio').setAttribute('aria-pressed',on)
}
$('listen').onclick=()=>terminal(true)
$('radio').onclick=()=>terminal(device.hidden)
$('hide').onclick=()=>terminal(false)
$('expand').onclick=()=>{
 const full=device.classList.toggle('full')
 device.removeAttribute('style');$('expand').textContent=full?'Restore':'Expand'
}
let offset
$('grip').onpointerdown=e=>{
 if(e.target.closest('button')||device.classList.contains('full'))return
 offset=[e.clientX-device.offsetLeft,e.clientY-device.offsetTop]
 $('grip').setPointerCapture(e.pointerId)
}
$('grip').onpointermove=e=>{
 if(!offset||!$('grip').hasPointerCapture(e.pointerId))return
 device.style.left=Math.max(0,Math.min(innerWidth-device.clientWidth,e.clientX-offset[0]))+'px'
 device.style.top=Math.max(0,Math.min(innerHeight-device.clientHeight,e.clientY-offset[1]))+'px'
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
action.onchange();openView('paper');if(key)restore()

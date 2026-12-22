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
 if(room==='table'&&!user){login();return}
 if(!['paper','table',...tools].includes(room))return
 $(active).hidden=true
 if(!$(room))$('desk').append(frame(room,hash))
 else if(hash&&$(room).contentWindow)$(room).contentWindow.location.hash=hash
 active=room;$(room).hidden=false
 tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.open===active))
 if(user&&room==='table')sync()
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
 $('callsign').textContent=user.name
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
const grid=$('field'),cell=(x,y)=>String.fromCharCode(65+x)+(y+1)
function draw(){
 if(drag)return
 $('roster').replaceChildren();$('counters').replaceChildren()
 for(const [i,s] of user.seats.entries()){
  const own=s.id===user.id,color=['#91482b','#315864','#555f36','#61405a','#9a681f','#463e37'][i%6]
  const item=document.createElement('span'),marker=document.createElement('span')
  item.style.borderColor=color;item.textContent=(user.now-s.seen<65000?'● ':'○ ')+s.name+' · '+cell(s.x,s.y)+(own?' · You':'')
  $('roster').append(item)
  marker.className='token'+(own?' mine':'');marker.title=s.name;marker.textContent=s.name.slice(0,2).toUpperCase()
  marker.style.background=color;place(marker,s.x,s.y)
  $('counters').append(marker)
  if(own)$('pos').textContent=cell(s.x,s.y)
 }
}
function place(el,x,y){el.style.left=(x+.5)*6.25+'%';el.style.top=(y+.5)*10+'%'}
function render(row){
 user=row;$('who').textContent=row.name;$('enter').textContent='Enter tabletop ↗';$('sync').textContent='● Live'
 draw()
 const list=$('events'),last=row.events.at(-1)?.id
 if(last===previous)return
 previous=last
 const atEnd=list.scrollHeight-list.scrollTop-list.clientHeight<40
 list.replaceChildren()
 for(const ev of row.events){
  const line=document.createElement('p'),by=document.createElement('b')
  by.textContent=ev.name+' · '+new Date(ev.stamp).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
  line.className=ev.kind;line.append(by,ev.body);list.append(line)
 }
 if(atEnd)list.scrollTop=list.scrollHeight
}
async function sync(body){
 if(!key||(!body&&pending))return
 const n=++seq
 if(body)pending=true
 try{
  const data=await api(body)
  if(seq===n)render(data)
  return true
 }catch(e){$('sync').textContent='Offline · '+e.message;if(!user)$('who').textContent='Reconnect';if(user)draw();return false}
 finally{if(body)pending=false}
}
function cursor(e){
 const r=grid.getBoundingClientRect()
 return {x:Math.min(15,Math.max(0,Math.floor((e.clientX-r.left)/r.width*16))),y:Math.min(9,Math.max(0,Math.floor((e.clientY-r.top)/r.height*10)))}
}
grid.onpointerdown=e=>{
 if(pending||drag||e.button!==0||!user)return
 grid.setPointerCapture(e.pointerId);drag=document.querySelector('.mine');drag.classList.add('drag')
}
grid.onpointermove=e=>{
 if(!drag||!grid.hasPointerCapture(e.pointerId))return
 const {x,y}=cursor(e);place(drag,x,y)
}
grid.onpointerup=e=>{
 if(!drag||!grid.hasPointerCapture(e.pointerId))return
 const {x,y}=cursor(e);place(drag,x,y);drag=false;sync({action:'move',x,y})
}
grid.onlostpointercapture=()=>{if(drag){drag=false;draw()}}
grid.onkeydown=e=>{
 if(!e.key.startsWith('Arrow')||pending)return
 e.preventDefault()
 const me=user.seats.find(s=>s.id===user.id)
 const x=me.x+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),y=me.y+(e.key==='ArrowDown')-(e.key==='ArrowUp')
 if(x>=0&&x<16&&y>=0&&y<10)sync({action:'move',x,y})
}
$('chat').onsubmit=async e=>{
 e.preventDefault();if(pending||!$('msg').value.trim())return
 const body=$('msg').value
 if(await sync({action:'say',body})&&$('msg').value===body)$('msg').value=''
}
$('roll').onsubmit=e=>{
 e.preventDefault();if(!pending)sync({action:'roll',dice:[$('attribute').value,$('skill').value].filter(v=>v!=='Solo').map(v=>Number(v.slice(1)))})
}
action.onchange()
openView('paper')
if(key)sync()
setInterval(()=>{if(key&&!document.hidden&&active==='table')sync()},3000)

(()=>{
'use strict'
const attrs={STR:['Strength','Close Combat','Heavy Weapons','Stamina'],AGL:['Agility','Driving','Ranged Combat','Mobility'],INT:['Intelligence','Recon','Survival','Tech'],EMP:['Empathy','Command','Medical Aid','Persuasion']}
const die={A:12,B:10,C:8,D:6}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const panel=document.createElement('aside')
panel.id='personnel69'
panel.popover='manual'
panel.setAttribute('aria-label','Personnel actors')
panel.innerHTML='<div class="top69"><strong>ACTORS</strong><button data-do="refresh" aria-label="Refresh actors">↻</button><button data-do="close" aria-label="Close actors">×</button></div><div role="status"></div><div class="content69"></div>'
document.body.append(panel)
const content=panel.lastChild,notice=panel.children[1]
let data,selected='',sheet,tab='Tests',ticket=0,posting=false,manager=false,original=false
const alertUser=e=>notice.textContent=e.message||e
async function api(op,opts={}){
 const res=await fetch('/api/actors',{method:'POST',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op,...opts})})
 if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'Unable to update crew')
 return res.json()
}
const record=a=>({id:a.id,title:a.name||'Unnamed',role:a.role||'Personnel',kind:'character',level:1})
window.bmDirectory=async()=> (await api('list')).actors.map(record)
const action=(name,text,value='',extra='')=>'<button data-do="'+name+'" data-val="'+esc(value)+'" '+extra+'>'+text+'</button>'
const sample=()=>({id:'example',STR:'C',EMP:'C',wounds:[['Bruised ribs','Chest','Morning watch','','Bandaged']],sample:true,name:'Anya Vesk',call:'Switch',serial:'VR · 0378',role:'Radio operator',rank:'Corporal',age:29,unit:'3rd Recovery Section',power:'The Order of the Black Eagle',home:'Bell Rock',language:'Vardic, Trade',photo:'/signal.webp',AGL:'B',INT:'B',CUF:'C',morale:'C',Tech:'B',Recon:'C',Driving:'D',Stamina:'C','Ranged Combat':'C',Survival:'D',Command:'D',special:'Communications',dream:'Hear my brother answer the evening call.',code:'Leave the frequency open for the missing.',buddy:'Eren, the recovery driver',appearance:'Patched field coat. Copper wire holds the left earpiece together.',bio:'Raised among the relay crews at Bell Rock. Anya learned her letters from the names on freight slips. During the embargo she began taking messages for families whose names had fallen off the official roll.',damage:1,stress:2,pack:true,gear:[['Field radio',1,2,'Combat','Handset repaired'],['Water ration',2,.5,'Combat'],['Spare magazine',2,.25,'Combat'],['Blanket',1,1,'Backpack'],['Brass key',1,0,'Tiny']],arms:[['Service carbine','Rifle','Ball',8,10,4,1,2,3,'—',5,0,1,'Combat','Example profile']],service:[['194 A.S.','Enlisted','Signals · Recruit','Bell Rock','Passed the night relay test.'],['198 A.S.','Embargo winter','Corporal','Return Post','Kept the field set running through the evacuation.']],journal:[['200 A.S.','Evening watch','Three clicks on the old frequency. Same time tomorrow.']],history:[['01','Recovery at Return Post',3,0]]})
let practice=sample(),history=[]
const actor=()=>selected==='example'?{canEdit:true,operator:'Practice'}:data?.actors.find(a=>a.id===selected)
function directory(){
 const list=data.actors.map(a=>action('open','<b>'+esc(a.name||'Unnamed')+(a.callsign?' · '+esc(a.callsign):'')+'</b><small>'+esc(a.role||'Personnel')+' · '+esc(a.operator)+(a.seat===data.id?' / You':'')+'</small>',a.id,'class="person69"')).join('')
 return '<h4>Personnel · '+data.actors.length+'</h4>'+(list||'<p>No campaign characters available.</p>')+
 '<div class="row69">'+action('office','Personnel Records')+(data.gm?action('players','Manage players'):'')+'</div>'

}
function feed(){
 if(selected==='example')return '<h4>Practice rolls</h4>'+(history.map(r=>'<p class="test69">'+esc(r)+'</p>').join('')||'<p>Try a skill under Tests. Only you see these rolls.</p>')
 return '<h4>Crew tests</h4>'+(data.rolls.map(r=>'<p class="test69">'+esc(r)+'</p>').join('')||'<p>Rolls made here appear for your crew.</p>')
}
function fieldInventory(f){
 const ui=window.meridianEquipment,g=f.orsa127
 if(!ui)return ''
 const p=g||{outfit:{torso:3,legs:3,feet:3},packType:f.pack?'fieldPack':'',vest:f.gear.some(r=>r[0]==='Flak jacket'&&r[3]!=='Stored'&&+r[1]>0),helmet:f.gear.some(r=>r[0]==='Steel helmet'&&r[3]!=='Stored'&&+r[1]>0)}
 const names=['AK','Mk 23','870','Flare','Smoke','P89','457','MP5','Uzi','M4','Sawed-off','Auto-5','M4S90']
 const labels={med:'Medkit',food:'Ration',fresh:'Water',parts:'Spares',cartridge:'Filter',cell:'Battery',scoutPack:'Scout pack',fieldPack:'Field pack',expeditionPack:'Expedition pack',face1:'Gas mask',flak:'Flak jacket',vest:'Plate vest'}
 const clothes={torso:['Base','Desert tunic','Wool pullover','Field shirt'],legs:['Base','Linen trousers','Thermal trousers','Cargo trousers'],outer:['None','Rain shell','Parka','Hazmat'],feet:['Bare','Vented shoes','Snow boots','Field boots'],face:['None','Gas mask']}
 function tile(key,label,n=''){
  return '<div class="item69">'+ui.icon(key,label)+'<span>'+esc(label)+'</span><b>'+esc(n)+'</b></div>'
 }
 const worn=[]
 if(p.helmet)worn.push(tile('helmet','Helmet'))
 if(p.vest)worn.push(tile('vest',p.plate?'Plate vest':'Flak jacket'))
 for(const [key,list] of Object.entries(clothes))if(p.outfit?.[key])worn.push(tile(key,list[p.outfit[key]]||key))
 if(p.packType)worn.push(tile('bag',labels[p.packType]||p.packType))
 const guns=names.map((name,i)=>p.owned?.[i]?tile(i===0?'slungAK':'gun'+i,(p.slot===i?'◆ ':'')+name,(p.loaded?.[i]??0)+' + '+(p.reserve?.[i]??0)):'').join('')
 const bag=Object.entries(p.bag||{}).filter(([,n])=>+n>0).map(([key,n])=>{
  const m=/^(torso|outer|feet|legs|face)([1-3])$/.exec(key)
  return tile(m?m[1]:key,m?clothes[m[1]][m[2]]:labels[key]||key.replace(/([A-Z])/g,' $1'),'×'+n)
 }).join('')
 const grid=(title,html)=>'<h4>'+title+'</h4><div class="grid69">'+(html||'<small>Empty</small>')+'</div>'
 return '<div class="load69"><div>'+ui.model({...p,sprite:f.sprite,bodyTemplate:f.bodyTemplate},f.name)+'</div><div><small>'+(g?'Last combat sync · v'+esc(sheet.version):'Dossier preview · awaiting combat sync')+'</small>'+grid('Equipped',worn.join(''))+(g?grid('Weapons · loaded + reserve',guns)+grid('Carried',bag):'')+'</div></div><h4>Personnel records</h4>'
}
function render(){
 const a=actor()
 if(!a||!sheet)return directory()+feed()
 const f=sheet.file,d=k=>die[f[k]]||0,lock=a.canEdit?'':'disabled'
 const test=(key,label,attr)=>action('test',esc(label)+' <em>'+[d(attr),d(key)].filter(Boolean).map(n=>'D'+n).join(' + ')+'</em>',key,lock+' '+(!d(attr)&&!d(key)?'disabled':''))
 const track=(k,x,y)=>{
  const cap=Math.ceil((d(x)+d(y))/4),v=Number(f[k]||0)
  return '<div class="track69"><b>'+k+'</b><span>'+Array.from({length:cap},(_,i)=>action('change','',k+'|'+(v===i+1?i:i+1),lock+' aria-label="'+k+' '+(i+1)+'" aria-pressed="'+(i<v)+'"')).join('')+'</span>'+v+' / '+cap+'</div>'
 }
 const portrait=/^(\/assets\/pc01\/portrait\.webp$|\/signal\.webp$|data:image\/(png|jpeg|webp);base64,)/i.test(f.photo)?'<img src="'+esc(f.photo)+'" alt="">':''
 let main='<div class="row69">'+action('roster','‹ Crew')+(selected==='example'?action('reset','Reset example'):action('dossier','Full dossier')+(data.gm?action('place','Place token'):''))+'</div>'+
 '<div class="id69">'+portrait+'<div><strong>'+esc(f.name||'Unnamed')+'</strong><small>'+esc([f.call,f.role,a.operator].filter(Boolean).join(' · '))+'</small></div></div>'+
 (a.canEdit?'':'<p>Read only · Controlled by '+esc(a.operator)+'</p>')+
 track('damage','STR','AGL')+track('stress','INT','EMP')+
 '<div class="row69 tabs69">'+['Tests','Kit','Medical','Log',...(data.gm&&selected!=='example'?['Permissions']:[])].map(k=>action('tab',k==='Kit'?'Inventory':k,k,'aria-pressed="'+(tab===k)+'"')).join('')+'</div>'
 if(tab==='Permissions')main+=permissionRows.map(p=>'<label>'+esc(p.name)+' <select data-permission="'+esc(p.id)+'">'+['none','viewer','owner'].map(level=>'<option '+(level===p.level?'selected':'')+'>'+level+'</option>').join('')+'</select></label>').join('')||'<p>No players in this campaign.</p>'
 if(tab==='Tests')main+='<div class="tests69">'+Object.entries(attrs).map(([attr,[name,...skills]])=>'<div>'+test(attr,name)+skills.map(k=>test(k,k,attr)).join('')+'</div>').join('')+'</div><div class="row69">'+test('CUF','Coolness under fire')+test('morale','Morale')+'</div><p>'+esc(f.special)+'</p>'
 if(tab==='Medical')main+='<h4>Conditions</h4><div class="conditions69">'+['Starving','Dehydrated','Sleep deprived','Hypothermic'].map(k=>action('toggle',k,k,lock+' aria-pressed="'+!!f[k]+'"')).join('')+'</div><h4>Injuries</h4>'+((f.wounds||[]).map(w=>'<p>'+esc(w.filter(Boolean).join(' · '))+'</p>').join('')||'<p>No injuries recorded</p>')+'<p>Rads · '+esc(f.temp||0)+' temporary / '+esc(f.perm||0)+' permanent</p>'
 if(tab==='Kit'){
  main+=fieldInventory(f)
  const total=loc=>f.gear.reduce((n,g)=>n+(g[3]===loc?Number(g[1])*Number(g[2]):0),0)+f.arms.reduce((n,w)=>n+(w[13]===loc?Number(w[12]):0),0)
  main+='<div class="row69">'+action('items196','＋ Items')+'<small>Combat '+total('Combat')+' U · Pack '+total('Backpack')+' U</small></div>'
 }
 if(tab==='Kit')main+='<h4>Weapons</h4>'+(f.arms.map((w,i)=>'<div class="weapon69"><b>'+esc(w[0])+'</b><small>'+esc(w[2])+' · REL '+esc(w[5])+' · Damage '+esc(w[7])+' · Range '+esc(w[10])+'</small><div class="row69">'+action('ammo','−',i+'|-1',lock+(+w[3]>0?'':' disabled'))+esc(w[3]||0)+' / '+esc(w[4]||0)+action('ammo','+',i+'|1',lock+(+w[3]<+w[4]?'':' disabled'))+'</div></div>').join('')||'<p>No weapons recorded</p>')+'<h4>Equipment</h4>'+(f.gear.map(g=>'<p class="supply196">'+esc(g[1])+' × <b>'+esc(g[0])+'</b> · '+esc(g[3])+' · '+esc(g[2])+' U each<small>'+esc(g[4])+'</small></p>').join('')||'<p>No equipment recorded</p>')
 if(tab==='Log')main+=feed()
 return main
}
let loadingTicket=0
async function refresh(force=true,opening=false){
 if(!force&&loadingTicket)return
 const req=++ticket
 loadingTicket=req
 if(selected==='example'){
  loadingTicket=0;sheet={file:practice}
  content.innerHTML=render()
  return
 }
 try{
  const next=await api('list',opening?{workshopRoster:true}:{})
  if(req!==ticket)return
  const a=next.actors.find(v=>v.id===selected)
  const changed=force||JSON.stringify(next)!==JSON.stringify(data)
  if(!changed)return
  let detail=sheet
  if(!a)detail=null
  else if(detail?.file.id!==a.id||detail.version!==a.version){
   detail=await api('officeRegister',{action:'read',file:a.id})
  }
  if(req!==ticket)return
  data=next;sheet=detail
  if(!a)selected=''
  if(!manager){content.innerHTML=render();notice.textContent=''}
 }catch(e){
  if(req===ticket){alertUser(e);if(force)content.innerHTML=action('refresh','Retry register')}
 }finally{if(loadingTicket===req)loadingTicket=0}
}
function show(id=''){
 const root=document.querySelector('dialog[aria-label="Exploration & Combat"]:modal')||document.querySelector("#gmTable:modal")||document.body; if(panel.parentNode!==root)root.append(panel)
 selected=id;tab='Tests';manager=false
 notice.textContent='';content.innerHTML='<p>Opening register…</p>'
 if(!panel.matches(':popover-open'))panel.showPopover()
 refresh(true,true)
}
window.bmPortrait=id=>/^[a-f0-9-]{36}$/.test(id)?"/api/sheets/"+id+"?portrait=1":""
window.bmActor=id=>{
 if(!/^[a-f0-9-]{36}$/.test(id))return false
 show(id);return true
}
const close=()=>{document.querySelector('#stores196:popover-open')?.hidePopover();panel.hidePopover();++ticket}
const button=()=>[...document.querySelectorAll('.vdesk .bar button,body>section>header button')].find(b=>b.textContent.trim()==='Actors')
document.addEventListener('click',e=>{
 if(original||!e.target.closest('button')||e.target.closest('button')!==button())return
 e.preventDefault();e.stopImmediatePropagation()
 if(panel.matches(':popover-open'))close();else show()
},true)
window.addEventListener('keydown',e=>{
 if(!panel.matches(':popover-open')||document.querySelector('dialog:modal:not(#gmTable)'))return
 if(e.key==='Escape'&&document.querySelector('#stores196:popover-open')){e.preventDefault();e.stopImmediatePropagation();document.querySelector('#stores196').hidePopover();return}
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}
},true)
function roll(key){
 const f=sheet.file,version=sheet.version,file=selected
 const attr=Object.keys(attrs).find(k=>attrs[k].slice(1).includes(key))
 const dice=[]
 if(attr&&die[f[attr]])dice.push([attr,die[f[attr]]])
 if(die[f[key]])dice.push([attr?'Skill':key,die[f[key]]])
 if(!dice.length)return
 const values={}
 tray({title:attrs[key]?.[0]||key,dice},([k,n])=>values[k]=1+Math.floor(Math.random()*n),()=>{
  const faces=dice.map(([k])=>values[k])
  const count=faces.reduce((s,v)=>s+(v>=10?2:v>=6?1:0),0)
  if(file==='example'){
   history.unshift(key+' ['+faces.join(', ')+'] · '+(count?count+' success'+(count>1?'es':''):'Failure'))
   history.length=Math.min(6,history.length)
  }else api('roll',{file,version,label:key,faces}).then(()=>refresh()).catch(alertUser)
  return {dice:[],report:dice.map(([k,n])=>k+' D'+n+' / '+values[k]).join(' · ')+'\n'+(count?count+(count===1?' SUCCESS':' SUCCESSES'):'FAILURE')}
 },file=>{if(file!=='wood'){const audio=new Audio('/'+file+'.mp3');audio.volume=.025;audio.play().catch(()=>{})}},values)
}
let permissionRows=[]
panel.onchange=async event=>{
 const el=event.target
 if(!el.dataset.permission)return
 const file=selected
 el.disabled=true
 try{
  const result=await api('permissions',{action:'set',file,seat:el.dataset.permission,level:el.value})
  if(selected===file){permissionRows=result.players;content.innerHTML=render()}
 }catch(error){el.value=permissionRows.find(p=>p.id===el.dataset.permission)?.level;el.disabled=false;alertUser(error)}
}
async function playerForm(){
 const {players}=await api('players',{action:'list'})
 manager=true
 content.innerHTML=action('roster','‹ Actors')+'<h4>Player accounts</h4><form id="playerCredentials"><label>Campaign player <select name="seat"><option value="new">New player</option>'+players.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>Username <input name="username" required pattern="[A-Za-z0-9_.\\-]{2,28}" maxlength="28" autocomplete="off"></label><label>New password <input name="password" type="password" required minlength="12" maxlength="128" autocomplete="new-password"></label><button type="submit">Save player</button></form>'
 const form=content.querySelector('form')
 form.elements.seat.onchange=()=>{form.elements.username.value=players.find(p=>p.id===form.elements.seat.value)?.username||'';form.elements.password.value=''}
 form.onsubmit=async e=>{
  e.preventDefault();const submit=form.querySelector('button');submit.disabled=true
  try{await api('players',{action:'save',...Object.fromEntries(new FormData(form))});await playerForm();notice.textContent='Player account saved.'}catch(error){alertUser(error)}finally{submit.disabled=false}
 }
}
panel.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b||!b.dataset.do||posting)return
 const {do:op,val}=b.dataset
 notice.textContent=''
 if(op==='items196')return openItems196()
 if(op==='reset'){practice=sample();history=[];return show('example')}
 if(op==='close')return close()
 if(op==='refresh'||op==='roster'||op==='open')return show(op==='open'?val:op==='roster'?'':selected)
 if(op==='legacy'){close();original=true;try{button().click()}finally{original=false}return}
 if(op==='office'||op==='dossier'){parent.postMessage(op==='office'?'office':{dossier:selected},location.origin);return}
 if(op==='players'){try{await playerForm()}catch(error){alertUser(error)}return}
 if(op==='tab'){if(val==='Permissions'){const file=selected;try{const result=await api('permissions',{file});if(selected!==file)return;permissionRows=result.players}catch(error){alertUser(error);return}}tab=val;content.innerHTML=render();return}
 if(op==='test')return roll(val)
 if(op==='place'){if(window.bmPlace){window.bmPlace(record(actor()));close()}else alertUser('Open a scene first.');return}
 posting=true;++ticket
 try{
  {
   const [field,n]=val.split('|')
   const patch=op==='ammo'?{field:'loaded',index:+field,value:Number(sheet.file.arms[field][3]||0)+Number(n)}:{field,value:op==='toggle'?!sheet.file[field]:Number(n)}
   if(selected==='example'){
    if(patch.field==='loaded')practice.arms[patch.index][3]=patch.value
    else practice[patch.field]=patch.value
   }else await api('change',{file:selected,version:sheet.version,...patch})
  }
  await refresh()
 }catch(err){alertUser(err);await refresh()}
 finally{posting=false}
}
const catalogue196=stores196()
const items196=quartermaster196(panel,async(item,count,to)=>{
 if(posting)throw Error('Wait for the previous save.')
 const file=to||selected
 if(!file||manager)throw Error('Select a character or drop onto their name.')
 const person=data?.actors.find(a=>a.id===file)
 if(file!=='example'&&!person?.canEdit)throw Error('Only the owner or GM can issue items.')
 posting=true;++ticket
 try{
  if(file==='example')catalogue196.issue(practice,item.id,count)
  else await api('issue196',{file,version:file===selected&&sheet?.file.id===file?sheet.version:person.version,item:item.id,count})
  selected=file;tab='Kit';notice.textContent=''
  await refresh()
  const added=[...panel.querySelectorAll('.weapon69 b,.supply196 b')].reverse().find(el=>el.textContent===item.name)
  added?.scrollIntoView({block:'nearest'})
  added?.parentElement.animate([{background:'#8c6a38'},{background:'transparent'}],800)
  return file==='example'?'Practice only':person.name
 }catch(e){await refresh();throw e}
 finally{posting=false}
})
function openItems196(){
 if(!panel.matches(':popover-open'))show()
 items196(document.querySelector('#gmTable:modal')||document.body)
}
function toolbar196(){
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar)return
 for(const b of bar.querySelectorAll('button')){
  if(b.textContent.trim()==='Spells')b.classList.add('spells196')
  if(b.textContent.trim()==='Items')b.dataset.stores196=''
 }
}
toolbar196()
new MutationObserver(changes=>{
 if(changes.some(c=>c.target.closest?.('.bar,header')||[...c.addedNodes].some(n=>n.nodeType===1&&(n.matches('.bar,header')||n.querySelector('.bar,header')))))toolbar196()
}).observe(document.body,{subtree:true,childList:true})
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-stores196],#items'))return
 e.preventDefault();e.stopImmediatePropagation();openItems196()
},true)
setInterval(()=>{if(selected!=='example'&&panel.matches(':popover-open')&&!document.hidden&&!posting&&!manager&&!document.querySelector('#diceTray'))refresh(false)},3500)
})()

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
 const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op,...opts})})
 if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'Unable to update crew')
 return res.json()
}
const record=a=>({id:a.id,title:a.name||'Unnamed',role:a.role||'Personnel',kind:'character',level:1})
window.bmDirectory=async()=> (await api('list')).actors.map(record)
const published=()=>new Promise((resolve,reject)=>{
 const r=indexedDB.open('bm-office-1',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'})
 r.onerror=()=>reject(Error('Cannot read local register'))
 r.onsuccess=()=>{
  const db=r.result,request=db.transaction('files').objectStore('files').getAll()
  request.onsuccess=()=>resolve(request.result.filter(v=>v._key&&v._version&&!v._pending))
  request.onerror=()=>reject(Error('Cannot read local register'))
  db.close()
 }
})
const action=(name,text,value='',extra='')=>'<button data-do="'+name+'" data-val="'+esc(value)+'" '+extra+'>'+text+'</button>'
const sample=()=>({id:'example',STR:'C',EMP:'C',wounds:[['Bruised ribs','Chest','Morning watch','','Bandaged']],sample:true,name:'Anya Vesk',call:'Switch',serial:'VR · 0378',role:'Radio operator',rank:'Corporal',age:29,unit:'3rd Recovery Section',power:'The Order of the Black Eagle',home:'Bell Rock',language:'Vardic, Trade',photo:'/signal.webp',AGL:'B',INT:'B',CUF:'C',morale:'C',Tech:'B',Recon:'C',Driving:'D',Stamina:'C','Ranged Combat':'C',Survival:'D',Command:'D',special:'Communications',dream:'Hear my brother answer the evening call.',code:'Leave the frequency open for the missing.',buddy:'Eren, the recovery driver',appearance:'Patched field coat. Copper wire holds the left earpiece together.',bio:'Raised among the relay crews at Bell Rock. Anya learned her letters from the names on freight slips. During the embargo she began taking messages for families whose names had fallen off the official roll.',damage:1,stress:2,pack:true,gear:[['Field radio',1,2,'Combat','Handset repaired'],['Water ration',2,.5,'Combat'],['Spare magazine',2,.25,'Combat'],['Blanket',1,1,'Backpack'],['Brass key',1,0,'Tiny']],arms:[['Service carbine','Rifle','Ball',8,10,4,1,2,3,'—',5,0,1,'Combat','Example profile']],service:[['194 A.S.','Enlisted','Signals · Recruit','Bell Rock','Passed the night relay test.'],['198 A.S.','Embargo winter','Corporal','Return Post','Kept the field set running through the evacuation.']],journal:[['200 A.S.','Evening watch','Three clicks on the old frequency. Same time tomorrow.']],history:[['01','Recovery at Return Post',3,0]]})
let practice=sample(),history=[]
const actor=()=>selected==='example'?{canEdit:true,operator:'Practice'}:data?.actors.find(a=>a.id===selected)
function directory(){
 const list=data.actors.map(a=>action('open','<b>'+esc(a.name||'Unnamed')+(a.callsign?' · '+esc(a.callsign):'')+'</b><small>'+esc(a.role||'Personnel')+' · '+esc(a.operator)+(a.seat===data.id?' / You':'')+'</small>',a.id,'class="person69"')).join('')
 return '<h4>Personnel · '+data.actors.length+'</h4>'+(list||'<p>No linked characters yet. Publish a dossier in Personnel, then link it here.</p>')+
 '<div class="row69">'+action('linkMenu','Link dossier')+action('office','Personnel')+action('legacy','Scene actors')+'</div><h4>Example character</h4>'+action('open','<b>Anya Vesk · Switch</b><small>Radio operator · Try the sheet privately</small>','example','class="person69"')
}
function feed(){
 if(selected==='example')return '<h4>Practice rolls</h4>'+(history.map(r=>'<p class="test69">'+esc(r)+'</p>').join('')||'<p>Try a skill under Tests. Only you see these rolls.</p>')
 return '<h4>Crew tests</h4>'+(data.rolls.map(r=>'<p class="test69">'+esc(r)+'</p>').join('')||'<p>Rolls made here appear for your crew.</p>')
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
 const portrait=/^(\/signal\.webp$|data:image\/(png|jpeg|webp);base64,)/i.test(f.photo)?'<img src="'+esc(f.photo)+'" alt="">':''
 let main='<div class="row69">'+action('roster','‹ Crew')+(selected==='example'?action('reset','Reset example'):action('dossier','Full dossier')+(data.gm?action('place','Place token'):''))+'</div>'+
 '<div class="id69">'+portrait+'<div><strong>'+esc(f.name||'Unnamed')+'</strong><small>'+esc([f.call,f.role,a.operator].filter(Boolean).join(' · '))+'</small></div></div>'+
 (a.canEdit?'':'<p>Read only · Controlled by '+esc(a.operator)+'</p>')+
 track('damage','STR','AGL')+track('stress','INT','EMP')+
 '<div class="row69 tabs69">'+['Tests','Kit','Medical','Log'].map(k=>action('tab',k,k,'aria-pressed="'+(tab===k)+'"')).join('')+'</div>'
 if(tab==='Tests')main+='<div class="tests69">'+Object.entries(attrs).map(([attr,[name,...skills]])=>'<div>'+test(attr,name)+skills.map(k=>test(k,k,attr)).join('')+'</div>').join('')+'</div><div class="row69">'+test('CUF','Coolness under fire')+test('morale','Morale')+'</div><p>'+esc(f.special)+'</p>'
 if(tab==='Medical')main+='<h4>Conditions</h4><div class="conditions69">'+['Starving','Dehydrated','Sleep deprived','Hypothermic'].map(k=>action('toggle',k,k,lock+' aria-pressed="'+!!f[k]+'"')).join('')+'</div><h4>Injuries</h4>'+((f.wounds||[]).map(w=>'<p>'+esc(w.filter(Boolean).join(' · '))+'</p>').join('')||'<p>No injuries recorded</p>')+'<p>Rads · '+esc(f.temp||0)+' temporary / '+esc(f.perm||0)+' permanent</p>'
 if(tab==='Kit'){
  const total=loc=>f.gear.reduce((n,g)=>n+(g[3]===loc?Number(g[1])*Number(g[2]):0),0)+f.arms.reduce((n,w)=>n+(w[13]===loc?Number(w[12]):0),0)
  main+='<div class="row69">'+action('items196','＋ Items')+'<small>Combat '+total('Combat')+' U · Pack '+total('Backpack')+' U</small></div>'
 }
 if(tab==='Kit')main+='<h4>Weapons</h4>'+(f.arms.map((w,i)=>'<div class="weapon69"><b>'+esc(w[0])+'</b><small>'+esc(w[2])+' · REL '+esc(w[5])+' · Damage '+esc(w[7])+' · Range '+esc(w[10])+'</small><div class="row69">'+action('ammo','−',i+'|-1',lock+(+w[3]>0?'':' disabled'))+esc(w[3]||0)+' / '+esc(w[4]||0)+action('ammo','+',i+'|1',lock+(+w[3]<+w[4]?'':' disabled'))+'</div></div>').join('')||'<p>No weapons recorded</p>')+'<h4>Equipment</h4>'+(f.gear.map(g=>'<p class="supply196">'+esc(g[1])+' × <b>'+esc(g[0])+'</b> · '+esc(g[3])+' · '+esc(g[2])+' U each<small>'+esc(g[4])+'</small></p>').join('')||'<p>No equipment recorded</p>')
 if(tab==='Log')main+=feed()+(a.canEdit&&selected!=='example'?action('confirm','Unlink from crew'):'')
 return main
}
async function refresh(force=true,opening=false){
 const req=++ticket
 if(selected==='example'){
  sheet={file:practice}
  content.innerHTML=render()
  return
 }
 try{
  let next=await api('list')
  if(opening&&next.gm){
   const local=next.actors.some(a=>a.callsign==='Natasha'||a.name==='Natalia Dmitrievna')?null:
     (await published().catch(()=>[])).find(f=>f.serial==='VF · BZ-086'||f.sprite==='natasha')
   next=await api('list',{workshopRoster:true,...(local?{source:{id:local.id,key:local._key}}:{})})
  }
  if(req!==ticket)return
  const a=next.actors.find(v=>v.id===selected)
  const changed=force||JSON.stringify(next)!==JSON.stringify(data)
  if(!changed)return
  let detail=sheet
  if(!a)detail=null
  else if(detail?.file.id!==a.id||detail.version!==a.version){
   const res=await fetch('/api/sheets/'+a.id,{cache:'no-store'})
   if(!res.ok)throw Error('Dossier unavailable')
   detail=await res.json()
  }
  if(req!==ticket)return
  data=next;sheet=detail
  if(!a)selected=''
  if(!manager)content.innerHTML=render()
 }catch(e){if(req===ticket)alertUser(e)}
}
function show(id=''){
 const root=document.querySelector("#gmTable:modal")||document.body; if(panel.parentNode!==root)root.append(panel)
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
panel.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b||posting)return
 const {do:op,val}=b.dataset
 notice.textContent=''
 if(op==='items196')return openItems196()
 if(op==='reset'){practice=sample();history=[];return show('example')}
 if(op==='close')return close()
 if(op==='refresh'||op==='roster'||op==='open')return show(op==='open'?val:op==='roster'?'':selected)
 if(op==='legacy'){close();original=true;try{button().click()}finally{original=false}return}
 if(op==='office'||op==='dossier'){parent.postMessage(op==='office'?'office':{dossier:selected},location.origin);return}
 if(op==='tab'){tab=val;content.innerHTML=render();return}
 if(op==='test')return roll(val)
 if(op==='place'){if(window.bmPlace){window.bmPlace(record(actor()));close()}else alertUser('Open a scene first.');return}
 if(op==='confirm'){manager=true;content.innerHTML='<p>Unlink '+esc(actor().name)+'? The Personnel dossier stays saved. Remove placed tokens separately.</p><div class="row69">'+action('unlink','Unlink')+action('refresh','Cancel')+'</div>';return}
 posting=true;++ticket
 try{
  if(op==='linkMenu'){
   manager=true
   const files=(await published()).filter(r=>!data.actors.some(a=>a.id===r.id))
   content.innerHTML='<h4>Published on this browser</h4><p>Linking shares this character with your crew. You and the GM can update gameplay stats.</p>'+files.map(f=>action('link','Link '+esc(f.name||'Unnamed'),f.id,'class="person69"')).join('')+(!files.length?'<p>Open Personnel and choose Publish full sheet to make a dossier available here.</p>':'')+'<div class="row69">'+action('office','Personnel')+action('roster','Cancel')+'</div>'
   return
  }
  if(op==='link'||op==='unlink'){
   const file=op==='link'?val:selected
   const key=op==='link'?(await published()).find(r=>r.id===file)?._key:undefined
   await api(op,{file,key});selected=op==='link'?file:''
   manager=false;tab='Tests';window.dispatchEvent(new Event('bm-refresh'))
  }else{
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

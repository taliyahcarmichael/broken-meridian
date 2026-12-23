(()=>{
'use strict'
const $=s=>document.querySelector(s),book=$('article'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const legacyOrigin={'Black Banners':'banners','The Black Banners':'banners','Kharadi Confederacy':'kharadi','The Hidden People':'kharadi','Iron Republic':'industrial','Vardessian Empire':'vardessia','The Iron Republic':'industrial','The Ilyan Theocracy':'synod','The Kharadi':'kharadi'}
const powers={vardessia:'The Order of the Black Eagle',industrial:'The Volkov Federation',synod:'The Ilyan Houses','free-ports':'The Free Ports',banners:'The Pirate Clans',kharadi:'The Kharazim',republic:'Republic of Veskar',league:'Eastern League',...Object.fromEntries(Object.entries(minorPowers).map(([id,row])=>[id,row[0]]))}
const currentPower=v=>Object.hasOwn(legacyOrigin,v)?powers[legacyOrigin[v]]:v
const attrs={STR:['Strength','Close Combat','Heavy Weapons','Stamina'],AGL:['Agility','Driving','Ranged Combat','Mobility'],INT:['Intelligence','Recon','Survival','Tech'],EMP:['Empathy','Command','Medical Aid','Persuasion']}
const die={A:12,B:10,C:8,D:6,F:0},tabs=['Identity','Skills','Medical','Equipment','Combat','Service','Biography','Journal','Advancement']
const fields={
 gear:['Item','Quantity','Units each','Location','Remarks'],
 arms:['Weapon','Type','Ammo type','Loaded','Magazine','Reliability','ROF','Damage','Crit','Blast','Range','Armour mod','Units','Location','Accessories'],
 wounds:['Injury','Location','Date','Time limit','Treatment','Recovery'],
 service:['Year / date','Posting or event','Unit / rank','Place','Report'],
 journal:['Date / session','Subject','Entry'],
 history:['Session','Reason','Gained','Spent']
}
const containers=['Combat','Backpack','Stored'],numeric=['Quantity','Units each','Units','Loaded','Gained','Spent']
const blank=()=>({name:'',STR:'C',AGL:'C',INT:'C',EMP:'C',CUF:'D',morale:'F',status:'Active',...Object.fromEntries(Object.keys(fields).map(k=>[k,[]]))})
const example=()=>({...blank(),sample:true,name:'Anya Vesk',call:'Switch',serial:'VR · 0378',role:'Radio operator',rank:'Corporal',age:29,unit:'3rd Recovery Section',power:powers.vardessia,home:'Bell Rock',language:'Vardic, Trade',photo:'/signal.webp',AGL:'B',INT:'B',CUF:'C',morale:'C',Tech:'B',Recon:'C',Driving:'D',Stamina:'C','Ranged Combat':'C',Survival:'D',Command:'D',special:'Communications',dream:'Hear my brother answer the evening call.',code:'Leave the frequency open for the missing.',buddy:'Eren, the recovery driver',appearance:'Patched field coat. Copper wire holds the left earpiece together.',bio:'Raised among the relay crews at Bell Rock. Anya learned her letters from the names on freight slips. During the embargo she began taking messages for families whose names had fallen off the official roll.',damage:1,stress:2,pack:true,gear:[['Field radio',1,2,'Combat','Handset repaired'],['Water ration',2,.5,'Combat'],['Spare magazine',2,.25,'Combat'],['Blanket',1,1,'Backpack'],['Brass key',1,0,'Tiny']],arms:[['Service carbine','Rifle','Ball',8,10,4,1,2,3,'—',5,0,1,'Combat','Example profile']],service:[['194 A.S.','Enlisted','Signals · Recruit','Bell Rock','Passed the night relay test.'],['198 A.S.','Embargo winter','Corporal','Return Post','Kept the field set running through the evacuation.']],journal:[['200 A.S.','Evening watch','Three clicks on the old frequency. Same time tomorrow.']],history:[['01','Recovery at Return Post',3,0]]})
let db,roster=[],pc,tab=0,mute=false,dirty=false,revision=0
let woodAudio
function knock(){
 if(!window.AudioContext)return
 try{
 const ctx=woodAudio??=new AudioContext()
 const start=ctx.currentTime+Math.random()*.06
 for(const [offset,level] of [[.12,.038],[.39,.019],[.65,.008]]){
 const tone=ctx.createOscillator(),amp=ctx.createGain(),at=start+offset
 tone.type='triangle'
 tone.frequency.setValueAtTime(390+Math.random()*180,at)
 tone.frequency.exponentialRampToValueAtTime(195,at+.055)
 amp.gain.setValueAtTime(level,at)
 amp.gain.exponentialRampToValueAtTime(.0001,at+.065)
 tone.connect(amp).connect(ctx.destination)
 tone.start(at);tone.stop(at+.07)
 }
 }catch{}
}
const sound=(file='page1')=>{if(mute)return;if(file==='wood')return knock();const a=new Audio('/'+file+'.mp3');a.volume=file.startsWith('key') ? .034 : .27;a.play().catch(()=>{})}
function ask(message,yes='Yes'){
 return new Promise(resolve=>{
 const dialog=document.createElement('dialog')
 dialog.id='decision'
 dialog.setAttribute('aria-labelledby','decisionText')
 dialog.innerHTML='<h2>Personnel Office</h2><p id="decisionText"></p><div><button autofocus>Cancel</button><button></button></div>'
 dialog.querySelector('p').textContent=message
 const [cancel,accept]=dialog.querySelectorAll('button')
 cancel.hidden=yes==='OK'
 accept.textContent=yes
 cancel.onclick=()=>dialog.close()
 accept.onclick=()=>dialog.close('yes')
 dialog.onclose=()=>{dialog.remove();resolve(dialog.returnValue==='yes')}
 document.body.append(dialog);dialog.showModal()
 })
}
function status(s){$('#save').textContent=s}
const main=$('main'),api='/api/sheets',pending=new Map(),busy=new Set()
let visitors=[],remote=false
function payload(r){return Object.fromEntries(Object.entries(r).filter(([k])=>!k.startsWith('_')))}
async function refresh(){
 try{
 const res=await fetch(api,{cache:'no-store'})
 if(!res.ok)throw Error()
 visitors=(await res.json()).filter(r=>!roster.some(a=>a.id===r.id))
 $('#online').textContent='Shared register · '+(visitors.length+roster.filter(a=>a._version).length)
 rosterView()
 }catch{$('#online').textContent='Server unavailable'}
}
function cache(r){
 if(!db)return
 db.transaction('files','readwrite').objectStore('files').put(r)
}
function publish(r){
 r._key=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('')
 delete r.sample
 save();draw();if(desk.classList.contains('closed'))closedFile()
}
function queue(r){
 r._pending=true
 clearTimeout(pending.get(r))
 pending.set(r,setTimeout(()=>sync(r),420))
}
async function sync(r){
 if(busy.has(r))return
 busy.add(r);pending.delete(r)
 if(pc===r)status('Sending to register…')
 try{
 const res=await fetch(api+'/'+r.id,{method:'PUT',headers:{Authorization:'Bearer '+r._key},body:JSON.stringify({file:payload(r),version:r._version||0})})
 if(!res.ok)throw Error(res.status===409?'Version conflict · export a copy':res.status===413?'File too large · reduce portrait':'Server save failed')
 const first=!r._version
 r._version=(await res.json()).version;r._pending=pending.has(r);cache(r)
 if(first)refresh()
 if(pc===r&&!r._pending){status('✓ Saved on server · public');rosterView()}
 }catch(e){if(pc===r)status(e.message+' · retry below')}
 finally{busy.delete(r);if(pending.has(r)){clearTimeout(pending.get(r));sync(r)}else if(pc===r)controls()}
}
function controls(){
 $('#remove').hidden=remote;$('#editFile').textContent=remote?'Edit a copy':'Edit dossier'
 $('#share').hidden=remote||!!pc._key&&!pc._pending
 $('#share').textContent=pc._key?'Retry save':'Publish full sheet'
 $('#share').disabled=busy.has(pc)||pending.has(pc)
 if(!remote&&pc.sprite==='natasha'){$('#share').hidden=false;$('#share').textContent=pc._version?'Link to campaign':'Publish & link to campaign'}
}
$('#share').onclick=async()=>{if(!remote&&pc.sprite==='natasha')return enlist216(pc);if(pc._key)sync(pc);else if(await ask('Publish all tabs, portrait and journal to everyone online?'))publish(pc)}
$('#refresh').onclick=refresh
async function read(id){
 try{
 const res=await fetch(api+'/'+id)
 if(!res.ok)throw Error()
 const {file}=await res.json()
 if(file.id!==id||file._key)throw Error()
 select(file,true);sound('drawer')
 }catch{status('Cannot open file · refresh register')}
}
const items=[
 [['Service carbine','Rifle','Ball',10,10,4,1,2,3,'—',5,0,1,'Combat',''],'Stamped at Korel. The little brass disc in the stock still carries the number of its first company.'],
 [['Field radio',1,2,'Combat',''],'Bell Rock crews mark the evening frequency with a dab of nail varnish. It saves lighting a match on watch.'],
 [['Road mask',1,.5,'Combat',''],'A filter mask from the quarry stores. A wax pencil date on the canister records the last change.'],
 [['Water ration',1,.5,'Combat',''],'One filled canteen. The felt sleeve bears a faded blue stripe from the Port Sava water office.'],
 [['Blanket',1,1,'Backpack',''],'Two colours of wool, stitched down the middle. The mills ran out of grey halfway through the winter order.'],
 [['Aid satchel',1,1,'Combat',''],'Ilyan relief houses leave these at the mileposts. Return the empty bag with a list of what you used.']
]
// Each viewBox isolates the actual illustration bounds in the irregular plate.
const crops=[[0,0,506,508],[506,0,530,508],[1040,0,496,508],[0,515,449,509],[449,515,573,509],[1022,515,514,509]]
const art=i=>'<svg class="art" aria-hidden="true" viewBox="'+crops[i].join(' ')+'"><image href="/stores.webp" width="1536" height="1024"/></svg>'
function guide(k){
 return '<details><summary>Quartermaster’s catalogue · illustrated kit</summary><div class="cards">'+items.map(([row,note],i)=>(i?'gear':'arms')===k?'<div>'+art(i)+'<h3>'+row[0]+'</h3><p>'+note+'</p><small>FIELD PROFILE · '+(i?row[2]+' units · '+row[3]:'Rifle · REL 4 · ROF 1 · DMG 2 · CRIT 3 · Range 5 · Mag 10')+'</small><button data-issue="'+i+'">+ Issue</button></div>':'').join('')+'</div></details>'
}
function plate(k,row){
 const i=items.findIndex(([r])=>r[0]===row[0])
 return i<0||!['gear','arms'].includes(k)?'':'<div class="illustration">'+art(i)+'<div><h3>'+items[i][0][0]+'</h3><p>'+items[i][1]+'</p></div></div>'
}
function finish(panel){
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');
 panel.prepend(canvas);
 const ctx=canvas.getContext('2d');
 function render(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  canvas.width=w;canvas.height=h;
  let seed=731+panel.offsetTop;
  const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  const grain=ctx.createImageData(w,h),d=grain.data;
  for(let i=0;i<d.length;i+=4){
   const v=rand()<.62?0:240;
   d[i]=v;d[i+1]=v*.94;d[i+2]=v*.82;d[i+3]=rand()**2*43;
  }
  ctx.putImageData(grain,0,0);
  for(let i=0;i<w*h/1500;i++){
   let x=w*rand(),y=h*rand(),r=3+rand()*65;
   const stain=ctx.createRadialGradient(x,y,0,x,y,r);
   stain.addColorStop(0,rand()<.6?'#120e092a':'#bd84541a');stain.addColorStop(1,'transparent');
   ctx.fillStyle=stain;ctx.fillRect(x-r,y-r,r*2,r*2);
   ctx.strokeStyle=rand()<.5?'#f9deb437':'#09080566';
   ctx.lineWidth=.35+rand()*.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()**3*55,y+rand()*13-6);ctx.stroke();
  }
  if(panel===main)return;
  for(let side=0;side<4;side++){
   ctx.save();ctx.translate(side===1||side===2?w:0,side>=2?h:0);ctx.rotate(side*Math.PI/2);
   const length=side%2?h:w;
   for(let i=0;i<length/5;i++){
    let x=rand()*length,y=rand()**4*(h>100?19:5),size=rand()**3*4+.35;
    for(let j=0;j<17;j++){
     ctx.fillStyle=['#171610aa','#ac79576b','#c1b59899','#eed7ae77'][j%4];
     ctx.fillRect(x+rand()*size*4,y+rand()*size,rand()*size*1.5,.4+rand());
    }
   }
   ctx.restore();
  }
 }
 const observer=new ResizeObserver(render);observer.observe(canvas);return observer;
}

function save(){
 if(remote)return
 if(pc._key)queue(pc)
 controls()
 dirty=true;const v=++revision;status('Filing…')
 const fail=()=>{if(v===revision)status('Not saved · export a backup now')}
 if(!db)return fail()
 try{
 const tx=db.transaction('files','readwrite')
 tx.oncomplete=()=>{if(v===revision){dirty=false;status(pc._key?'Pending server save…':'Local draft')}}
 tx.onabort=fail;tx.objectStore('files').put(pc)
 }catch{fail()}
}
window.addEventListener('beforeunload',e=>{if(dirty||busy.size||pending.size){e.preventDefault();e.returnValue=''}})
function select(r,guest=false){remote=guest;pc=r;controls();status(guest?'Public · read only':r._pending?'Unsynced · retry save':r._key?'Saved on server':'Local draft');tab=0;if(!remote)try{localStorage.setItem('bm-office-current',r.id)}catch{};current=0;draw();closedFile()}
function create(r){r=payload(r);r.id=crypto.randomUUID();roster.push(r);select(r);const list=$('#list');list.scrollLeft=list.scrollWidth;list.scrollTop=list.scrollHeight;save()}
async function natalia216(){
 const existing=roster.find(r=>r.sprite==='natasha'||r.serial==='VF · BZ-086')
 if(existing)select(existing)
 else{
  const res=await fetch('/natasha216.json')
  if(!res.ok)throw Error('Dossier unavailable')
  const natalia=await res.json()
  create({...blank(),...natalia})
 }
 openFile()
 if(pc._version)await window.refreshDossier(pc.id)
}
async function enlist216(r){
 const seat=localStorage.getItem('bm.seat.v1')
 if(!seat)return status('Sign in at the Gazette, then return to link Natasha.')
 const act=async body=>{
  const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+seat,'Content-Type':'application/json'},body:JSON.stringify(body)})
  const data=await res.json()
  if(!res.ok)throw Error(data.error||'Crew unavailable')
  return data
 }
 try{
  $('#share').disabled=true
  const current=await act({op:'list'})
  if(current.actors.some(a=>a.id===r.id))return status('Natasha is linked to this crew.')
  if(current.actors.some(a=>a.name===r.name))return status('A matching character already exists in Actors.')
  if(!current.gm&&current.actors.some(a=>a.seat===current.id))return status('This seat already has a character.')
  if(!r._key){
   r._key=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('')
   r._pending=true;cache(r)
  }
  if(!r._version||r._pending)await sync(r)
  if(!r._version||r._pending)return
  await act({op:'link',file:r.id,key:r._key})
  const check=await act({op:'list'})
  if(!check.actors.some(a=>a.id===r.id))throw Error('Link not confirmed. Check Actors.')
  status('✓ Natasha linked · Open Actors at the table')
 }catch(e){status(e.message)}finally{controls()}
}
function launch(){
 let last;try{last=localStorage.getItem('bm-office-current')}catch{}
 if(roster.length){select(roster.find(a=>a.id===last)||roster[0])}
 else create(example())
 refresh()
 for(const r of roster)if(r._pending)queue(r)
async function refreshDossier(target){
 const id=target||pc?.id
 if(!id||!pc)return
 const local=roster.find(r=>r.id===id)
 if(local&&!local._version){
  if(target){select(local);openFile()}
  return
 }
 if(local?._pending||busy.has(local)||pending.has(local))return
 const before=pc
 try{
  const response=await fetch(api+'/'+id,{cache:'no-store'})
  if(!response.ok)throw Error()
  const {file,version}=await response.json()
  if(before!==pc||file.id!==id||local?._pending||busy.has(local)||pending.has(local))return
  if(local&&version>local._version){
   for(const k of Object.keys(payload(local)))delete local[k]
   Object.assign(local,file,{_version:version});cache(local)
  }
  if(target){select(local||file,!local);openFile()}
  else if(!local||local===pc){pc=local||file;draw()}
 }catch{if(target)status('Unable to open linked dossier')}
}
window.refreshDossier=refreshDossier
window.openWatchFile=async(id,page)=>{
 if((id&&pc?.id!==id||!id&&remote)&&dirty){
  if(pc?.id&&pc.sample)await new Promise(resolve=>setTimeout(resolve,120))
  if(!await safeLeave())return
 }
 if(id&&pc?.id!==id){
  const own=roster.find(r=>r.id===id)
  if(own)select(own)
  else await refreshDossier(id)
  if(pc?.id!==id){status('Linked dossier unavailable');return}
 }
 if(!id&&remote&&roster.length)select(roster[0])
 tab=page;current=0;draw();openFile()
 if(!id)status('Local file · No linked crew file selected')
}
window.dispatchEvent(new Event('watchready'))
const initial=location.hash.slice(1)
if(initial==='natasha')natalia216().catch(e=>status(e.message));else refreshDossier(/^[a-f0-9-]{36}$/.test(initial)?initial:'')
 document.querySelectorAll('main,nav,aside,.actions button,#new').forEach(finish)
}
let drawerObservers=[]
function rosterView(){
 const list=$('#list'),pos=[list.scrollLeft,list.scrollTop]
 const rows=[...roster,...visitors]
 if(list.children.length!==rows.length){
  drawerObservers.forEach(o=>o.disconnect())
  list.innerHTML=rows.map(()=>'<button class="drawer"><span></span><small></small></button>').join('')
  drawerObservers=[...list.children].map(finish)
 }
 rows.forEach((r,i)=>{
  const el=list.children[i],guest=i>=roster.length
  delete el.dataset.open;delete el.dataset.read
  if(guest)el.dataset.read=r.id
  else el.dataset.open=i
  el.setAttribute('aria-pressed',r.id===pc.id)
  el.querySelector('span').textContent=r.name||'Unnamed record'
  el.querySelector('small').textContent=guest?'Public · view':r.sample?'Example':r._key?'Yours · public':'Local draft'
 })
 list.scrollTo(...pos)
}
const desk=$('section'),jacket=$('#jacket')
function closedFile(){
 const name=pc.name||'Unnamed record'
 $('#jname').textContent=name
 $('#jno').textContent=pc.serial||'PO / '+pc.id.slice(0,6).toUpperCase()
 $('#junit').textContent=[pc.rank,pc.unit].filter(Boolean).join(' · ')||'Unassigned'
 $('#jpower').textContent=currentPower(pc.power)||'Independent'
 $('#jstatus').textContent=pc.sample?'Sample file':remote?'View only':pc.status||'On file'
 $('#jphoto').innerHTML=pc.photo?'<img alt="" src="'+esc(pc.photo)+'">':'<span>Photo pending</span>'
 jacket.setAttribute('aria-label','Open dossier for '+name)
 jacket.inert=false;$(".markers").scrollLeft=0
 desk.classList.remove('opening','closed')
 void desk.offsetWidth
 desk.classList.add('closed')
 $('#closefile').disabled=true
}
function openFile(){
 if(!desk.classList.contains('closed'))return
 desk.classList.remove('closed')
 desk.classList.add('opening')
 jacket.inert=true
 $('#closefile').disabled=false
 sound('page2')
}
jacket.onclick=()=>{openFile();$('.markers [aria-current=true]').focus({preventScroll:true})}
$('#closefile').onclick=()=>{closedFile();sound();jacket.focus({preventScroll:true})}
$('#seal').append($('header svg').cloneNode(true))
function ctl(key,label,type='text',wide=false,val=pc[key],extra=''){
 const a=' data-k="'+esc(key)+'" '+extra,v=esc(val)
 const el=Array.isArray(type)?'<select'+a+'>'+type.map(x=>'<option value="'+esc(x)+'" '+(val===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>':
 type==='memo'?'<textarea rows="4"'+a+'>'+v+'</textarea>':'<input'+a+' type="'+type+'" '+(type==='number'?'min="0" step="any" ':'')+'value="'+v+'">'
 return '<label class="'+(wide?'wide':'')+'">'+esc(label)+el+'</label>'
}
function checks(items){return items.map(([k,t])=>'<label><input type="checkbox" data-k="'+k+'" '+(pc[k]?'checked':'')+'> '+t+'</label>')}
const grid=(...els)=>'<div class="grid">'+els.join('')+'</div>',split=(a,b)=>'<div class="split"><div>'+a+'</div><div>'+b+'</div></div>',h=t=>'<h2>'+t+'</h2>',memo=(k,t)=>ctl(k,t,'memo',true),num=(k,t)=>ctl(k,t,'number'),out=k=>'<output data-o="'+k+'"></output>'
function sheetTest(k,label){
 const attr=Object.keys(attrs).find(a=>attrs[a].slice(1).includes(k))
 const dice=[]
 if(attr) dice.push([attr,die[pc[attr]]])
 if(die[pc[k]])dice.push([attr?'Skill':k,die[pc[k]]])
 if(!dice.length)return ask('Set a grade for '+label+' before rolling.','OK')
 const values={}
 tray({title:label,dice},([key,n])=>values[key]=1+Math.floor(Math.random()*n),()=>{
 const count=Object.values(values).reduce((sum,v)=>sum+(v>=10?2:v>=6?1:0),0)
 const faces=dice.map(([key,n])=>key+' D'+n+' / '+values[key]).join('  ·  ')
 return {dice:[],report:faces+'\n'+(count?count+(count===1?' SUCCESS':' SUCCESSES'):'FAILURE')}
 },sound,values)
}
function grade(k,label,optional=false){
 const select=ctl(k,label,optional?['F','D','C','B','A']:['D','C','B','A'],false,pc[k]||'F')
 const field=select.replace('<label class="">'+esc(label),'<label class="test-grade" aria-label="'+esc(label)+' grade">').replace('<select ','<select aria-label="'+esc(label)+' grade" ')
 return '<div class="row"><button type="button" data-test="'+esc(k)+'" title="Roll '+esc(label)+'">'+esc(label)+'</button>'+field+out(k)+'</div>'
}
function rows(k,title){
 return h(title)+pc[k].map((row,i)=>'<div class="entry"><div class="title"><strong>'+String(i+1).padStart(2,'0')+'</strong><button data-del="'+k+':'+i+'">Remove</button></div>'+plate(k,row)+grid(...fields[k].map((f,j)=>{
 const type=f==='Location'&&k!=='wounds'?(k==='gear'?[...containers,'Tiny']:containers):numeric.includes(f)?'number':['Entry','Report','Treatment'].includes(f)?'memo':'text'
 return ctl(k+':'+i+':'+j,f,type,type==='memo'||f==='Accessories'||f==='Remarks',row[j],f==='Place'?'list="towns"':'')
 }))+'</div>').join('')+'<button data-add="'+k+'">+ Add '+title.toLowerCase()+'</button>'
}
function track(k){return '<div class="row"><strong>'+k.toUpperCase()+'</strong><div class="track" id="'+k+'"></div>'+out(k)+'</div>'}
function health(){return h('Field condition')+track('damage')+track('stress')+out('warning')+grid(...checks(['Starving','Dehydrated','Sleep deprived','Hypothermic'].map(x=>[x,x])))}
function loadPanel(){return h('Carried load')+out('load')+checks([['pack','Backpack worn'],['carrier','Load Carrier specialty']]).join('')+out('move')}
function stats(){return h('Attributes')+Object.entries(attrs).map(([k,v])=>grade(k,v[0])).join('')+grade('CUF','Coolness under fire')+grade('morale','Unit morale',true)}
function places(){return '<datalist id="towns">'+homeList().map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist><datalist id="powers">'+['Independent',...majorOrigins.map(id=>powers[id]),...Object.entries(powers).filter(([id])=>!majorOrigins.includes(id)).map(([,name])=>name)].map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist>'}
function page(t){
 switch(t){
 case 0:return '<div class="id"><div><button class="photo" id="portrait" aria-label="Choose portrait">'+(pc.photo?'<img alt="Service portrait" src="'+esc(pc.photo)+'">':'<span class="empty">+ Add portrait</span>')+'<b id="signature">'+esc(pc.name||'Unsigned')+'</b></button><div class="tools"><button id="upload">Portrait</button>'+(pc.photo?'<button id="clear">Remove</button>':'')+'</div></div><div>'+grid(ctl('name','Full name'),ctl('call','Call sign'),ctl('serial','Service number'),ctl('rank','Rank / title'),ctl('role','Role / archetype'),ctl('unit','Unit'),ctl('power','Affiliation','text',false,currentPower(pc.power),'list="powers"'),ctl('home','Birthplace','text',false,pc.home,'list="towns"'),num('age','Age'),ctl('status','Status',['Active','Civilian','Reserve','Missing','Wounded','Retired','Deceased']),ctl('language','Languages', 'text',false),ctl('nationality','Home community','text',false,currentPower(pc.nationality)))+'<div class="tools" id="refs"></div></div></div>'+split(stats(),health()+loadPanel())
 case 1:return split(...Object.entries(attrs).reduce((a,[k,[n,...skills]],i)=>{a[i%2]+=h(n+' · '+k)+grade(k,n)+skills.map(s=>grade(s,s,true)).join('');return a},['','']))+h('Training')+memo('special','Specialties and modifiers')+checks([['carrier','Load Carrier · +4 to each load limit']]).join('')+'<p>F uses the attribute die alone. Dice shown before modifiers.</p>'
 case 2:return split(health()+h('Radiation')+grid(num('temp','Temporary rads'),num('perm','Permanent rads'))+out('radiation'),h('Medical record')+grid(ctl('blood','Blood group'),ctl('allergy','Allergies'),memo('ill','Disease, exposure and treatment')))+rows('wounds','Critical injury')
 case 3:return split(loadPanel(),h('Stores')+'<p>Include rations, water and spare ammunition below. Weapons are counted from Combat. Mark dropped kit as stored. Tiny items have no load.</p>')+guide('gear')+rows('gear','Item')+h('Transport')+grid(memo('vehicle','Vehicle, crew, fuel and cargo'),memo('stores','Unit stores · shared supplies and custodian'))
 case 4:return split(health(),h('Readiness')+grade('CUF','Coolness under fire')+grade('morale','Unit morale',true)+'<p>Shared rating. Start with the highest Command grade in the unit and update after play.</p>'+checks([['suppressed','Suppressed'],['prone','Prone']]).join('')+out('move'))+h('Armour by location')+grid(...['Head','Torso','Arms','Legs'].map(x=>ctl('arm'+x,x+' · type / rating')))+guide('arms')+rows('arms','Weapon')
 case 5:return '<p>Enter postings, promotions, injuries and citations in service order.</p>'+rows('service','Service entry')
 case 6:return split(grid(memo('appearance','Appearance and marks'),memo('bio','Upbringing and family'),memo('turning','Turning point')),grid(memo('code','Moral code'),memo('dream','Big dream'),ctl('buddy','Buddy','text',true),memo('ties','Contacts and loyalties')))
 case 7:return rows('journal','Journal entry')
 case 8:return h('Experience ledger')+out('xp')+'<p>Skill costs per step · D 5 / C 10 / B 15 / A 20 XP. A specialty costs 10 XP with training. Record the expense here and adjust the grade or specialty under Skills.</p>'+rows('history','Transaction')
 }
}
function derived(){
 const put=(k,v)=>{const o=book.querySelector('[data-o="'+k+'"]');if(o){o.textContent=v;o.classList.toggle('warn',/OVER LIMIT|Balance -/.test(v))}}
 const d=k=>die[pc[k]]||0
 for(const [k,[, ...skills]] of Object.entries(attrs)){
 put(k,'D'+d(k));for(const skill of skills)put(skill,'D'+d(k)+(d(skill)?' + D'+d(skill):''))
 }
 for(const k of ['CUF','morale'])put(k,d(k)?'D'+d(k):'—')
 const warnings=[]
 for(const [k,n] of [['damage',Math.ceil((d('STR')+d('AGL'))/4)],['stress',Math.ceil((d('INT')+d('EMP'))/4)]]){
 const count=Number(pc[k]||0),el=$('#'+k)
 if(el)el.innerHTML=Array.from({length:n},(_,i)=>'<button aria-label="'+k+' '+(i+1)+'" aria-pressed="'+(i<count)+'" class="'+(i<count?'filled':'')+'" data-track="'+k+':'+(i+1)+'"></button>').join('')
 put(k,count+' / '+n)
 if(count>=n)warnings.push(k==='damage'?'Incapacitated':'Stress capacity reached')
 }
 put('warning',warnings.join(' · '))
 const limit=d('STR')+(pc.carrier?4:0)
 const total=loc=>pc.gear.reduce((s,r)=>s+(r[3]===loc?r[1]*r[2]:0),0)+pc.arms.reduce((s,r)=>s+(r[13]===loc?Number(r[12]):0),0)
 const line=loc=>{const n=total(loc);return loc+' '+(+n.toFixed(2))+' / '+limit+(n>limit?' · OVER LIMIT':'')}
 put('load',line('Combat')+'  ·  '+line('Backpack'))
 put('move',pc.pack?'Mobility −2 while worn':total('Backpack')?'Backpack set down':'')
 put('radiation','Total rads · '+((+pc.temp||0)+(+pc.perm||0)))
 const earned=pc.history.reduce((n,r)=>n+Number(r[2]),0),spent=pc.history.reduce((n,r)=>n+Number(r[3]),0)
 put('xp','Earned '+earned+'   /   Spent '+spent+'   /   Balance '+(earned-spent))
 const refs=$('#refs')
 if(refs){
 const power=Object.keys(powers).find(k=>powers[k]===currentPower(pc.power)),i=nodes.findIndex(r=>r[2]===pc.home)
 refs.innerHTML=(power?'<a href="/archives#'+power+'" target="_blank" rel="noopener">Affiliation file ↗︎</a>':'')+(i>=0?'<a target="_blank" rel="noopener" href="/chart#loc-'+i+'">Birthplace ↗︎</a>':pc.home==='Rodina'?'<a href="/archives#rodina" target="_blank" rel="noopener">Rodina ↗</a>':'')
 $('#signature').textContent=pc.name||'Unsigned'
 }
}
let current=0
function arrange(){
 const left=document.createElement('div'),right=document.createElement('div')
 left.className='leaf';right.className='leaf'
 left.append($('.bar'),book.querySelector('.title'))
 const split=book.querySelector('.split')
 if(!tab){
 left.append($('.id'));right.append(...split.children)
 }else if(tab===3||tab===4){
 const k=tab===3?'gear':'arms'
 left.append(...split.children)
 const details=book.querySelector('details'),entries=[...book.querySelectorAll('.entry')]
 current=Math.max(0,Math.min(current,entries.length-1))
 if(tab===4)left.append(book.querySelector(':scope > h2'),book.querySelector(':scope > .grid'))
 const add=book.querySelector('[data-add]')
 left.insertAdjacentHTML('beforeend',h(tab===3?'Kit manifest':'Weapons')+'<div class="manifest">'+pc[k].map((r,i)=>'<button data-slot="'+i+'" aria-current="'+(current===i)+'">'+String(i+1).padStart(2,'0')+'　<span>'+esc(r[0]||'Unlabelled')+'</span></button>').join('')+'</div>')
 left.append(add)
 if(tab===3)left.append(book.querySelector('h2:last-of-type'),book.querySelector(':scope > .grid'))
 right.append(details)
 if(entries.length)right.append(entries[current])
 else if(!remote)details.open=true
 }else if(split){
 left.append(split.children[0]);right.append(split.children[0]);split.remove()
 for(const el of [...book.children])if(el.tagName!=='DATALIST')right.append(el)
 }else{
 const entries=book.querySelectorAll('.entry')
 for(const el of [...book.children])if(el.tagName!=='DATALIST'&&!el.matches('.entry'))left.append(el)
 entries.forEach((e,i)=>(i%2?right:left).append(e))
 if(!entries.length)right.innerHTML='<div class="pencil">No entries on file.</div>'
 }
 book.replaceChildren(left,right,...book.querySelectorAll('datalist'))
 $('.folio').textContent='PO / 0'+(tab+1)
}
const stock196=stores196()
const openStock196=quartermaster196(book,async(item,count)=>{
 if(!pc||remote)throw Error('Choose an editable dossier.')
 current=stock196.issue(pc,item.id,count)
 tab=item.key==='arms'?4:3
 draw();save();sound('key2')
 return pc.name||'New recruit'
})
function draw(){
 rosterView()
 if(!$('.markers button')){
 $('.markers').innerHTML=tabs.map((n,i)=>'<button data-tab="'+i+'"><small>PO / 0'+(i+1)+'</small>'+n+'</button>').join('')
 }
 document.querySelectorAll('.markers button').forEach((el,i)=>el.setAttribute('aria-current',i===tab))
 book.innerHTML='<div class="bar">Form PO / 0'+(tab+1)+' &nbsp; · &nbsp; '+tabs[tab]+' <span id="stamp"></span></div><div class="title"><h1></h1><a href="/archives" target="_blank" rel="noopener">Codex ↗︎</a></div>'+page(tab)+places()
 arrange();heading();derived()
 if(!remote&&(tab===3||tab===4)){
  const issue=document.createElement('button')
  issue.type='button';issue.textContent='＋ Items'
  issue.onclick=e=>{e.stopPropagation();openStock196()}
  book.querySelector('.title').append(issue)
 }
 if(remote)book.querySelectorAll('input,textarea,select,button:not([data-slot]):not([data-test])').forEach(el=>el.disabled=true)
 book.classList.toggle('guest',remote)
 book.classList.remove('enter');void book.offsetHeight;book.classList.add('enter')
}
function heading(){
 $('h1').textContent=pc.name||'New recruit';$('#stamp').textContent=pc.sample?'Example file':pc.status
}
book.oninput=e=>{if(remote)return
 const el=e.target;if(!el.dataset.k)return
 const [k,i,j]=el.dataset.k.split(':')
 let value=el.type==='checkbox'?el.checked:el.type==='number'?Math.max(0,Number(el.value)):el.value
 if(el.type==='number'&&+el.value<0)el.value=0
 if(i!=null)pc[k][i][j]=value;else pc[k]=value
 if(['name','rank','call','role','status'].includes(k)){heading();rosterView()}
 if((k==='arms'||k==='gear')&&j==='0')$('.manifest [aria-current=true] span').textContent=value
 derived();save()
}
book.onchange=e=>{if(e.target.type==='number'&&Number(e.target.value)<0)e.target.value=0}
async function safeLeave(){return !dirty||await ask('Your last changes may not be saved. Leave this file anyway?')}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||!pc)return
 if(b.dataset.test)return sheetTest(b.dataset.test,b.textContent)
 const {open,tab:t,track,add,del}=b.dataset
 if(open!=null&&await safeLeave()){sound('drawer');select(roster[open])}
 if(t!=null){current=0;tab=Number(t);draw();sound();if(matchMedia('(max-width:740px)').matches)b.scrollIntoView({inline:'nearest',block:'nearest'});if(desk.getBoundingClientRect().top<0)desk.scrollIntoView()}
 if(b.dataset.read&&await safeLeave())read(b.dataset.read)
 if(b.dataset.slot!=null){current=+b.dataset.slot;draw();sound()}
 if(remote)return
 if(b.dataset.issue!=null){
 const i=+b.dataset.issue,k=i?'gear':'arms'
 current=pc[k].length;pc[k].push([...items[i][0]]);draw();save();sound('key2');book.querySelector('[data-k="'+k+':'+(pc[k].length-1)+':0"]').focus()
 }
 if(track){const [k,v]=track.split(':');pc[k]=pc[k]===+v?+v-1:+v;derived();save();sound('key1')}
 if(add){
 const row=fields[add].map(f=>f==='Quantity'?1:numeric.includes(f)?0:f==='Location'&&add!=='wounds'?'Combat':'')
 current=pc[add].length;pc[add].push(row);draw();save();sound('key2')
 const input=book.querySelector('[data-k="'+add+':'+(pc[add].length-1)+':0"]');input.focus()
 }
 if(del&&await ask('Remove this entry?')){const [k,i]=del.split(':');pc[k].splice(+i,1);draw();save()}
 if(b.id==='upload'||b.id==='portrait')$('#picture').click()
 if(b.id==='clear'){delete pc.photo;save();draw()}
})
const creator=enlist({ask,blank,attrs,die,esc,powers,sound,companions:()=>[...roster,...visitors].map(r=>r.name).filter(Boolean),finishFile:async(r,pub)=>{
 if(!await safeLeave())return false
 create(r);if(pub)publish(pc);sound('drawer');return true
}})
$('#new').onclick=async()=>{if(pc&&await safeLeave())creator()}
$('#remove').onclick=async()=>{
 if(!pc||remote||!db||busy.has(pc)||pending.has(pc))return status('Wait for filing to finish')
 const old=pc
 if(!await ask('Permanently delete “'+(old.name||'New recruit')+'”'+(old._key?' from the public register and browser':' from the browser')+'?','Delete dossier'))return
 if(old._key){
 try{
 const res=await fetch(api+'/'+old.id,{method:'DELETE',headers:{Authorization:'Bearer '+old._key}})
 if(!res.ok)throw Error()
 }catch{return status('Delete failed · copy retained')}
 }
 const tx=db.transaction('files','readwrite');tx.objectStore('files').delete(old.id)
 tx.oncomplete=()=>{roster=roster.filter(r=>r!==old);refresh();if(roster.length)select(roster[0]);else create(blank())}
 tx.onabort=()=>status('Delete failed')
}
$('#editFile').onclick=async()=>{
 if(!pc||!await safeLeave())return
 if(remote){
 if(!await ask('Create an editable local copy of '+pc.name+'? The public original stays unchanged.','Create copy'))return
 const copy=structuredClone(payload(pc))
 copy.name+=' (copy)';create(copy)
 }
 openFile()
 book.querySelector('input:not([type=hidden]):not(:disabled),textarea:not(:disabled),select:not(:disabled)')?.focus()
}
$('#lamp').onclick=()=>$('#switch').click()
$('#lamp').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();$('#switch').click()}}
$('#switch').onclick=()=>{$('#switch').setAttribute('aria-pressed',!main.classList.toggle('dim'));$('#lamp').setAttribute('aria-pressed',$('#switch').getAttribute('aria-pressed'));sound('key1')}
$('#sfx').onclick=()=>{mute=!mute;$('#sfx').textContent=mute?'SFX ×':'SFX ♪';sound('key1')}
$('#picture').onchange=async e=>{
 const file=e.target.files[0],owner=pc;e.target.value='';if(remote||!file)return
 try{
 if(file.size>15000000)throw Error()
 const img=await createImageBitmap(file),canvas=document.createElement('canvas'),scale=Math.min(1,900/Math.max(img.width,img.height))
 canvas.width=Math.max(1,img.width*scale);canvas.height=Math.max(1,img.height*scale)
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close()
 if(pc!==owner)return
 pc.photo=canvas.toDataURL('image/jpeg',.88);save();draw()
 }catch{await ask('Choose a PNG, JPEG or WebP under 15 MB.','OK')}
}
$('#export').onclick=()=>{
 if(!pc)return
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({office:1,file:payload(pc)},null,2)],{type:'application/json'}))
 a.download=(pc.name||'recruit').replace(/[^\w-]/g,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('#import').onclick=()=>$('#backup').click()
$('#backup').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return
 try{
 if(file.size>8000000)throw Error()
 const {office,file:r}=JSON.parse(await file.text())
 if(office!==1||typeof r?.name!=='string')throw Error()
 const primitive=x=>['string','boolean','number'].includes(typeof x)
 for(const [k,v] of Object.entries(r)){
 if(Object.hasOwn(fields,k)){
 if(!Array.isArray(v)||v.some(row=>!Array.isArray(row)||!row.every(primitive)||fields[k].some((f,j)=>numeric.includes(f)&&(!Number.isFinite(+row[j])||+row[j]<0))))throw Error()
 }else if(!primitive(v)||['__proto__','constructor','prototype'].includes(k))throw Error()
 }
 if(r.photo&&r.photo!=='/signal.webp'&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(r.photo))throw Error()
 if(![...Object.keys(attrs),'CUF'].every(a=>['A','B','C','D'].includes(r[a])))throw Error()
 if(await safeLeave())create({...blank(),...r})
 }catch{await ask('Invalid Personnel Office backup. Current records are unchanged.','OK')}
}
function printable(){
 if(!pc)return
 const previous=tab,root=$('#printout')
 root.replaceChildren()
 const line=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;root.append(el)}
 if(pc.photo){const img=document.createElement('img');img.src=pc.photo;root.append(img)}
 line('h1',pc.name||'Unnamed record')
 for(tab=0;tab<tabs.length;tab++){
 book.innerHTML=page(tab);derived();line('h2',tabs[tab])
 if(tab===1)book.querySelectorAll('.row:first-of-type').forEach(el=>{if(['STR','AGL','EMP','INT'].includes(el.querySelector('select')?.dataset.k))el.remove()})
 if(tab===4)book.querySelector('.split>div')?.remove()
 for(const el of book.querySelectorAll('label,output,h2,.entry strong')){
 const control=el.querySelector('input,textarea,select')
 if(control){const val=control.type==='checkbox'?(control.checked?'Yes':'No'):control.value
 if(val){
 const label=control.type==='checkbox'?el.textContent.trim():el.firstChild.textContent
 const dice=el.closest('.row')?.querySelector('output')?.textContent
 line('div',label+' · '+val+(dice?'  /  '+dice:''))
 }}
 else if(el.tagName!=='LABEL'&&el.textContent&&!(el.tagName==='OUTPUT'&&el.closest('.row')?.querySelector('label')))line(el.tagName==='H2'?'h3':'div',(el.closest('.row')?.querySelector('strong')?.textContent||'')+' '+el.textContent)
 }
 }
 tab=previous;draw()
}
window.onbeforeprint=printable;$('#print').onclick=()=>window.print()
try{
 const request=indexedDB.open('bm-office-1',1)
 request.onupgradeneeded=()=>request.result.createObjectStore('files',{keyPath:'id'})
 request.onerror=()=>launch()
 request.onsuccess=()=>{
 db=request.result;const all=db.transaction('files').objectStore('files').getAll()
 all.onsuccess=()=>{roster=all.result;launch()}
 all.onerror=()=>{db=null;launch()}
 }
}catch{launch()}
})()

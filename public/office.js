(()=>{
'use strict'
const $=s=>document.querySelector(s),book=$('article'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const powers={vardessia:'Vardessian Empire',industrial:'The Iron Republic',synod:'The Ilyan Theocracy','free-ports':'The Free Ports',banners:'The Pirate Clans',kharadi:'The Kharadi',republic:'Republic of Veskar',league:'Eastern League',...Object.fromEntries(Object.entries(minorPowers).map(([id,row])=>[id,row[0]]))}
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
const sound=(file='page1')=>{if(mute)return;const a=new Audio('/'+file+'.mp3');a.volume=.27;a.play().catch(()=>{})}
function status(s){$('#save').textContent=s}
function save(){
 dirty=true;const v=++revision;status('Filing…')
 const fail=()=>{if(v===revision)status('Not saved · export a backup now')}
 if(!db)return fail()
 try{
 const tx=db.transaction('files','readwrite')
 tx.oncomplete=()=>{if(v===revision){dirty=false;status('✓ Saved on this device')}}
 tx.onabort=fail;tx.objectStore('files').put(pc)
 }catch{fail()}
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
function select(r){pc=r;tab=0;try{localStorage.setItem('bm-office-current',r.id)}catch{};draw()}
function create(r){r.id=crypto.randomUUID();roster.push(r);select(r);const list=$('#list');list.scrollLeft=list.scrollWidth;list.scrollTop=list.scrollHeight;save()}
function launch(){
 let last;try{last=localStorage.getItem('bm-office-current')}catch{}
 if(roster.length){select(roster.find(a=>a.id===last)||roster[0]);status('Saved on this device')}
 else create(example())
}
function rosterView(){
 const oldScroll=$('#list').scrollLeft;$('#list').innerHTML=roster.map((r,i)=>'<button data-open="'+i+'" aria-current="'+(r===pc)+'">'+esc(r.name||'Unnamed record')+'<small>'+esc([r.sample?'EXAMPLE':'',r.rank,r.call||r.role||r.status].filter(Boolean).join(' · '))+'</small></button>').join('');$('#list').scrollLeft=oldScroll
}
function ctl(key,label,type='text',wide=false,val=pc[key],extra=''){
 const a=' data-k="'+esc(key)+'" '+extra,v=esc(val)
 const el=Array.isArray(type)?'<select'+a+'>'+type.map(x=>'<option value="'+esc(x)+'" '+(val===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>':
 type==='memo'?'<textarea rows="4"'+a+'>'+v+'</textarea>':'<input'+a+' type="'+type+'" '+(type==='number'?'min="0" step="any" ':'')+'value="'+v+'">'
 return '<label class="'+(wide?'wide':'')+'">'+esc(label)+el+'</label>'
}
function checks(items){return items.map(([k,t])=>'<label><input type="checkbox" data-k="'+k+'" '+(pc[k]?'checked':'')+'> '+t+'</label>')}
const grid=(...els)=>'<div class="grid">'+els.join('')+'</div>',split=(a,b)=>'<div class="split"><div>'+a+'</div><div>'+b+'</div></div>',h=t=>'<h2>'+t+'</h2>',memo=(k,t)=>ctl(k,t,'memo',true),num=(k,t)=>ctl(k,t,'number'),out=k=>'<output data-o="'+k+'"></output>'
function grade(k,label,optional=false){
 const select=ctl(k,label,optional?['F','D','C','B','A']:['D','C','B','A'],false,pc[k]||'F')
 return '<div class="row">'+select+out(k)+'</div>'
}
function rows(k,title){
 return h(title)+pc[k].map((row,i)=>'<div class="entry"><div class="title"><strong>'+String(i+1).padStart(2,'0')+'</strong><button data-del="'+k+':'+i+'">Remove</button></div>'+grid(...fields[k].map((f,j)=>{
 const type=f==='Location'&&k!=='wounds'?(k==='gear'?[...containers,'Tiny']:containers):numeric.includes(f)?'number':['Entry','Report','Treatment'].includes(f)?'memo':'text'
 return ctl(k+':'+i+':'+j,f,type,type==='memo'||f==='Accessories'||f==='Remarks',row[j],f==='Place'?'list="towns"':'')
 }))+'</div>').join('')+'<button data-add="'+k+'">+ Add '+title.toLowerCase()+'</button>'
}
function track(k){return '<div class="row"><strong>'+k.toUpperCase()+'</strong><div class="track" id="'+k+'"></div>'+out(k)+'</div>'}
function health(){return h('Field condition')+track('damage')+track('stress')+out('warning')+grid(...checks(['Starving','Dehydrated','Sleep deprived','Hypothermic'].map(x=>[x,x])))}
function loadPanel(){return h('Carried load')+out('load')+checks([['pack','Backpack worn'],['carrier','Load Carrier specialty']]).join('')+out('move')}
function stats(){return h('Attributes')+Object.entries(attrs).map(([k,v])=>grade(k,v[0])).join('')+grade('CUF','Coolness under fire')+grade('morale','Unit morale',true)}
function places(){return '<datalist id="towns">'+nodes.map(n=>'<option value="'+esc(n[2])+'">').join('')+'</datalist><datalist id="powers">'+[...Object.values(powers),'Independent'].map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist>'}
function page(t){
 switch(t){
 case 0:return '<div class="id"><div><button class="photo" id="portrait" aria-label="Choose portrait">'+(pc.photo?'<img alt="Service portrait" src="'+esc(pc.photo)+'">':'<span class="empty">+ Add portrait</span>')+'<b id="signature">'+esc(pc.name||'Unsigned')+'</b></button><div class="tools"><button id="upload">Portrait</button>'+(pc.photo?'<button id="clear">Remove</button>':'')+'</div></div><div>'+grid(ctl('name','Full name'),ctl('call','Call sign'),ctl('serial','Service number'),ctl('rank','Rank / title'),ctl('role','Role / archetype'),ctl('unit','Unit'),ctl('power','Affiliation','text',false,pc.power,'list="powers"'),ctl('home','Birthplace','text',false,pc.home,'list="towns"'),num('age','Age'),ctl('status','Status',['Active','Civilian','Reserve','Missing','Wounded','Retired','Deceased']),ctl('language','Languages', 'text',false),ctl('nationality','Nationality'))+'<div class="tools" id="refs"></div></div></div>'+split(stats(),health()+loadPanel())
 case 1:return split(...Object.entries(attrs).reduce((a,[k,[n,...skills]],i)=>{a[i%2]+=h(n+' · '+k)+grade(k,n)+skills.map(s=>grade(s,s,true)).join('');return a},['','']))+h('Training')+memo('special','Specialties and modifiers')+checks([['carrier','Load Carrier · +4 to each load limit']]).join('')+'<p>F uses the attribute die alone. Dice shown before modifiers.</p>'
 case 2:return split(health()+h('Radiation')+grid(num('temp','Temporary rads'),num('perm','Permanent rads'))+out('radiation'),h('Medical record')+grid(ctl('blood','Blood group'),ctl('allergy','Allergies'),memo('ill','Disease, exposure and treatment')))+rows('wounds','Critical injury')
 case 3:return split(loadPanel(),h('Stores')+'<p>Include rations, water and spare ammunition below. Weapons are counted from Combat. Mark dropped kit as stored. Tiny items have no load.</p>')+rows('gear','Item')+h('Transport')+grid(memo('vehicle','Vehicle, crew, fuel and cargo'),memo('stores','Unit stores · shared supplies and custodian'))
 case 4:return split(health(),h('Readiness')+grade('CUF','Coolness under fire')+grade('morale','Unit morale',true)+'<p>Shared rating. Start with the highest Command grade in the unit and update after play.</p>'+checks([['suppressed','Suppressed'],['prone','Prone']]).join('')+out('move'))+h('Armour by location')+grid(...['Head','Torso','Arms','Legs'].map(x=>ctl('arm'+x,x+' · type / rating')))+rows('arms','Weapon')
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
 const power=Object.keys(powers).find(k=>powers[k]===pc.power),i=nodes.findIndex(r=>r[2]===pc.home)
 refs.innerHTML=(power?'<a href="/archives#'+power+'" target="_blank" rel="noopener">Affiliation file ↗︎</a>':'')+(i>=0?'<a target="_blank" rel="noopener" href="/chart#loc-'+i+'">Birthplace ↗︎</a>':'')
 $('#signature').textContent=pc.name||'Unsigned'
 }
}
function draw(){
 rosterView()
 $('nav').innerHTML=tabs.map((n,i)=>'<button data-tab="'+i+'" aria-current="'+(i===tab)+'">'+n+'</button>').join('')
 const active=$('nav [aria-current=true]')
 if(active.offsetLeft-$('nav').offsetLeft<$('nav').scrollLeft||active.getBoundingClientRect().right>$('nav').getBoundingClientRect().right)active.scrollIntoView({inline:'center',block:'nearest'})
 book.innerHTML='<div class="bar">Form PO / 0'+(tab+1)+' &nbsp; · &nbsp; '+tabs[tab]+' <span id="stamp"></span></div><div class="title"><h1></h1><a href="/archives" target="_blank" rel="noopener">Codex ↗︎</a></div>'+page(tab)+places()
 heading();derived()
 book.classList.remove('enter');void book.offsetHeight;book.classList.add('enter')
}
function heading(){
 $('h1').textContent=pc.name||'New recruit';$('#stamp').textContent=pc.sample?'Example file':pc.status
}
book.oninput=e=>{
 const el=e.target;if(!el.dataset.k)return
 const [k,i,j]=el.dataset.k.split(':')
 let value=el.type==='checkbox'?el.checked:el.type==='number'?Math.max(0,Number(el.value)):el.value
 if(el.type==='number'&&+el.value<0)el.value=0
 if(i!=null)pc[k][i][j]=value;else pc[k]=value
 if(['name','rank','call','role','status'].includes(k)){heading();rosterView()}
 derived();save()
}
book.onchange=e=>{if(e.target.type==='number'&&Number(e.target.value)<0)e.target.value=0}
function safeLeave(){return !dirty||confirm('Your last changes may not be saved. Leave this file anyway?')}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!pc)return
 const {open,tab:t,track,add,del}=b.dataset
 if(open!=null&&safeLeave()){sound('drawer');select(roster[open]);status('Local file')}
 if(t!=null){tab=Number(t);draw();sound()}
 if(track){const [k,v]=track.split(':');pc[k]=pc[k]===+v?+v-1:+v;derived();save();sound('key1')}
 if(add){
 const row=fields[add].map(f=>f==='Quantity'?1:numeric.includes(f)?0:f==='Location'&&add!=='wounds'?'Combat':'')
 pc[add].push(row);draw();save();sound('key2')
 const input=book.querySelector('[data-k="'+add+':'+(pc[add].length-1)+':0"]');input.focus()
 }
 if(del&&confirm('Remove this entry?')){const [k,i]=del.split(':');pc[k].splice(+i,1);draw();save()}
 if(b.id==='upload'||b.id==='portrait')$('#picture').click()
 if(b.id==='clear'){delete pc.photo;save();draw()}
})
$('#new').onclick=()=>{if(!pc||!safeLeave())return;create(blank());sound('drawer');book.querySelector('[data-k=name]').focus()}
$('#remove').onclick=()=>{
 if(!pc||!db||!confirm('Delete '+(pc.name||'this record')+' from this browser? Export first if you need a copy.'))return
 const old=pc;const tx=db.transaction('files','readwrite');tx.objectStore('files').delete(old.id)
 tx.oncomplete=()=>{roster=roster.filter(r=>r!==old);if(roster.length)select(roster[0]);else create(blank())}
 tx.onabort=()=>status('Delete failed')
}
$('#sfx').onclick=()=>{mute=!mute;$('#sfx').textContent=mute?'SFX ×':'SFX ♪';sound('key1')}
$('#picture').onchange=async e=>{
 const file=e.target.files[0],owner=pc;e.target.value='';if(!file)return
 try{
 if(file.size>15000000)throw Error()
 const img=await createImageBitmap(file),canvas=document.createElement('canvas'),scale=Math.min(1,900/Math.max(img.width,img.height))
 canvas.width=Math.max(1,img.width*scale);canvas.height=Math.max(1,img.height*scale)
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close()
 if(pc!==owner)return
 pc.photo=canvas.toDataURL('image/jpeg',.88);save();draw()
 }catch{alert('Choose a PNG, JPEG or WebP under 15 MB.')}
}
$('#export').onclick=()=>{
 if(!pc)return
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({office:1,file:pc},null,2)],{type:'application/json'}))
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
 if(safeLeave())create({...blank(),...r})
 }catch{alert('Invalid Personnel Office backup. Current records are unchanged.')}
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

'use strict'
const $=q=>document.querySelector(q)
const symbols={
 gm:'M12 2 3 6v6q1 6 9 10 8-4 9-10V6z M8 11l3 3 5-6',
 player:'M4 22v-3q0-5 8-5t8 5v3 M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',settings:'M9 3l1-2h4l1 3 3 1 3-1 2 4-2 2v4l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-4L1 8l2-4 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 fit:'M2 9V3h6m8 0h6v6m0 6v6h-6m-8 0H2v-6 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 2',
 check:'M4 12l5 5L20 6',
 arrow:'M2 12h19m-7-7 7 7-7 7',file:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4'
}
const icon=k=>sprite[k]?glyph(k):'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(symbols[k]||symbols.check)+'"/></svg>'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(action,text,style='',pic='')=>'<button class="'+style+'" data-do="'+action+'">'+(pic?icon(pic):'')+esc(text)+'</button>'
const line=(a,b)=>'<div class="line"><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>'
const select=(title,id,list,value)=>'<label>'+esc(title)+'<select id="'+id+'">'+list.map(x=>'<option '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>'
const phases=['Morning','Day','Evening','Night'],seasons=['Spring','Summer','Autumn','Winter'],weather=['Clear','Cloudy','Rain','Snow','Dust storm']
const jobs={'Driving':'truck','Watch':'watch','Repairs':'tool','Rest':'sleep','Foraging':'tree','Fishing':'fish','Scrounging':'food','First aid':'cross'}
const actorNames=['Dask','Kest','Lena','Sen']
const gmStart=location.hash!=='#player'
let gm=gmStart,s,chosen,focus,zoom=1,dx=0,dy=0,drag,timer,available=[]
const demo=()=>({
 name:'The Northern Run',day:2,phase:2,season:'Autumn',sky:'Rain',temp:6,progress:3,member:1,fuel:184,water:328,food:19,
 tasks:['Driving','Watch','First aid','Repairs'],vehicle:'Mastodon + tanker',tank:300,
 stops:[
 {name:'Orsa Yard',km:0,terrain:'Road',icon:'start',time:'Day 1 · 06:00',text:'The convoy left the freight yard with two vehicles, four crew and a full tanker of drinking water.',marks:[]},
 {name:'Pine Cut',km:28,terrain:'Woods',icon:'tree',time:'Day 1 · 12:00',text:'Dask took the logging road around a washed-out bridge. The crew stopped to refill the water drums.',marks:[
 {name:'Driving',icon:'truck',person:0,dice:[8,4],text:'Dask brought the tanker safely through the switchbacks.'},
 {name:'Foraging',icon:'tree',person:2,dice:[6,7],text:'Lena found edible roots beside the drainage ditch. Two rations added.'}]},
 {name:'Ash Camp',km:51,terrain:'Hills',icon:'camp',time:'Day 1 · 18:00',text:'The convoy sheltered beside an abandoned lime kiln for the night. Sen spent the next morning replacing a damaged fuel hose.',marks:[{name:'Tech',person:3,icon:'tool',dice:[10,5],text:'Sen repaired the hose and restored the Mastodon’s fuel capacity.'}]},
 {name:'Relay 06',km:76,terrain:'Woods',icon:'alert',time:'Day 2 · 18:00',text:'A barrier cuts across the road. A thin ribbon of smoke rises behind the watchtower.',encounter:true,marks:[{name:'Recon',person:1,icon:'watch',dice:[3,4],text:'Rain obscured the upper windows. Kest could not confirm movement.'}]},
 {name:'North Pass',km:104,terrain:'Hills',icon:'stop',marks:[]}
 ]})
let trips=[],viewIndex=0
const pad=n=>String(n).padStart(2,'0')
const active=()=>trips.at(-1),past=()=>s!==active()
function dateLabel(value){
 const d=new Date(value+'T00:00Z')
 return pad(d.getUTCDate())+' '+['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getUTCMonth()]+' '+String(d.getUTCFullYear()).padStart(4,'0')
}
function nextTime(){
 s.clock=null;s.phase=(s.phase+1)%4
 if(s.phase===3){
  s.day++
  const d=new Date(s.date+'T00:00Z');d.setUTCDate(d.getUTCDate()+1)
  s.date=d.toISOString().slice(0,10)
 }
}
function entry(event){
 const s=active()
 return {event,km:s.stops[s.progress].km,stop:s.progress,date:s.date,clock:clock(s),sky:s.sky,fuel:s.fuel,water:s.water,food:s.food,temp:s.temp}
}
function record(event){active().history.push(entry(event))}
function reset(){
 const sample=demo()
 sample.day=8;sample.date='0218-10-18'
 for(const stop of sample.stops)if(stop.time)stop.time=stop.time.replace('Day 1','Day 7').replace('Day 2','Day 8')
 sample.history=[
 ['Departure',0,17,'06:00','Clear',262,356,25],
 ['Pine Cut',1,17,'12:00','Cloudy',239,368,26],
 ['Ash Camp',2,17,'18:00','Cloudy',220,352,24],
 ['Night watch',2,18,'00:00','Rain',220,346,23],
 ['Service',2,18,'06:00','Rain',217,340,22],
 ['Departure',2,18,'12:00','Rain',217,334,20],
 ['Relay 06',3,18,'18:00','Rain',184,328,19]
 ].map(([event,stop,day,clock,sky,fuel,water,food])=>({event,stop,date:'0218-10-'+day,clock,sky,fuel,water,food,km:sample.stops[stop].km,temp:day===17?11:6}))
 function finished(name,day,rows){
  const t=demo();t.name=name;t.date='0218-10-'+day;t.day=day-10;t.progress=rows.length-1
  t.stops=rows.map(([name,km,icon,text],i)=>({name,km,icon,text,terrain:'Road',time:'Day '+t.day+' · '+['06','12','18','22'][i]+':00',marks:[]}))
  t.history=rows.map(([event,km,,,fuel],stop)=>({event,stop,km,date:t.date,clock:t.stops[stop].time.slice(-5),sky:'Clear',fuel,water:390-10*stop,food:30-stop,temp:12}))
  Object.assign(t,t.history.at(-1));return t
 }
 trips=[finished('Salt Flats',11,[['Dock Nine',0,'start','The last ferry sailed at dawn.',290],['Dry Wells',30,'water','The crew filtered a drum of brackish water.',266],['East Spur',57,'combat','A brief exchange of fire drove the patrol back.',244],['Low Bridge',86,'camp','The convoy waited for the flood to recede.',220]]),
 finished('Iron Crossing',14,[['Low Bridge',0,'start','The bridge held under the tanker.',220],['Mill Creek',12,'fish','Kest caught two trout in the shallows.',210],['Depot 4',29,'fuel','The keeper traded diesel for batteries.',290],['Orsa Yard',64,'stop','The yard opened its gates at dusk.',262]]),sample]
 switchTrip(2)
}
function switchTrip(i){
 close();viewIndex=i;s=trips[i];focus=s.progress;chosen=-1;zoom=1;dx=dy=0;render()
}
function campaign(){
 const distance=trips.reduce((n,t)=>n+t.stops[t.progress].km,0)
 $('#campaign').innerHTML='<button data-do="overview" class="summary"><small>CAMPAIGN</small><strong>' + (live?'THE LONG ROAD':'THE EXODUS') + '</strong><span>'+trips.length+' trips / '+distance+' km</span></button><nav>'+trips.map((t,i)=>{
  const done=t.progress===t.stops.length-1&&!(t.stops[t.progress].encounter&&!t.stops[t.progress].outcome)
  return '<button class="trip '+(viewIndex===i?'open':'')+'" data-do="trip'+i+'"><b>'+pad(i+1)+'</b><span>'+esc(t.name)+'<small>'+(done?'COMPLETE':t===active()?'ACTIVE':'ARCHIVED')+' / '+t.stops[t.progress].km+' KM</small></span></button>'
 }).join('')+'</nav>'+(gm?btn('import','Add trip','','route'):'')
 const nav=$('#campaign nav'),tab=nav.querySelector('.open')
 nav.scrollLeft=tab.offsetLeft+tab.offsetWidth/2-nav.clientWidth/2
 $('#serial').textContent='TRIP '+pad(viewIndex+1)+(past()?' / ARCHIVE':' / JOURNEY GRAPH')
}
function gauges(){
 const a=active()
 const cell=(key,val,pic='')=>'<button class="cell" data-do="settings">'+(pic?icon(pic):'')+'<span><small>'+key+'</small><strong>'+esc(val)+'</strong></span></button>'
 $('#gauges').innerHTML='<button data-do="settings" class="scenery" aria-label="Current conditions"><canvas width="256" height="48" id="horizon"></canvas></button>'+
 cell('CURRENT TIME',clock(a))+cell('DATE',dateLabel(a.date))+cell('DAY '+pad(a.day),phases[a.phase])+cell('SEASON',a.season)+cell('WEATHER',a.sky,a.sky==='Clear'?'sun':'cloud')+cell('AIR TEMP',a.temp+'°C')
 panorama(a)
}
function ledger(){
 const store=(pic,title,val,max)=>'<button data-do="stores">'+icon(pic)+'<span>'+title+'<b>'+val+'</b><i style="--n:'+Math.min(100,val/max*100)+'%"></i></span></button>'
 let day=''
 const rows=s.history.map((r,i)=>{
  let date=r.date!==day?'<tr><th colspan="5">'+dateLabel(r.date)+'</th></tr>':''
  day=r.date
  return date+'<tr data-do="row'+i+'"><td><button data-do="row'+i+'">'+r.clock+'</button></td><td>'+esc(r.event)+'</td><td>'+r.km+'</td><td>'+r.fuel+'</td><td>'+esc(r.sky)+'</td></tr>'
 }).join('')
 $('#ledger').innerHTML='<div class="bar"><b>Trip ledger</b><small>'+current().km+' / '+s.stops.at(-1).km+' KM</small></div><div class="supplies">'+store('fuel','Fuel L',s.fuel,s.tank)+store('water','Water L',s.water,600)+store('food','Rations',s.food,32)+'</div><div class="scroll"><table><thead><tr><th>Time</th><th>Entry</th><th>Km</th><th>Fuel L</th><th>Sky</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="status">'+icon(blocked()&&gm?'alert':'truck')+'<span><small>'+esc(s.vehicle)+'</small>'+esc(past()?'Archived trip':blocked()?'Convoy halted':end()?'Destination reached':'Ready to move')+'</span></div>'
 const sc=$('.scroll');if(sc.scrollHeight-sc.clientHeight>50)sc.scrollTop=sc.scrollHeight
 $('#actions').innerHTML=past()?btn('resume','Active trip','primary'):!gm?btn('mine','My task','primary','player'):blocked()?btn('current','Inspect encounter','primary','alert'):end()?btn('import','Add trip','primary'):btn('advance','Next shift','primary','arrow')
}
function inspectRow(i){
 const r=s.history[i]
 modal(r.event,line('Date',dateLabel(r.date))+line('Time',r.clock)+line('Conditions',r.sky+' / '+r.temp+'°C')+line('Distance',r.km+' km')+line('Fuel',r.fuel+' L')+line('Water',r.water+' L')+line('Rations',r.food),btn('node'+r.stop,'Open stop','primary'))
}
function editIcon(){
 const o=s.stops[focus],item=chosen<0?o:o.marks[chosen]
 modal('Choose node icon','<p>'+esc(item.name)+'</p><div class="icons">'+Object.keys(labels).map(k=>btn('use'+k,labels[k],item.icon===k?'chosen':'',k)).join('')+'</div>',btn('back','Back'))
}
const current=()=>s.stops[s.progress], end=()=>s.progress===s.stops.length-1
const blocked=()=>current().encounter&&!current().outcome
const clock=t=>t.clock||pad([6,12,18,0][t.phase])+':00'
const when=()=>'Day '+s.day+' · '+clock(s)
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',3100)}
function close(){$('dialog').close()}
function modal(title,body,actions=''){
 $('#modal').scrollTop=0;$('dialog').scrollTop=0
 $('#modal').innerHTML='<div class="row"><span class="eyebrow">The Long Road / '+(gm?'GM':'Crew')+'</span>'+btn('close','Close ×','link')+'</div><h2>'+esc(title)+'</h2>'+body+'<div class="actions">'+actions+'</div>'
 if(!$('dialog').open)$('dialog').showModal()
}
function render(){
 for(const role of ['gm','player']){
  const b=$('[data-do='+role+']')
  b.classList.toggle('chosen',gm===(role==='gm'));b.setAttribute('aria-pressed',b.classList.contains('chosen'))
 }

 $('#route').textContent=s.name
 $('#rolehint').textContent=past()?'Archived crew':gm?'Select crew to assign':'Your role · '+actorNames[s.member]
 $('#team').innerHTML=actorNames.map((n,i)=>'<button data-do="person'+i+'" class="person '+(!gm&&i===s.member?'mine':'')+'"><img alt="" src="/personnel/'+n.toLowerCase()+'.webp"><span><strong>'+n+'</strong><small>'+icon(jobs[s.tasks[i]])+s.tasks[i]+'</small><i></i></span></button>').join('')
 gauges();campaign();chart();ledger()
}
function chart(){
 const view=$('#viewport'),sheet=$('#sheet'),n=s.stops.length
 const width=Math.max(view.clientWidth,730,(n-1)*152+140),height=view.clientHeight
 sheet.style.width=width+'px'
 const pts=s.stops.map((_,i)=>[90+(width-180)*i/(n-1),height*(i%2?.33:.58)])
 const pin=(x,y,style,pic,label,small,id)=>'<button data-do="node'+id+'" style="left:'+x+'px;top:'+y+'px" class="pin '+style+'">'+icon(pic)+'<span>'+esc(label)+(small?'<i>'+esc(small)+'</i>':'')+'</span></button>'
 let paths='',nodes=''
 function path(d,color,dash='',thick=3){
  paths+='<path d="'+d+'" fill="none" stroke="#10110e" stroke-width="'+(thick+3)+'" opacity=".83"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+thick+'" stroke-dasharray="'+dash+'"/>'
 }
 s.stops.forEach((o,i)=>{
  const [x,y]=pts[i],here=s.progress===i,future=i>s.progress
  if(i){
   let [a,b]=pts[i-1],mid=(a+x)/2
   path('M'+a+' '+b+' H'+(mid-18)+' L'+mid+' '+(b+Math.sign(y-b)*18)+' V'+(y-Math.sign(y-b)*18)+' L'+(mid+18)+' '+y+' H'+x,future?'#807b60':'#dfad67',future?'7 7':'',future?2:3)
  }
  const danger=o.encounter&&(gm||o.revealed||o.outcome)
  nodes+=pin(x,y,(here?'here ':'')+(future?'future ':'')+(danger?'danger ':'')+(focus===i&&chosen<0?'selected':''),o.encounter&&!danger?'truck':o.icon,o.name,here&&!past()?'YOU ARE HERE':o.km+' KM',i)
  const marks=o.marks
  // Pin a selected older entry beside the latest one when browsing a busy stop.
  const first=focus===i&&chosen>=0&&chosen<marks.length-2?chosen:marks.length-2
  const visible=marks.length>2?[marks[first],marks.at(-1)]:marks
  if(marks.length>2)nodes+='<button data-do="node'+i+'" class="more" title="All checks at this stop" style="left:'+(x+30)+'px;top:'+(y-40)+'px">+'+(marks.length-2)+'</button>'
  visible.forEach((m,j)=>{
   const up=!(i%2),xx=x+(Math.min(marks.length,2)===2?(j?58:-58):i===3?54:22),yy=height*(up?.20:.77)
   const idx=marks.indexOf(m)
   path('M'+x+' '+y+' L'+xx+' '+(y+Math.sign(yy-y)*42)+' V'+yy,'#adad82','4 4',2)
   const fail=!m.decision&&!m.dice.some(v=>v>=6)
   nodes+=pin(xx,yy,'branch '+(up?'above ':'')+(focus===i&&chosen===idx?'selected ':'')+(fail?'fail':''),m.icon,m.name+(fail?' ×':' ✓'),'',i+'-'+idx)
  })
 })
 $('#paths').setAttribute('viewBox','0 0 '+width+' '+height)
 $('#paths').innerHTML=paths;$('#points').innerHTML=nodes
 if(width>view.clientWidth&&dx===0&&zoom===1)dx=Math.min(-.01,view.clientWidth*.5-pts[focus][0])
 transform()
}
function transform(){
 const v=$('#viewport'),a=$('#sheet')
 dx=Math.min(0,Math.max(v.clientWidth-a.offsetWidth*zoom,dx))
 dy=Math.min(0,Math.max(v.clientHeight-a.offsetHeight*zoom,dy))
 a.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')'
}
function scaleBy(val,x=$('#viewport').clientWidth/2,y=$('#viewport').clientHeight/2){
 const z=Math.min(2.3,Math.max(1,zoom*val))
 dx=x-(x-dx)*z/zoom;dy=y-(y-dy)*z/zoom;zoom=z;transform()
}
function report(){
 const stop=s.stops[focus],mark=stop.marks[chosen],here=s.progress===focus
 const danger=stop.encounter&&!stop.outcome,secret=danger&&gm,seen=gm||stop.revealed||stop.outcome
 const title=mark?mark.decision?'Convoy decision':mark.name+' check':danger&&seen?'The Roadblock':stop.name
 const label=mark?mark.decision?'Encounter':'Check record':secret?'Encounter  /  01':focus>s.progress?'Route plan':here?'Current position':'Journey log'
 let html='<div class="row"><span class="eyebrow">'+label+'</span><span class="stamp">'+(mark?mark.decision?'LOGGED':mark.dice.some(d=>d>=6)?'PASS':'FAIL':secret?'GM ONLY':stop.time?'KM '+stop.km:'PLANNED')+'</span></div><h2>'+esc(title)+'</h2>'
 let actions=''
 if(mark){
  html+=line('Location',stop.name)+line('Crew',mark.decision?'Convoy':actorNames[mark.person])+line('Time',mark.time||stop.time)+'<div class="dice">'+mark.dice.map(n=>'<b class="'+(n>=6?'pass':'')+'">'+n+'</b>').join('')+'</div><p>'+esc(mark.text)+'</p>'
  actions=btn('parent','Back to stop')+btn('log','Journal','primary','file')
 }else{

  html+=line('Location',stop.name+' · '+stop.km+' km')+line('Terrain',stop.terrain)+line('Arrival',stop.time||'Pending')
  if(secret){
   html+='<h3>Intelligence</h3><p>Three scavengers hold the checkpoint. A fourth watches from the tower. They want diesel and haven’t spotted the convoy.</p>'
   html+=line('Threat','Moderate')+line('Player awareness',stop.revealed?'Revealed':'Unaware')
   actions=btn('brief','Brief','','file')+btn(stop.revealed?'resolve':'reveal',stop.revealed?'Resolve':'Reveal','primary','watch')
  }else{
   html+='<p>'+esc(danger&&!seen?'The convoy has slowed near a bend in the road. The radio falls silent.':stop.text||'Planned waypoint. Conditions will be assessed on arrival.')+'</p>'
   if(stop.outcome)html+=line('Decision',stop.outcome)
   if(danger&&seen)html+='<h3>Convoy halted</h3><p>Wait for the GM to resolve the encounter. You can still change your assignment.</p>'
   if(!here)actions=btn('current','Current position','primary')
   else if(gm)actions=btn('log','Journal')+btn(end()?'import':'advance',end()?'New route':'Next shift','primary','arrow')
   else actions=btn('log','Journal')+btn('mine','My task','primary','player')
  }
  if(stop.marks.length){
   html+='<h3>Recorded checks</h3>'+stop.marks.map((m,i)=>'<button class="record" data-do="node'+focus+'-'+i+'">'+esc(m.name)+' · '+(m.decision?'Convoy':actorNames[m.person])+'<b>'+m.dice.join(' / ')+' ↗</b></button>').join('')
  }
 }
 const pic=mark?.icon||(stop.encounter&&!seen?'truck':stop.icon)
 if(past())actions=btn('resume','Active trip')
 if((!danger||seen)&&(mark||stop).note)html+='<h3>Field note</h3><p>'+esc((mark||stop).note)+'</p>'
 if(gm)actions=btn('icons','Icon','','settings')+btn('note','Note')+actions
 modal('', '<div class="logpic">'+icon(pic)+'</div>'+html,actions)
}
const file=()=>({
 location:current().name,route:s.name,km:current().km,time:when(),terrain:current().terrain,weather:s.sky,season:s.season,celsius:s.temp,
 convoy:s.vehicle,crew:actorNames.map((name,i)=>({name,task:s.tasks[i]})),
 situation:'Checkpoint blocking the convoy. Three scavengers behind cover, one hidden lookout. They want diesel.',
 setup:['Two-lane road with a bend at the western approach','Watchtower north of barrier','Gatehouse and concrete barriers across road','Drainage ditch along south edge','Convoy enters from west, exit to east'],
 loot:['Sealed medical tin','Spare wheel'],rolls:current().marks
})
function brief(){
 const f=file()
 modal('Checkpoint · GM only',line('Area',f.location+' / '+f.terrain)+line('Conditions',f.time+' / '+f.weather)+line('Entry',s.vehicle)+'<p>'+f.situation+'</p><h3>Scene layout</h3><ul>'+f.setup.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+line('Salvage',f.loot.join(', '))+'<p>Export a scene brief for preparation. Combat stays outside the prototype.</p>',btn('export','Save JSON','primary','file')+btn('resolve','Resolve here'))
}
function crew(i){
 const own=!past()&&(gm||i===s.member)
 modal(actorNames[i],'<div class="bio"><img src="/personnel/'+actorNames[i].toLowerCase()+'.webp" alt=""><div>'+line('Health','5 / 5')+line('Specialty',['Driver','Scout','Medic','Mechanic'][i])+line('Assignment',s.tasks[i])+'</div></div>'+
 (own?select('Shift assignment','task',Object.keys(jobs),s.tasks[i])+'<p>One driver and one lookout at a time. Assigning an occupied post swaps the two tasks.</p>':'<p>This assignment is read-only.</p>'),
 own?btn('assign'+i,'Assign','primary')+(gm?'':btn('roll'+i,'Roll check')):'')
}
function settings(){
 const s=active()
 if(!gm)return modal('Player view',select('Preview as','as',actorNames,actorNames[s.member])+line('Date',dateLabel(s.date)+' / '+clock(s))+line('Season',s.season)+line('Conditions',s.sky+' · '+s.temp+'°C')+'<p>Time and weather are controlled by the Game Master.</p>',btn('switch','Switch character','primary'))
 modal('Journey settings','<label>Calendar date<input id="date" type="date" value="'+s.date+'"></label><label>Day<input type="number" id="day" min="1" max="999" value="'+s.day+'"></label>'+'<label>Current time<input type="time" id="time" value="'+clock(s)+'"></label>'+select('Season','season',seasons,s.season)+select('Weather','sky',weather,s.sky)+'<label>Temperature · °C<input type="number" min="-50" max="60" id="temp" value="'+s.temp+'"></label><p>'+(live?'Changes save to the campaign.':'Changes affect this preview only.')+' Earlier journal entries keep their timestamps.</p>',btn('save','Set conditions','primary'))
}
function stores(){
 const edit=gm&&!past()
 modal('Convoy stores',line('Vehicle',s.vehicle)+line('Fuel',s.fuel+' / '+s.tank+' L')+line('Water',s.water+' L')+line('Food',s.food+' rations')+'<p>Supplies are simulated here. Live characters and vehicle inventories stay unchanged.</p>'+
 (edit?'<label>Refuel · litres to add<input id="refill" min="0" type="number" value="'+(s.tank-s.fuel)+'"></label>':''),edit?btn('refill','Refuel','primary'):'')
}
function journal(){
 modal('Journey log',s.stops.slice(0,s.progress+1).map((o,i)=>'<h3>'+esc(o.time)+' · '+esc(o.name)+'</h3>'+btn('node'+i,(o.outcome||'Arrival')+' · '+o.km+' km','link')+o.marks.map((m,j)=>'<button class="record" data-do="node'+i+'-'+j+'">'+esc(m.time||o.time)+' / '+esc(m.name)+'<b>'+m.dice.join(' · ')+' ↗</b></button>').join('')).join(''))
}
const token=localStorage.getItem('bm.seat.v1'),planId=new URLSearchParams(location.search).get('plan')
let previewCopy,rev=0,authorized=false,live=false,writing=false,dirty=false,conflict=false,draft
const statusRoad=text=>$('.test').textContent=text
async function api(body){
 const res=await fetch('/api/journey',{method:body?'PUT':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!res.ok)throw Error(String(res.status))
 return res.json()
}
function valid(r){
 return r&&Array.isArray(r.steps)&&r.steps.length>=2&&r.steps.every(t=>t&&Array.isArray(t.at)&&t.at.length===2&&t.at.every(Number.isFinite))
}
async function boot(){
 document.body.inert=true
 try{
  if(token){
   const data=await api()
   authorized=true;rev=data.rev;if(rev&&!gm)previewCopy=structuredClone(data.trips)
   if(rev){
    live=true;trips=data.trips;switchTrip(trips.length-1)
    $('[data-do=reset]').hidden=true;statusRoad('Saved')
   }else statusRoad('Sample · Add trip')
  }
 }catch(e){statusRoad(e.message==='403'?'Player preview':'Offline preview')}
 finally{document.body.inert=false}
 if(planId&&gm){
  const key='road.transfer.'+planId,r=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(key)||'null')
  if(valid(r)){sessionStorage.setItem(key,JSON.stringify(r));localStorage.removeItem(key);loadRoute(r)}
  else imports()
 }
}
window.addEventListener('beforeunload',e=>{if(writing||dirty){e.preventDefault();e.returnValue=''}})
async function persist(){
 dirty=true
 if(writing||conflict)return
 writing=true;statusRoad('Saving…')
 try{
  while(dirty){
   dirty=false
   rev=(await api(JSON.stringify({rev,trips:previewCopy||trips}))).rev
  }
  statusRoad('Saved')
  localStorage.setItem('road.changed',String(Date.now()))
  if(planId){sessionStorage.removeItem('road.transfer.'+planId);history.replaceState(null,'','/long-road'+location.hash)}
 }catch(e){
  dirty=true;conflict=e.message==='409'
  statusRoad('Unsaved')
  modal('Trip not saved',conflict?'The campaign changed in another tab. Reload to see the saved version. Your edits are still here.':'Check your connection and GM sign-in. Keep this tab open.',conflict?'':btn('retry','Retry save','primary'))
 }finally{writing=false}
}
async function imports(){
 if(!gm)return journal()
 available=[]
 try{available=JSON.parse(localStorage.getItem('chart.reports')||'[]').filter(valid)}catch{}
 const listing=(r,i)=>'<button class="record" data-do="load'+i+'">'+esc(r.name)+'<b>'+r.steps.length+' stops ↗</b></button>'
 const key=localStorage.getItem('chart.group')
 modal('Chart Room routes','<h3>Filed on this device</h3>'+(available.map(listing).join('')||'<p>Plot two or more stops and choose File copy.</p>')+'<h3>Group reports</h3><div id="reports">'+(key?'Checking group…':'Open your group in the Chart Room to list its reports.')+'</div><p><a href="/chart" target="_blank" rel="noopener">Open Chart Room ↗</a></p>',btn('custom','Create trip','primary'))
 if(!key)return
 const box=$('#reports')
 try{
  const room=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),n=>n.toString(16).padStart(2,'0')).join('')
  const res=await fetch('/api/orders',{headers:{'X-Room':room,Authorization:'Bearer '+(localStorage.getItem('chart.author')||crypto.randomUUID())},cache:'no-store',signal:AbortSignal.timeout(10000)})
  if(!res.ok)throw Error()
  const group=(await res.json()).map(x=>x.report).filter(valid)
  if(box.isConnected)box.innerHTML=group.map(r=>listing(r,available.push(r)-1)).join('')||'No group routes filed.'
 }catch{box.textContent='Group unavailable. Reopen Add trip to retry.'}
}
function setup(a){
 draft=a
 const last=active()
 const field=(name,id,value,type='number',attr='min="0" step="any"')=>'<label>'+name+'<input required type="'+type+'" id="'+id+'" value="'+esc(value)+'" '+attr+'></label>'
 const from=a.stops[0],to=a.stops.at(-1)
 modal('Set up trip',line(from.name+' → '+to.name,to.km+' km')+line(a.vehicle,a.stops.length+' stops')+
 '<details><summary>Review itinerary</summary>'+a.stops.map(o=>line(o.km+' km · '+o.name,o.leg||o.terrain)).join('')+'</details>'+
 '<form id="departure">'+field('Trip name','title205',a.name,'text','maxlength="80"')+
 '<div class="pairs">'+field('Departure date','date',last.date,'date','max="9999-12-31"')+field('Time','time',clock(a),'time','')+
 select('Season','season',seasons,last.season)+select('Weather','sky',weather,last.sky)+field('Air °C','temp',last.temp,'number','min="-50" max="60"')+
 field('Campaign day','day',live?last.day:1,'number','min="1" max="9999"')+
 field('Fuel · L / '+a.tank,'fuel205',a.fuel,'number','min="0" max="'+a.tank+'" step="any"')+field('Food · rations','food205',a.food)+field('Water · L','water205',a.water)+'</div></form>'+
 (a.waterRations!=null?'<p>Chart water · '+a.waterRations+' rations. Estimate uses 2 L per ration. Adjust litres above.</p>':'')+
 '<p>'+(authorized?live?'Starting archives the current trip and saves this one for your crew.':'Your first trip starts a clean campaign. Sample trips are excluded.':'Preview only. Sign in as GM on the main table and reload to save.')+'</p>',btn('depart',authorized?'Start trip':'Start preview','primary'))
 $('#departure').onsubmit=e=>{e.preventDefault();depart()}
}
function depart(){
 if(!$('#departure').reportValidity())return
 const a=draft
 Object.assign(a,{name:$('#title205').value.trim()||a.name,date:$('#date').value,clock:$('#time').value,phase:(Math.floor(+$('#time').value.slice(0,2)/6)+3)%4,day:+$('#day').value,season:$('#season').value,sky:$('#sky').value,temp:+$('#temp').value,fuel:+$('#fuel205').value,water:+$('#water205').value,food:+$('#food205').value,history:[]})
 if(!live&&authorized){trips=[];live=true;$('[data-do=reset]').hidden=true}
 trips.push(a);s=a;a.stops[0].time=when();record('Departure');switchTrip(trips.length-1)
 if(live)persist()
}
function loadRoute(r){
 const a=demo(),w=r.stores||{},v=Number(w.vehicle??3)
 a.name=String(r.name||'Expedition');a.progress=0;a.day=1;a.phase=Number(w.start199)||0
 a.tank=Number(w.tank)||Math.max(300,Number(w.fuel)||0);a.vehicle=['Custom','Swift','Mastodon','Mastodon + tanker','Pickup','Light truck','Heavy truck'][v]||'Convoy'
 a.burn=Number(w.burn??4)*(v===3?2:1)*(w.overload?2:1)*(w.alcohol?2:1);a.fuel=Math.min(a.tank,Number(w.fuel??a.tank))
 a.food=Number(w.food??19);a.waterRations=Number(w.water??12);a.water=a.waterRations*2
 let km=0
 a.stops=r.steps.map((t,i)=>{
  const prev=r.steps[i-1]
  if(i)km+=Number(t.km)||Math.hypot(t.at[0]-prev.at[0],t.at[1]-prev.at[1])
  const mode=Number(t.mode||0),halt=Number(t.halt||0)
  const leg=i?['March · road','March · rough','Drive · road','Drive · rough'][mode]:'Departure'
  const activity=['','Supply stop','Camp','Scout','Repair','Lay low'][halt]
  return {name:String(t.name||'Stop '+(i+1)),at:t.at,mode,leg,terrain:mode%2?'Rough':'Road',km:+km.toFixed(2),icon:i===0?'start':['','fuel','camp','watch','tool','sleep'][halt]||(i===r.steps.length-1?'stop':'route'),marks:[],text:[leg,activity,t.wait?t.wait+' shifts stopped':'',t.memo].filter(Boolean).join(' · ')}

 })
 setup(a)
}
function doRoll(i,job,awards=true){
 const dice=[Math.ceil(Math.random()*10)||1,Math.ceil(Math.random()*8)||1],ok=dice.some(n=>n>=6)
 const name=({Watch:'Recon',Repairs:'Tech','Rest':'Stamina'})[job]||job
 const mark={name,person:i,dice,time:when(),icon:jobs[job],text:actorNames[i]+(ok?' succeeded at ':' failed ')+name+'.'}
 if(awards&&ok&&['Fishing','Foraging'].includes(job)){s.food+=2;mark.text+=' Two rations added.'}
 current().marks.push(mark);focus=s.progress;chosen=current().marks.length-1
}
function legCost(next){
 if(next.mode<2)return 0
 return +((next.km-current().km)*(s.burn??8)/10*(next.terrain==='Rough'?2:1)).toFixed(2)
}
function startShift(){
 const next=s.stops[s.progress+1]
 if(!next||blocked())return
 const km=next.km-current().km,cost=legCost(next)
 modal('Next shift',line('Next waypoint',next.name)+line('Distance',km+' km')+line('Fuel estimate',cost+' L')+line('Food / water','1 ration · 2 L')+
 select('Activity','pace',['Travel to waypoint','Stay here'],'Travel to waypoint')+select('Event on arrival','event',['Quiet passage','Checkpoint encounter'],'Quiet passage')+
 '<p>Preview runs one leg or one stop per shift. Each assigned crew member rolls once. A failed Driving check holds the convoy here.</p>',btn('commit','Resolve shift','primary'))
}
function advance(){
 const drive=$('#pace').selectedIndex===0,enc=$('#event').selectedIndex===1
 const next=s.stops[s.progress+1],cost=legCost(next)
 if(drive&&!(next.mode<2)&&(!s.tasks.includes('Driving')||s.fuel<cost)){
  $('#modal p').textContent='Assign a driver and check fuel reserves before departure.';return
 }
 if(drive&&s.tasks.some(t=>['Foraging','Fishing','Scrounging'].includes(t))){$('#modal p').textContent='Gathering requires a stop. Stay here or change assignments.';return}
 close()
 nextTime()
 s.food=Math.max(0,s.food-1);s.water=Math.max(0,s.water-2)
 const driver=s.tasks.indexOf('Driving')
 let moved=false
 if(drive){
  if(!(next.mode<2))doRoll(driver,'Driving')
  const m=current().marks.at(-1)
  if(next.mode<2||m.dice.some(n=>n>=6)){
   s.progress++;s.fuel=+(s.fuel-cost).toFixed(2);current().time=when();moved=true
   if(enc){current().encounter=true;current().text='A barrier cuts across the road. A watchtower overlooks the convoy.'}
  }
 }
 s.tasks.forEach((job,i)=>{if(job!=='Driving')doRoll(i,job)})
 record(moved?current().name:drive?'Halted':'Camp');focus=s.progress;chosen=-1;dx=dy=0;zoom=1;render()
 toast(drive&&!moved?'Driving failed · convoy halted':when()+' · checks logged')
}
function showNode(i,j=-1){
 close();focus=i;chosen=j;chart();report()
 const selected=$('.pin.selected'),rect=pane.getBoundingClientRect(),pt=selected?.getBoundingClientRect()
 if(pt&&(pt.left<rect.left+32||pt.right>rect.right-32||pt.top<rect.top+52||pt.bottom>rect.bottom-64)){
   dx+=rect.left+rect.width/2-pt.left-pt.width/2;dy+=rect.top+rect.height/2-pt.top-pt.height/2;transform()
 }

}
function resolve(){
 modal('Choose an outcome','<p>Record the convoy’s decision at '+esc(current().name)+'. The result will appear in both views.</p>'+line('Trade passage','−12 L diesel')+line('Take the detour','−6 L diesel · one shift')+line('Stand down','No cost · passage granted'),btn('trade','Trade','primary')+btn('detour','Detour')+btn('free','Stand down'))
}
const actions={depart,retry:persist,
 overview:()=>modal(live?'The Long Road':'The Exodus',line('Total distance',trips.reduce((sum,t)=>sum+t.stops[t.progress].km,0)+' km')+
 trips.map((t,i)=>'<button class="record" data-do="trip'+i+'"><span>'+pad(i+1)+' / '+esc(t.name)+'<small>'+esc(t.stops[0].name)+' to '+esc(t.stops.at(-1).name)+'</small></span><b>'+t.stops[t.progress].km+' km</b></button>').join(''),gm?btn('import','Add trip','primary'):''),
 note:()=>modal('Field note','<label>Shared log entry (visible after reveal)<textarea id="entry" rows="4" maxlength="350">'+esc((chosen<0?s.stops[focus]:s.stops[focus].marks[chosen]).note||'')+'</textarea></label>',btn('write','Save note','primary')),
 write:()=>{const o=s.stops[focus];(chosen<0?o:o.marks[chosen]).note=$('#entry').value.trim();report()},
 resume:()=>switchTrip(trips.length-1),icons:editIcon,back:report,
 custom:()=>modal('Create trip','<label>Trip name<input id="tripName" maxlength="36" value="Eastern trail"></label><label>From<input id="from" maxlength="28" value="'+esc(active().stops[active().progress].name)+'"></label><label>To<input id="to" maxlength="28" value="East ridge"></label><label>Distance in km<input type="number" id="km" value="24" min="1" max="999"></label>',btn('create','Add trip','primary')),
 create:()=>{
  const t=active(),a={...t,name:$('#tripName').value.trim()||'New trip',progress:0}
  a.stops=[$('#from').value,$('#to').value].map((n,i)=>({name:n||'Stop '+(i+1),km:i?Math.max(1,Math.min(999,Math.round(+$('#km').value))):0,terrain:'Road',icon:i?'stop':'start',marks:[]}))
  setup(a)
 },
 gm:()=>{if(previewCopy){trips=previewCopy;previewCopy=null;s=trips[viewIndex]}role(true)},player:()=>{if(live&&gm)previewCopy=structuredClone(trips);role(false)},plus:()=>scaleBy(1.22),minus:()=>scaleBy(1/1.22),fit:()=>{zoom=1;dx=dy=0;chart()},close,
 current:()=>showNode(s.progress),parent:()=>showNode(focus),log:journal,settings,stores,import:imports,mine:()=>crew(s.member),
 reset:()=>modal('Restart preview?','<p>Restore the sample convoy and clear this session’s choices. Live saves are unaffected.</p>',btn('demo','Restart','primary')),
 demo:()=>{close();reset()},advance:startShift,commit:advance,brief,resolve,
 reveal:()=>{current().revealed=true;record('Revealed');render();report();toast('Checkpoint visible to the crew')},
 export:()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file(),null,2)],{type:'application/json'}));a.download='checkpoint-brief.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 },
 switch:()=>{for(const t of trips)t.member=$('#as').selectedIndex;close();render()},
 refill:()=>{s.fuel=Math.min(s.tank,s.fuel+Math.max(0,Number($('#refill').value)));record('Refuel');close();render()},
 save:()=>{
  const s=active();s.date=$('#date').value||s.date
  s.day=Math.max(1,Math.min(999,Math.round(Number($('#day').value))))
  s.clock=$('#time').value||clock(s);s.phase=(Math.floor(Number(s.clock.slice(0,2))/6)+3)%4;s.season=$('#season').value;s.sky=$('#sky').value
  s.temp=Math.max(-50,Math.min(60,+$('#temp').value));record('Conditions');close();render()
 }
}
function role(isGM){
 gm=isGM;history.replaceState(null,'',gm?'#gm':'#player');focus=s.progress;chosen=-1;render()
}
function act(a){
 if(Object.hasOwn(actions,a))return actions[a]()
 const [,cmd,num,sub]=a.match(/^([a-z]+)(\d+)?(?:-(\d+))?$/)||[],i=Number(num)
 if(cmd==='trip')return switchTrip(i)
 if(cmd==='row')return inspectRow(i)
 if(gm&&a.startsWith('use')&&Object.hasOwn(labels,a.slice(3))){
  const o=s.stops[focus];(chosen<0?o:o.marks[chosen]).icon=a.slice(3);chart();report();return
 }
 if(cmd==='node')return showNode(i,sub===undefined?-1:+sub)
 if(cmd==='person')return crew(i)
 if(cmd==='load'){close();loadRoute(available[i]);return}
 if(cmd==='assign'||cmd==='roll'){
  const job=$('#task').value,other=s.tasks.indexOf(job)
  if(['Driving','Watch'].includes(job)&&other>=0)s.tasks[other]=s.tasks[i]
  s.tasks[i]=job;close()
  if(cmd==='roll'){doRoll(i,job,false);chosen=current().marks.length-1;record(job)}
  render();if(cmd==='roll')report();return
 }
 if(['free','trade','detour'].includes(a)){
  const cost=a==='free'?0:a==='trade'?12:6
  if(cost>s.fuel){$('#modal p').textContent='Not enough diesel for this option.';return}
  if(a==='detour'){nextTime()}
  s.fuel-=cost;current().outcome=({free:'Safe passage',trade:'Traded 12 L',detour:'Detour · 6 L'})[a]
  current().marks.push({name:({free:'Passage',trade:'Trade',detour:'Detour'})[a],decision:true,dice:[],time:when(),icon:'route',text:current().outcome+'. The convoy can continue.'})
  current().revealed=true;record(current().outcome);close();render()
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b){
 const before=live&&gm?JSON.stringify(trips):null
 act(b.dataset.do)
 if(before&&gm&&before!==JSON.stringify(trips))persist()
}})
for(const k of ['gm','player','reset','settings','fit','log']){
 const b=$('[data-do='+k+']');b.insertAdjacentHTML('afterbegin',icon(k==='import'?'route':k==='log'?'file':k))
}
const pane=$('#viewport')
pane.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-dx,e.clientY-dy];pane.setPointerCapture(e.pointerId)}
pane.onpointermove=e=>{if(drag){dx=e.clientX-drag[0];dy=e.clientY-drag[1];transform()}}
pane.onlostpointercapture=()=>drag=null
pane.onwheel=e=>{e.preventDefault();const rect=pane.getBoundingClientRect();scaleBy(e.deltaY<0?1.1:1/1.1,e.clientX-rect.left,e.clientY-rect.top)}
pane.onkeydown=e=>{if(['+','-'].includes(e.key))scaleBy(e.key==='+'?1.2:1/1.2)}
reset()
boot()
new ResizeObserver(()=>{
 chart()
 const nav=$('#campaign nav'),tab=nav.querySelector('.open')
 nav.scrollLeft=tab.offsetLeft+tab.offsetWidth/2-nav.clientWidth/2
}).observe(pane)
document.fonts.ready.then(campaign)

// Other desk tabs publish a revision only after a successful server write.
let deskPending=false
async function refreshDesk(){
 if(!deskPending||!live||dirty||writing||conflict||$('dialog').open)return
 try{
  const data=await api()
  if(dirty||writing||conflict||$('dialog').open)return
  deskPending=false
  if(data.rev<=rev)return
  const latest=!past()
  rev=data.rev;trips=data.trips
  if(!gm)previewCopy=structuredClone(trips)
  switchTrip(latest?trips.length-1:viewIndex)
  toast('Campaign updated')
 }catch{statusRoad('Refresh needed')}
}
window.addEventListener('storage',e=>{if(e.key==='road.changed'){deskPending=true;refreshDesk()}})
$('dialog').addEventListener('close',refreshDesk)
window.addEventListener('focus',refreshDesk)

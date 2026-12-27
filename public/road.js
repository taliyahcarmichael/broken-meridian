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
let actorNames=[],gm=false,s,chosen,focus,zoom=1,dx=0,dy=0,drag,timer,available=[]
let trips=[],viewIndex=0
const pad=n=>String(n).padStart(2,'0')
const active=()=>trips.at(-1),past=()=>s!==active()
function dateLabel(value){
 const d=new Date(value+'T00:00Z')
 return pad(d.getUTCDate())+' '+['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getUTCMonth()]+' '+String(d.getUTCFullYear()).padStart(4,'0')
}
function entry(event){
 const s=active()
 return {event,km:s.stops[s.progress].km,stop:s.progress,date:s.date,clock:clock(s),sky:s.sky,fuel:s.fuel,water:s.water,food:s.food,temp:s.temp}
}
function record(event){active().history.push(entry(event))}
function switchTrip(i){
 close();viewIndex=i;s=trips[i];focus=s.progress;chosen=-1;zoom=1;dx=dy=0;render()
}
function campaign(){
 const distance=trips.reduce((n,t)=>n+t.stops[t.progress].km,0)
 $('#campaign').innerHTML='<button data-do="overview" class="summary"><small>CAMPAIGN</small><strong>' + ('THE LONG ROAD') + '</strong><span>'+trips.length+(trips.length===1?' trip':' trips')+' / '+distance+' km</span></button><nav>'+trips.map((t,i)=>{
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
 const store=(pic,title,val,max)=>'<button data-do="stores">'+icon(pic)+'<span>'+title+'<b>'+val+'</b><i style="--n:'+Math.min(100,val/Math.max(1,max)*100)+'%"></i></span></button>'
 let day=''
 const rows=s.history.map((r,i)=>{
  let date=r.date!==day?'<tr><th colspan="5">'+dateLabel(r.date)+'</th></tr>':''
  day=r.date
  return date+'<tr data-do="row'+i+'"><td><button data-do="row'+i+'">'+esc(r.clock)+'</button></td><td>'+esc(r.event)+'</td><td>'+esc(r.km)+'</td><td>'+esc(Number(r.fuel.toFixed(2)))+'</td><td>'+esc(r.sky)+'</td></tr>'
 }).join('')
 $('#ledger').innerHTML='<div class="bar"><b>Trip ledger</b><small>'+current().km+' / '+s.stops.at(-1).km+' KM</small></div><div class="supplies">'+store('fuel','Fuel L',Number(s.fuel.toFixed(2)),s.tank)+store('water','Water L',s.water,600)+store('food','Rations',s.food,32)+'</div><div class="scroll"><table><thead><tr><th>Time</th><th>Entry</th><th>Km</th><th>Fuel L</th><th>Sky</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="status">'+icon(blocked()&&gm?'alert':'truck')+'<span><small>'+esc(s.vehicle)+'</small>'+esc(past()?'Archived trip':blocked()?'Convoy halted':end()?'Destination reached':'Ready to move')+'</span></div>'
 const sc=$('.scroll');if(sc.scrollHeight-sc.clientHeight>50)sc.scrollTop=sc.scrollHeight
 $('#actions').innerHTML=past()?btn('resume','Active trip','primary'):!gm?btn('current','Current stop','primary','player'):blocked()?btn('current','Inspect encounter','primary','alert'):end()?btn('import','Add trip','primary'):btn('advance','Next shift','primary','arrow')
}
function inspectRow(i){
 const r=s.history[i]
 modal(r.event,line('Date',dateLabel(r.date))+line('Time',r.clock)+line('Conditions',r.sky+' / '+r.temp+'°C')+line('Distance',r.km+' km')+line('Fuel',r.fuel+' L')+line('Water',r.water+' L')+line('Rations',r.food)+(r.fed?line('Fuel spent',r.spent+' L')+line('Provisioned',r.fed.join(', ')||'Already covered'):''),btn('node'+r.stop,'Open stop','primary'))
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
 actorNames=s.tasks.map((_,i)=>s.crew?.[i]?.name||'Crew '+(i+1))
 $('#route').textContent=s.name
 $('#rolehint').textContent=past()?'Archived crew':gm?'Select crew to assign':'Crew assignments'
 $('#team').innerHTML=actorNames.map((n,i)=>'<button data-do="person'+i+'" class="person">'+icon(jobs[s.tasks[i]]||'watch')+'<span><strong>'+esc(n)+'</strong><small>'+esc(s.tasks[i])+'</small></span></button>').join('')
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
  html+=line('Location',stop.name)+line('Crew',mark.decision?'Convoy':actorNames[mark.person])+line('Time',mark.time||stop.time)+'<div class="dice">'+mark.dice.map(n=>'<b class="'+(n>=6?'pass':'')+'">'+esc(n)+'</b>').join('')+'</div><p>'+esc(mark.text)+'</p>'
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
   if(danger&&seen)html+='<h3>Convoy halted</h3><p>Wait for the GM to resolve the encounter.</p>'
   if(!here)actions=btn('current','Current position','primary')
   else if(gm)actions=btn('log','Journal')+btn(end()?'import':'advance',end()?'New route':'Next shift','primary','arrow')
   else actions=btn('log','Journal')
  }
  if(stop.marks.length){
   html+='<h3>Recorded checks</h3>'+stop.marks.map((m,i)=>'<button class="record" data-do="node'+focus+'-'+i+'">'+esc(m.name)+' · '+(m.decision?'Convoy':esc(actorNames[m.person]))+'<b>'+esc(m.dice.join(' / '))+' ↗</b></button>').join('')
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
 modal('Checkpoint · GM only',line('Area',f.location+' / '+f.terrain)+line('Conditions',f.time+' / '+f.weather)+line('Entry',s.vehicle)+'<p>'+f.situation+'</p><h3>Scene layout</h3><ul>'+f.setup.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+line('Salvage',f.loot.join(', '))+'<p>Export a scene brief for preparation. </p>',btn('export','Save JSON','primary','file')+btn('resolve','Resolve here'))
}
function crew(i){
 const own=gm&&!past()
 modal(actorNames[i],line('Assignment',s.tasks[i])+
 (own?select('Shift assignment','task',Object.keys(jobs),s.tasks[i])+'<p>One driver and one lookout at a time. Assigning an occupied post swaps the two tasks.</p>':''),own?btn('assign'+i,'Assign','primary'):'')
}
function settings(){
 const s=active()||baseWorld||initial()
 if(!gm)return modal('Campaign conditions',line('Date',dateLabel(s.date)+' / '+clock(s))+line('Season',s.season)+line('Conditions',s.sky+' · '+s.temp+'°C'))
 modal('Campaign conditions','<label>Calendar date<input id="date" type="date" required min="0001-01-01" max="9999-12-31" value="'+s.date+'"></label><label>Day<input type="number" id="day" min="1" max="9999" value="'+s.day+'"></label>'+'<label>Current time<input type="time" id="time" value="'+clock(s)+'"></label>'+select('Season','season',seasons,s.season)+select('Weather','sky',weather,s.sky)+'<label>Temperature · °C<input type="number" min="-50" max="60" id="temp" value="'+s.temp+'"></label><p>Changes save to the campaign. Earlier journal entries keep their timestamps.</p>',btn('save','Set conditions','primary'))
}
function stores(){
 modal('Convoy stores',line('Vehicle',s.vehicle)+line('Fuel',s.fuel+' / '+s.tank+' L')+line('Water',s.water+' L')+line('Food',s.food+' rations')+'<p>Ledger totals reflect the last recorded departure or shift. Refuel in Last Service. Pack food and water on linked Personnel sheets. Next shift checks live quantities before you spend anything.</p>')
}
function journal(){
 modal('Journey log',s.stops.slice(0,s.progress+1).map((o,i)=>'<h3>'+esc(o.time)+' · '+esc(o.name)+'</h3>'+btn('node'+i,(o.outcome||'Arrival')+' · '+o.km+' km','link')+o.marks.map((m,j)=>'<button class="record" data-do="node'+i+'-'+j+'">'+esc(m.time||o.time)+' / '+esc(m.name)+'<b>'+esc(m.dice.join(' · '))+' ↗</b></button>').join('')).join(''))
}
const token=localStorage.getItem('bm.seat.v1'),planId=new URLSearchParams(location.search).get('plan')
let rev=0,authorized=false,live=false,writing=false,dirty=false,conflict=false,draft
const statusRoad=text=>$('.test').textContent=text
async function api(body){
 const res=await fetch(body?'/api/journey':'/api/journey?board',{method:body?'PUT':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!res.ok)throw Error(String(res.status))
 return res.json()
}
function valid(r){
 return r&&Array.isArray(r.steps)&&r.steps.length>=2&&r.steps.every(t=>t&&Array.isArray(t.at)&&t.at.length===2&&t.at.every(Number.isFinite))
}
const initial=()=>({date:'0218-10-18',day:1,phase:0,sky:'Clear',temp:12,season:'Autumn',progress:0,vehicle:'Convoy',tank:300,burn:4,food:0,water:0,fuel:0})
function landing(title,message,buttons=''){
 $('main').hidden=true;$('#welcome').hidden=false
 $('#welcome').innerHTML='<small>PORT SAVA &nbsp; / &nbsp; CAMPAIGN ROOM</small><h2>'+esc(title)+'</h2><p>'+esc(message)+'</p><div class="actions">'+buttons+'</div>'
 $('[data-do=settings]').hidden=true
}
function displayBoard(){
 $('#welcome').hidden=true;$('main').hidden=false;$('[data-do=settings]').hidden=false
}
let baseWorld=null
let proposals=[]
async function routeCall(action,route){
 const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({op:'roadPlan',action,route}),signal:AbortSignal.timeout(9000)})
 if(!res.ok)throw Error('Route sync failed')
 return res.json()
}
function localPlans(){
 const plans=[]
 for(const key of Object.keys(localStorage).filter(k=>k.startsWith('road.transfer.')||k==='chart.reports')){
  try{for(const r of [].concat(JSON.parse(localStorage.getItem(key))))if(valid(r))plans.push(r)}catch{}
 }
 return plans
}
async function sendPlan(r){
 try{
  await routeCall('send',r)
  if(planId)history.replaceState(null,'','/long-road')
  modal('Route sent to GM',line(r.name,r.steps.length+' stops')+'<p>The GM can review this route in The Long Road. Departure is pending.</p>')
 }catch{modal('Route not sent','<p>Your route is still on this device. Retry when connected.</p>',btn('resend','Retry'))}
}
let retryPlan
function showPlans(){
 const box=$('#crewPlans')
 const open=proposals.filter(p=>!trips?.some(t=>t.proposalId===p.id))
 if(box)box.innerHTML=open.length?'<h3>Player routes</h3><div style="max-height:30vh;overflow:auto">'+open.map(p=>'<button class="record" data-do="proposal'+proposals.indexOf(p)+'">'+esc(p.route.name)+'<b>'+esc(p.author)+' · '+p.route.steps.length+' stops ↗</b></button>').join('')+'</div>':''
 const add=$('main [data-do=import]')
 if(add&&gm)add.textContent=open.length?'Player routes ('+open.length+')':'Add trip'
}
async function syncPlans(){
 if(!gm||!authorized)return
 try{const data=await routeCall('list');proposals=data.plans.filter(p=>valid(p.route));showPlans()}catch{statusRoad('Route sync unavailable')}
}
function standby(conditions){
 if(conditions)baseWorld={...conditions,clock:conditions.time,sky:conditions.weather}
 const summary=baseWorld?[dateLabel(baseWorld.date),baseWorld.clock,baseWorld.season,baseWorld.sky,baseWorld.temp+'°C'].join(' · '):gm?'Set the date, time and weather whenever you need to. You can plan a trip later.':'Waiting for the GM to set campaign conditions.'
 landing('Campaign conditions',summary,gm?btn('settings','Set time & weather','primary','time')+btn('import','Import route','', 'route')+btn('custom','Create trip')+btn('chart','Chart Room'):(localPlans().length?btn('locals','Send saved route to GM','primary'):''))
 if(gm){$('#welcome').insertAdjacentHTML('beforeend','<div id="crewPlans"></div>');showPlans()}
}
async function boot(){
 if(!token){statusRoad('Signed out');return landing('Sign in to your campaign','Open the campaign room and sign in with your crew account.',btn('home','Campaign room','primary'))}
 try{
  const data=await api()
  gm=data.gm===true;rev=data.rev;authorized=true
  $('#roles').textContent=gm?'GAME MASTER':'PLAYER'
  statusRoad('Connected')
  if(!gm&&data.trips.length&&localPlans().length)$('#roles').insertAdjacentHTML('afterend',btn('locals','Send saved route'))
  if(data.trips.length){
   live=true;trips=data.trips;displayBoard();switchTrip(trips.length-1)
  }else standby(data.conditions)
 }catch(e){
  statusRoad('Unavailable')
  return landing('Campaign unavailable',e.message==='401'?'Sign in again in the campaign room.':'Could not load the journey. Your saved campaign is unchanged.',btn('retryBoot','Retry','primary')+btn('home','Campaign room'))
 }
 if(gm)syncPlans()
 if(planId&&!gm){
  const key='road.transfer.'+planId
  const route=JSON.parse(localStorage.getItem(key)||'null')
  if(valid(route)){retryPlan=route;await sendPlan(route)}
  else toast('Route unavailable on this device')
 }
 if(planId&&gm){
  const key='road.transfer.'+planId,r=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(key)||'null')
  if(valid(r)){sessionStorage.setItem(key,JSON.stringify(r));localStorage.removeItem(key);loadRoute(r)}
  else imports()
 }
}
function home(){
 if(writing||dirty)return toast('Wait for the campaign to save before leaving.')
 if(parent!==window)parent.postMessage('close-road',location.origin)
 else location.assign('/?enter=table')
}
window.addEventListener('beforeunload',e=>{if(writing||dirty){e.preventDefault();e.returnValue=''}})
async function persist(){
 dirty=true
 if(writing||conflict)return
 writing=true;statusRoad('Saving…')
 try{
  while(dirty){
   dirty=false
   rev=(await api(JSON.stringify({rev,trips,conditions:live?undefined:baseWorld}))).rev
  }
  statusRoad('Saved')
  localStorage.setItem('road.changed',String(Date.now()));window.dispatchEvent(new Event('meridian-clock'))
  if(planId){sessionStorage.removeItem('road.transfer.'+planId);history.replaceState(null,'','/long-road'+location.hash)}
 }catch(e){
  dirty=true;conflict=e.message==='409'
  statusRoad('Unsaved')
  modal('Trip not saved',conflict?'The campaign changed in another tab. Reload to see the saved version. Your edits are still here.':'Check your connection and GM sign-in. Keep this tab open.',conflict?'':btn('retry','Retry save','primary'))
 }finally{writing=false}
}
async function imports(){
 if(!gm)return journal()
 await syncPlans()
 available=[]
 try{available=JSON.parse(localStorage.getItem('chart.reports')||'[]').filter(valid)}catch{}
 const listing=(r,i)=>'<button class="record" data-do="load'+i+'">'+esc(r.name)+'<b>'+r.steps.length+' stops ↗</b></button>'
 const key=localStorage.getItem('chart.group')
 modal('Chart Room routes','<h3>Player routes</h3>'+ (proposals.filter(p=>!trips.some(t=>t.proposalId===p.id)).map(p=>'<button class="record" data-do="proposal'+proposals.indexOf(p)+'">'+esc(p.route.name)+'<b>'+esc(p.author)+' · '+p.route.steps.length+' stops ↗</b></button>').join('')||'<p>No pending routes.</p>')+'<h3>Filed on this device</h3>'+(available.map(listing).join('')||'<p>Plot two or more stops and choose File copy.</p>')+'<h3>Group reports</h3><div id="reports">'+(key?'Checking group…':'Open your group in the Chart Room to list its reports.')+'</div><p><a href="/chart" target="_blank" rel="noopener">Open Chart Room ↗</a></p>',btn('custom','Create trip','primary'))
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
 const last=active()||baseWorld||initial()
 const field=(name,id,value,type='number',attr='min="0" step="any"')=>'<label>'+name+'<input required type="'+type+'" id="'+id+'" value="'+esc(value)+'" '+attr+'></label>'
 const from=a.stops[0],to=a.stops.at(-1)
 modal('Set up trip',line(from.name+' → '+to.name,to.km+' km')+line('Route',a.stops.length+' stops')+
 '<details><summary>Review itinerary</summary>'+a.stops.map(o=>line(o.km+' km · '+o.name,o.leg||o.terrain)).join('')+'</details>'+
 '<form id="departure">'+field('Trip name','title205',a.name,'text','maxlength="80"')+
 '<div class="pairs">'+field('Departure date','date',last.date,'date','max="9999-12-31"')+field('Time','time',live||baseWorld?clock(last):clock(a),'time','')+
 select('Season','season',seasons,last.season)+select('Weather','sky',weather,last.sky)+field('Air °C','temp',last.temp,'number','min="-50" max="60"')+
 field('Campaign day','day',last.day,'number','min="1" max="9999"')+
 '</div><label>Last Service transport<select required id="transport214"></select></label></form>'+
 '<fieldset id="travellers"><legend>Travelling crew</legend><div id="links211">Reading linked files…</div><small id="crewError"></small></fieldset>'+
 '<p>'+(live?'Starting archives the current trip. ':'')+'Departure is saved to this campaign.</p>',btn('depart','Start trip','primary'))
 const links=$('#links211')
 travelRequest({op:'stores'}).then(stock=>{
  if(!links.isConnected)return
  links.stock=stock
  vehicleOptions($('#transport214').parentElement,stock,a)
  if(!stock.cars.length)$('#crewError').textContent='Open Last Service once to initialise the fleet, or travel on foot.'
  links.innerHTML=stock.people.map(p=>'<label><input type="checkbox" checked value="'+esc(p.id)+'"> '+esc(p.name)+' · '+p.food+' food · '+p.water+' water</label>').join('')||'Link characters in Personnel before departing.'
 }).catch(e=>links.textContent=e.message)
 $('#departure').onsubmit=e=>{e.preventDefault();document.querySelector('[data-do=depart]').click()}
}
function depart(){
 if(!$('#departure').reportValidity())return
 const a=draft
 const links=$('#links211')
 if(!links.stock)return
 const selected=[...links.querySelectorAll(':checked')].map(el=>links.stock.people.find(o=>o.id===el.value))
 if(!selected.length||selected.length>30){$('#crewError').textContent='Select between 1 and 30 linked travellers.';return}
 a.crew=selected.map(p=>({name:p.name,file:p.id}))
 totals(a,links.stock.cars.find(c=>c.key===$('#transport214').value),selected)
 a.tasks=a.crew.map((_,i)=>['Driving','Watch','First aid','Repairs'][i]||'Rest')
 Object.assign(a,{name:$('#title205').value.trim()||a.name,date:$('#date').value,clock:$('#time').value,phase:(Math.floor(+$('#time').value.slice(0,2)/6)+3)%4,day:+$('#day').value,season:$('#season').value,sky:$('#sky').value,temp:+$('#temp').value,history:[]})
 const first=!live
 if(first){live=true;displayBoard()}
 trips.push(a);s=a;a.stops[0].time=when();record('Departure');switchTrip(trips.length-1)
 if(first)persist()
}
function loadRoute(r,proposalId){
 const a=initial(),w=r.stores||{},v=Number(w.vehicle??3)
 if(proposalId)a.proposalId=proposalId
 a.name=String(r.name||'Expedition');a.progress=0;a.day=1;a.phase=Number(w.start199)||0
 a.vehicle=['Custom','Swift','Mastodon','Mastodon + tanker'][v]||'Convoy'
 if(r.steps.slice(1).every(t=>Number(t.mode||0)<2))a.fleet214='foot'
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
async function travelRequest(input){
 const response=await fetch('/api/journey',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(input),signal:AbortSignal.timeout(18000)})
 const data=await response.json()
 if(!response.ok)throw Error(data.error||'Could not verify the campaign. Refresh before trying again.')
 return data
}
function vehicleOptions(box,stock,t){
 const pick=box.querySelector('select'),wanted=t.fleet214||(t.vehicle==='Swift'?'swift':t.vehicle.startsWith('Mastodon')?'tractor':'')
 pick.add(new Option('Choose transport',''))
 for(const car of stock.cars)pick.add(new Option(car.name+' · '+Number(car.fuel.toFixed(2))+' L'+(car.disabled?' · disabled':''),car.key))
 pick.add(new Option('On foot · no vehicle','foot'))
 pick.required=true
 if(wanted&&[...pick.options].some(o=>o.value===wanted))pick.value=wanted
 return pick
}
function totals(t,car,people){
 t.fleet214=car?.key||'foot';t.vehicle=car?.name||'On foot';t.fuel=car?.fuel||0;t.tank=car?.tank||0
 t.food=people.reduce((sum,p)=>sum+p.food,0);t.water=people.reduce((sum,p)=>sum+p.water*2,0)
}
const stats214={Driving:['AGL','Driving'],Watch:['INT','Recon'],Repairs:['INT','Tech'],Rest:['STR','Stamina'],Foraging:['INT','Survival'],Fishing:['INT','Survival'],Scrounging:['INT','Survival'],'First aid':['EMP','Medical Aid']}
let shiftIntent
async function startShift(op='shift'){
 if(!gm||past())return
 if(writing||dirty||conflict)return toast('Wait for the campaign to save or reload if it changed.')
 const next=s.stops[s.progress+1],decision=op!=='shift'
 if(!decision&&(!next||blocked()))return
 modal('Checking supplies','<p id="loading214">Reading Last Service and Personnel…</p>')
 const loading=$('#loading214')
 let stock
 try{stock=await travelRequest({op:'stores'})}catch(e){loading.textContent=e.message;return}
 if(!loading.isConnected||!$('dialog').open)return
 const people=stock.people
 const crew=s.tasks.map((job,i)=>'<label>'+esc(actorNames[i])+' / '+esc(job)+'<select required class="seat214"><option value="">Choose linked file</option>'+people.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===s.crew?.[i]?.file?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label><small id="check'+i+'"></small>').join('')
 modal(decision?'Confirm outcome':'Next shift',(decision?line('Decision',op==='free'?'Safe passage':op==='trade'?'Trade fuel':'Detour'):line('Next stop',next.name+' · '+ +(next.km-current().km).toFixed(2)+' km'))+
 '<form id="shift214"><label>Last Service transport<select id="car214"></select></label>'+
 (decision?'':select('Activity','pace',[next.mode<2?'March to waypoint':'Travel to waypoint','Stay here'],null)+select('On arrival','event',['Quiet passage','Checkpoint encounter'],null))+
 '<div id="cost214"></div><h3>Personnel</h3>'+crew+'<p>Each traveller uses one carried food ration and one water ration (2 L) per 24 hours. Stored gear is excluded. Assigned checks go to linked players. Pushing Driving risks vehicle reliability. The shift settles after the last accepted roll. A failed drive still uses six hours and provisions.</p><p id="warning214" role="alert"></p></form>',btn('commit',decision?'Confirm decision':'Request shift rolls','primary'))
 const form=$('#shift214'),pick=vehicleOptions(form,stock,s)
 form.onsubmit=e=>{e.preventDefault();advance()}
 function preview(){
  const party=[...form.querySelectorAll('.seat214')].map(el=>people.find(p=>p.id===el.value))
  const car=stock.cars.find(c=>c.key===pick.value),drive=!decision&&!$('#pace').selectedIndex
  const driving=drive&&car&&!(next.mode<2)
  const cost=decision?op==='trade'?12:op==='detour'?6:0:driving?Math.ceil((next.km-current().km)*car.burn*(next.terrain==='Rough'?2:1)*10)/100:0
  let error=''
  if(!pick.value)error=stock.cars.length?'Select transport.':'Open Last Service to initialise the fleet or choose On foot.'
  else if(driving&&car.disabled)error='Repair the vehicle before driving.'
  else if(driving&&!s.tasks.includes('Driving'))error='Assign a driver before departure.'
  else if(cost>(car?.fuel||0))error='Insufficient fuel. Refuel in Last Service.'
  else if(party.includes(undefined)||new Set(party).size!==party.length)error='Select one distinct file for each traveller.'
  const minute=Date.parse(s.date+'T'+clock(s)+':00Z')/60000
  let meals=0
  party.forEach((p,i)=>{
   const label=$('#check'+i)
   if(!p){label.textContent='';return}
   const due=(!decision||op==='detour')&&!(p.until&&p.until>minute&&p.until<=minute+1440)
   if(due)meals++
   const [attr,skill]=stats214[s.tasks[i]]
   const dice=!decision&&s.tasks[i]==='Rest'?'Sleep · 6h':decision||s.tasks[i]==='Driving'&&!driving?'No check':attr+' D'+p.grades[attr]+' + '+skill+(p.grades[skill]?' D'+p.grades[skill]:' (untrained)')
   label.textContent=dice+' · '+p.food+' food / '+p.water+' water · '+(due?'1 each due':'covered')
   if(due&&(!p.food||!p.water))error=p.name+' needs a Food ration and Water ration in Combat or Backpack.'
  })
  $('#cost214').innerHTML=line('Fuel to spend',cost+' L')+line('Rations due',meals+' food · '+meals+' water')
  $('#warning214').textContent=error
  $('[data-do=commit]').disabled=!!error
  shiftIntent=error?null:{rev,op,key:pick.value,cost,drive:!!drive,encounter:!decision&&$('#event').selectedIndex===1,files:party.map(p=>p.id)}
 }
 form.onchange=preview;preview()
}
async function advance(){
 if(!shiftIntent||writing||!$('#shift214'))return
 const intent=shiftIntent
 shiftIntent=null;writing=true;document.body.inert=true;statusRoad('Resolving…')
 try{
  const result=await travelRequest(intent)
  if(result.waiting){
   close();statusRoad('Awaiting rolls')
   toast('Roll request #'+result.serial+' · Waiting for the crew')
   openRolls220()
   return
  }
  trips=result.trips;rev=result.rev;switchTrip(trips.length-1)
  statusRoad('Saved');localStorage.setItem('road.changed',String(Date.now()));window.dispatchEvent(new Event('meridian-clock'))
  toast(result.event+' · '+result.spent+' L spent · '+result.fed.length+' provisioned')
 }catch(e){
  statusRoad('Check shift')
  modal('Check campaign records','<p>'+esc(e.message)+'</p><p>Refresh the latest records before taking another action.</p>',btn('reload214','Refresh','primary'))
 }finally{writing=false;document.body.inert=false}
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
const actions={home,retryBoot:boot,chart:()=>window.open("/chart","_blank","noopener"),depart,retry:persist,
 overview:()=>modal('The Long Road',line('Total distance',trips.reduce((sum,t)=>sum+t.stops[t.progress].km,0)+' km')+
 trips.map((t,i)=>'<button class="record" data-do="trip'+i+'"><span>'+pad(i+1)+' / '+esc(t.name)+'<small>'+esc(t.stops[0].name)+' to '+esc(t.stops.at(-1).name)+'</small></span><b>'+t.stops[t.progress].km+' km</b></button>').join(''),gm?btn('import','Add trip','primary'):''),
 note:()=>modal('Field note','<label>Shared log entry (visible after reveal)<textarea id="entry" rows="4" maxlength="350">'+esc((chosen<0?s.stops[focus]:s.stops[focus].marks[chosen]).note||'')+'</textarea></label>',btn('write','Save note','primary')),
 write:()=>{const o=s.stops[focus];(chosen<0?o:o.marks[chosen]).note=$('#entry').value.trim();report()},
 resume:()=>switchTrip(trips.length-1),icons:editIcon,back:report,
 custom:()=>modal('Create trip','<label>Trip name<input id="tripName" maxlength="36" placeholder="Trip name"></label><label>From<input id="from" maxlength="28" value="'+esc(active()?.stops[active().progress].name||'')+'"></label><label>To<input id="to" maxlength="28" placeholder="Destination"></label><label>Distance in km<input type="number" id="km" value="24" min="1" max="999"></label>',btn('create','Add trip','primary')),
 create:()=>{
  const t=active(),a={...(t||initial()),waterRations:null,name:$('#tripName').value.trim()||'New trip',progress:0}
  a.stops=[$('#from').value,$('#to').value].map((n,i)=>({name:n||'Stop '+(i+1),km:i?Math.max(1,Math.min(999,Math.round(+$('#km').value))):0,terrain:'Road',icon:i?'stop':'start',marks:[]}))
  setup(a)
 },
 plus:()=>scaleBy(1.22),minus:()=>scaleBy(1/1.22),fit:()=>{zoom=1;dx=dy=0;chart()},close,
 current:()=>showNode(s.progress),parent:()=>showNode(focus),log:journal,settings,stores,import:imports,
 advance:startShift,commit:advance,brief,resolve,
 reveal:()=>{current().revealed=true;record('Revealed');render();report();toast('Checkpoint visible to the crew')},
 export:()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file(),null,2)],{type:'application/json'}));a.download='checkpoint-brief.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 },
 reload214:()=>location.reload(),
 save:()=>{
  if(!['date','time','day','temp'].every(k=>$('#'+k).reportValidity()))return
  const s=active()||initial();s.date=$('#date').value||s.date
  s.day=Math.max(1,Math.min(9999,Math.round(Number($('#day').value))))
  s.clock=$('#time').value||clock(s);s.phase=(Math.floor(Number(s.clock.slice(0,2))/6)+3)%4;s.season=$('#season').value;s.sky=$('#sky').value
  s.temp=Math.max(-50,Math.min(60,+$('#temp').value))
  if(!live){close();standby({...s,time:s.clock,weather:s.sky});persist();return}
  record('Conditions');close();render()
 }
}
function act(a){
 if(!gm&&a==='locals'){
  available=localPlans()
  return modal('Saved on this device',available.map((r,i)=>'<button class="record" data-do="share'+i+'">'+esc(r.name)+'<b>Send '+r.steps.length+' stops to GM ↗</b></button>').join(''))
 }
 if(!gm&&/^share\d+$/.test(a)){retryPlan=available[+a.slice(5)];return sendPlan(retryPlan)}
 if(!gm&&a==='resend'&&retryPlan)return sendPlan(retryPlan)
 if(gm&&/^proposal\d+$/.test(a)){const p=proposals[+a.slice(8)];if(p)loadRoute(p.route,p.id);return}
 if(!gm&&!/^(home|retryBoot|close|settings|current|log|parent|overview|stores|resume|fit|plus|minus|trip\d+|row\d+|node\d+(-\d+)?|person\d+)$/.test(a))return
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
 if(cmd==='assign'){
  const job=$('#task').value,other=s.tasks.indexOf(job)
  if(['Driving','Watch'].includes(job)&&other>=0)s.tasks[other]=s.tasks[i]
  s.tasks[i]=job;close();render();return
 }
 if(['free','trade','detour'].includes(a))return startShift(a)
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b){
 const before=live&&gm?JSON.stringify(trips):null
 act(b.dataset.do)
 if(before&&gm&&before!==JSON.stringify(trips))persist()
}})
for(const k of ['settings','fit','log']){
 const b=$('[data-do='+k+']');b.insertAdjacentHTML('afterbegin',icon(k==='import'?'route':k==='log'?'file':k))
}
const pane=$('#viewport')
pane.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-dx,e.clientY-dy];pane.setPointerCapture(e.pointerId)}
pane.onpointermove=e=>{if(drag){dx=e.clientX-drag[0];dy=e.clientY-drag[1];transform()}}
pane.onlostpointercapture=()=>drag=null
pane.onwheel=e=>{e.preventDefault();const rect=pane.getBoundingClientRect();scaleBy(e.deltaY<0?1.1:1/1.1,e.clientX-rect.left,e.clientY-rect.top)}
pane.onkeydown=e=>{if(['+','-'].includes(e.key))scaleBy(e.key==='+'?1.2:1/1.2)}
boot()
new ResizeObserver(()=>{
 if(!live)return
 chart()
 const nav=$('#campaign nav'),tab=nav.querySelector('.open')
 nav.scrollLeft=tab.offsetLeft+tab.offsetWidth/2-nav.clientWidth/2
}).observe(pane)
document.fonts.ready.then(()=>{if(live)campaign()})

// Other desk tabs publish a revision only after a successful server write.
let refreshing=false
async function refreshDesk(){
 if(refreshing||!authorized||dirty||writing||conflict||document.hidden||$('dialog').open)return
 refreshing=true
 try{
  const data=await api()
  if(dirty||writing||conflict||$('dialog').open)return
  statusRoad('Connected')
  if(gm)syncPlans()
  if(data.rev<=rev)return
  const latest=!live||!past()
  rev=data.rev;trips=data.trips
  if(!trips.length)return standby(data.conditions)
  live=true;displayBoard()
  switchTrip(latest?trips.length-1:viewIndex)
  toast('Campaign updated')
 }catch{statusRoad('Offline')}finally{refreshing=false}
}
window.addEventListener('storage',e=>{if(e.key==='road.changed')refreshDesk();if(e.key==='bm.seat.v1')location.reload()})
window.addEventListener('focus',refreshDesk)
document.addEventListener('visibilitychange',refreshDesk)
setInterval(refreshDesk,10000)

function openRolls220(){
 if(window.top.openStation220)return window.top.openStation220()
 const overlay=document.createElement('dialog')
 overlay.style.cssText='padding:0;width:98vw;max-width:98vw;height:96dvh;max-height:96dvh;overflow:hidden'
 overlay.innerHTML='<iframe title="Rolling Station" style="width:100%;height:100%;border:none" src="/rolling-station?live=1&v=220"></iframe>'
 overlay.onclose=()=>{overlay.remove();refreshDesk()}
 document.body.append(overlay);overlay.showModal()
}
const rollBadge220=document.createElement('button')
rollBadge220.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);background:#e5bb78;color:#161710;z-index:20'
rollBadge220.hidden=true;rollBadge220.onclick=openRolls220;document.body.append(rollBadge220)
let cursor220=-1
async function checkRolls220(){
 if(!authorized||document.hidden||!live)return
 try{
  const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({op:'station219',action:'watch',rev:cursor220})})
  if(!res.ok)return
  const data=await res.json()
  if(data.unchanged||data.rev<cursor220)return
  cursor220=data.rev
  const state=data.state
  rollBadge220.hidden=!state.road||state.cancelled||state.settled||!!window.top.openStation220
  rollBadge220.textContent=(data.canRoll?'Roll requested · ':'Rolling Station · ')+state.skill
  if(state.settled)refreshDesk()
 }catch{}
}
setInterval(checkRolls220,3200)

window.addEventListener('meridian-clock',refreshDesk)

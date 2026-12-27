const $=q=>document.querySelector(q),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const button=(id,text,c='')=>'<button data-id="'+id+'" class="'+c+'">'+text+'</button>'
const views=['gm','player','spectator','results'],labels=['GM request','Player','Spectator','Results']
const skills={STR:['Close Combat','Heavy Weapons','Stamina'],AGL:['Driving','Ranged Combat','Mobility'],INT:['Recon','Survival','Tech'],EMP:['Command','Medical Aid','Persuasion']}
const grades={A:12,B:10,C:8,D:6},score=n=>n>=10?2:n>=6?1:0
const crew=[{}, {call:'Orrek',role:'Convoy driver',photo:'/personnel/orrek.webp',STR:'B',AGL:'B',INT:'C',EMP:'D',Driving:'A',Recon:'D',Tech:'C',CUF:'C',morale:'C'},{call:'Irina',role:'Field medic',photo:'/personnel/irina.webp',STR:'C',AGL:'C',INT:'B',EMP:'A','Medical Aid':'A',Persuasion:'B',Recon:'C',Driving:'D',CUF:'C',morale:'C'}]
let s={serial:1,title:'Repair the Mastodon',skill:'Tech',mod:0,help:0,allow:true,party:[0],index:0,history:[],target:1,mode:'Individual',roll:null}
let ready=false,view='',audio,sound=true,anim=0,drag=null,draft,display,clock=0
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const live=new URLSearchParams(location.search).has("live")
const channel=live?{}:new BroadcastChannel('meridian-rolling-station-218')
function sync(){clock=Math.max(Date.now(),clock+1);channel.postMessage({s,clock})}
channel.onmessage=e=>{
 if(e.data.ask){if(clock)channel.postMessage({s,clock});return}
 if(e.data.clock<=clock)return
 const changed=e.data.s.roll?.at!==s.roll?.at
 s=e.data.s;clock=e.data.clock
 if(ready&&view!=='gm'){draw();if(changed&&s.roll&&view==='spectator'&&Date.now()-s.roll.at<1900)animate(s.roll,true)}
}
const person=()=>crew[s.party[s.index]]
function pool(p,o=s){
 const a=Object.keys(skills).find(k=>skills[k].includes(o.skill))||o.skill
 const dice=[grades[p[a]],grades[p[o.skill]]].filter(Boolean)
 if(a===o.skill)dice.splice(1)
 if(a==='CUF'){if(o.help&&grades[p.morale])dice.push(grades[p.morale]);return dice}
 let n=o.mod+o.help
 for(let i=0;i<Math.abs(n);i++){
  if(n>0&&dice.length===1){dice.push(6);continue}
  const k=dice.indexOf((n>0?Math.min:Math.max)(...dice))
  if(n<0&&dice[k]===6){if(dice.length>1)dice.pop();continue}
  dice[k]=Math.min(12,dice[k]+Math.sign(n)*2)
 }
 return dice
}
function charge(){if(sound&&window.AudioContext){audio??=new AudioContext();audio.resume()}}
function hit(freq,duration,level,noise=false){
 if(!audio||!sound)return
 const t=audio.currentTime,g=audio.createGain()
 let v
 if(noise){
  const b=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate)
  const data=b.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  v=audio.createBufferSource();v.buffer=b
 }else{
  v=audio.createOscillator();v.frequency.setValueAtTime(freq,t);v.frequency.exponentialRampToValueAtTime(freq*.65,t+duration)
 }
 g.gain.setValueAtTime(level,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 v.connect(g).connect(audio.destination);v.start();v.stop(t+duration)
}
function clack(n=1){hit(178,.15,.22*n);hit(0,.09,.17*n,true);hit(720,.056,.045*n)}
document.addEventListener("pointerdown",()=>{if(sound)charge()},{once:true})
function mechanical(kind){
 if(!sound||!audio)return
 const start=audio.currentTime
 const pulse=(delay,hz,end,duration,level,pan=0,type='sine')=>{
  const t=start+delay,g=audio.createGain(),v=audio.createOscillator(),st=audio.createStereoPanner()
  v.type=type;v.frequency.setValueAtTime(hz,t);v.frequency.exponentialRampToValueAtTime(end,t+duration)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
  st.pan.value=pan;v.connect(g).connect(st).connect(audio.destination);v.start(t);v.stop(t+duration)
 }
 if(kind==='throw'||kind==='push'){
  pulse(0,kind==='push'?180:130,39,.42,.29)
  for(let i=0;i<6;i++)pulse(.018+i*.036,1430-i*105,330,.055,.058,.4,'triangle')
  pulse(.19,350,47,.28,.16,.2,'triangle')
  for(const [i,t] of [.32,.45,.69,.81,1.08,1.23].entries()){
   const pan=i%2?.48:-.48
   pulse(t,i%2?480:370,86,.1,.12,pan,'triangle')
   pulse(t,1470+i*115,1000,.07,.038,pan)
  }
 }else{
  const tones=kind==='win'?[587,880,1174]:kind==='request'?[660,880]:[158,106]
  tones.forEach((n,i)=>{pulse(i*.088,n,n*.996,.6,.095);pulse(i*.088,n*2.71,n*2.68,.21,.024)})
 }
}
function meter(){
 const point=(d,r)=>[270+Math.sin(d*Math.PI/180)*r,222-Math.cos(d*Math.PI/180)*r].join(' ')
 const arc=(r,a,b)=>'M'+point(a,r)+' A'+r+' '+r+' 0 0 1 '+point(b,r)
 const shell='M17 248V222 A253 213 0 0 1 523 222V248Z'
 let svg='<defs><linearGradient id="rim" x2=".9" y2=".5">'+['3d2816','d7b778','846138','f8da91','654124','392718','c29b5b'].map((c,i)=>'<stop offset="'+i/6+'" stop-color="#'+c+'"/>').join('')+'</linearGradient><radialGradient id="glass"><stop stop-color="#383e2d"/><stop offset="1" stop-color="#0a100c"/></radialGradient></defs>'
 svg+='<path d="'+shell+'" fill="url(#rim)" stroke="#140e09" stroke-width="6"/><path d="'+shell+'" transform="translate(17 13) scale(.937 .91)" fill="url(#glass)" stroke="#372715" stroke-width="6"/>'
 for(let i=0;i<5;i++){
  const d=i*38-76,color=['#c56143','#8aaa70','#a5c989','#d0a15b','#ffcf6f'][i]
  svg+='<path d="'+arc(181,Math.max(-84,d-18),Math.min(84,d+18))+'" stroke="'+color+'" stroke-width="8" fill="none"/>'
  const [x,y]=point(d,135).split(' ')
  svg+='<text x="'+x+'" y="'+(+y+11)+'" font-family="OrsaGrid" font-size="32" fill="'+color+'" text-anchor="middle">'+i+'</text>'
 }
 for(let i=0;i<=40;i++){
  let d=i*3.8-76
  svg+='<path d="M'+point(d,172)+'L'+point(d,i%5?166:156)+'" stroke="#e7d4ae" stroke-width="'+(i%5?1.5:3)+'"/>'
 }
 svg+='<g text-anchor="middle" font-family="OrsaGrid" font-size="14" fill="#c7bda1"><text x="270" y="153">SUCCESSES</text><text x="270" y="176" font-size="10" fill="#958e72">BM  /  IV</text></g>'
 for(const x of [45,495])svg+='<circle cx="'+x+'" cy="215" r="7" fill="url(#rim)"/><path d="M'+(x-5)+' 219l10 -8" stroke="black" stroke-width="2"/>'
 svg+='<g id="needle"><path d="M269 49L264 222H276L271 49Z" fill="#ec653d" stroke="#883a20"/><path d="M270 56V204" stroke="#ffb778" stroke-width="2"/></g><circle cx="270" cy="222" r="19" fill="url(#rim)" stroke="#18130b" stroke-width="3"/><circle cx="270" cy="222" r="9" fill="#26271b"/>'
 $('#dial').innerHTML=svg
 $('.screws').innerHTML=['left:0','right:0','left:0;bottom:0','right:0;bottom:0'].map(x=>'<i style="'+x+'"></i>').join('')
}
function setView(v){if(location.hash==='#'+v)draw();else location.hash=v}
function draw(){
 if(!ready)return
 cancelAnimationFrame(anim);anim=0;drag=null
 if(!live)view=views.includes(location.hash.slice(1))?location.hash.slice(1):'player'
 if(!live)$('nav').innerHTML=views.map((v,i)=>button(v,labels[i],v===view?'chosen':'')).join('')
 $('#serial').textContent='№ '+String(s.serial).padStart(3,'0')
 const watch=view==='spectator',station=watch||view==='player'
 $('#station').hidden=!station;$('#panel').hidden=station
 $('#station').classList.toggle('watch',watch)
 $('#tip').textContent=live?'Campaign station · Server rolls':'Sample crew · No campaign changes'
 if(live)liveNav()
 if(view==='gm')return setup()
 if(view==='results')return results()
 if(view==='archive')return archive()
 const p=person()
 $('#label').textContent=watch?'OBSERVING':'ON TEST'
 $('#portrait').src=p.photo
 $('figcaption').textContent=p.call
 $('#spec').innerHTML='<small>'+esc(p.role)+'</small>'+[['Operator',p.call],['Test',s.skill],['Base dice',pool(p,{...s,mod:0,help:0}).map(n=>'D'+n).join(' + ')],['Modifier',s.mod>0?'+'+s.mod:s.mod],['Support','+'+s.help]].map(([k,v])=>'<div>'+k+'<b>'+esc(v)+'</b></div>').join('')
 if(p.equipment)$('#spec').innerHTML+='<div>'+esc(p.equipment.name)+' <b>REL '+p.equipment.rel+'</b></div>'
 $('#queue').innerHTML='<h3>ROLL ORDER</h3>'+s.party.map((id,i)=>'<div class="list"><img alt="" src="'+crew[id].photo+'">'+esc(crew[id].call)+(s.road?' · '+esc(s.road.checks[i].job):'')+'<b>'+(s.history[i]?s.history[i].total+' / 4':i===s.index?'ACTIVE':'WAIT')+'</b></div>').join('')
 $('#order').innerHTML='<small>'+esc(s.skill)+' &nbsp; / &nbsp; '+(s.index+1)+' OF '+s.party.length+'</small>'+esc(s.title)
 $('#right h3').textContent=watch?'COUNTER':'HAND CONTROL'
 $('.grip').hidden=watch
 $('#tele')?.remove()
 if(watch)$('.grip').insertAdjacentHTML('afterend','<section id="tele"></section>')
 $('#tip').textContent=watch?'Watching '+p.call+(live?' · Shared throw':' · Open Player in another tab for a shared local throw'):'Pull the red handle down or press Space to throw'
 const dice=pool(p)
 $('#tray').innerHTML=dice.map((n,i)=>'<div class="die"><canvas width="240" height="240" aria-label="D'+n+'"></canvas><span></span></div>').join('')
 rest(s.roll)
}
function paint(i,n,v,t){
 const el=document.querySelectorAll('canvas')[i]
 tray.paint(el,n,v,t,i)
 return el
}
function rest(r){
 const dice=pool(person()),done=s.history.length>s.index
 dice.forEach((n,i)=>{
  const v=r?.values[i],el=paint(i,n,v||Math.min(6+i,n),1)
  el.style.transform='';el.style.opacity=v?1:.68;el.parentElement.className='die '+(!v?'':v===1?'risk':score(v)?'hit':'miss')
  el.nextSibling.textContent='D'+n+(v?' · '+v+(v===1?' !':score(v)?'  +' +score(v):''):' · READY')
 })
 $('#needle').style.transform='rotate('+(-76+38*(r?.total||0))+'deg)'
 const cost=r?.values.filter(v=>v===1).length||0
 const attr=Object.keys(skills).find(k=>skills[k].includes(s.skill))||s.skill
 const risk=person().equipment?esc(person().equipment.name)+' reliability':['STR','AGL'].includes(attr)?'damage':'stress'
 const status=r?(r.total?'SUCCESS × '+r.total:'FAILURE'):'AWAITING ROLL'
 $('#result').className=r?(r.total?'good':'bad'):''
 $('#result').innerHTML=status+'<small>'+(done?'Result logged':r?.pushed?'Pushed · '+cost+' '+risk:r?(cost&&s.allow&&s.skill!=='CUF'&&r.values.some(v=>v>1&&v<6)&&!(s.mode==='Opposed'&&s.index===1)?cost+' locked 1 · '+risk+' if pushed':'Test resolved'):esc(person().call)+' · '+dice.map(n=>'D'+n).join(' + '))+'</small>'
 $('#handle').disabled=!!r;$('#handle').style.top=r?'88%':'12%'
 if(view==='spectator'){
  $('#tele').innerHTML='<small>SUCCESSES</small><div>'+(r?'0'+r.total:'––')+'</div>'+dice.map((n,i)=>'<em>D'+n+' &nbsp; '+(r?r.values[i]+' → '+score(r.values[i]):'—')+'</em>').join('')+'<small>'+(!r?'Waiting':done?'Confirmed':r.pushed?'Pushed':'Decision pending')+'</small>'
  $('#buttons').innerHTML=r?button('replay','Replay','chosen')+button('results','Results'):live?'<small>Waiting for operator</small>':button('demo','Watch sample','chosen')
  return
 }
 const push=r&&s.allow&&!r.pushed&&s.skill!=='CUF'&&!(s.mode==='Opposed'&&s.index===1)&&r.values.some(x=>x>1&&x<6)
 $('#buttons').innerHTML=done?button('results','View results','chosen')+button('again','New test'):r?(push?button('push','Push roll','push'):'')+button('accept','Accept','chosen')+button('replay','Replay'):button('roll','Pull lever','chosen')+'<small>SPACE · ROLL</small>'
}
function roll(push=false){
 if(anim||!!s.roll!==push||s.history.length>s.index)return
 charge()
 if(live)return submitLive(push?'push':'roll')
 const dice=pool(person()),old=s.roll?.values
 const values=dice.map((n,i)=>push&&(old[i]===1||old[i]>=6)?old[i]:1+Math.floor(Math.random()*n))
 s.roll={values,total:values.reduce((a,v)=>a+score(v),0),at:Date.now(),pushed:push,old}
 sync();animate(s.roll)
}
function animate(r,remote=false,demo=false){
 if(anim)return
 const start=performance.now()-(remote?Math.min(400,Date.now()-r.at):0)
 const dice=pool(person()),duration=motion.matches?140:1720
 const locks=dice.map((_,i)=>r.old&&(r.old[i]===1||r.old[i]>=6))
 $('#handle').disabled=true;$('#handle').style.top='88%'
 document.querySelectorAll('.die').forEach((el,i)=>{if(!locks[i])el.className='die'})
 $('#result').classList.remove('flash')
 $('#buttons').innerHTML='<small>IN MOTION</small>'
 $('#result').className='';$('#result').textContent=r.pushed?'PUSHING…':'ROLLING…'
 $('#needle').style.transform='rotate(-76deg)'
 if($('#tele'))$('#tele').innerHTML='<small>COUNTING</small><div>––</div>'
 let prev=0;clack();mechanical(r.pushed?'push':'throw')
 function frame(now){
  const t=Math.min(1,Math.max(0,(now-start)/duration))
  dice.forEach((n,i)=>{
   if(locks[i])return
   const u=Math.max(0,Math.min(1,(t-i*.08)/.71))
   const el=paint(i,n,r.values[i],u)
   const b=Math.abs(Math.sin(u*3*Math.PI))*(1-u)
   el.style.opacity=1
   el.style.transform=motion.matches?'':'translate('+((i?1:-1)*Math.sin(u*6.28)*36*(1-u))+'%,'+(-65*(1-u)**4+12*Math.sin(u*3*Math.PI))+'%) scale('+(1+b*.27)+')'
   el.nextSibling.textContent='D'+n+(u===1?' · '+r.values[i]:'')
  })
  for(const k of [.21,.3,.47,.55,.69,.78])if(prev<k&&t>=k)clack(1-k*.78)
  if(!motion.matches&&t<.79){
   const needle=$('#needle')
   needle.style.transition='none'
   needle.style.transform='rotate('+(-76+Math.max(0,48*Math.sin(t*3.95)+5*Math.sin(t*55)))+'deg)'
  }
  if(prev<.79&&t>=.79)$('#needle').style.transition=''
  if(prev<.79&&t>=.79)$('#needle').style.transform='rotate('+(-76+38*r.total)+'deg)'
  prev=t
  if(t<1){anim=requestAnimationFrame(frame);return}
  anim=0
  mechanical(r.total?'win':'loss')
  rest(r)
  if(!motion.matches){
   $('#result').classList.add('flash')
   $('#tele div')?.animate([{transform:'rotateX(75deg)'},{transform:'rotateX(0deg)'}],{duration:230})
  }
  if(demo){$('#buttons').innerHTML=button('demo','Watch sample')+button('back','Return');$('#result small').textContent='Sample throw · No impact on the request'}
 }
 anim=requestAnimationFrame(frame)
}
const opt=(l,v)=>l.map(k=>'<option '+(k===v?'selected':'')+'>'+k+'</option>').join('')
function equipment220(){
 const box=$('#equipment')
 const prior=Object.fromEntries([...box.querySelectorAll('select')].map(el=>[el.dataset.member,el.value]))
 const motor=draft.skill==='Driving'
 const physical=['STR','AGL',...skills.STR,...skills.AGL].includes(draft.skill)
 box.innerHTML=physical&&draft.allow?draft.party.map(i=>{
  const p=crew[i],list=p.options.filter(a=>motor?!a.key.startsWith('arm:'):a.key.startsWith('arm:'))
  if(!list.length)return ''
  return '<label>'+esc(p.call)+' · Push cost<select data-member="'+i+'"><option value="">Character damage</option>'+list.map(a=>'<option value="'+esc(a.key)+'" '+(prior[i]===a.key?'selected ':'')+(a.rel<=0?'disabled':'')+'>'+esc(a.name)+' · REL '+a.rel+'</option>').join('')+'</select></label>'
 }).join(''):''
}
function setup(){
 draft=structuredClone(s)
 $('#panel').innerHTML='<h3>DISPATCH &nbsp; / &nbsp; GAME MASTER</h3><h1>Request a roll</h1><label>Operation<input maxlength="74" id="title" value="'+esc(s.title)+'"></label><div class="grid"><label>Test<select id="skill">'+opt([...Object.values(skills).flat(),...Object.keys(skills),'CUF'],s.skill)+'</select></label><label>Resolution<select id="mode">'+opt(['Individual','Sequential','Assisted','Opposed','Challenge'],s.mode)+'</select></label><label>Difficulty · die steps<select id="mod">'+opt([-4,-3,-2,-1,0,1,2,3,4],s.mod)+'</select></label><label>Helpers · +1 each<select id="help">'+opt([0,1,2,3],s.help)+'</select></label><label>Push<select id="allow">'+opt(['Allow','Disable'],s.allow?'Allow':'Disable')+'</select></label><label>Challenge goal<select id="target">'+opt([1,2,3,4,5,6,7,8,9,10],s.target)+'</select></label></div><h3>PERSONNEL &nbsp; / &nbsp; SELECT IN ROLL ORDER</h3>'+(live?button('refreshCrew','Refresh crew'):'')+'<div class="grid" id="cards"></div><div class="row"><small id="hint"></small>'+button('send','Send request','chosen')+'</div>'
 if(live){
  $('#help').parentElement.insertAdjacentHTML('afterend','<label id="allyLabel">Friendly fighter in sight<select id="ally"><option>No</option><option>Yes</option></select></label>')
  $('#cards').insertAdjacentHTML('afterend','<div class="grid" id="equipment"></div><small>Each final 1 on a push costs one point of the selected equipment’s reliability, or personal damage or stress if no equipment is selected.</small>')
 }
 $('#panel').onchange=cards
 cards()
}
function cards(){
 const cu=$('#skill').value==='CUF',mode=$('#mode').value
 if(live)$('#allyLabel').hidden=!cu
 $('#allow').disabled=$('#mod').disabled=cu
 $('#target').disabled=mode!=='Challenge'
 $('#help').disabled=cu||mode!=='Assisted'
 Object.assign(draft,{skill:$('#skill').value,mode,mod:cu?0:+$('#mod').value,allow:!cu&&$('#allow').value==='Allow',help:$('#help').disabled?0:+$('#help').value,target:+$('#target').value})
 if(live&&cu)draft.help=$('#ally').value==='Yes'?1:0
 if(['Individual','Assisted'].includes(mode))draft.party=draft.party.slice(0,1)
 if(mode==='Opposed')draft.party=draft.party.slice(0,2)
 $('#cards').innerHTML=crew.map((p,i)=>{
  const j=draft.party.indexOf(i)
  return button('pick'+i,'<img src="'+p.photo+'" alt=""><div>'+(j<0?'':(j+1)+' · ')+esc(p.name||p.call)+(p.name&&p.call!==p.name?'<small>'+esc(p.call)+'</small>':'')+'<small>'+pool(p,draft).map(n=>'D'+n).join(' + ')+'</small></div>','card '+(j>=0?'chosen':''))
 }).join('')
 if(live)equipment220()
 $('#hint').textContent=cu?(draft.help?'CUF · Morale when rated':'CUF only · No friendly fighter in sight'):mode==='Opposed'?'Active first · Defender wins ties':mode==='Assisted'?'Select the lead roller':draft.party.length+' selected'
 $('[data-id=send]').disabled=!draft.party.length||(mode==='Opposed'&&draft.party.length!==2)
}
function results(){
 const sum=s.history.reduce((n,r)=>n+r.total,0),done=s.history.length===s.party.length
 let heading=sum+' successes · '+s.history.length+' / '+s.party.length+' complete'
 if(s.mode==='Opposed'&&done)heading=crew[s.party[s.history[0].total>s.history[1].total?0:1]].call+' wins'
 if(s.mode==='Challenge')heading=sum+' / '+s.target+' successes'+(sum>=s.target?' · Passed':done?' · Failed':'')
 if(s.road)heading=s.settled?'Shift recorded · '+(s.event||'The Long Road'):'Shift pending · GM can retry settlement or cancel.'
 $('#panel').innerHTML='<h3>AFTER ACTION &nbsp; / &nbsp; '+esc(s.skill)+'</h3><h1>'+esc(s.title)+'</h1><p>'+esc(heading)+'</p><progress value="'+(s.mode==='Challenge'?sum:s.history.length)+'" max="'+(s.mode==='Challenge'?s.target:s.party.length)+'"></progress>'+s.party.map((id,i)=>{
 const p=crew[id],r=s.history[i]
 return '<div class="list"><img alt="" src="'+p.photo+'">'+esc(p.call)+(s.road?' · '+esc(s.road.checks[i].job):'')+'<b>'+(r?r.values.join(' + ')+(r.pushed?' · PUSHED · '+r.cost+' '+esc(r.field)+(r.rel!=null?' · REL '+r.rel:''):'')+' &nbsp; / &nbsp; '+r.total+' SUCCESS':i===s.index?'PENDING':'QUEUED')+'</b></div>'
 }).join('')+'<div class="row">'+(live?(isGM?(s.road&&!s.settled?button('settle','Retry settlement','chosen'):button('new','New request','chosen')):'')+button('archive','Roll history'):button('gm','Configure')+button(done?'again':'player',done?'Repeat test':'Return to roller','chosen'))+'</div>'
}
function reset(o){
 s={...o,index:0,history:[],serial:s.serial+1,roll:null}
 sync();setView('player')
}
document.onclick=e=>{
 const id=e.target.closest('button')?.dataset.id
 if(!id)return
 charge()
 if(live&&liveClick(id))return
 if(views.includes(id)){setView(id);return}
 if(id.startsWith('pick')){
 const i=+id.slice(4)
 if(['Individual','Assisted'].includes(draft.mode))draft.party=[i]
 else if(draft.party.includes(i))draft.party=draft.party.filter(j=>j!==i)
 else{if(draft.mode==='Opposed'&&draft.party.length===2)draft.party.pop();draft.party.push(i)}
 cards();return
 }
 if(id==='send'){cards();draft.title=$('#title').value.trim()||draft.skill;reset(draft);clack();return}
 if(id==='again')reset(s)
 if(id==='roll')roll()
 if(id==='push')roll(true)
 if(id==='replay')animate(s.roll)
 if(id==='back')draw()
 if(id==='demo'){
 const values=pool(person()).map((n,i)=>i?4:Math.min(n,10))
 animate({values,total:score(values[0])},false,true)
 }
 if(id==='accept'&&s.roll&&s.history.length===s.index){
 s.history.push(s.roll);clack(.55)
 if(s.history.length<s.party.length){s.index++;s.roll=null;sync();draw()}
 else{sync();setView('results')}
 }
}
$('#sound').onclick=()=>{sound=!sound;$('#sound').textContent=sound?'Sound on':'Sound off';charge();clack(.5)}
const lever=$('#handle')
lever.onpointerdown=e=>{
 if(lever.disabled||e.button!==0)return
 charge();lever.setPointerCapture(e.pointerId);drag={y:e.clientY,d:0};clack(.38)
}
lever.onpointermove=e=>{
 if(!drag)return
 drag.d=Math.min(1,Math.max(0,(e.clientY-drag.y)/($('.grip').clientHeight*.76)))
 lever.style.top=12+drag.d*76+'%'
}
lever.onpointerup=()=>{
 if(!drag)return
 const d=drag.d;drag=null
 if(d>.64||d<.035)roll()
 else{lever.style.top='12%';clack(.45)}
}
lever.onpointercancel=()=>{drag=null;lever.style.top='12%'}
lever.onclick=e=>{if(!e.detail)roll()}
document.onkeydown=e=>{
 if(view==='player'&&e.code==='Space'&&!e.repeat&&!s.roll&&!anim){e.preventDefault();roll()}
}
if(!live)window.onhashchange=draw
meter()
if(!live)channel.postMessage({ask:true})
if(!live)fetch('/natasha216.json').then(r=>r.json()).then(p=>{crew[0]=p;ready=true;draw()})

let revision=-1,isGM=false,mine=false,pending=false,busy=false,latest,roster=[],polling=false
function notice(message){
 let el=$('#notice')
 if(!el){el=document.createElement('div');el.id='notice';el.role='alert';document.body.append(el)}
 el.textContent=message
 clearTimeout(el.timer);el.timer=setTimeout(()=>el.remove(),5200)
}
function liveNav(){
 $('nav').innerHTML=(pending?button('turn',mine?'Your roll':'Watch',view!=='archive'?'chosen':''):isGM?button('new','Request',view==='gm'?'chosen':''):'')+
  button('archive','History',view==='archive'?'chosen':'')+(isGM&&(pending||latest.road&&!latest.settled&&!latest.cancelled)?button('cancel','Cancel request','push'):'')+button('exit','Close ×')
}
function archive(){
 $('#panel').innerHTML='<h3>ROLL HISTORY · LAST 40</h3>'+(latest.log.length?latest.log.map(r=>'<div class="log"><b>#'+r.serial+' · '+esc(r.title)+' · '+esc(r.call)+'</b>'+esc(r.skill)+' · '+(r.old?r.old.join(' / ')+' → ':'')+r.values.join(' / ')+' · '+r.total+' successes'+(r.pushed?' · PUSHED · '+r.cost+' '+esc(r.field)+(r.rel!=null?' · REL '+r.rel:''):'')+'</div>').join(''):'<p>Waiting for a GM request.</p>')
}
function assignment(p){
 return {...p,photo:'/api/sheets/'+encodeURIComponent(p.file)+'?portrait=1'}
}
function applyLive(data,action){
 if(data.unchanged||data.rev<revision)return
 if(data.people)roster=data.people.map(assignment)
 const keepLog=view==='archive'&&action==='watch'&&latest?.serial===data.state.serial
 const prev=latest
 const changed=data.rev!==revision
 revision=data.rev;latest=data.state;isGM=data.gm;mine=data.canRoll
 pending=!!latest.members&&!latest.cancelled&&latest.index<latest.party.length
 if(!changed&&action==='watch')return
 ready=true
 if(((action==='new'||action==='open'&&isGM&&!pending)&&!(latest.road&&!latest.settled&&!latest.cancelled))||(!latest.members||latest.cancelled)&&isGM){
  crew.splice(0,crew.length,...roster)
  s={title:'',skill:'Driving',party:crew.length?[0]:[],allow:true,help:0,mode:'Individual',mod:0,target:3,serial:latest.serial+1}
  view='gm'
 }else if(!latest.members||latest.cancelled){
  view='archive'
 }else{
  s=structuredClone(latest)
  crew.splice(0,crew.length,...latest.members.map(assignment))
  view=pending?(mine?'player':'spectator'):'results'
 }
 if(keepLog)view='archive'
 draw()
 if(changed&&latest.settled&&latest.road)localStorage.setItem('road.changed',String(Date.now()))
 if(pending&&changed&&prev?.serial!==latest.serial)mechanical('request')
 if(!keepLog&&pending&&s.roll&&s.roll.at!==prev?.roll?.at)animate(s.roll)
 if(view==='gm'&&!crew.length)$('#hint').textContent='Link a character through Actors first.'
}
async function apiLive(action,fields={}){
 const res=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'station219',action,rev:revision,...fields}),signal:AbortSignal.timeout(10000)})
 const data=await res.json()
 if(!res.ok)throw Error(data.error||'Could not sync the station')
 return data
}
async function submitLive(action,fields={}){
 if(busy)return
 busy=true
 try{
  const data=await apiLive(action==='new'||action==='refreshCrew'?'open':action,fields)
  if(action==='refreshCrew'&&data.gm&&data.people&&view==='gm'&&data.rev===revision){
   const selected=draft.party.map(i=>crew[i].file)
   const gear=new Map([...$('#equipment').querySelectorAll('select')].map(el=>[crew[+el.dataset.member].file,el.value]))
   roster=data.people.map(assignment)
   crew.splice(0,crew.length,...roster)
   draft.party=selected.map(file=>crew.findIndex(p=>p.file===file)).filter(i=>i>=0)
   $('#equipment').replaceChildren()
   cards()
   for(const el of $('#equipment').querySelectorAll('select')){
    const value=gear.get(crew[+el.dataset.member].file)
    if(value&&[...el.options].some(o=>o.value===value&&!o.disabled))el.value=value
   }
   notice(crew.length+' personnel loaded')
   return
  }
  applyLive(data,action==='new'&&data.state.members&&!data.state.cancelled&&data.state.index<data.state.party.length?'open':action)
 }catch(err){notice(err.message);if(ready)draw()}
 finally{busy=false}
}
function liveClick(id){
 if(id==='exit'){window.frameElement?.closest('dialog')?.close();return true}
 if(id==='archive'){view='archive';draw();return true}
 if(id==='turn'){view=mine?'player':'spectator';draw();return true}
 if(id==='cancel'){submitLive('cancel');return true}
 if(id==='settle'){submitLive('settle');return true}
 if(id==='refreshCrew'){submitLive('refreshCrew');return true}
 if(id==='new'){submitLive('new');return true}
 if(id==='send'){
  cards()
  const {skill,mod,allow,mode,target,help}=draft
  const gear=draft.party.map(i=>$('#equipment select[data-member="'+i+'"]')?.value||'')
  submitLive('start',{gear,skill,mod,allow,mode,target,help,morale:!!help,title:$('#title').value.trim()||skill,files:draft.party.map(i=>crew[i].file)})
  return true
 }
 if(id==='accept'){submitLive('accept');return true}
 if(id==='push'){roll(true);return true}
 return views.includes(id)||['again','demo','back'].includes(id)
}
if(live){
 $('.strip span:last-child').textContent='CAMPAIGN · LIVE'
 $('#station').hidden=true
 $('nav').innerHTML=button('exit','Close ×')
 document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.src.endsWith('scene-silhouette.svg'))e.target.src='/scene-silhouette.svg'},true)
 window.stationRevision=()=>revision
 window.refreshStation=()=>submitLive('open')
 window.refreshStation()
 setInterval(async()=>{
  if(busy||polling||document.hidden||window.frameElement?.closest('dialog')?.open===false)return
  polling=true
  try{
   const data=await apiLive(ready?'watch':'open')
   if(!busy&&!data.unchanged)applyLive(data,'watch')
  }catch{notice('Connection interrupted · retrying')}
  finally{polling=false}
 },1100)
}

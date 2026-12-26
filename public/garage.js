window.openMotorPool=function({world,send,seat}){
 if(document.getElementById('motorPool'))return
 const shell=document.createElement('dialog')
 shell.id='motorPool';shell.setAttribute('aria-label','Port Sava garage')
 document.body.append(shell)
 const root=document.createElement('div')
 shell.append(root)
 const ui=root.attachShadow({mode:'open'}),$=s=>ui.querySelector(s)
 const objects=[
 ['fleet','Fleet inspection',0,15,38,60],
 ['kit','Inventory',45,29,13,19],
 ['tools','Service checklist',58,37,10,23],
 ['plans','Engineering plans',46,63,36,29],
 ['journal','Workshop journal',83,76,16,19],
 ['calendar','Pinup calendar',82,1,15,49],
 ['lamp','Work light',72,40,10,17],
 ['road','The Long Road',0,0,14,15]]
 ui.innerHTML=`<style>
 *{box-sizing:border-box}
 .hub{position:fixed;inset:0;background:#0c0d0b;color:#e8d5ac;display:grid;grid-template-rows:auto 1fr auto;user-select:none;font:16px OrsaGrid,monospace}
 header,footer,.row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
 header,footer{padding:9px 14px;background:#171812;border-block:1px solid #514733}
 header strong{color:#edbd70;letter-spacing:2px;margin-right:auto}footer{justify-content:center}
 small{font:13px/1.5 monospace;color:#c8bb9f}
 button,select{font:inherit;border:1px solid #736143;background:#29291f;color:#f0d9ae;cursor:pointer;padding:8px 12px;text-transform:uppercase}
 button:is(:hover,:focus-visible,[aria-pressed=true]){color:#171711;background:#e4bb77}
 .space{display:grid;place-items:center;container-type:size;overflow:hidden}
 .bay{width:min(100cqw,177.61cqh);aspect-ratio:1920/1081;position:relative;background:url(/motorpool.webp) center/100% 100%}
 .bay{container-type:inline-size}
 .bay:after{content:'';position:absolute;pointer-events:none;left:82.53%;top:5.87%;width:12.12%;height:31.53%;
  transform-origin:0 0;transform:perspective(104cqw) rotateY(-45deg) scaleX(1.4142) skewY(-7.65deg);
  background:linear-gradient(100deg,#daa45344,#ffba5020),var(--poster) center/100% 100%;
  background-blend-mode:multiply;filter:sepia(.19) brightness(.87);box-shadow:inset 0 0 6px #432711aa}
 .bay:before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 76% 77%,#080e18c9,transparent 43%);opacity:0;transition:opacity .25s}
 .bay.dim:before{opacity:1}
 .spot{z-index:1;position:absolute;padding:0;border:0}
 .spot,.spot:is(:hover,:focus-visible,[aria-pressed=true]){background:transparent}
 .spot span{position:absolute;left:50%;top:50%;translate:-50% -50%;color:#ffe2a5;background:#10120ef5;border:1px solid #deac62;padding:7px;font-size:clamp(10px,1.18cqw,17px);white-space:nowrap;opacity:0;pointer-events:none}
 .spot:is(:hover,:focus-visible) span,.hints span{opacity:1;z-index:5}
 .spot:is(:hover,:focus-visible){outline:1px dashed #ffe3a877;outline-offset:-4px}
 .spot[data-act=lamp] span{top:15%;left:32%}
 .spot[data-act=tools] span{top:76%}
 .spot[data-act=journal] span{left:34%}
 .spot[data-act=kit] span{top:25%}
 @media(min-width:850px) and (min-height:521px) and (hover:hover){footer{display:none}}
 @media(max-width:849px),(max-height:520px){.spot span{display:none}}
 .spot[data-act=calendar] span{left:42%}
 .spot[data-act=road] span{left:65%}
 dialog{width:min(660px,94vw);max-height:92dvh;background:#191a14;color:#eddfc2;padding:18px;border:1px solid #d2ac6d;box-shadow:inset 0 0 0 4px #15150f,inset 0 0 0 5px #5a513b;overscroll-behavior:contain}
 dialog::backdrop{background:#060804cb}
 h2,h3{margin:6px 0;color:#edc888;text-transform:uppercase;letter-spacing:1px}
 h2{font-size:20px;margin-right:auto}
 .sheet{padding-top:13px;line-height:1.55}
 article{border-top:1px solid #665439;padding:12px 0}
 textarea{display:block;width:100%;height:24vh;padding:14px;margin-block:12px;background:repeating-linear-gradient(#dfc392 0 26px,#c4a472 26px 27px);font:16px/27px monospace;color:#231d14;resize:vertical;user-select:text}
 label{display:block;padding:7px 0;cursor:pointer}input{accent-color:#d9ad69;width:18px;height:18px;vertical-align:middle}
 .plan{height:19vh;background:url(/motorpool.webp) 80% 96%/210% auto;border:1px solid #706043;margin-bottom:12px}
 .calendar{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center}
 .calendar img{width:100%;display:block;cursor:zoom-in}
 .calendar.zoom{display:block}
 .calendar.zoom img{height:72dvh;object-fit:contain;cursor:zoom-out}
 .calendar.zoom .paper{display:none}
 .calendar .print{background:transparent;border:0;box-shadow:none;padding:0;width:100%}
 .paper{background:#e6c48e;color:#342313;padding:12px}
 .paper strong{display:block;color:#912e19;font-size:20px;margin:8px 0}
 .dates{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font:bold 14px/2.25 monospace}
 .dates b{background:#a33320;color:white;border-radius:50%}
 .dates span:nth-child(7n){color:#a33320}
 .paper button{padding:5px 10px;font:16px monospace}
 @media(max-width:849px),(max-height:520px){[data-act=hints]{display:none}header,footer{padding:5px;gap:4px}button,select{font-size:12px;padding:7px}header small{display:none}header strong{font-size:14px}.hints .spot span{display:none}}
 @media(max-width:580px){.calendar{grid-template-columns:1fr}.calendar img{height:42vh;object-fit:contain}.hub{grid-template-rows:auto 1fr auto}footer{padding-bottom:30px}}
 </style><div class="hub"><header><button data-act="home">← Home</button><strong>GARAGE</strong><small></small><button data-act="hints" aria-pressed="true">H · Labels</button></header>
 <div class="space"><div class="bay hints">${objects.map(([key,title,x,y,w,h])=>'<button class="spot" data-act="'+key+'" aria-label="'+title+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"><span>'+title+'</span></button>').join('')}</div></div>
 <footer>${objects.map(([key,title])=>'<button data-act="'+key+'">'+title+'</button>').join('')}</footer>
 <dialog><div class="row"><h2></h2><button data-act="close">Close ×</button></div><div class="sheet"></div></dialog></div>`
 const pane=$('dialog'),sheet=$('.sheet')
 $('header small').textContent=[world?.date,world?.time,world?.weather].filter(Boolean).join('  /  ')
 let active='',month=0,project='Vehicles',vehicle='Mastodon'
 const date=new Date((world?.date||'')+'T12:00:00Z')
 const valid=Number.isFinite(+date)
 const prefix='bm.garage.'+Array.from(seat||'').reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)+'.'
 function local(key,value){
  try{if(value===undefined)return localStorage.getItem(prefix+key)||''
   localStorage.setItem(prefix+key,value);return true
  }catch{return value===undefined?'':false}
 }
 function page(key){
  active=key
  $('h2').textContent=objects.find(o=>o[0]===key)[1]
  sheet.replaceChildren()
  if(!pane.open)pane.showModal()
  pane.scrollTop=0
 }
 function note(key,placeholder){
  const field=document.createElement('textarea'),status=document.createElement('small')
  field.placeholder=placeholder;field.setAttribute('aria-label',placeholder);field.maxLength=5000
  field.value=local(key)
  status.textContent='Private notes · Saved on this device'
  field.oninput=()=>status.textContent=local(key,field.value)?'Saved on this device':'Unable to save · Copy your notes before closing'
  sheet.append(field,status)
 }
 const prints=['/pier.webp','/zarya.webp?v=3']
 let printIndex=local('poster')==='1'?1:0
 function pinPrint(){
  $('.bay').style.setProperty('--poster','url("'+prints[printIndex]+'")')
  const img=$('.print img')
  if(img){
   img.src=prints[printIndex]
   img.alt=printIndex?'Blonde at Port Sava':'Brunette on the pier'
   $('[data-act=print]').textContent='Change print · '+(printIndex+1)+' / 2'
  }
 }
 pinPrint()
 function calendar(){
  page('calendar')
  const d=valid?new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+month,1)):null
  sheet.innerHTML='<div class="calendar"><button class="print" data-act="zoom" aria-label="Toggle enlarged calendar artwork"><img alt=""></button><div class="paper"><strong></strong><div class="dates"></div><div class="row"><button data-act="prev" aria-label="Previous month">‹</button><button data-act="today">Today</button><button data-act="next" aria-label="Next month">›</button></div></div></div>'
  sheet.insertAdjacentHTML('beforeend','<button style="margin-top:10px;width:100%" data-act="print">Change print</button>')
  pinPrint()
  if(!d){$('.paper').textContent='Campaign date unavailable';return}
  $('.paper strong').textContent=d.toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
  const days=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()
  $('.dates').innerHTML=[...'MTWTFSS'].map(l=>'<span>'+l+'</span>').join('')+'<span></span>'.repeat((d.getUTCDay()+6)%7)+Array.from({length:days},(_,i)=>month===0&&date.getUTCDate()===i+1?'<b>'+(i+1)+'</b>':'<span>'+(i+1)+'</span>').join('')
 }
 let rev=0
 async function fleet(){
  page('fleet')
  const turn=++rev
  sheet.textContent='Reading Last Service records…'
  try{
   const r=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+seat,'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'fieldFleet'})})
   const data=await r.json()
   if(turn!==rev||active!=='fleet'||!shell.isConnected)return
   if(!r.ok||!data.cars?.length)throw Error()
   sheet.innerHTML='<small>Last Service · Saved fleet</small>'
   for(const car of data.cars){
    const row=document.createElement('article'),name=car.vehicle===1?'Swift':'Mastodon'
    const title=document.createElement('h3')
    title.textContent=name+(car.vehicle===3?' + tanker':'')
    row.append(title,document.createTextNode((car.disabled199?'Service required':'Roadworthy')+' · Reliability '+car.rel))
    const fuel=document.createElement('p')
    fuel.textContent='Fuel  '+Number(car.fuel).toFixed(1)+' / '+car.tank+' L'
    const check=document.createElement('button')
    check.textContent='Inspect '+name;check.onclick=()=>{vehicle=name;service()}
    row.append(fuel,check);sheet.append(row)
   }
  }catch{
   if(turn!==rev||active!=='fleet')return
   sheet.textContent='Fleet records unavailable. Open Last Service once to initialise the fleet, then retry.'
  }
  const refresh=document.createElement('button')
  refresh.textContent='Refresh';refresh.onclick=fleet;sheet.append(refresh)
 }
 function service(){
  page('tools')
  sheet.innerHTML='<select aria-label="Vehicle"><option>Mastodon</option><option>Swift</option><option>Water tanker</option></select><p>Private inspection checklist · Saved on this device</p>'
  const sel=$('select');sel.value=vehicle;sel.onchange=()=>{vehicle=sel.value;service()}
  const jobs=vehicle==='Water tanker'?['Tow hitch and brake lines','Tyres and hubs','Water seals and tap','Pipes and filter','Ladder and roof hatch']:['Tyres and brakes','Engine and cooling','Fuel lines and tank','Battery and lamps','Cargo restraints']
  const key='checks.'+vehicle
  const hint=document.createElement('small')
  for(const job of jobs){
   const label=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.checked=local(key+job)==='1'
   box.onchange=()=>{if(!local(key+job,box.checked?'1':'0'))hint.textContent='Storage unavailable'}
   label.append(box,' '+job);sheet.append(label)
  }
  const reset=document.createElement('button')
  reset.textContent='New inspection'
  reset.onclick=()=>{for(const job of jobs)local(key+job,'');service()}
  sheet.append(reset,hint)
 }
 function plans(){
  page('plans')
  sheet.innerHTML='<div class="plan"></div><div class="row"></div>'
  for(const name of ['Vehicles','Weapons','Tools']){
   const tab=document.createElement('button');tab.textContent=name;tab.setAttribute('aria-pressed',String(name===project))
   tab.onclick=()=>{project=name;plans()};sheet.firstElementChild.nextElementSibling.append(tab)
  }
  sheet.insertAdjacentHTML('beforeend','<p>Design notes only · No parts consumed or equipment changed.</p>')
  note('plan.'+project,project+' — design, parts and measurements')
 }
 function labels(){
  clearTimeout(intro)
  const on=$('.bay').classList.toggle('hints')
  $('[data-act=hints]').setAttribute('aria-pressed',String(on))
 }
 ui.addEventListener('click',e=>{
  const key=e.target.closest('button')?.dataset.act
  if(!key)return
  switch(key){
   case 'close':pane.close();break
   case 'home':shell.close();break
   case 'plans':plans();break
   case 'tools':service();break
   case 'fleet':fleet();break
   case 'journal':page(key);note('journal','Workshop notes and parts to find');break
   case 'print':printIndex=1-printIndex;local('poster',String(printIndex));pinPrint();break
   case 'zoom':$('.calendar').classList.toggle('zoom');break
   case 'prev':month--;calendar();break
   case 'next':month++;calendar();break
   case 'calendar':case 'today':month=0;calendar();break
   case 'lamp':{
    const dim=$('.bay').classList.toggle('dim')
    ui.querySelectorAll('[data-act=lamp]').forEach(b=>b.setAttribute('aria-pressed',String(!dim)))
    break
   }
   case 'hints':labels();break
   case 'kit':case 'road':shell.close();send(key);break
  }
 })
 ui.addEventListener('keydown',e=>{
  if(!pane.open&&!e.repeat&&e.key.toLowerCase()==='h'){e.preventDefault();labels()}
 })
 shell.onclose=()=>shell.remove()
 shell.showModal()
 const intro=setTimeout(()=>{if($('.bay').classList.contains('hints'))labels()},4000)
 shell.addEventListener('close',()=>clearTimeout(intro))

}
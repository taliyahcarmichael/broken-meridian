window.openMotorPool=function({world,send,seat,conditions=()=>world}){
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
 ['strip','Bench light',47,19,16,10],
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
 .drawing,canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 canvas{z-index:1}.spot{z-index:2;position:absolute;padding:0;border:0}
 .spot,.spot:is(:hover,:focus-visible,[aria-pressed=true]){background:transparent}
 .spot span{position:absolute;left:50%;top:50%;translate:-50% -50%;color:#ffe2a5;background:#10120ef5;border:1px solid #deac62;padding:7px;font-size:clamp(10px,1.18cqw,17px);white-space:nowrap;opacity:0;pointer-events:none}
 .spot:is(:hover,:focus-visible) span,.hints span{opacity:1;z-index:5}
 .spot{outline:none}
 .spot:focus-visible span{display:block!important;background:#e4bb77;color:#171711}
 .spot[data-act=lamp] span{top:15%;left:32%}
 .spot[data-act=tools] span{top:76%}
 .spot[data-act=journal] span{left:34%}
 .spot[data-act=kit] span{top:25%}
 @media(min-width:850px) and (min-height:521px) and (hover:hover){footer{display:none}}
 @media(max-width:849px),(max-height:520px){.spot span{display:none}}
 .spot[data-act=calendar] span{left:42%}
 .spot[data-act=road] span{left:65%}
 dialog{width:min(660px,94vw);max-height:92dvh;background:#191a14;color:#eddfc2;padding:18px;border:1px solid #d2ac6d;box-shadow:inset 0 0 0 4px #15150f,inset 0 0 0 5px #5a513b;overscroll-behavior:contain}
 dialog.drafting{width:100vw;height:100dvh;max-width:none;max-height:none;padding:0;border:0}
 .drafting>.row{display:none}
 .drafting .sheet,.drafting iframe{display:block;padding:0;width:100%;height:100%;border:0}
 dialog::backdrop{background:#060804cb}
 h2,h3{margin:6px 0;color:#edc888;text-transform:uppercase;letter-spacing:1px}
 h2{font-size:20px;margin-right:auto}
 .sheet{padding-top:13px;line-height:1.55}
 article{border-top:1px solid #665439;padding:12px 0}
 textarea{display:block;width:100%;height:24vh;padding:14px;margin-block:12px;background:repeating-linear-gradient(#dfc392 0 26px,#c4a472 26px 27px);font:16px/27px monospace;color:#231d14;resize:vertical;user-select:text}
 label{display:block;padding:7px 0;cursor:pointer}input{accent-color:#d9ad69;width:18px;height:18px;vertical-align:middle}
 .plan{height:19vh;position:relative;background-color:#204b48;background-image:linear-gradient(#b1e6c221 1px,transparent 1px),linear-gradient(90deg,#b1e6c221 1px,transparent 1px);background-size:18px 18px;border:1px solid #b7cda8;outline:1px solid #bacab29e;outline-offset:-9px;margin-bottom:12px}
 .plan:after{content:"NEW DESIGN";position:absolute;right:8px;bottom:8px;padding:6px 14px;color:#d4e6bd;border:1px solid #bacab29e;letter-spacing:2px;font:12px monospace}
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
 <div class="space"><div class="bay hints"><svg class="drawing" viewBox="0 0 1300 732" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="cyan" x2="95%" y2="38%"><stop stop-color="#1b403e"/><stop offset=".6" stop-color="#32615b"/><stop offset="1" stop-color="#708273"/></linearGradient>
 <pattern id="grid" width="20" height="14" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .085 -.64 .94 0 0)"><path d="M20 0H0V14" fill="none" stroke="#dce7bc" stroke-opacity=".32"/></pattern>
 <path id="leaf" fill-rule="evenodd" d="M727 477L1048 502L1035 567L929 635L955 650L998 624L992 652L644 612Z M856 638L920 593L935 588L938 593L895 652L889 652L916 609Z"/>
 </defs>
 <use href="#leaf" fill="url(#cyan)"/><use href="#leaf" fill="url(#grid)"/>
 <path d="M744 486L1036 510L1026 566 M671 606L850 626M685 607L706 577L808 588L789 620M696 591L797 602M751 583L730 613" stroke="#c7d3a8" fill="none" opacity=".68"/>
 </svg><canvas width="1040" height="586" aria-hidden="true"></canvas>${objects.map(([key,title,x,y,w,h])=>'<button class="spot" data-act="'+key+'" aria-label="'+title+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"><span>'+title+'</span></button>').join('')}</div></div>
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
  cancelAnimationFrame(running)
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
 function notes(){
  page('plans')
  sheet.innerHTML='<div class="plan"></div><div class="row"></div>'
  for(const name of ['Vehicles','Weapons','Tools']){
   const tab=document.createElement('button');tab.textContent=name;tab.setAttribute('aria-pressed',String(name===project))
   tab.onclick=()=>{project=name;notes()};sheet.firstElementChild.nextElementSibling.append(tab)
  }
  sheet.insertAdjacentHTML('beforeend','<p>Design notes only · No parts consumed or equipment changed.</p>')
  note('plan.'+project,project+' — design, parts and measurements')
 }
 function plans(){
  page('plans')
  pane.classList.add('drafting')
  const frame=document.createElement('iframe')
  frame.title='Tinkering'
  frame.src='/tinkering.html#'+prefix
  sheet.append(frame)
  frame.onload=()=>{
   if(!frame.isConnected)return
   frame.contentWindow.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();pane.close()}
   })
   frame.contentDocument.getElementById('exitDesk')?.addEventListener('click',()=>pane.close())
   frame.contentDocument.getElementById('notes')?.addEventListener('click',()=>{
    pane.classList.remove('drafting');notes()
   })
   frame.focus()
  }
 }
 pane.addEventListener('close',()=>{
  if(pane.classList.contains('drafting')){pane.classList.remove('drafting');sheet.replaceChildren()}
 })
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
   case 'lamp':case 'strip':switchLight(key,true);break
   case 'hints':labels();break
   case 'kit':case 'road':shell.close();send(key);break
  }
 })
 ui.addEventListener('keydown',e=>{
  if(!pane.open&&!e.repeat&&e.key.toLowerCase()==='h'){e.preventDefault();labels()}
 })
  const bay=$('.bay'),fx=$('canvas'),ctx=fx.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const lights={lamp:local('lamp')!=='off',strip:local('strip')!=='off'}
 let running=0,visible=false,previous=-100,clock=0,lastSky='',lastFrame=0
 const windows=new Path2D('M0 0H60L172 54V190L151 250H133L120 231L105 240L104 254H0Z M246 48L325 77V112L246 125Z M327 0H518L408 65Z')
 // Keep the ambient pass separate from moving particles.
 const shade=document.createElement('canvas')
 shade.width=650;shade.height=366
 const light=shade.getContext('2d')
 let lightKey=''
 function exposure(night,overcast){
  const key=[night,overcast,lights.lamp,lights.strip].join()
  if(key!==lightKey){
   lightKey=key
   light.setTransform(.5,0,0,.5,0,0)
   light.clearRect(0,0,1300,732)
   light.fillStyle=night?'#040813c8':overcast?'#060b159e':'#080b1185'
   light.fillRect(0,0,1300,732)
   function reveal(x,y,w,h,strength){
    light.save()
    light.globalCompositeOperation='destination-out'
    light.translate(x,y);light.scale(w,h)
    const fade=light.createRadialGradient(0,0,0,0,0,1)
    fade.addColorStop(0,'rgba(0,0,0,'+strength+')')
    fade.addColorStop(.45,'rgba(0,0,0,'+strength*.53+')')
    fade.addColorStop(1,'rgba(0,0,0,0)')
    light.fillStyle=fade;light.fillRect(-1,-1,2,2)
    light.restore()
   }
   if(lights.lamp){
    reveal(975,510,426,302,.87)
    reveal(989,394,119,78,.98)
    reveal(1150,255,185,260,.38)
   }
   if(lights.strip){
    reveal(709,228,320,270,.91)
    reveal(715,186,156,47,.98)
    reveal(591,451,240,167,.28)
   }
   for(const x of [27,245])reveal(x,339,92,77,.97)
   reveal(88,119,379,401,night ? .26:.68)
   reveal(119,605,280,130,night ? .16:.44)
  }
  ctx.drawImage(shade,0,0,1300,732)
 }
 const panes=new Path2D('M30 0V253 M117 29V246 M176 53V193 M0 23L174 86 M0 84L174 134 M0 142L174 178 M0 209L155 227 M0 0L178 58')
 ctx.setTransform(fx.width/1300,0,0,fx.height/732,0,0)
 function glow(x,y,w,h,color){
  ctx.save();ctx.translate(x,y);ctx.scale(w,h)
  const grad=ctx.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,color);grad.addColorStop(1,'transparent')
  ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 function draw(t){
  const data=conditions()||world||{},sky=data.weather||'Clear'
  const hour=parseInt(data.time||'17',10),night=hour<5||hour>=20
  const rain=/rain|thunder|drizzle/i.test(sky),snow=/snow|blizzard/i.test(sky),dust=/dust|sand/i.test(sky)
  const status=[data.date,data.time,data.weather].filter(Boolean).join('  /  ')
  if(status!==lastSky){$('header small').textContent=status;lastSky=status}
  ctx.clearRect(0,0,1300,732)
  ctx.save();ctx.clip(windows)
  ctx.fillStyle=night?'#051123ce':rain?'#213246ac':snow?'#95bbc5a1':dust?'#ae692dbb':sky==='Cloudy'?'#56576f77':'#ffe7a61a'
  ctx.fillRect(0,0,540,260)
  for(let i=0;i<4;i++)glow((t*7+i*187)%820-150,42+35*i,180,47,night?'#5c839824':'#ffebcc36')
  if(rain||snow||dust){
   ctx.fillStyle=rain?'#d9f6ff93':snow?'#f7fffee0':'#f9bf68ab'
   for(let i=0;i<340;i++){
    const v=i%7,x=(i*113.67+(dust?260:rain?50:13)*t+Math.sin(t+i)*7)%565-20
    const y=(i*71.23+t*(rain?325+v*32:snow?28+v*6:8))%290-20
    if(rain){ctx.fillRect(x,y,1.5,6);ctx.fillRect(x+1,y+6,1.5,6)}
    else ctx.fillRect(x,y,dust?6+v:1.4+v*.35,dust?1.5:1.4+v*.35)
   }
  }else if(!night){
   for(let i=0;i<3;i++){
    const x=(t*23+i*20)%420-100,y=75+i*8+5*Math.sin(t+i),flap=Math.sin(t*6+i)*3
    ctx.beginPath();ctx.moveTo(x-4,y+flap);ctx.lineTo(x,y);ctx.lineTo(x+4,y+flap);ctx.strokeStyle='#251d19bc';ctx.lineWidth=1.6;ctx.stroke()
   }
  }
  ctx.lineWidth=5;ctx.strokeStyle='#150f10a0';ctx.stroke(panes);ctx.restore()
  // Glints follow the painted window reflection. Never fill or clip a floor polygon.
  ctx.save()
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<36;i++){
   const right=i%3===0
   const x=(right?136:53)+Math.sin(i*14)*18+Math.sin(t*1.4+i)*2
   const y=(right?622:636)+Math.cos(i*21)*(right?11:17)
   ctx.globalAlpha=(.095+.085*Math.sin(t*(rain?3:1.15)+i))*(night ? .45:1)
   glow(x,y,8+4*Math.cos(t+i),1.6,night||rain?'#86b8e5':'#ffd88f')
  }
  ctx.restore()
  if(!lights.lamp){
   glow(965,540,460,305,'#040918df');glow(992,412,174,135,'#0b1016d9')
   ctx.beginPath();ctx.ellipse(989,391,57,13,.205,0,Math.PI*2);ctx.fillStyle='#2a211b';ctx.fill()
  }else{
   glow(988,397,115,56,'#ffb43842');glow(960,490,216,134,'#ffd76b22')
  }
  if(!lights.strip){
   glow(712,240,330,256,'#050d12ed');glow(710,211,177,110,'#030909dd')
   ctx.fillStyle='#38413b';ctx.fill(new Path2D('M643 183L776 177L783 188L648 194Z'))
   glow(554,524,135,79,'#080f18ac')
  }else glow(710,190,152,39,'#dbffbf26')
  exposure(night,rain||snow||dust||sky==='Cloudy')
  if(reduced.matches)return
  for(let i=0;i<8;i++){
   const desk=i<4
   if(!lights[desk?'lamp':'strip'])continue
   const scale=desk?1:.45
   const u=t*(1.7+i*.17)* (desk?1:.62)+i*11
   const x=(desk?989:710)+Math.cos(u)*(desk?43:56)+13*scale*Math.sin(u*2.3)
   const y=(desk?422:214)+scale*(Math.sin(u*1.7)*16+Math.cos(u*.43)*12)
   ctx.fillStyle='#2d231c';ctx.fillRect(x,y,3*scale,2*scale)
   ctx.fillStyle=desk?'#fff1b6cc':'#ebffd999';ctx.fillRect(x-scale,y-2*scale,(Math.sin(32*t+i)>0?5:2)*scale,2*scale)
  }
 }
 function frame(ms){
  if(ms-previous>=45){
   clock+=Math.min(70,ms-lastFrame)/1000;previous=lastFrame=ms
   draw(clock)
  }
  running=requestAnimationFrame(frame)
 }
 function run(){
  cancelAnimationFrame(running)
  if(!visible||document.hidden||!shell.open||pane.open)return
  draw(clock)
  if(!reduced.matches)running=requestAnimationFrame(frame)
 }
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()})
 observer.observe(shell)
 const frozen=setInterval(()=>{if(reduced.matches)run()},5000)
 document.addEventListener('visibilitychange',run)
 reduced.addEventListener('change',run)
 pane.addEventListener('close',run)
 function switchLight(key,toggle){
  if(toggle){lights[key]=!lights[key];local(key,lights[key]?'on':'off')}
  ui.querySelectorAll('[data-act='+key+']').forEach(b=>b.setAttribute('aria-pressed',String(lights[key])))
  draw(clock)
 }
 switchLight('lamp');switchLight('strip')
 shell.onclose=()=>{
  observer.disconnect();cancelAnimationFrame(running);clearInterval(frozen)
  document.removeEventListener('visibilitychange',run)
  reduced.removeEventListener('change',run);shell.remove()
 }
 shell.showModal()
 const intro=setTimeout(()=>{if($('.bay').classList.contains('hints'))labels()},4000)
 shell.addEventListener('close',()=>clearTimeout(intro))

}
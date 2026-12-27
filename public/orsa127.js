import {fieldRest} from './field-rest.js?v=field16'
import {mountDialogue} from './dialogue139.js'
const button=document.createElement('button')
button.textContent='Exploration & Combat'
button.type='button'
button.dataset.field163=''
button.style.cssText='color:#ffdaad;background:#302b21d9;border:1px solid #bb9453;border-radius:5px;padding:6px 11px;font:15px var(--label,sans-serif);white-space:nowrap'
function attach(){
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar||button.isConnected)return
 const next=bar.querySelector('[data-mode=Roleplay]')||bar.querySelector('#actors')||bar.querySelector('button')
 if(next)next.after(button)
 else bar.append(button)
}
attach()
new MutationObserver(attach).observe(document.body,{childList:true,subtree:true})
const offline=document.getElementById('fieldOffline')
if(offline)offline.onclick=()=>button.click()
const dialog=document.createElement('dialog')
dialog.style.cssText='width:380px;background:#171a1bf5;color:#efe5d1;border:1px solid #bc965e88;border-radius:10px;padding:24px;font:15px/1.6 system-ui;box-shadow:0 20px 90px #000b'
dialog.innerHTML='<strong style="color:#f1c78c">EXPLORATION & COMBAT</strong><p></p><button type=button style="display:block;margin-top:20px">Return Home</button>'
const status=dialog.querySelector('p')
dialog.id='fieldLoading'
const cover=document.createElement('style')
cover.textContent='#fieldLoading::backdrop{background:#080f13!important;opacity:1!important}#fieldLoading{background:#121e24!important;color:#ede0c4;border-radius:2px!important;font:16px/1.5 monospace!important}#fieldLoading button{white-space:normal!important;overflow-wrap:anywhere}'
document.head.append(cover)
document.body.append(dialog)
let end,resume
const disconnect=document.createElement('button')
disconnect.type='button'
disconnect.style.cssText=button.style.cssText+';color:#efbca7;background:#291c1b'
disconnect.onclick=()=>{if(resume)end?.()}
window.addEventListener('keydown',e=>{
 if(!resume||e.key!=='F8'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return
 e.preventDefault();e.stopImmediatePropagation();resume()
},true)
dialog.querySelector('button').onclick=()=>end?.()
dialog.oncancel=e=>{e.preventDefault();end?.()}
const wait=n=>new Promise(r=>setTimeout(r,n))
async function load(token,scope,stopped){
 const cache=await caches.open('orsa-private-115').catch(()=>null)
 const path='/__private/orsa-115'
 const valid=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')==='c18a5fa53ffce12037bd824632b3a67e7014364d204008e058b9f78904b82bc6'
 let bytes=await cache?.match(path).then(r=>r?.arrayBuffer()).catch(()=>null)
 if(!bytes||!await valid(bytes)){
  const parts=new Array(14)
  let next=0,done=0
  status.textContent='Preparing field assets…'
  async function download(){
   while(next<parts.length){
    const part=next++
    for(let attempt=0;attempt<3;attempt++){
     if(stopped())throw Error('Session ended')
     try{
      const r=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'fieldPack',scope,part})})
      if(!r.ok)throw Error('Unable to load field assets. Check your table access and retry.')
      const chunk=await r.arrayBuffer()
      if(chunk.byteLength!==(part===13?43687:800000))throw Error('Incomplete field assets. Please retry.')
      parts[part]=chunk
      if(!stopped())status.textContent='Loading field assets · '+Math.floor(++done/14*100)+'%'
      break
     }catch(e){if(attempt===2)throw e;await wait(550)}
    }
   }
  }
  await Promise.all(Array.from({length:4},download))
  bytes=await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if(!await valid(bytes))throw Error('Field assets failed verification. Please retry.')
  await cache?.put(path,new Response(bytes)).catch(()=>{})
 }
 const html=new TextDecoder().decode(bytes)
 // Reuse the verified artwork, sound and typefaces, leaving the legacy script inactive.
 const assets={}
 for(const [name,first] of Object.entries({frames:'merc_ak_idle_breathe_1',iris:'iris_merc_ak_idle_breathe_1',sound:'step_crawl1'})){
 const start=html.indexOf('{'+first+':'),end=html.indexOf('}',start)
 if(start<0||end<0)throw Error('Missing media pack')
 assets[name]=JSON.parse(html.slice(start,end+1).replace(/([,{])([A-Za-z0-9_$]+):/g,'$1"$2":'))
 }
 return html.split('<script>')[0]+'<script>window.pack127='+JSON.stringify(assets)+'</script><script src="'+location.origin+'/cinderback140.js"></script><script src="'+location.origin+'/zombie.js?v=mutants2"></script><script src="'+location.origin+'/client127.js?v=region1"></script>'
}
button.onclick=()=>openField(false)
let activeField
window.closeMeridianField=()=>end?.()
window.joinMeridianField=async scene=>{
 if(!['arrival','highway-stop','theatre'].includes(scene)&&!/^gen-[a-f0-9-]{36}$/.test(scene))throw Error('Unknown scene')
 // Reveal the mounted table even if the outer shell predates generated IDs.
 if(scene==='theatre')document.dispatchEvent(new Event('meridianSceneEnter'))
 if(end&&!resume&&activeField===scene)return
 if(end&&!resume)end()
 await openField(false,scene)
}
window.addEventListener('campaign-join',e=>window.joinMeridianField(e.detail))
function enterTheatre(){
 const mode=document.querySelector('[data-mode=Roleplay]')
 if(mode&&!document.querySelector('.theatreOpen'))mode.click()
 window.top.postMessage({meridianTheatre:true},location.origin)
}
let parkedScene
async function openField(restartDrill,requested){
 if(resume&&(!requested||requested===parkedScene))return resume()
 if(resume)end?.()
 if(requested==='theatre')return enterTheatre()
 if(end)return
 activeField=requested
 document.documentElement.classList.add('fieldActive')
 dialog.showModal();status.textContent='Checking Personnel…'
 const token=localStorage.getItem('bm.seat.v1')
 let busy=false,info,scope,stage,frame,url,port,closed=false,timer,seat,dialogue,directory=[]
 let restPanel,dock
 let drill=false,scene='arrival'
 function resetNav(){
  resume=null;disconnect.remove();button.textContent='Exploration & Combat'
 }
 function returnHome(){
  if(!document.documentElement.classList.contains('fieldActive'))return
  document.dispatchEvent(new Event('meridianFieldHome'))
  document.documentElement.classList.remove('fieldActive')
 }
 function park(){
  if(closed||resume||!stage.open)return
  const autoPause=drill&&!lastPaused
  if(autoPause)seat.receive({cmd:'desk',op:'pause',paused:true})
  frame.contentWindow.postMessage('field-suspend',location.origin)
  stage.close()
  button.textContent='Resume field · F8'
  disconnect.textContent=info.gm?'Close field':'Leave field'
  disconnect.title=info.gm?'Leave the field? Other players can continue.':'Disconnect from the field?'
  (offline?.offsetWidth?offline:button).after(disconnect);button.focus()
  parkedScene=scene
  resume=()=>{
   if(token!==localStorage.getItem('bm.seat.v1'))return leave()
   document.documentElement.classList.add('fieldActive')
   if(info.gm&&!drill)api('campaignScene',{scene}).catch(console.warn)
   resetNav();stage.showModal();document.dispatchEvent(new Event('meridianSceneEnter'));frame.contentWindow.focus();if(autoPause)seat.receive({cmd:'desk',op:'pause',paused:false})
  }
  returnHome()
 }
 function finish(message){
  if(closed)return
  activeField=null
  resetNav()
  closed=true;clearInterval(timer)
  removeEventListener('message',ready);removeEventListener('pagehide',leave)
  restPanel?.close();dialogue?.close();seat?.leave();port?.close();stage?.close();stage?.remove()
  if(url)URL.revokeObjectURL(url)
  returnHome()
  if(message){status.textContent=message;if(!dialog.open)dialog.showModal();end=()=>{dialog.close();end=null}}
  else{dialog.close();end=null;button.focus()}
 }
 const leave=()=>finish()
 end=leave;addEventListener('pagehide',leave)
 async function api(action,extra={}){
  if((closed&&!extra.leave)||token!==localStorage.getItem('bm.seat.v1'))throw Error('Session changed')
  const body=JSON.stringify({op:action==='list'?'list':'orsa116',scope,action,...extra})
  const keepalive=extra.leave&&(closed||document.hidden)&&new TextEncoder().encode(body).length<63000
  const r=await fetch('/api/actors',{method:'POST',keepalive,signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body})
  const data=await r.json()
  if(!r.ok)throw Object.assign(Error(data.error||'Connection failed'),{status:r.status})
  return data
 }
 let fleetPanel
 function updateFleet(v){
  if(!fleetPanel){
   const tray=document.createElement('details')
   tray.id='vehicleDesk200'
   tray.innerHTML=`<style>
   #vehicleDesk200{position:fixed;right:10px;top:16%;z-index:2147483647;background:#091921f7;border:1px solid #617981;color:#d1e5df;font:12px/1.5 monospace;box-shadow:3px 4px #0007;max-height:78vh;overflow:auto;text-align:left;letter-spacing:0}
   #vehicleDesk200 summary{cursor:pointer;color:#e6bd76;letter-spacing:1px;padding:6px 10px;font-weight:bold}
   #vehicleDesk200 section{width:min(305px,75vw);padding:0 12px 12px}
   #vehicleDesk200 :is(button,select,input){background:#142a34;color:#def1ea;border:1px solid #51747c;border-radius:0;font:bold 12px monospace;padding:7px;cursor:pointer;margin:4px 0}
   #vehicleDesk200 button:hover{background:#255260}
   #vehicleDesk200 button:disabled{opacity:.5}
   #vehicleDesk200 output{display:block;white-space:pre-line;color:#b7dada;margin:5px 0}
   #vehicleDesk200 hr{border:0;border-top:1px solid #40555c;margin:8px 0}
   #vehicleDesk200 small{font:11px/1.5 monospace;color:#a1bbc1}
   </style><summary>⚙ FLEET</summary><section>
   <select name="unit" aria-label="Vehicle"><option value="tractor">Mastodon</option><option value="swift">Swift</option><option value="tanker">Tanker</option></select>
   <output id="unit200"></output><hr>
   <select name="terrain" aria-label="Driving terrain"><option>Road +3</option><option>Open +1</option><option>Woods −1</option><option>Hills ±0</option><option>Mountains −1</option><option>Swamp −1</option><option>Ruins ±0</option></select>
   <button data-task="drive">Roll Driving</button><br>
   <label><input name="push" type="checkbox"> Push failures · risks REL</label><br>
   <small>Travel check for the seated driver. Heavy rain applies automatically. Fuel and distance are tracked separately.</small>
   <hr><output id="orders200"></output>
   <button data-task="end">End fleet shift</button><br>
   <small>Resolves work across all vehicles. Weekly maintenance every 28 shifts. Fleet clock only.</small>
   <div id="relief200"><button data-task="reroute">Detour</button><button data-task="assist">Tow free</button></div>
   <hr><details><summary>IMPACT / ORDNANCE</summary>
   <label>Blast <select name="power"><option>None</option><option>D</option><option selected>C</option><option>B</option><option>A</option></select></label>
   <label>Damage <input name="base" type="number" min="1" max="12" value="4" style="width:44px"></label>
   <select name="face" aria-label="Hit facing"><option>front</option><option>side</option><option>rear</option></select>
   <button data-task="blast">Apply hit</button><br>
   <button data-task="ammo">Declare heavy ammo</button>
   <button data-task="ram">Ram other cab</button>
   <button data-task="scrap">Allow stripping</button>
   <br><small>Uses the selected blast rating. None clears the declaration. Wrecks are permanent.</small></details>
   <hr><output id="report200"></output></section>`
   dock.append(tray)
   const q=s=>tray.querySelector(s),unit=q('[name=unit]')
   let snapshot
   const update=data=>{
    snapshot=data
    const k=unit.value,d=data.damage199?.[k]||{},body=k==='tractor'?data:k==='swift'?data.swift:data.trailer
    const show=(selector,text)=>{const o=q(selector);if(o.textContent!==text)o.textContent=text}
    show('#unit200','REL '+(d.rel??5)+'/5   '+(k==='tanker'?data.water.toFixed(1)+' L water':body.fuel.toFixed(1)+' / '+((k==='swift'?100:300)/(d.leak?2:1))+' L diesel')+'\n'+
     [d.wreck?d.stripped?'Stripped':'Wreck':d.fault||d.cause,d.fire?'Fire':'',d.leak?'Leak':'',d.driven&&!d.maintained?'Service due':'',d.heavy?'Heavy ammo '+(' DCBA'[d.heavy]):''].filter(Boolean).join(' · '))
    show('#orders200','WEEK '+(1+Math.floor((data.shift200||0)/28))+' / SHIFT '+(1+(data.shift200||0)%28)+'\n'+
      (Object.entries(data.damage199||{}).filter(([,a])=>a.job).map(([key,a])=>key+' · '+a.job.type).join('\n')||'No jobs booked'))
    show('#report200',(data.log200||[]).slice().reverse().join('\n'))
    q('[data-task=drive]').disabled=k==='tanker'
    q('[data-task=reroute]').hidden=d.fault!=='Roadblock'
    q('[data-task=assist]').hidden=d.fault!=='Bogged'||k!=='swift'
    q('[data-task=ram]').disabled=k==='tanker'||!!d.wreck
    q('[data-task=scrap]').disabled=k==='tanker'||!!d.wreck||!!d.job
    show('[data-task=scrap]',d.scrap?'Cancel stripping':'Allow stripping')
   }
   unit.onchange=()=>update(snapshot)
   tray.onclick=e=>{
    const task=e.target.dataset.task
    if(!task)return

    if(task==='blast'&&!q('[name=power]').selectedIndex)return

    seat.receive({cmd:'desk',op:'fleet200',vehicle:unit.value,task,shift:snapshot.shift200||0,
     terrain:q('[name=terrain]').selectedIndex,push:q('[name=push]').checked,power:q('[name=power]').selectedIndex,
     base:+q('[name=base]').value,face:q('[name=face]').value})
   }
   tray.ontoggle=()=>{if(!tray.open)frame.contentWindow.focus()}
   fleetPanel=update
  }
  fleetPanel(v)
 }
 let lastPaused=false
  let stealthPanel,stealthPacket
  function updateStealth(d){
    stealthPacket=d
    if(!stealthPanel){
      const panel=stealthPanel=document.createElement('details')
      panel.innerHTML=`<summary>Stealth · <b></b></summary><section style="width:min(285px,65vw);display:grid;gap:7px">
        <label>Exposure <meter max="100" style="width:60%"></meter></label>
        <label>Noise <meter max="100" style="width:60%"></meter></label>
        <small></small>
        <button data-act="toggleCan"></button>
        <button data-act="hideBody" hidden>Conceal body</button>
        <button data-act="recoverBody" hidden>Recover body</button>
        <button data-act="cutSecurity" hidden>Disable security</button>
        <button data-act="stone">[ Throw stone along aim</button>
        <button data-act="silentKill">] Silent kill · rear only</button>
        <small>Face a nearby enemy from behind. A failed attempt can alert others. Crouch to open doors quietly.</small>
        <section hidden><label>GM · Equipped weapon<select style="display:block;width:100%"></select></label>
        <button data-act="issueCan">Fit fresh suppressor</button>
        <button data-act="resetAlarm" hidden>Repair and reset alarm</button>
        <pre style="white-space:pre-wrap;font:13px/1.5 monospace;margin:6px 0"></pre></section>
      </section>`
      panel.addEventListener('click',e=>{
        const act=e.target.dataset.act
        if(!act||resume)return
        const msg=act==='resetAlarm'?{cmd:'desk',op:act}:act==='issueCan'?{cmd:'desk',op:act,n:Number(panel.querySelector('select').value)}:{cmd:act}
        seat.receive({...msg,epoch:stealthPacket.epoch})
        frame.contentWindow.focus()
      })
      frame.contentWindow.addEventListener('keydown',e=>{
        if(resume||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return
        const cmd={BracketLeft:'stone',BracketRight:'silentKill'}[e.code]
        if(!cmd||stealthPacket.paused||stealthPacket.desk?.overview||stealthPacket.desk?.preview)return
        e.preventDefault()
        e.stopImmediatePropagation()
        seat.receive({cmd,epoch:stealthPacket.epoch})
      },true)
      panel.ontoggle=()=>{if(panel.open)updateStealth(stealthPacket)}
      dock.append(panel)
    }
    const panel=stealthPanel,s=d.stealth,gm=d.desk,overview=gm?.overview||gm?.preview
    const ringing=s.alarm?.startsWith('ALARM')
    const label=ringing?s.alarm:overview?'GM · '+(s.alarm||'monitor'):s.exposure+'% visible · '+(s.noise/20).toFixed(1)+' m'+(s.atCamera?' · Camera':s.place?' · Cover':'')
    const b=panel.querySelector('b')
    b.style.color=ringing?'#ff936e':''
    if(b.textContent!==label)b.textContent=label
    if(!panel.open)return
    for(const item of panel.querySelectorAll(':scope > section > :not(section)'))item.hidden=!!overview
    const meters=panel.querySelectorAll('meter')
    meters[0].value=s.exposure;meters[1].value=Math.min(100,s.noise/3)
    panel.querySelector('small').textContent=s.weapon+' · '+(!s.fit?'Incompatible':s.mod?.life?s.mod.life+' shots left':'Bare')+' · Packed '+s.spares+(s.nextLife?' ('+s.nextLife+' shots)':'')+(s.alarm?' · Security '+s.alarm:'')
    const act=k=>panel.querySelector('[data-act='+k+']')
    act('hideBody').hidden=!!overview||!s.place||s.occupied
    act('recoverBody').hidden=!!overview||!s.occupied
    if(s.place)act(s.occupied?'recoverBody':'hideBody').textContent=(s.occupied?'Recover from ':'Conceal in ')+s.place
    act('cutSecurity').hidden=!!overview||!s.atCamera||s.alarm==='Disabled'
    act('resetAlarm').hidden=!gm||!s.alarm
    const toggle=panel.querySelector('[data-act=toggleCan]')
    toggle.textContent=s.mod?.on?'Remove suppressor':'Attach suppressor'
    for(const button of panel.querySelectorAll('button'))button.disabled=!!d.paused||(!['resetAlarm','issueCan'].includes(button.dataset.act)&&!!overview)
    toggle.disabled||=!s.fit||(!s.mod?.life&&!s.spares)
    const select=panel.querySelector('select')
    select.closest('section').hidden=!gm
    if(!gm)return
    const names=gm.units.filter(t=>t.compatible).map(t=>[t.id,(d.calls[t.id]||'Unit '+t.id)+' · '+t.weapon+(t.life?' ('+t.life+')':'')])
    const key=JSON.stringify(names)
    if(select.dataset.key!==key){
      const old=select.value
      select.replaceChildren(...names.map(([id,label])=>new Option(label,id)))
      if(names.some(([id])=>String(id)===old))select.value=old
      select.dataset.key=key
    }
    panel.querySelector('[data-act=issueCan]').disabled||=!names.length
    panel.querySelector('pre').textContent=gm.units.filter(t=>t.npc&&(t.health||t.awareness==='Concealed')).map(t=>(d.calls[t.id]||t.type)+' · '+t.awareness+(t.intent?' / '+t.intent:'')).join('\n')||'No active NPCs'
  }
 function display(d){
  if(typeof d.paused==="boolean")lastPaused=d.paused
  if(closed)return
  if(stage.style.visibility==="hidden"){
   dialog.close()
   stage.style.removeProperty("display");stage.style.removeProperty("visibility")
   stage.showModal()
   document.dispatchEvent(new Event('meridianSceneEnter'))
   frame.contentWindow.focus()
  }
  if(d.dialogue139!==undefined){
   if(!dialogue)dialogue=mountDialogue(stage,frame,info.gm,directory,msg=>{
    seat.receive(msg)
   })
   dialogue.update(d.dialogue139)
  }
  if(!drill&&d.stealth&&dock)updateStealth(d)
  if(!drill&&d.players){restPanel??=fieldRest(stage,api,info,directory,dock);restPanel.observe(d)}
  if(d.tractor&&info.gm)updateFleet(d.tractor)
  if(info.gm&&d.desk)d.desk.campaignActors=directory.map(({id,name,callsign})=>({id,name,callsign}))
  port.postMessage(d)
 }
 async function ready(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin)return
  if(typeof e.data?.fieldStartupError==='string')return finish('Could not open the field. '+e.data.fieldStartupError)
  if(e.data!=='orsa-ready'||!e.ports[0])return
  removeEventListener('message',ready)
  // The verified field pack supplies the original light indicators.
  const doc=frame.contentDocument
  for(const el of Array.from(doc.querySelectorAll('body *')).reverse()){
   if(el.matches('script,style')||el.childElementCount>2)continue
   const label=el.textContent.trim().toUpperCase().replace(/[^A-Z]/g,'')
   if(!el.querySelector('[data-field-light]')&&(label==='FLIGHT'||label==='VNV'))el.dataset.fieldLight=label==='FLIGHT'?'lamp':'nv'
  }
  port=e.ports[0]
  if(drill){
   try{
    const profile=await api('drillProfile')
    if(closed)return
    const worker=new Worker('/workshop-drill.js',{type:'module'})
    seat={leave:()=>worker.terminate(),receive:command=>worker.postMessage(command)}
    worker.onerror=()=>finish('Could not run the workshop rehearsal.')
    worker.onmessage=({data})=>data.startupError?finish(data.startupError):display(data)
    port.onmessage=({data})=>{
     if(data.returnToTable)return park()
     if(!resume)seat.receive(data)
    }
    worker.postMessage({start:true,...profile})
   }catch(error){finish(error.message)}
   return
  }

  if(!info.realtime){
  const session=crypto.randomUUID(),queue=[]
  let seq=0,active=0,lastAngle,moving=false
  seat={
   leave:()=>api('fieldFrame',{session,scene,seq:seq+1,leave:true}).catch(()=>{}),
   receive:m=>{
    if(m.cmd==='look'||m.cmd==='input'){
     if(!m.steps?.length&&m.a===lastAngle)return
     lastAngle=m.a
    }
    const motion=m.steps?.some(step=>step[0]||step[1])
    const urgent=m.cmd!=='look'&&(m.cmd!=='input'||motion!=null&&motion!==moving)
    if(m.steps?.length)moving=motion
    const tail=queue.at(-1)
    if(tail&&tail.epoch===m.epoch&&(tail.cmd==='look'||tail.cmd==='input')&&(m.cmd==='look'||m.cmd==='input')){
     const steps=[...(tail.steps||[]),...(m.steps||[])]
     if(steps.length<=36){
      queue[queue.length-1]={...m,cmd:steps.length?'input':m.cmd,steps}
      if(wake&&urgent)wake()
      return
     }
    }
    if(queue.length>=180&&!m.steps?.length){
     if(m.cmd!=='look'&&m.cmd!=='input')display({report:'Connection busy. Wait for the field to catch up, then repeat this action.'})
     return
    }
    queue.push(m)
    active=performance.now()+900
    if(wake&&urgent)wake()
   }
  }
  port.onmessage=({data})=>{
   if(data.returnToTable)return park()
   if(!resume)seat.receive(data)
  }
  let wake
  while(!closed){
   const started=performance.now(),commands=queue.splice(0,32)
   const request={scene,session,seq:++seq,start:seq===1,commands}
   let result
   for(let retry=0;!closed;retry++){
    try{result=await api('fieldFrame',request);break}
    catch(err){
     if(retry>=8||(err.status<500&&err.status!==429))return finish(err.message)
     await wait(Math.min(4000,300*2**retry))
    }
   }
   if(closed)return
   const {packet,messages,records}=result
   packet.events=[]
   for(const m of messages){
    if(m.events)packet.events.push(...m.events)
    else if(m.dialogue139!==undefined)packet.dialogue139=m.dialogue139
   }
   display(packet)
   for(const m of messages)if(m.chat||m.report)display(m)
   if(records&&!busy){
    busy=true
    ;(async()=>{
     let count=0
     try{
      if(info.practice)throw Error('Open a live session to sync Personnel')
      for(const rec of records){
       if(!rec.version)continue
       const result=await api('sync127',rec)
       seat.receive({cmd:'synced194',file:rec.file,version:result.version})
       count++
      }
      display({report:count?'Personnel synced · '+count:'No linked sheets online'})
     }catch(e){display({report:count+' synced · '+e.message})}
     finally{busy=false}
    })()
   }
   const pace=resume||document.hidden?550:active>performance.now()||packet.online>1?75:400
   const delay=Math.max(0,pace-(performance.now()-started))
   if(delay)await new Promise(resolve=>{
    const done=()=>{clearTimeout(timer);wake=null;resolve()}
    timer=setTimeout(done,delay)
    if(!resume&&!document.hidden)wake=done
   })
  }
   return
  }
  let socket,acceptInput=false,rejoining=false,failures=0
  seat={leave:()=>socket?.close(),receive:command=>{
   if(acceptInput&&socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify(command))
   else if(command.cmd==='desk'&&['place','placeGroup'].includes(command.op))display({report:'Field is reconnecting. Try placing the NPC again once connected.',placement:{ok:false,placed:0}})
  }}
  port.onmessage=({data})=>{
   if(data.returnToTable)return park()
   if(!resume)seat.receive(data)
  }
  function retry(){
   if(closed)return
   acceptInput=false;rejoining=true;failures++
   if(failures>8)return finish('Could not reconnect to the field. Reopen it to rejoin your crew.')
   display({report:'Connection interrupted · reconnecting to the field…'})
   timer=setTimeout(connect,Math.min(8000,500*2**(failures-1)))
  }
  async function connect(){
   try{
    const {url:address,ticket}=await api('fieldTicket',{scene})
    if(closed)return
    const ws=new WebSocket(address,['meridian',ticket]);socket=ws
    ws.onmessage=async({data})=>{
     if(closed||socket!==ws)return
     const packet=JSON.parse(data)
     if(packet.error)return finish(packet.error)
     if(packet.records){
      try{for(const rec of packet.records)if(rec.version){
       const saved=await api('sync127',rec)
       if(socket===ws)seat.receive({cmd:'synced194',file:rec.file,version:saved.version})
      }}catch(e){if(!closed)display({report:e.message})}
     }else{
      if(packet.players){
       if(rejoining){packet.rejoined=true;rejoining=false}
       failures=0;acceptInput=true
      }
      display(packet)
     }
    }
    ws.onclose=event=>{
     if(closed||socket!==ws)return
     if(event.code===4002)return finish('This seat was opened in another field session.')
     if(event.code===1008)return finish(event.reason||'Field entry denied.')
     retry()
    }
   }catch(e){
    if(closed)return
    if(token!==localStorage.getItem('bm.seat.v1')||e.status===401||e.status===403)return finish(e.message)
    retry()
   }
  }
  await connect()
 }
 try{
  info=await api('fieldEnter')
  scope=info.scope
  directory=(await api('list',{workshopRoster:!!info.gm})).actors||[]
  if(closed)return
  if(info.gm){
   if(!info.workshop){
    const legacy=localStorage.getItem('workshop172/'+scope.split('/')[0]+'/'+info.actor.id)
    if(legacy&&!(await api('sceneLoad',{scene:'workshop'})).version){
     try{await api('sceneWrite',{scene:'workshop',version:0,raw:legacy,writeId:crypto.randomUUID()})}
     catch(e){if(e.status!==409)throw e}
    }
   }
  }
  {
   status.textContent=requested?'Loading campaign scene…':'Choose a campaign field'
   const current=await api('campaignScene')
   scene=restartDrill?'bay-drill':requested||(!info.gm?current.scene:null)||await new Promise(resolve=>{
    const chooser=document.createElement('div')
    const done=value=>{chooser.remove();end=leave;resolve(value)}
    end=()=>{done(false);leave()}
    for(const [label,value] of [['Theatre of Mind','theatre'],['1 · Last Service — Workshop','arrival'],['2 · Mile 47 — Grocery & Motor Service','highway-stop'],...(current.sites||[]).map(s=>[s.name,s.scene]),...(info.gm?[['Rehearse zombie encounter · GM only','bay-drill']]:[])]){
     const pick=document.createElement('button')
     pick.style.cssText=button.style.cssText+';display:block;width:100%;margin:9px 0;padding:13px;text-align:left'
     pick.textContent=label;pick.onclick=()=>done(value);chooser.append(pick)
    }
    status.after(chooser)
   })
   drill=scene==='bay-drill'
   if(closed)return
   activeField=scene
   if(info.gm&&!drill&&!requested)await api('campaignScene',{scene})
   if(scene==='theatre'){leave();enterTheatre();return}
  }
  let html=await load(token,scope,()=>closed||localStorage.getItem('bm.seat.v1')!==token)
  if(closed)return
  status.textContent='Unpacking field…'
  {
   const sprites=await api('fieldArt')
   if(closed)return
   if(!sprites.car_lift_1||!sprites.nm_car_lift_1)throw Error('Field assets missing. Reload the table.')
   html=html.replace('<script src="'+location.origin+'/client127.js?v=region1">','<script>Object.assign(window.pack127.frames,'+JSON.stringify(sprites).replaceAll('<','\\u003c')+')</script><script src="'+location.origin+'/client127.js?v=region1">')
  }
  html=html.replace('<script src="'+location.origin+'/client127.js?v=region1">','<script src="'+location.origin+'/'+(scene==='highway-stop'?'highway-stop.js':'workshop172.js')+'?v=natasha-s27"></script><script src="'+location.origin+'/natasha-poses.js?v=1"></script><script src="'+location.origin+'/client127.js?v=region1">')
  if(scene.startsWith('gen-')){
   const {plan}=await api('campaignScene',{readSite:scene})
   const tag='<script src="'+location.origin+'/workshop172.js?v=natasha-s27"></script>'
   if(!html.includes(tag))throw Error('Field loader missing')
   html=html.replace(tag,()=>'<script src="'+location.origin+'/forest-stream.js?v=2"></script><script src="'+location.origin+'/generated.js?v=region1"></script><script>globalThis.generatedField=makeGenerated('+JSON.stringify(plan).replaceAll('<','\\u003c')+')</script>'+tag.replace('natasha-s27','field23'))
  }
  html=html.replace('<script src="'+location.origin+'/client127.js?v=region1">','<script charset="utf-8" src="'+location.origin+'/wardrobe.js?v=3"></script><script charset="utf-8" src="'+location.origin+'/field-pack.js?v=12"></script><script src="'+location.origin+'/client127.js?v=region1">')
  html+='<link rel="stylesheet" href="'+location.origin+'/field-hud.css?v=8">'
  status.textContent=scene.startsWith('gen-')?'Opening generated site…':scene==='highway-stop'?'Opening Mile 47…':'Opening Last Service…'
  // The GM desk is modal. Body-level z-index cannot rise above it.
  // Mount once, so opening the stage preserves the engine and its MessagePort.
  stage=document.createElement('dialog')
  stage.setAttribute('aria-label','Exploration & Combat')
  stage.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;border-radius:0;width:100%;height:100%;max-width:none;max-height:none;overflow:hidden;background:#101216'
  stage.oncancel=e=>e.preventDefault()
  document.body.append(stage)
  frame=document.createElement('iframe');frame.title='Exploration & Combat'
  frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;border:0;background:#101216'
  url=URL.createObjectURL(new Blob([html],{type:'text/html'}))
  addEventListener('message',ready)
  // Give the renderer a real viewport during boot, before the modal is raised.
  stage.style.display='block';stage.style.visibility='hidden'
  // Resolve just the linked operator, using the same permission check as Personnel.
  frame.addEventListener('load',()=>{
   frame.contentWindow.readBodyTemplate=async(file,name)=>{
    const candidates=directory.filter(a=>file?a.id===file:a.name===name)
    if(candidates.length!==1)return ''
    const result=await api('read',{op:'officeRegister',file:candidates[0].id})
    return result.file?.bodyTemplate||''
   }
  })
  frame.src=url+'#table';stage.append(frame)
  dock=document.createElement('aside')
  dock.id='fieldTools'
  dock.innerHTML=`<style>
  #fieldTools{position:absolute;z-index:2147483647;right:12px;top:clamp(66px,9vh,100px);display:grid;grid-auto-rows:max-content;overscroll-behavior:contain;justify-items:end;gap:6px;max-height:calc(49vh - clamp(66px,9vh,100px) - 10px);overflow:auto;pointer-events:none}
  #fieldTools>*{pointer-events:auto}
  #fieldTools>button,#fieldTools>details,#fieldTools>#vehicleDesk200{position:static;box-sizing:border-box;max-width:min(360px,86vw);max-height:none;border-radius:0;border:1px solid #514d3d;border-top:2px solid #b58f58;background:#191914f7;color:#eee8d4;font:600 clamp(14px,.8vw,17px)/1.4 monospace;letter-spacing:0;text-align:left;text-transform:none;padding:0}
  #fieldTools>button,#fieldTools>details>summary,#fieldTools>#vehicleDesk200>summary{padding:8px 11px;cursor:pointer;color:#efce91;letter-spacing:0}
  #fieldTools>button:hover,#fieldTools summary:hover{background:#413724}
  #fieldTools details[open]>summary{border-bottom:1px solid #514d3d}
  #fieldTools details>section{padding:10px}
  #fieldTools details :is(select,button,input),#fieldTools #vehicleDesk200 :is(select,button,input){max-width:100%;background:#292921;color:#eee8d4;border:1px solid #514d3d;font:600 14px monospace;padding:6px}
  #fieldTools details small,#fieldTools #vehicleDesk200 small{font:13px/1.45 monospace;color:#d7ceb6}
  #fieldTools details:not([open]) meter{display:none}
  #fieldTools summary b{color:#f0ddaf}
  @media(max-width:990px){#fieldTools{top:135px;max-height:max(48px,calc(49vh - 145px))}}
  </style>`
  dock.addEventListener('toggle',e=>{
   if(e.target.parentNode===dock&&e.target.open)
    for(const item of dock.querySelectorAll(':scope > details'))if(item!==e.target)item.open=false
  },true)
  stage.append(dock)
  if(!drill){
   const back=document.createElement('button')
   back.textContent='Return to Theatre of Mind'
   back.title='Leave the field and return to Theatre of Mind'
   back.onclick=async()=>{
    back.disabled=true
    try{if(info.gm)await api('campaignScene',{scene:'theatre'});leave();enterTheatre()}
    catch(error){back.disabled=false;back.textContent=error.message+' · Retry'}
   }
   dock.append(back)
  }
  if(drill){
   const reset=document.createElement('button')
   reset.type='button';reset.textContent='Reset rehearsal'
   reset.style.cssText=button.style.cssText+';position:fixed;top:10%;right:10px;z-index:2147483647'
   reset.onclick=()=>{leave();openField(true)}
   stage.append(reset)
  }
  setTimeout(()=>{
   if(closed||port)return
   status.textContent='The field is still starting. You can wait or return to the tabletop.'
  },30000)
 }catch(err){finish(err.message)}
}

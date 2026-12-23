import {fieldStore} from './fieldStore193.js?v=193'
import {room as yardRoom} from './room127.js?v=193'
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
const dialog=document.createElement('dialog')
dialog.style.cssText='width:380px;background:#171a1bf5;color:#efe5d1;border:1px solid #bc965e88;border-radius:10px;padding:24px;font:15px/1.6 system-ui;box-shadow:0 20px 90px #000b'
dialog.innerHTML='<strong style="color:#f1c78c">EXPLORATION & COMBAT</strong><p></p><button type=button style="display:block;margin-top:20px">Return to tabletop</button>'
const status=dialog.querySelector('p')
document.body.append(dialog)
let end,resume
const disconnect=document.createElement('button')
disconnect.type='button'
disconnect.style.cssText=button.style.cssText+';color:#efbca7;background:#291c1b'
disconnect.onclick=()=>{if(resume&&confirm(disconnect.title))end?.()}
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
      const r=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'pack',scope,part})})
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
 return html.split('<script>')[0]+'<script>window.pack127='+JSON.stringify(assets)+'</script><script src="'+location.origin+'/cinderback140.js"></script><script src="'+location.origin+'/client127.js?v=193"></script>'
}
async function describe(pc,kind){
 await pc.setLocalDescription(await (kind==='offer'?pc.createOffer():pc.createAnswer()))
 for(let i=0;i<50&&pc.iceGatheringState!=='complete';i++)await wait(80)
 return pc.localDescription.sdp
}
button.onclick=async()=>{
 if(resume)return resume()
 if(end)return
 dialog.showModal();status.textContent='Checking Personnel…'
 const token=localStorage.getItem('bm.seat.v1')
 let busy=false,key,info,scope,stage,frame,url,port,closed=false,timer,seat,peer,world,dialogue,directory=[]
 let saves,previousGarage=false,garage=false,market=false,room=yardRoom,waiting,firstTalk
 const records=new Map(),peers=new Set(),pending=new Set()
 function resetNav(){
  resume=null;disconnect.remove();button.textContent='Exploration & Combat'
 }
 function park(){
  if(closed||resume||!stage.open)return
  world?.persist();saves?.flush(true)
  frame.contentWindow.postMessage('field-suspend',location.origin)
  stage.close()
  button.textContent='Resume field · F8'
  disconnect.textContent=info.gm?'Close field':'Leave field'
  disconnect.title=info.gm?'Close the field and disconnect all players?':'Disconnect from the field?'
  button.after(disconnect);button.focus()
  resume=()=>{
   if(token!==localStorage.getItem('bm.seat.v1'))return leave()
   resetNav();stage.showModal();frame.contentWindow.focus()
  }
 }
 function finish(message){
  resetNav()
  if(closed)return
  closed=true;clearInterval(timer)
  document.removeEventListener('visibilitychange',background193)
  removeEventListener('message',ready);removeEventListener('pagehide',leave)
  dialogue?.close();peers.forEach(p=>p.close());seat?.leave();port?.close();stage?.close();stage?.remove()
  if(url)URL.revokeObjectURL(url)
  if(saves){
   const done=saves.close()
   button.disabled=true
   done.then(ok=>{
    button.disabled=false
    if(!ok&&!dialog.open){
     status.textContent=saves.status()+' · Latest changes were not saved.'
     dialog.showModal();end=()=>{dialog.close();end=null}
    }
   })
  }
  if(message){status.textContent=message;if(!dialog.open)dialog.showModal();end=()=>{dialog.close();end=null}}
  else{dialog.close();end=null;button.focus()}
 }
 function background193(){
  if(document.hidden&&saves){world?.persist();saves.flush(true)}
 }
 document.addEventListener('visibilitychange',background193)
 const leave=()=>finish()
 end=leave;addEventListener('pagehide',leave)
 async function api(action,extra={}){
  if((closed&&action!=='sceneWrite')||token!==localStorage.getItem('bm.seat.v1'))throw Error('Session changed')
  const body=JSON.stringify({op:action==='list'?'list':'orsa116',scope,action,...extra})
  const keepalive=action==='sceneWrite'&&(closed||document.hidden)&&new TextEncoder().encode(body).length<63000
  const r=await fetch('/api/actors',{method:'POST',keepalive,signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body})
  const data=await r.json()
  if(!r.ok)throw Object.assign(Error(data.error||'Connection failed'),{status:r.status})
  return data
 }
 function display(d){
  if(closed)return
  if(stage.style.visibility==="hidden"){
   dialog.close()
   stage.style.removeProperty("display");stage.style.removeProperty("visibility")
   stage.showModal()
   frame.contentWindow.focus()
  }
  if(d.dialogue139!==undefined){
   if(!dialogue)dialogue=mountDialogue(stage,frame,info.gm,directory,msg=>{
    if(seat)seat.receive(msg)
    else if(peer?.readyState==='open')peer.send(JSON.stringify(msg))
   })
   dialogue.update(d.dialogue139)
  }
  port.postMessage(d)
 }
 function connection(){
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]})
  peers.add(pc)
  pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState)){peers.delete(pc);pc.close()}}
  return pc
 }
 async function accept({key,sdp,actor}){
  if(pending.has(key)||closed)return
  pending.add(key)
  const pc=connection()
  let channelGuard=false
  pc.ondatachannel=({channel:c})=>{
   if(channelGuard){c.close();return}
   channelGuard=true
   let remote
   c.onopen=()=>{
    if(closed)return c.close()
    remote=world.join(d=>{if(c.readyState==='open'&&(d.dialogue139!==undefined||c.bufferedAmount<131072))c.send(JSON.stringify({...d,market141:market,workshop172:garage}))},false,actor.id,actor)
    if(remote)records.set(actor.id,actor)
    if(!remote){c.send(JSON.stringify({error:'Room full or actor already present'}));c.close()}
   }
   c.onmessage=e=>{
    if(typeof e.data!=='string'||e.data.length>4096)return
    try{remote?.receive(JSON.parse(e.data))}catch{c.close()}
   }
   c.onclose=()=>{remote?.leave();pc.close();peers.delete(pc)}
  }
  try{
   setTimeout(()=>{if(pc.connectionState!=='connected'){pc.close();peers.delete(pc)}},45000)
   await pc.setRemoteDescription({type:'offer',sdp})
   await api('answer',{key,sdp:await describe(pc,'answer')})
  }catch{pc.close();peers.delete(pc)}
  finally{pending.delete(key)}
 }
 async function ready(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data!=='orsa-ready'||!e.ports[0])return
  removeEventListener('message',ready)
  port=e.ports[0]
  port.onmessage=({data})=>{
   if(data.returnToTable)return park()
   if(resume)return
   if(data.cmd==='sync127'&&seat){
    if(info.practice)return port.postMessage({report:'Open a live session to sync Personnel'})
    if(busy)return
    busy=true
    ;(async()=>{
     let count=0
     try{
      for(const rec of structuredClone(world.records())){
       const a=records.get(rec.file)
       if(!a?.version)continue
       const result=await api('sync127',{...rec,version:a.version})
       a.version=result.version;world.saved(rec.file,a.version);count++
      }
      port.postMessage({report:count?'Personnel synced · '+count:'No linked sheets online'})
     }catch(e){port.postMessage({report:count+' synced · '+e.message})}
     finally{busy=false}
    })()
    return
   }
   if(seat)seat.receive(data)
   else if(peer?.readyState==='open')peer.send(JSON.stringify(data))
  }
  try{
   if(closed)return
   if(info.gm){
    const arrival=garage&&!previousGarage
    const scene=arrival?'arrival':garage?'workshop':market?'market':'yard'
    const initial=await api('sceneLoad',{scene})
    if(closed)return
    if(!Number.isInteger(initial.version))throw Error('Server saves unavailable. Reload the table.')
    const legacyKey=(garage?'workshop172/':market?'market141/':'orsa127/')+scope.split('/')[0]+'/'+info.actor.id
    const legacy=initial.version?null:localStorage.getItem(legacyKey)
    let previous=null,layout=null
    if(arrival&&!initial.version){
     const rehearsal=await api('sceneLoad',{scene:'workshop'})
     previous=rehearsal.raw||legacy
     if(!rehearsal.version&&legacy){
      const copy=JSON.parse(legacy)
      if(copy.version!==115)throw Error('Unknown workshop save format')
      if(!copy.checkpoint)copy.checkpoint=JSON.parse(localStorage.getItem('service-layout-172')||'null')
      await api('sceneWrite',{scene:'workshop',version:0,raw:JSON.stringify(copy),writeId:crypto.randomUUID()})
     }
    }else if(!initial.version){
     try{layout=JSON.parse(localStorage.getItem(garage?'service-layout-172':market?'market-layout-141':'orsa-layout-127'))}catch{}
    }
    if(closed)return
    saves=fieldStore(scene,initial,api)
    world=room({...saves,read:()=>initial.raw||(arrival?null:legacy),layout,
      previous:arrival?()=>previous:null},false,directory)
    records.set(info.actor.id,info.actor)
    seat=world.join(display,true,'',info.actor)
    world.persist()
    if(!await saves.flush(true))throw Error(saves.status())
    if(closed)return
    timer=setInterval(()=>{if(token!==localStorage.getItem("bm.seat.v1"))return leave();world.broadcast()},33)
    while(!closed){
     if(!info.practice){
      try{for(const offer of (await api('poll')).offers)accept(offer)}
      catch(e){if(e.status&&e.status<500||token!==localStorage.getItem('bm.seat.v1'))throw e}
     }
     await wait(1800)
    }
   }else{
    if(waiting){if(firstTalk!==undefined)waiting.dialogue139=firstTalk;display(waiting);waiting=null}
    while(!closed){await wait(8000);if(!closed)await api('poll',{key})}
   }
  }catch(err){finish(err.message)}
 }
 try{
  directory=(await api('list')).actors||[]
  if(closed)return
  info=await api('enter')
  scope=info.scope
  if(info.gm){
   status.textContent="Choose a scene. Progress saves to your crew’s server."
   market=await new Promise(resolve=>{
    const chooser=document.createElement('div')
    const done=value=>{chooser.remove();end=leave;resolve(value)}
    end=()=>{done(false);leave()}
    const archive=info.workshop||localStorage.getItem('workshop172/'+scope.split('/')[0]+'/'+info.actor.id)
    for(const [title,desc,value] of [['Last Service','Chapter 1 · Crew arrival · Bay 01','garage'],...(archive?[['Previous workshop','Separate rehearsal save','previous']]:[]),['Market Row','Abandoned town · Street & stores',true],['Orsa Freight Yard','Practice · Depot & workshop',false]]){
     const pick=document.createElement('button')
     pick.style.cssText=button.style.cssText+';display:block;width:100%;margin:9px 0;padding:13px;text-align:left'
     pick.innerHTML='<b>'+title+'</b><br><small>'+desc+'</small>'
     pick.onclick=()=>done(value);chooser.append(pick)
    }
    status.after(chooser)
   })
   if(closed)return
   previousGarage=market==='previous'
   if(market==='garage'||previousGarage){
    garage=true;market=false
   }
   if(market||garage){
    const script=garage?'workshop172':'market141'
    await import('./'+script+'.js?v=193')
    globalThis.activeMarket141=garage?globalThis.fieldScene172:globalThis.market141
    try{room=(await import('./room127.js?v=193&'+script)).room}finally{delete globalThis.activeMarket141}
   }
  }
  let html
  if(closed)return
  if(!info.gm){
    status.textContent='Waiting for the GM to open Exploration & Combat…'
    const pc=connection();key=crypto.randomUUID()
    peer=pc.createDataChannel('orsa')
    peer.onmessage=e=>{const d=JSON.parse(e.data);if(d.error)finish(d.error);else if(port)display(d);else{waiting=d;if(d.dialogue139!==undefined)firstTalk=d.dialogue139}}
    peer.onclose=()=>finish('GM disconnected. Reopen to reconnect.')
    await api('offer',{key,sdp:await describe(pc,'offer')})
    for(let i=0;i<40&&!closed;i++){
     const {answer}=await api('poll',{key})
     if(answer){await pc.setRemoteDescription({type:'answer',sdp:answer});break}
     await wait(1200)
    }
    for(let i=0;i<100&&!closed&&!waiting;i++)await wait(120)
    if(!closed&&!waiting)return finish('No direct connection. Check that the GM is in the field and try again.')

   if(closed)return
   market=!!waiting.market141
   garage=!!waiting.workshop172
  }
  html=await load(token,scope,()=>closed||localStorage.getItem('bm.seat.v1')!==token)
  if(closed)return
  if(market||garage){
   status.textContent=garage?'Unpacking workshop…':'Unpacking Market Row…'
   const sprites=await api('market142')
   if(closed)return
   if(!sprites.car_lift_1||!sprites.nm_car_lift_1)throw Error('Field assets missing. Reload the table.')
   html=html.replace('<script src="'+location.origin+'/client127.js?v=193">','<script>Object.assign(window.pack127.frames,'+JSON.stringify(sprites).replaceAll('<','\\u003c')+')</script><script src="'+location.origin+'/client127.js?v=193">')
  }
  if(market||garage)html=html.replace('<script src="'+location.origin+'/client127.js?v=193">','<script src="'+location.origin+(garage?'/workshop172.js?v=193':'/market141.js')+'"></script><script src="'+location.origin+'/client127.js?v=193">')
  status.textContent=garage?'Opening Last Service…':market?'Loading Market Row…':'Loading Orsa Freight Yard…' 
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
  frame.src=url+'#table';stage.append(frame)
  setTimeout(()=>{if(!closed&&!port)finish('Engine did not start. Reload and try again.')},30000)
 }catch(err){finish(err.message)}
}

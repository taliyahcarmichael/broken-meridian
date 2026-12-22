import {room} from './room116.js'
const button=document.createElement('button')
button.textContent='Combat & Exploration'
button.type='button'
button.style.cssText='color:#ffdaad;background:#302b21d9;border:1px solid #bb9453;border-radius:5px;padding:6px 11px;font:15px var(--label,sans-serif);white-space:nowrap'
function attach(){
 const bar=document.querySelector('.vdesk .bar,body>section>header')
 if(!bar||button.isConnected)return
 const next=bar.querySelector('#actors')||bar.querySelector('button')
 if(next)next.after(button)
 else bar.append(button)
}
attach()
new MutationObserver(attach).observe(document.body,{childList:true,subtree:true})
const dialog=document.createElement('dialog')
dialog.style.cssText='width:380px;background:#171a1bf5;color:#efe5d1;border:1px solid #bc965e88;border-radius:10px;padding:24px;font:15px/1.6 system-ui;box-shadow:0 20px 90px #000b'
dialog.innerHTML='<strong style="color:#f1c78c">COMBAT & EXPLORATION</strong><p></p><input type=file accept=".html" hidden><button type=button style="display:block;margin-top:20px">Return to tabletop</button>'
const status=dialog.querySelector('p'),file=dialog.querySelector('input')
document.body.append(dialog)
let end
dialog.querySelector('button').onclick=()=>end?.()
dialog.oncancel=e=>{e.preventDefault();end?.()}
const wait=n=>new Promise(r=>setTimeout(r,n))
async function load(){
 const cache=await caches.open('orsa-private-115')
 const path='/__private/orsa-115'
 let data=await cache.match(path)
 if(!data){
  status.textContent='Choose Meridian-115.html from the extracted playtest ZIP. It stays on this browser.'
  file.hidden=false;file.value=''
  data=await new Promise(resolve=>file.onchange=()=>resolve(file.files[0]))
  file.hidden=true
 }
 const bytes=await data.arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')
 if(hash!=='c18a5fa53ffce12037bd824632b3a67e7014364d204008e058b9f78904b82bc6'){
  await cache.delete(path)
  throw Error('Choose the original Meridian-115.html. Close and retry.')
 }
 if(data instanceof File)await cache.put(path,new Response(bytes))
 // Pin the private player to the verified build. Update its local callsign list before drawing.
 return new TextDecoder().decode(bytes).replace('a.port1.onmessage=t=>t.data.error?', 'a.port1.onmessage=t=>(t.data.calls&&t.data.calls.forEach((n,i)=>Si[i]=String(n).replace(/[<>&]/g,"")),t.data.error)?')
}
async function describe(pc,kind){
 await pc.setLocalDescription(await (kind==='offer'?pc.createOffer():pc.createAnswer()))
 for(let i=0;i<50&&pc.iceGatheringState!=='complete';i++)await wait(80)
 return pc.localDescription.sdp
}
button.onclick=async()=>{
 if(end)return
 dialog.showModal();file.hidden=true;status.textContent='Checking Personnel…'
 const token=localStorage.getItem('bm.seat.v1')
 let scope,frame,url,port,closed=false,timer,seat,peer,world
 const peers=new Set(),pending=new Set()
 function finish(message){
  if(closed)return
  closed=true;clearInterval(timer)
  removeEventListener('message',ready);removeEventListener('pagehide',leave)
  peers.forEach(p=>p.close());seat?.leave();port?.close();frame?.remove()
  if(url)URL.revokeObjectURL(url)
  file.hidden=true
  if(message){status.textContent=message;if(!dialog.open)dialog.showModal();end=()=>{dialog.close();end=null}}
  else{dialog.close();end=null;button.focus()}
 }
 const leave=()=>finish()
 end=leave;addEventListener('pagehide',leave)
 async function api(action,extra={}){
  if(closed||token!==localStorage.getItem('bm.seat.v1'))throw Error('Session changed')
  const r=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({op:action==='list'?'list':'orsa116',scope,action,...extra})})
  const data=await r.json()
  if(!r.ok)throw Error(data.error||'Connection failed')
  return data
 }
 function display(d){
  if(closed)return
  if(frame.hidden){dialog.close();frame.hidden=false;frame.contentWindow.focus()}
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
    remote=world.join(d=>{if(c.readyState==='open'&&c.bufferedAmount<131072)c.send(JSON.stringify(d))},false,actor.id,actor)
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
   if(data.returnToTable)return leave()
   if(seat)seat.receive(data)
   else if(peer?.readyState==='open')peer.send(JSON.stringify(data))
  }
  try{
   const info=await api('enter')
   if(closed)return
   scope=info.scope
   if(info.gm){
    const save='orsa116/'+scope+'/'+info.actor.id
    world=room({read:()=>sessionStorage.getItem(save),write:s=>sessionStorage.setItem(save,s)})
    seat=world.join(display,true,'',info.actor)
    timer=setInterval(()=>{if(token!==localStorage.getItem("bm.seat.v1"))return leave();world.broadcast()},33)
    while(!closed){
     if(!info.practice)for(const offer of (await api('poll')).offers)accept(offer)
     await wait(1800)
    }
   }else{
    status.textContent='Waiting for the GM to open Combat & Exploration…'
    const pc=connection(),key=crypto.randomUUID()
    peer=pc.createDataChannel('orsa')
    peer.onmessage=e=>{const d=JSON.parse(e.data);if(d.error)finish(d.error);else display(d)}
    peer.onclose=()=>finish('GM disconnected. Reopen to reconnect.')
    await api('offer',{key,sdp:await describe(pc,'offer')})
    for(let i=0;i<40&&!closed;i++){
     const {answer}=await api('poll',{key})
     if(answer){await pc.setRemoteDescription({type:'answer',sdp:answer});break}
     await wait(1200)
    }
    for(let i=0;i<100&&!closed&&frame.hidden;i++)await wait(120)
    if(!closed&&frame.hidden)return finish('No direct connection. Check that the GM is in the yard and try again.')
    while(!closed){await wait(8000);if(!closed)await api('poll',{key})}
   }
  }catch(err){finish(err.message)}
 }
 try{
  await api('list')
  if(closed)return
  const html=await load()
  if(closed)return
  status.textContent='Loading Orsa Freight Yard…'
  frame=document.createElement('iframe');frame.hidden=true;frame.title='Combat & Exploration'
  frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;border:0;background:#101216'
  url=URL.createObjectURL(new Blob([html],{type:'text/html'}))
  addEventListener('message',ready)
  frame.src=url+'#table';document.body.append(frame)
  setTimeout(()=>{if(!closed&&!port)finish('Engine did not start. Reload and try again.')},30000)
 }catch(err){finish(err.message)}
}

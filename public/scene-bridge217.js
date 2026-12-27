// Use the table's authenticated transport, watch cursor and chat stream.
window.mountMeridianScene=function(root,gm,request,chat){
 const frame=document.createElement('iframe')
 frame.className='meridianScene'
 frame.title='Theatre of Mind'
 frame.hidden=true
 const style=document.createElement('style')
 style.textContent=`
 .sceneWorkspace{display:grid;grid-template-columns:minmax(0,1fr) auto;position:fixed;inset:var(--sceneTop,44px) 0 0;z-index:35;background:#161710}
 .sceneWorkspace[hidden],.nightWatch .sceneWorkspace{display:none}
 .sceneWorkspace>.meridianScene{position:static!important;width:100%!important;height:100%!important;min-width:0;min-height:0;border:0;background:#14160f}
 .sceneWorkspace>.conversation:not([hidden]){position:static!important;inset:auto!important;transform:none!important;align-self:stretch;min-height:0;width:clamp(270px,23vw,380px)!important;--fill:100%!important}
 .sceneWorkspace>.conversation.mini:not([hidden]){width:auto!important;align-self:end}
 .theatreOpen>.bar,.theatreOpen>header{z-index:41!important}
 @media(max-width:970px){.sceneWorkspace{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}.sceneWorkspace>.conversation:not(.mini):not([hidden]){width:100%!important;height:min(34dvh,280px)!important}.sceneWorkspace>.conversation.mini{justify-self:end}}
 `
 const workspace=document.createElement('div')
 workspace.className='sceneWorkspace'
 workspace.hidden=true
 workspace.append(frame)
 root.append(style,workspace)
 const host=root.querySelector('.conversation')
 const anchor=document.createComment('Table chat')
 if(host){
  host.before(anchor)
  const panelStyle=document.createElement('style')
  panelStyle.textContent=':host([data-scene-docked]) .panel:not([hidden]){height:100%!important;max-height:100%!important}'
  host.shadowRoot?.append(panelStyle)
 }
 function dock(){
  const active=!workspace.hidden&&!document.documentElement.classList.contains('nightWatch')
  if(!host||active===host.hasAttribute('data-scene-docked'))return
  if(active)workspace.append(host)
  else anchor.after(host)
  host.toggleAttribute('data-scene-docked',active)
 }
 function syncWorkspace(){
  dock()
  const classes=document.documentElement.classList
  if(workspace.hidden||classes.contains('nightWatch')||classes.contains('fieldActive')){
   view=null
   if(frame.hasAttribute('src'))frame.removeAttribute('src')
  }else if(room&&!frame.hasAttribute('src'))frame.src='/scene-live?v=ink5'
 }
 new MutationObserver(syncWorkspace).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 let me,round,room,scene,performer='',version=-1,roster=[],gallery=[],actors=[],view,observer=false
 const lines=new Map()
 let queue=Promise.resolve()
 const size=()=>root.style.setProperty('--sceneTop',(root.querySelector(':scope>.bar,:scope>header')?.getBoundingClientRect().bottom||44)+'px')
 const bar=root.querySelector(':scope>.bar,:scope>header')
 if(bar)new ResizeObserver(size).observe(bar)
 // The tabletop can retain Roleplay while a campaign field is running.
 let live=false,target='',pending=false,nextCheck=0,epoch=0
 async function campaign(scene){
  const token=localStorage.getItem('bm.seat.v1')
  const response=await fetch('/api/actors',{method:'POST',signal:AbortSignal.timeout(10000),
   headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify({op:'orsa116',action:'campaignScene',scene})})
  if(!response.ok||token!==localStorage.getItem('bm.seat.v1'))throw Error('Campaign scene unavailable')
  return response.json()
 }
 if(gm)root.addEventListener('click',event=>{
  if(event.isTrusted&&event.target.closest('[data-mode=Roleplay]'))
   campaign('theatre').catch(console.warn)
 },true)
 function display(){
  const hidden=frame.hidden
  frame.hidden=workspace.hidden=!room||!live||(!gm&&target!=='theatre')
  root.classList.toggle('theatreOpen',!frame.hidden)
  if(!gm&&hidden&&!frame.hidden)document.dispatchEvent(new Event('meridianSceneEnter'))
  syncWorkspace()
  size()
  if(room)paint()
 }
 async function follow(){
  if(pending||performance.now()<nextCheck)return
  pending=true
  const generation=epoch
  try{
   const {scene,gm:director}=await campaign()
   if(!live||generation!==epoch||director||!scene||scene===target)return
   const previous=target
   if((previous||scene!=='theatre')&&!window.joinMeridianField)return
   target=scene
   if(scene==='theatre'&&previous&&room)window.closeMeridianField?.()
   display()
   if(scene!=='theatre'||(previous&&!room))window.joinMeridianField(scene).catch(console.warn)
  }catch(error){console.warn(error)}
  finally{pending=false;nextCheck=generation===epoch?performance.now()+2000:0}
 }
 function reset(){
  frame.hidden=workspace.hidden=true
  dock()
  root.classList.remove('theatreOpen')
  room=scene=view=null
  frame.removeAttribute('src')
  version=-1
  lines.clear()
  roster=gallery=actors=[]
  performer=''
 }
 function merge(feed){
  if(!feed)return
  if(feed.me)me=feed.me
  if(feed.roster)roster=feed.roster
  for(const m of feed.messages||[])if(m.channel==='ic'&&(m.theatre||lines.has(m.id))&&(!lines.has(m.id)||lines.get(m.id).rev<m.rev))lines.set(m.id,m)
  for(const cut of feed.clears||[])if(cut.channel==='ic')for(const id of lines.keys())if(id<cut.id)lines.delete(id)
 }
 function paint(){
  if(!room||!view)return
  view({gm,room,scene,performer,observer,actors,gallery,roster:roster.filter(r=>r.id!==me),
   lines:[...lines.values()].filter(m=>!m.deleted&&m.theatre?.id===room.id).sort((a,b)=>a.id-b.id)})
 }
 async function action(op,params={}){
  const id=room?.id
  if(!id)throw Error('Scene closed')
  if(op==='photo')return request('theatre',{room:id,op,...params})
  const run=async()=>{
   if(room?.id!==id)throw Error('Scene changed')
   if(op==='refresh'&&gm){
    const heroes=await window.bmDirectory()
    if(room?.id!==id)return
    actors=[...heroes.map(h=>({name:h.title,key:'hero:'+h.id,portrait:window.bmPortrait(h.id)})),...actors.filter(a=>!a.key.startsWith('hero:'))]
   }else if(op==='post'){
    const result=await request('chat',{...chat.query,round,op,channel:'ic',theatre:id,...params})
    if(!result.chat)throw Error('Check your seat and speaker')
    if(room?.id!==id)return
    merge(result.chat)
    chat.update({chat:result.chat,status:'Live',round,observer})
   }else{
    const result=await request('theatre',{op,room:id,...params})
    if(!result.theatre)throw Error(result.error||'Scene save failed')
    if(room?.id!==id)return
    if(result.version>=version){
     room=result.theatre
     version=result.version
     if(result.gallery)gallery=result.gallery
    }
    root.dispatchEvent(new Event('combatResolved',{bubbles:true}))
   }
   paint()
  }
  queue=queue.then(run,run)
  return queue
 }
 function tool(which,key){
  if(which==='chat'){chat.fold(false);return}
  if(which==='end'&&gm){root.dispatchEvent(new Event('endTheatre'));return}
  if(which==='roll'&&key?.startsWith('hero:')&&window.bmActor(key.slice(5)))return
  if(which==='trade'&&!gm)which='give'
  const b=[...root.querySelectorAll('.bar button,header button')].find(b=>which==='yt'?/Music|YouTube/i.test(b.textContent):which==='trade'?b.textContent.trim().startsWith('Trades'):which==='give'?b.textContent.trim()==='Items':which==='combat'?b.hasAttribute('data-field163'):b.textContent.trim()==='Actors')
  b?.click()
 }
 frame.onload=()=>{
  if(room&&frame.contentWindow.connectScene){
   view=frame.contentWindow.connectScene(action,tool)
   paint()
  }
 }
 return {reset(){epoch++;live=false;target='';nextCheck=0;reset()},actors(map,heroes,library){
  if(!gm)return
  actors=[...heroes.map(h=>({name:h.title,key:'hero:'+h.id,portrait:window.bmPortrait(h.id)})),
   ...(map?.tokens||[]).filter(a=>!a.hero&&!a.hidden&&!a.vehicleId).map(a=>({key:a.id,name:a.name,portrait:a.theatreArt||a.portrait||a.art})),
   ...library.filter(a=>!a.hero&&!a.vehicleId).map(a=>({key:'lib:'+a.id,name:a.name,portrait:a.theatreArt||a.portrait||a.art}))]
  paint()
 },update(data){
  if(data.round&&round!==data.round){if(round)reset();round=data.round}
  live=data.status==='Live'
  if(!gm){
   if(live)follow()
   else{epoch++;target='';nextCheck=0}
  }
  const full=gm?!!data.stage:!data.unchanged&&Object.hasOwn(data,'mode')
  if(full&&data.version>=version){
   const stage=gm?data.stage:data
   const map=gm?stage.scenes.find(s=>s.id===stage.active):data.scene
   if(stage.mode!=='Roleplay'||!map){reset();return}
   const id=gm?round+'/'+(stage.theatreId||map.id):stage.theatre?.id
   if(!id)return
   if(room?.id!==id){
    lines.clear()
    chat.fold(false)

   }
   room=stage.theatre?.id===id?stage.theatre:{id,cast:[],cue:stage.theatreBlocks?.find(x=>x.scene===map.id)?.cue}
   scene={id:map.id,name:map.name,art:map.art}
   performer=data.performer||''
   gallery=stage.sceneGallery||[]
   version=data.version
  }
  if(!room)return
  if(!gm&&data.performer!==undefined)performer=data.performer
  if(data.observer!==undefined)observer=data.observer
  merge(data.chat)
  display()
 }}
}

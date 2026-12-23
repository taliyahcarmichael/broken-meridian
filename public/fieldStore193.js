// Keep one request in flight per scene. An ambiguous network failure retries
// the exact same write ID, even if newer snapshots have already arrived.
export function fieldStore(scene,initial,send){
 let version=initial.version,last=initial.raw,pending=null,attempt=null,running=null,timer=null
 let status=version?'Server saved':'Preparing server save',blocked=false,closing=false
 const schedule=delay=>{
  if(!timer&&!blocked&&!closing)timer=setTimeout(()=>{timer=null;flush()},delay)
 }
 function write(raw){
  if(raw===last&&!attempt){pending=null;return}
  pending=raw
  if(!blocked&&!running){status='Save queued';schedule(version?3500:0)}
 }
 async function drain(force){
  do{
   if(!attempt){
    if(!pending)break
    attempt={scene,version,raw:pending,writeId:crypto.randomUUID()}
    pending=null
   }
   status='Saving to server…'
   try{
    const result=await send('sceneWrite',attempt)
    if(result.version!==version+1)throw Error('Unexpected save response')
    version=result.version;last=attempt.raw;attempt=null
    if(last===pending)pending=null
    status=pending?'Save queued':'Server saved'
   }catch(e){
    blocked=[400,401,403,409,413].includes(e.status)
    status=e.status===409?'Save conflict · Reopen field':blocked?'Server save rejected':'Save failed · Retrying'
    if(!blocked)schedule(5000)
    return false
   }
  }while(force&&pending)
  if(pending)schedule(3500)
  return true
 }
 async function flush(force=false){
  clearTimeout(timer);timer=null
  if(blocked)return false
  if(running){
   const ok=await running
   if(!ok||!force)return ok
   return flush(true)
  }
  running=drain(force).finally(()=>{running=null})
  return running
 }
 return {read:()=>initial.raw,write,flush,status:()=>status,
  close(){closing=true;return flush(true)}}
}

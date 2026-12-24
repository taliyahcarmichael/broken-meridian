// All stages edit the same revisioned campaign record as the mantel and journey.
export function mountWorldClock(parent,position=''){
 const box=document.createElement('details')
 box.style.cssText='font:12px monospace;color:#ece0c4;background:#192325;border:1px solid #798681;padding:5px;z-index:2147483647;'+position
 box.innerHTML='<summary style="cursor:pointer;white-space:nowrap">World clock</summary><div style="padding:7px;min-width:170px"><output></output><div hidden><p><button data-min="-360">− shift</button> <button data-min="360">+ shift</button></p><label>Skip <input aria-label="Minutes" type="number" min="1" step="1" value="60" style="width:5em"> min</label><p><button data-dir="-1">Reverse</button> <button data-dir="1">Advance</button></p></div><small role="status"></small></div>'
 parent.append(box)
 const summary=box.querySelector('summary'),out=box.querySelector('output'),controls=out.nextElementSibling,msg=box.querySelector('small')
 let rev=-1,gm=false,busy=false,closed=false,seq=0
 const token=()=>localStorage.getItem('bm.seat.v1')
 async function request(write){
  const res=await fetch('/api/journey?'+(write?'clock':'conditions'),{method:write?'POST':'GET',cache:'no-store',headers:{Authorization:'Bearer '+token(),'Content-Type':'application/json'},body:write?JSON.stringify(write):undefined})
  const data=await res.json();if(!res.ok)throw Error(data.error||'Clock unavailable');return data
 }
 async function refresh(){
  if(!token()||closed||document.hidden)return
  const id=++seq
  try{const data=await request();if(id!==seq||closed)return
   rev=data.rev;gm=data.gm;controls.hidden=!gm
   const c=data.conditions
   summary.textContent=c?'Clock · '+c.time:'World clock'
   out.textContent=c?'Day '+c.day+' · '+c.date+' · '+['Night','Morning','Day','Evening'][Math.floor(Number(c.time.slice(0,2))/6)]:'Campaign clock unset'
   if(c)box.dispatchEvent(new CustomEvent('campaign-time',{bubbles:true,detail:c}))
  }catch{if(!closed)msg.textContent='Clock unavailable'}
 }
 box.onclick=async e=>{
  const b=e.target.closest('button');if(!b||busy||!gm)return
  const n=b.dataset.min?+b.dataset.min:+b.dataset.dir*Number(box.querySelector('input').value)
  if(!Number.isSafeInteger(n)||!n||b.dataset.dir&&Math.sign(n)!==Number(b.dataset.dir)){msg.textContent='Enter positive whole minutes.';return}
  busy=true;msg.textContent='Saving…'
  try{await request({rev,minutes:n});msg.textContent='Saved';localStorage.setItem('road.changed',String(Date.now()));window.dispatchEvent(new Event('meridian-clock'))}
  catch(err){msg.textContent=err.message}
  finally{busy=false;refresh()}
 }
 const change=e=>{if(!e.key||e.key==='road.changed')refresh()}
 box.ontoggle=()=>{if(box.open)refresh()}
 window.addEventListener('storage',change);window.addEventListener('meridian-clock',change)
 const timer=setInterval(refresh,6000);refresh()
 return ()=>{closed=true;clearInterval(timer);window.removeEventListener('storage',change);window.removeEventListener('meridian-clock',change);box.remove()}
}
if(document.querySelector('[data-world-clock]'))mountWorldClock(document.querySelector('[data-world-clock]'),'position:fixed;left:8px;top:6px')

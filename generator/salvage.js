// Inventory is derived from withdrawals. Only search flags and withdrawals persist.
const Salvage=(()=>{
 const labels={cell:'Dry cell',food:'Field ration',parts:'Spare parts',med:'Trauma dressing',helmet:'Helmet',flare:'Signal flare'}
 const fixtures={cold:'Fridge',desk:'Desk drawer',counter:'Counter',crate:'Crate',locker:'Locker',tools:'Toolbox',shelf:'Shelves',books:'Bookcase'}
 const rates={Scarce:.32,Standard:.57,Abundant:.86}
 function pool(room,role){
  if(role==='cold')return ['food']
  if(role==='tools')return ['parts','parts','parts','cell']
  if(role==='counter'||role==='desk'||role==='books')return ['cell','cell','food','med']
  if(room==='Washroom')return ['med','med','cell']
  if(['Grocery','Kitchen','Stockroom','Checkout','Lunch counter','Pantry'].includes(room))return ['food','food','cell','food','med']
  if(['Freight','Dispatch','Workshop'].includes(room))return ['parts','parts','flare','cell','helmet','parts']
  return ['cell','med','food','food']
 }
 function stock(key,room,role,rate){
  let state=2166136261
  for(const c of key)state=Math.imul(state^c.charCodeAt(0),16777619)
  const roll=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const items=pool(room,role),result={}
  for(let i=0;i<3;i++){
   const chance=roll(),item=items[Math.floor(roll()*items.length)]
   if(chance<rate*[1,.45,.15][i]&&!(item==='helmet'&&result.helmet))result[item]=(result[item]||0)+1
  }
  return result
 }
 function open(plan,level='Scarce',saved={}){
  if(!Object.hasOwn(rates,level))throw Error('Unknown supply level')
  const key='meridian:salvage:1:'+plan.type+':'+plan.requestedSeed
  const entries=[],state={},bag={}
  for(const room of plan.rooms)for(const a of room.props){
   if(!fixtures[a.role])continue
   const id=a.slot+'-'+a.role,original=stock(key+':'+id,room.name,a.role,rates[level])
   const old=saved?.[id],taken={},items={...original}
   if(old?.searched===true)for(const [item,max] of Object.entries(original)){
    const n=old.taken?.[item]
    if(Number.isInteger(n)&&n>0&&n<=max){
     taken[item]=n;bag[item]=(bag[item]||0)+n
     if(n===max)delete items[item];else items[item]-=n
    }
   }
   state[id]={searched:old?.searched===true,taken}
   const kind=a.role==='tools'?'tools':a.role==='crate'?'crate':'locker'
   entries.push({id,slot:a.slot,room:room.name,name:fixtures[a.role],kind,rect:[a.x,a.y,a.w,a.h],items})
  }
  function sync(){
   plan.version=6
   plan.loot=entries.map(e=>[e.kind,...e.rect,e.room+' · '+e.name,e.items])
   plan.salvage={key:key+':'+level,level,ids:entries.map(e=>e.id),state,bag}
  }
  function search(id){
   if(!Object.hasOwn(state,id))return false
   state[id].searched=true;return true
  }
  function take(id,item,n=1){
   const e=entries.find(e=>e.id===id)
   if(!e||!state[id].searched||!Number.isInteger(n)||n<1||!Object.hasOwn(e.items,item)||n>e.items[item])return false
   if(!(e.items[item]-=n))delete e.items[item]
   const t=state[id].taken;t[item]=(t[item]||0)+n;bag[item]=(bag[item]||0)+n
   return true
  }
  sync()
  return {entries,bag,state,search,take,sync,key:plan.salvage.key}
 }
 return {labels,open}
})()
if(typeof module!=='undefined')module.exports=Salvage

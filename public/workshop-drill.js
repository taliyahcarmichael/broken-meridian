// The GM's rehearsal has one operator and no shared save.
import './workshop172.js'
globalThis.activeMarket141=globalThis.fieldScene172

let operator
self.onmessage=async({data})=>{
 if(data.start){
  try{
   const {room}=await import('./room127.js')
   const simulation=room({drill:true,read:()=>null,status:()=>'Practice'},false,data.directory)
   operator=simulation.join(packet=>self.postMessage(packet),true,data.actor.id,data.actor)
   setInterval(simulation.broadcast,1000/30)
  }catch(error){self.postMessage({startupError:error.message})}
  return
 }
 operator?.receive(data)
}

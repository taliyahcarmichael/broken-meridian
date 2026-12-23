const fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const src=fs.readFileSync('public/room127.js','utf8')
 const {room}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
 const world=room()
 let g,p
 const host=world.join(d=>g=structuredClone(d),true)
 const guest=world.join(d=>p=structuredClone(d),false,'one')
 const cmd=m=>host.receive({cmd:'desk',epoch:g.epoch,...m})
 assert.equal(p.desk,null)
 for(const door of g.desk.gates){
 const action={op:'door',object:door.id,open:true}
 guest.receive({cmd:'desk',epoch:p.epoch,...action})
 const state=()=>g.desk.gates.find(x=>x.id===door.id)
 assert.equal(state().open,false)
 cmd(action);cmd(action)
 assert.equal(state().open,true)
 assert.equal(p.doors,g.doors)
 cmd({op:'move',n:0,x:door.x+door.w/2,y:door.y+4})
 assert.equal(state().blocked,true)
 cmd({...action,open:false});assert.equal(state().open,true)
 cmd({op:'move',n:0,x:640,y:448})
 cmd({...action,open:false});assert.equal(state().open,false)
 }
 cmd({op:'door',object:'missing',open:true});assert.equal(g.doors,0)
 cmd({op:'power',bit:421});assert.equal(g.grid.off,0)
 console.log('GM-only object commands, stale clicks, occupancy and invalid IDs passed')
})().catch(e=>{console.error(e.stack.slice(0,280));process.exitCode=1})

const assert=require('node:assert/strict')
// Pass the Pages bundle and FIELD_WORKER_OUT from server/deploy.mjs.
const bundle=i=>require('fs').readFileSync(process.argv[i],'utf8').split('// Bundled field runtime')[1]
let time=10000
const createSite=Function(bundle(2)+';return createSite')()
const fieldRoom194=Function('Math',bundle(3).split('export default')[0]+';return fieldRoom194')(Object.assign(Object.create(Math),{random:()=>0.15}))
const generated=createSite({type:'Roadside diner',history:'Siege',supplies:'Standard',encounter:'Empty',clutter:85,wear:65,seed:826})
const host={}
const sim=fieldRoom194('gen-test',()=>time,{generated,host,read:()=>null,write:()=>{},status:()=>''},[])
const gm=sim.join(()=>{},true)
const agent=sim.join(()=>{},false,'test',{id:'test',name:'Natasha',sprite:'natasha'})
const tick=()=>{time+=100;sim.broadcast()}
tick()
const units=()=>host.dump().seats.map(s=>s.p)
const p=units().find(t=>t.id===1)
gm.receive({cmd:'desk',op:'place',type:'Rifle',mode:'Manual',side:'Enemy',x:p.x+86,y:p.y})
const npc=units().at(-1)
assert.equal(npc.type,'Rifle')
gm.receive({cmd:'desk',op:'settings',n:npc.id,mode:'Hostile'})
Object.assign(p,{holstered:false,a:Math.PI,light:false})
tick()
gm.receive({cmd:"desk",op:"sky175",day:false})
const before=npc.ammo
assert.equal(before,30)
npc.slow=false // stale turn action must not block live fire
const rounds=p.ammo
agent.receive({cmd:'fire',epoch:host.dump().epoch,distance:80})
assert.equal(p.ammo,rounds-1)
tick()
assert.equal(npc.ammo,before-1)
tick()
assert.equal(npc.ammo,before-1)
gm.receive({cmd:'desk',op:'settings',n:npc.id,mode:'Manual'})
p.light=true
time+=3000
tick()
assert.equal(npc.ammo,before-1)
gm.receive({cmd:'desk',op:'settings',n:npc.id,mode:'Hostile'})
tick()
assert.equal(npc.ammo,before-2)
console.log('Hostile return fire, cooldown, manual and frontal fire passed')

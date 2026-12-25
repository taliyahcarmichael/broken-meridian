const assert=require('node:assert/strict')
// Pass the Pages bundle and FIELD_WORKER_OUT from server/deploy.mjs.
const bundle=i=>require('fs').readFileSync(process.argv[i],'utf8').split('// Bundled field runtime')[1]
let time=10000
const createSite=Function(bundle(2)+';return createSite')()
const fieldRoom194=Function('Math',bundle(3).replace('host.dump=','host.fixture={blocks,hearNoise,visible137};host.dump=').split('export default')[0]+';return fieldRoom194')(Object.assign(Object.create(Math),{random:()=>0.15}))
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
// Replace only the geometry for deterministic field exercises.
const {blocks,hearNoise,visible137}=host.fixture
blocks.length=0
Object.assign(units()[0],{x:45,y:45})
Object.assign(p,{x:200,y:200,light:true})
Object.assign(npc,{x:350,y:200,a:Math.PI,fireAt:time+2600})
blocks.push([265,210,16,80])
tick()
assert.equal(npc.tactic?.kind,'hide')
assert(!visible137(p,npc.tactic.goal))
let peek=false
for(let i=0;i<22;i++){tick();peek||=npc.tactic?.kind==='peek'}
assert(peek&&visible137(p,npc))
blocks.length=0
gm.receive({cmd:'desk',op:'place',type:'Scout',mode:'Hostile',side:'Enemy',x:350,y:150})
const scout=units().at(-1)
Object.assign(scout,{a:Math.PI,fireAt:time+2300})
tick()
assert.equal(scout.tactic?.kind,'flank')
const startY=scout.y
for(let i=0;i<7;i++)tick()
assert(Math.abs(scout.y-startY)>30)
scout.mode='Passive'
Object.assign(npc,{x:310,y:200,a:0,tactic:null,contact:null,fireAt:0})
blocks.push([240,120,12,160])
hearNoise(p,500)
p.y=350
const ammo=npc.ammo
tick()
assert.equal(npc.contact.y,200)
assert(npc.x<310)
assert.equal(npc.ammo,ammo)
npc.ammo=npc.loaded[npc.slot]=0
const spare=npc.reserve[npc.slot]
tick()
assert.equal(npc.action.name,'reload')
for(let i=0;i<22;i++)tick()
assert(npc.ammo>0&&npc.reserve[npc.slot]<spare)
console.log('Cover, peek, flank, obstructed sound investigation and reload passed')

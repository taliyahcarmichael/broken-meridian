const fs=require('node:fs'),assert=require('node:assert/strict')
const {trauma,rescueAlly}=Function(fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';return {trauma,rescueAlly}')()
const medic={id:1,x:0,y:0,health:4,slow:true,carrying:-1,bag:{med:1},sides:[12,12]}
const target={id:2,x:10,y:0,rider:-1,health:0,tried:[],bleed:0}
const seats=new Map([[1,{p:medic,key:'medic'}],[2,{p:target}]])
const care=trauma(seats),attempt=()=>care.act(seats.get(1),target,'aid',1,0,()=>true)
for(const [type,side] of [['Zombie','Enemy'],['Zombie','Crew'],['Cinderback','Crew'],['Rifle','Enemy']]){
 Object.assign(target,{type,side});assert.equal(rescueAlly(medic,target),false);attempt();assert(!medic.action);assert(medic.slow)
}
Object.assign(target,{type:'Rifle',side:'Crew',dead:true});attempt();assert(!medic.action)
target.dead=false;attempt();assert.equal(medic.action.name,'aid')
target.side='Enemy';care.finish(medic,medic.action,()=>true);assert.equal(target.health,0);assert.equal(medic.bag.med,1)
target.side='Crew';target.prone=true;Math.random=()=>0.99;care.finish(medic,medic.action,()=>true);assert(target.health>0);assert.equal(target.prone,false)
console.log('Revive rejected zombies and enemies, rechecked allegiance on completion, and revived a downed ally')

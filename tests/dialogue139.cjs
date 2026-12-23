const assert=require('node:assert/strict'),fs=require('node:fs')
const {room}=Function(fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';return {room}')()
const actors=[{id:'n1',name:'Dispatcher'},{id:'p1',name:'Iris',grades:{EMP:'B',Persuasion:'C'}}]
const w=room(null,false,actors)
function join(gm,actor){
 const x={}
 const seat=w.join(d=>{x.frame=d;if(d.dialogue139!==undefined)x.scene=structuredClone(d.dialogue139)},gm,actor?.id,actor)
 x.send=m=>seat.receive({epoch:x.frame.epoch,...m})
 x.talk=(op,m={})=>x.send({cmd:'dialogue139',op,scene:x.scene?.id,...m})
 return x
}
const g=join(true),p=join(false,actors[1])
const n=g.frame.desk.units.find(u=>g.frame.calls[u.id]==='Dispatcher').id
p.talk('start',{n});assert.ok(!g.frame.paused)
g.send({cmd:'mode'});const turn=g.frame.turn
g.talk('start',{n});assert.ok(g.frame.paused&&p.frame.paused)
assert.equal(p.scene.lead.file,'n1')
assert.equal(p.scene.cast,undefined)
g.send({cmd:'end'});g.send({cmd:'desk',op:'pause'})
p.talk('end');assert.ok(g.frame.paused)
p.talk('line',{text:'Who are you?',n,voice:'af_heart'})
assert.equal(g.scene.lines[0].file,'p1')
assert.equal(g.scene.lines[0].name,'Iris')
g.talk('speaker',{n,voice:'af_heart'})
g.talk('line',{text:'Welcome.'})
assert.equal(p.scene.lines.at(-1).voice,'af_heart')
g.talk('check',{skill:'Persuasion',n:p.frame.id})
assert.match(p.scene.lines.at(-1).text,/Persuasion.*\d+ \+ \d+/)
g.talk('audience',{n:p.frame.id,include:false})
assert.ok(p.scene.waiting)
p.talk('line',{text:'unauthorized'})
assert.equal(g.scene.lines.length,3)
g.talk('speaker',{n:-1});g.talk('line',{text:'A siren sounds.'})
assert.ok(!p.scene.lines)
g.talk("audience",{n:p.frame.id,include:true});assert.equal(p.scene.lines.length,3)
g.talk('end');assert.equal(p.scene,null);assert.ok(!g.frame.paused);assert.equal(g.frame.turn,turn)
g.send({cmd:'desk',op:'pause'});g.talk('start');g.talk('end');assert.ok(g.frame.paused)
console.log('Dialogue permissions, portraits, tests, audience, pause and turn restoration passed')

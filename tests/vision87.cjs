const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../public/_worker.js','utf8')
const battle=require('node:vm').runInNewContext(src.slice(src.lastIndexOf('const battle77='))+'\nbattle77')
const a={id:'a',x:10,y:30,kind:'Ally'},b={...a,id:'b',x:25},enemy={...b,kind:'Enemy',x:30,id:'c'}
const s={feetWide:240/.3048,lighting:{darkness:85},drill78:true,tokens:[a,b,enemy],ops:{units:[a,b,enemy],grid:'#'.repeat(520),cols:26,index:0,log:[{ids:['c'],text:'hidden'}]}}
const view=(id,v)=>s.tokens.filter(battle.allowed(s,t=>t.id===id,v)).map(t=>t.id)
assert.deepEqual(view('a'),['a'])
assert.deepEqual(view('b'),['b','c'])
assert.deepEqual(view('a',{lamp:true,angle:0}),['a','b','c'])
assert.deepEqual(view('a',{lamp:true,angle:Math.PI}),['a'])
assert.deepEqual(view('a',{nv:true}),['a','b','c'])
assert.deepEqual(view('unassigned',{nv:true}),[])
assert.equal(battle.view(s,[a]).log.length,0)
enemy.x=43
assert.deepEqual(view('a',{lamp:true,angle:0}),['a','b'])
assert.deepEqual(view('a',{nv:true}),['a','b','c'])
enemy.x=55
assert.deepEqual(view('a',{nv:true}),['a','b'])
s.lighting.darkness=0
assert.deepEqual(view('a'),['a','b','c'])
s.ops.units[0].down=true
assert.deepEqual(view('a'),['a'])
console.log('Independent player views, lamp cone, night vision, downed observer and log redaction passed')

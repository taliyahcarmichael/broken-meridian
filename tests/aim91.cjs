const assert=require('node:assert/strict')
const vm=require('node:vm')
const src=require('node:fs').readFileSync(__dirname+'/../public/combat91.js','utf8')
const user={id:'me',kind:'Ally'},near={id:'near',kind:'Enemy'},far={id:'far',kind:'Enemy'}
const scene={tokens:[user,far,near],ops:{units:[user,near,far]}}
let fired,blocked=false
const rect=(x,y=0)=>({left:x-10,top:y-10,width:20,height:20})
const positions={me:rect(0),near:rect(60),far:rect(120)}
const click=vm.runInNewContext(src.slice(src.indexOf(' function inspect(e)'),src.indexOf(" for(const event of ['contextmenu'"))+'\ninspect',{
 scene,actor85:()=>user,ride:null,moving:false,frame:{contains:()=>true},map:{matches:()=>false,getBoundingClientRect:()=>rect(0),clip87:()=>blocked?.25:1},
 piece85:id=>({getBoundingClientRect:()=>positions[id]}),draw(){},shoot88:t=>fired=t.id
})
function aim(x,y=0){
 fired=null
 click({clientX:x,clientY:y,target:{closest:()=>null},type:'pointerdown',button:0,detail:1,preventDefault(){},stopImmediatePropagation(){}})
 return fired
}
assert.equal(aim(210),'near')
assert.equal(aim(30),'near')
assert.equal(aim(-210),null)
assert.equal(aim(210,85),null)
blocked=true
assert.equal(aim(210),null)
blocked=false
near.kind='Ally'
assert.equal(aim(210),null)
near.down=true
assert.equal(aim(210),'far')
console.log('Sight line picks nearest standing contact and respects blockers and allies')

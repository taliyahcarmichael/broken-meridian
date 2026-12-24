const fs=require('node:fs'),assert=require('node:assert/strict')
for(const file of ['room127','client127']){
 const src=fs.readFileSync('public/'+file+'.js','utf8')
 const shot=Function('gun137','eye137','visible137','trace137',src.slice(src.indexOf('function shot137('),src.indexOf('function obstructs137('))+';return shot137')(()=>160,()=>190,()=>true,(x,y,a,max)=>max)
 const actor={id:0,x:100,y:100},front={id:8,type:'Zombie',x:140,y:100,health:1},back={id:9,type:'Zombie',x:180,y:100,health:4}
 assert.equal(shot(actor,0,200,[back,front]).target,front)
 front.health=0
 assert.equal(shot(actor,0,200,[front,back]).target,back)
 assert.equal(shot(actor,0,200,[front]).len,200)
}
console.log('Live front zombie intercepted the shot. With zero health it was skipped by both simulation and aim preview.')

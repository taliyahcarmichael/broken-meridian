const assert=require('node:assert/strict')
require('../public/workshop172.js')
const {tractor:r,walls,props,width,height}=fieldScene172
const blocks=[...walls,...props],driver={id:0}
for(const direction of [-1,0,1]){
 const v=r.create()
 v.running=true;v.seats[0]=driver.id
 const target=direction<0?1.55:3.12
 const step=steer=>r.drive(v,driver,[steer,-1,88],[driver],blocks,-1)
 let ticks=0
 while(direction?Math.abs(v.a)<target:v.x<1950){
  assert.ok(++ticks<3000)
  assert.ok(step(direction)>0,'Rig stopped at '+v.x+','+v.y)
  const eye=r.eye(v.trailer),pin=r.hitch(v)
  assert.ok(Math.hypot(pin.x-eye.x,pin.y-eye.y)<1e-6)
 }
 if(direction>0){
  for(let i=0;i<500;i++)assert.ok(step(0)>0)
  assert.ok(v.x<600&&v.y>1150&&v.y<height)
 }else if(!direction){
  while(step(0)>0)assert.ok(v.x<width)
  assert.ok(v.x>2000&&v.x<width)
 }else assert.ok(v.y<180&&v.x>1200)
}
console.log('Loaded tanker clears workshop, north turn, south U-turn, bypass and map edge passed')

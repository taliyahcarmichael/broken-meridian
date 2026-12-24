// Supplemental field clips. Coordinates are native pixels, facing up.
// Each key sets the two hands, two boots, torso lean and head offset.
globalThis.natashaPoses=(()=>{
 const stand=[-10,3,10,3,-5,7,5,7,0,0]
 const crouch=[-10,-3,9,-4,-8,9,8,7,3,2]
 const prone=[-10,-10,10,-8,-6,22,6,23,9,-3]
 const side=[-5,-4,1,-6,-8,18,-1,22,8,-1]
 const chair=[-8,-4,8,-4,-6,-11,7,-10,2,1]
 const rest=[-6,-5,-2,-7,-7,18,-2,21,8,-1]
 const aid=[-4,-13,7,-12,-8,10,7,4,3,-2]
 const reach=[-6,-6,10,-13,-6,7,6,7,1,-1]
 const clips={}
 function add(name,label,ms,keys,item=''){clips[name]={label,ms,keys,item}}
 add('guard','Unarmed guard',800,[[-9,-8,8,-7,-6,7,5,4,0,0],[-8,-7,9,-9,-6,7,5,4,0,-1]])
 add('swing','Melee weapon swing',650,[stand,[-9,-6,16,4,-8,8,5,3,1,1],[-7,-3,-4,-17,-5,7,7,1,0,-2],stand],'baton')
 add('block','Block',650,[stand,[-6,-12,2,-14,-7,8,7,5,1,0],stand])
 add('shove','Shove',580,[crouch,[-8,-17,8,-17,-6,9,6,5,1,-3],stand])
 add('crouchDown','Lower to crouch',380,[stand,crouch])
 add('rise','Rise to standing',460,[prone,crouch,stand])
 add('goProne','Drop prone',480,[stand,aid,prone])
 add('crawl','Belly crawl',900,[[-12,-14,9,-5,-8,22,8,16,9,-3],[-9,-5,12,-14,-8,16,8,22,9,-2]])
 add('proneIdle','Prone, empty hands',1400,[prone,[-10,-10,10,-8,-6,22,6,23,10,-3]])
 add('crouchIdle','Crouched idle',1200,[crouch,[-10,-3,9,-4,-8,9,8,7,3,1]])
 add('lowWalk','Crouched walk',740,[[-10,-4,8,-2,-7,3,7,11,3,1],[-9,-2,10,-5,-7,11,7,3,3,2]])
 add('punch','Unarmed strike',490,[stand,[-9,-6,13,1,-5,8,7,4,1,1],[-9,-6,5,-18,-5,8,7,2,0,-2],stand])
 add('subdue','Takedown',790,[crouch,[-12,-12,12,-13,-6,7,8,6,3,-1],[-3,-12,4,-14,-6,9,7,8,5,-2],crouch])
 add('drag','Drag casualty',780,[[-8,-13,7,-13,-7,9,5,4,2,2],[-8,-14,7,-14,-7,4,5,9,2,2]])
 add('vaultLand','Vault landing',420,[[-9,-15,10,-15,-7,12,7,2,5,-3],crouch,stand])
 add('ladder','Climb ladder',700,[[-8,-15,8,-4,-6,7,6,14,3,-2],[-8,-4,8,-15,-6,14,6,7,3,-1]])
 add('descend','Descend ladder',780,[[-8,-13,8,-4,-6,14,6,6,3,-1],[-8,-13,8,-4,-6,6,6,14,3,-2]])
 add('sitDown','Sit down',480,[stand,crouch,chair])
 add('sit','Seated passenger',1400,[chair,[-8,-4,8,-4,-6,-11,7,-10,2,0]])
 add('drive','Hands on wheel',920,[[-8,-12,8,-12,-6,-10,6,-10,2,0],[-9,-10,7,-14,-6,-10,6,-10,2,0]])
 add('standUp','Stand from seat',480,[chair,crouch,stand])
 add('lie','Lie on bunk',640,[chair,crouch,side,rest])
 add('sleep','Sleep on bunk',1800,[rest,[-6,-5,-2,-7,-7,18,-2,21,9,0]])
 add('wake','Wake and rise',720,[rest,side,chair,stand])
 add('jam','Clear weapon jam',850,[reach,[-2,-10,7,-6,-6,7,6,7,1,-1],reach],'rifle')
 add('stagger','Hit and stagger',420,[stand,[-14,4,11,8,-8,10,4,4,4,3],crouch,stand])
 add('fall','Fall',590,[stand,crouch,[-13,1,8,-3,-9,13,5,17,6,2],prone])
 add('down','Downed breathing',1450,[side,[-5,-4,1,-6,-8,18,-1,22,9,0]])
 add('death','Death hold',1000,[[-13,0,8,-8,-9,22,7,17,9,-2]])
 add('aid','Kneeling first aid',720,[aid,[-4,-10,6,-10,-8,10,7,4,4,0]])
 add('reach','Reach and operate',720,[stand,reach,reach,stand])
 add('pickup','Pick up or put down',720,[stand,crouch,aid,crouch,stand])
 add('eat','Eat ration',1050,[[-6,-2,8,1,-5,7,5,7,0,0],[-4,-9,6,-3,-5,7,5,7,0,1]],'ration')
 add('drinkSoda','Open and drink soda',1600,[reach,[-4,-8,5,-8,-5,7,5,7,1,-1],[-8,2,3,-11,-5,7,5,7,0,1],[-8,3,2,-12,-5,7,5,7,0,2],stand],'can')
 add('drink','Drink',1150,[reach,[-6,2,4,-11,-5,7,5,7,0,1]],'cup')
 add('wash','Wash and decontaminate',920,[[-6,-10,8,-2,-6,6,6,8,0,-1],[-7,-1,5,-10,-6,6,6,8,0,0]])
 add('toilet','Use toilet',1050,[chair,[-7,-3,7,-3,-6,-10,6,-10,3,2]])
 const cache=new Map()
 function frame(name,index){
  const def=clips[name],key=name+'/'+index
  if(cache.has(key))return cache.get(key)
  const once=['drinkSoda','punch','subdue','vaultLand','fall','rise','goProne','crouchDown','sitDown','standUp','lie','wake','stagger','shove','swing','block'].includes(name)
  const t=once?index/11*(def.keys.length-1):index/12*def.keys.length,i=Math.floor(t),a=def.keys[i],b=def.keys[(i+1)%def.keys.length],f=t-i
  const [lx,ly,rx,ry,lf,lfy,rf,rfy,lean,head]=a.map((v,j)=>Math.round(v+(b[j]-v)*f))
  const img=document.createElement('canvas');img.width=img.height=64
  const c=img.getContext('2d');c.translate(32,32)
  function bar(x,y,u,v,width,dark,mid,light){
   const steps=Math.max(1,Math.abs(u-x),Math.abs(v-y))
   for(const [w,col,offset] of [[width+2,'#201e20',0],[width,dark,0],[Math.max(1,width-2),mid,-1],[1,light,-1]]){
    c.fillStyle=col
    for(let n=0;n<=steps;n++)c.fillRect(Math.round(x+(u-x)*n/steps-w/2)+offset,Math.round(y+(v-y)*n/steps-w/2),w,w)
   }
  }
  for(const [sign,foot,fy] of [[-1,lf,lfy],[1,rf,rfy]]){
   const kneeX=Math.round((foot+sign*5)/2)+sign*2,kneeY=Math.round((fy+lean)/2)
   bar(sign*3,lean,kneeX,kneeY,6,'#444537','#625e48','#78755a')
   bar(kneeX,kneeY,foot,fy,5,'#4d4a39','#68664d','#837c59')
   bar(foot,fy,foot,fy-3,4,'#42382c','#65503a','#836846')
  }
  bar(0,lean+2,0,head+1,11,'#594e3f','#84745a','#a69470')
  bar(-7,head+1,7,head+1,7,'#76664e','#aa9776','#c1ae89')
  for(const [sign,hx,hy] of [[-1,lx,ly],[1,rx,ry]]){
   const ex=Math.round((sign*9+hx)/2)+sign*2,ey=Math.round((head+hy)/2)+3
   bar(sign*8,head+1,ex,ey,5,'#75664f','#a18a6a','#b7a17c')
   bar(ex,ey,hx,hy,3,'#70624e','#988668','#bca580')
   bar(hx,hy,hx,hy-1,3,'#76533d','#b28662','#cda17b')
  }
  if(def.item==='baton')bar(rx,ry,rx+5,ry-12,2,'#383632','#716d5e','#a09884')
  if(def.item==='rifle')bar(rx,ry+4,rx-4,ry-17,3,'#282b2c','#474a46','#726958')
  if(def.item==='can')bar(rx,ry,rx,ry-3,3,'#493e37','#b56e52','#c6c2a8')
  if(def.item==='cup'||def.item==='ration')bar(def.item==='cup'?rx:lx,def.item==='cup'?ry:ly,def.item==='cup'?rx:lx,(def.item==='cup'?ry:ly)-2,4,'#535349','#858473','#b0ab93')
  // Hair and goggles are composited by the same wardrobe pass as her weapon frames.
  bar(0,-2,0,2,8,'#49382f','#77634b','#9a805f')
  cache.set(key,img);return img
 }
 return {clips,frame}
})()

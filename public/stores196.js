// Shared by Personnel, Tabletop and the server. Rows use the Personnel sheet schema.
function stores196(){
 const list=[]
 function add(group,key,row,meridian=false){
  const id=key+'-'+row[0].toLowerCase().replace(/[^a-z0-9]+/g,'-')
  list.push({id,group,key,row,name:row[0],units:row[key==='arms'?12:2],meridian})
 }
 function gun(name,type,ammo,mag,rof,damage,crit,range,mod,units,rel=5,blast='—'){
  add(type,'arms',[name,type,ammo,mag,mag,rel,rof,damage,crit,blast,range,mod,units,'Combat',''])
 }
 gun('M9','Pistol','9x19',15,2,1,2,2,1,.5)
 gun('M1911A1','Pistol','.45',7,2,2,3,2,1,.5)
 gun('PM','Pistol','9x18',8,2,1,3,2,2,.5)
 gun('PSM','Pistol','5.45x18',8,2,1,4,2,2,.25)
 gun('Police pistol','Pistol','9x19',17,2,1,2,2,1,.5)
 gun('Uzi','SMG','9x19',32,4,1,2,3,1,1)
 gun('PP-19','SMG','9x18',64,5,1,3,3,2,1)
 gun('Vz 61','SMG','7.65x17',20,6,1,3,2,2,.5)
 gun('AKM','Assault rifle','7.62x39',30,4,2,3,5,0,1)
 gun('AK-74','Assault rifle','5.45x39',30,5,2,3,6,0,1)
 gun('M16A1','Assault rifle','5.56x45',30,6,2,3,5,0,1)
 gun('M16A2','Assault rifle','5.56x45',30,3,2,3,6,0,1)
 gun('FAMAS','Assault rifle','5.56x45',25,6,2,3,5,0,1)
 gun('M4','Carbine','5.56x45',30,3,2,3,4,0,1)
 gun('M4A1','Carbine','5.56x45',30,6,2,3,4,0,1)
 gun('FN FAL','Battle rifle','7.62x51',20,4,3,4,8,0,2)
 gun('M21','Sniper rifle','7.62x51',20,2,3,3,10,0,2)
 gun('M40A3','Sniper rifle','7.62x51',5,1,3,3,12,0,2)
 gun('SVD-63','Sniper rifle','7.62x54',10,2,3,3,10,0,2)
 gun('PSG-1','Sniper rifle','7.62x51',20,2,3,3,12,0,2)
 gun('M82A1','Sniper rifle','.50 M2',10,1,4,3,20,0,3)
 gun('Bolt-action rifle','Hunting rifle','.30-06',5,1,3,4,10,0,1)
 gun('Lever-action rifle','Hunting rifle','.30-30',8,1,3,4,5,0,1)
 gun('Pump-action shotgun','Shotgun','12 GA',5,1,3,4,2,1,1)
 gun('Semi-auto shotgun','Shotgun','12 GA',5,2,3,4,2,1,1)
 gun('Double-barrelled shotgun','Shotgun','12 GA',2,1,3,4,2,1,1)
 gun('RPK','LMG','7.62x39',75,4,2,3,6,0,2)
 gun('RPK-74','LMG','5.45x39',45,5,2,3,7,0,2)
 gun('M249','LMG','5.56x45',200,6,2,3,6,0,2)
 gun('M60','GPMG','7.62x51',100,4,3,4,8,0,3,4)
 gun('PKM','GPMG','7.62x54',100,5,3,4,8,0,3)
 gun('M79','Launcher','40x46',1,1,3,3,5,0,1,5,'D')
 gun('GP-25','Launcher','40mm',1,1,3,4,4,0,1,5,'D')
 function gear(group,loc,rows,custom=false){
  for(const [name,units,note=''] of rows)add(group,'gear',[name,1,units,loc,note],custom)
 }
 gear('Ammunition','Combat',list.filter(x=>x.row[4]>1&&x.row[4]<=45&&x.group!=='Shotgun').map(x=>['Spare magazine · '+x.name,.25,x.row[4]+' rounds · '+x.row[2]]))
 gear('Ammunition','Combat',list.filter(x=>x.key==='arms'&&x.row[4]>45).map(x=>[(x.group==='SMG'||x.name==='RPK'?'Spare magazine · ':'Ammo belt · ')+x.name,(x.group==='SMG'||x.name==='RPK') ? .25 : 1,x.row[4]+' rounds · '+x.row[2]]))
 gear('Ammunition','Combat',list.filter(x=>x.key==='arms'&&['Shotgun','Launcher'].includes(x.group)).map(x=>['Reload · '+x.name,.25,x.row[4]+' rounds · '+x.row[2]]),true)
 gear('Field gear','Backpack',[['Backpack',0],['Sleeping bag',1],['Blanket',1],['Small tent',4],['Large tent',8],['Fishing gear',1],['Thermal fatigues',1]])
 gear('Provisions','Backpack',[['Water ration',.5,'One day'],['Food ration',.25,'One day']])
 gear('Protection','Combat',[['Steel helmet',1,'Head · armour 1'],['Kevlar helmet',.5,'Head · armour 1'],['Flak jacket',1,'Torso · armour 1'],['Plate vest',3,'Torso · armour 2'],['Protective mask',.5,'Gas mask'],['Fatigues',0]])
 gear('Medical','Combat',[['Personal medkit',.25,'Single use']])
 gear('Medical','Backpack',[['Doctor’s medical kit',2],['Surgical instruments',1]])
 gear('Medical','Tiny',[['Antibiotics',0,'One dose']])
 gear('Tools','Backpack',[['Basic tools',2],['Vehicle tools',3],['Weapon tools',2],['Weapon spare part',.5],['Vehicle spare part',1],['Electronic spare part',.5],['General spare part',1]])
 gear('Power','Stored',[['Small generator',5],['Large generator',50]])
 gear('Observation','Combat',[['Binoculars',.5]])
 gear('Close combat','Combat',[['Knife',.25,'Damage 2 · Crit 3 · Armour +1'],['Axe',1,'Damage 3 · Crit 3 · Armour +1']])
 // Campaign additions and local equipment profiles.
 gear('Protection','Combat',[['Road mask',.5],['Gas mask filter',.25],['Hazmat suit',2],['Flak vest',2],['Winter coat',1],['Work gloves',.25],['Rain poncho',.5]],true)
 gear('Medical','Backpack',[['Aid satchel',1],['Field dressing',.25],['Splint',.5],['Anti-radiation medication',.25],['Trauma kit',1]],true)
 gear('Observation','Combat',[['Field radio',2],['Geiger counter',.5],['Night vision goggles',.5],['Flashlight',.25],['Compass',.25],['Road atlas',.25]],true)
 gear('Field gear','Backpack',[['Water purifier',1],['Canteen',.25,'Empty'],['Rope',1],['Mess tin',.25],['Bedroll',1],['Cooking stove',1],['Fuel bottle',.5]],true)
 gear('Power','Stored',[['Vehicle battery',5],['Folding solar panel',3],['Portable generator',6],['Power cable',1],['Battery cells',.25]],true)
 gear('Vehicle supplies','Stored',[['Diesel can',6,'20 L'],['Water drum',7,'20 L'],['Transfer hose',1],['Air filter',1],['Tow cable',2],['Spare wheel',5],['Hydraulic jack',3],['Armour plate',5],['Gas cylinder',4]],true)
 gear('Ammunition','Combat',[['12 GA shells',.25,'Five shells'],['Smoke grenade',.5],['Signal flare',.25],['Fragmentation grenade',.5]],true)
 gear('Tools','Combat',[['Suppressor',.5,'80 shots · fit in Stealth']],true)
 gear('Field gear','Backpack',[['Scout pack',.5,'Spare pack'],['Field pack',1,'Spare pack'],['Expedition pack',2,'Spare pack']],true)
 function issue(f,id,qty=1){
  const item=list.find(x=>x.id===id)
  if(!item||!Number.isInteger(qty)||qty<1||qty>99||item.key==='arms'&&qty!==1)throw Error('Invalid item or quantity')
  const rows=f[item.key]??=[]
  const row=[...item.row]
  if(item.key==='gear'){
   const i=rows.findIndex(r=>r[0]===row[0]&&r[2]===row[2]&&r[3]===row[3]&&r[4]===row[4])
   if(i>=0){
    const total=Number(rows[i][1])+qty
    if(!Number.isSafeInteger(total)||total>9999)throw Error('Check stack quantity')
    rows[i][1]=total
    return i
   }
   row[1]=qty
  }
  if(rows.length>=300)throw Error('Sheet is full')
  return rows.push(row)-1
 }
 return {list,issue}
}

// sim.ts
var width = 1280;
var height = 896;
var dt = 1 / 120;
var blocks = [];
function add(x, y, w, h, type = 0) {
  blocks.push([x, y, w, h, type]);
}
var props = [];
function prop(x, y, w, h, key, turn = 0) {
  props.push([x, y, w, h, key, turn]);
  const z=propZ137(key); blocks.push(Object.assign([x,y,w,h,z<=125?6:5,z],{spriteKey:key}));
}
function wall(x, y, w, h) {
  add(x, y, w, h, 4);
}
const street141=globalThis.activeMarket141;
width=street141?.width||width;height=street141?.height||height;
function nearBlocks(x,y,r=32){
 return street141?.streamed?blocks.concat(street141.nearby(x-r,y-r,x+r,y+r)):blocks
}
function rayBlocks(x,y,dx,dy,len){
 return street141?.streamed?blocks.concat(street141.rayNearby(x,y,dx,dy,len)):blocks
}

const rig173=street141?.tractor;let truck173
if(street141)street141.build(wall,prop);else{
wall(256, 48, 720, 16);
wall(256, 64, 16, 125);
wall(256, 246, 16, 82);
wall(272, 312, 280, 16);
wall(676, 312, 156, 16);
wall(888, 312, 88, 16);
wall(960, 64, 16, 248);
wall(720, 64, 16, 115);
wall(720, 232, 16, 80);
for (let i = 0; i < 4; i++) {
  prop(290 + i * 102, 69, 93, 43, "warehouse_shelves_" + (3 + i));
  prop(300 + i * 93, 164, 42, 87, "warehouse_shelves_" + (10 + i), 1);
}
prop(276, 278, 71, 31, "generator_medium_1");
prop(454, 274, 64, 33, "shelves_2_2");
prop(682, 271, 34, 34, "pallet_5");
prop(535, 385, 60, 22, "locker_series");
prop(688, 468, 35, 28, "field_crate");
prop(387, 259, 35, 28, "field_crate");
prop(756, 67, 96, 25, "locker_series");
prop(870, 68, 86, 25, "locker_series");
for (const x of [759, 864]) {
  prop(x, 143, 79, 40, "table_office_1");
  prop(x + 28, 188, 25, 23, "office_chair_1");
}
prop(744, 276, 73, 30, "shelves_2_2");
prop(920, 253, 36, 53, "toolbox_1");
prop(650, 388, 68, 18, "sandbags_3_6");
prop(457, 494, 68, 18, "sandbags_3_6");
prop(960, 388, 68, 18, "sandbags_3_6");
prop(362, 335, 68, 21, "sandbags_3_6");
prop(725, 334, 55, 37, "trash_can_10");
prop(783, 345, 21, 18, "trash_bag_2");
prop(525, 341, 20, 20, "barrel_top_1");
prop(503, 354, 20, 20, "barrel_top_2");
wall(340, 572, 16, 254);
wall(356, 810, 545, 16);
wall(340, 556, 168, 16);
wall(621, 556, 280, 16);
wall(885, 572, 16, 82);
wall(885, 730, 16, 80);
prop(359, 576, 115, 49, "generator_1");
prop(636, 576, 100, 43, "warehouse_shelves_8");
prop(744, 576, 101, 43, "warehouse_shelves_15");
prop(392, 680, 65, 121, "car_1");
prop(519, 685, 65, 121, "car_1", 2);
prop(678, 687, 60, 114, "forklift_1_body");
prop(780, 764, 94, 42, "warehouse_shelves_11");
prop(475, 748, 27, 26, "toolbox_1");
prop(372, 519, 34, 34, "pallet_3");
prop(408, 519, 34, 34, "pallet_9");
prop(665, 495, 155, 56, "truck_cab_trailer1", 1);
for (let i = 0; i < 3; i++) prop(844 + i * 22, 531, 20, 20, "barrel_top_1");
prop(1132, 25, 92, 370, "train_car_1");
prop(1132, 500, 92, 370, "train_car_1", 2);
for (let i = 0; i < 3; i++) add(948, 532 + i * 97, 143, 64, i);
prop(1e3, 217, 51, 97, "forklift_1_body");
prop(1038, 345, 36, 52, "dumpster_opened");
for (let i = 0; i < 2; i++) add(65, 84 + i * 102, 145, 64, 2 - i);
add(180, 532, 64, 156, 0);
prop(243, 330, 38, 49, "dumpster_opened");
for (const [x, y] of [[75, 326], [72, 577], [101, 741], [216, 777], [72, 815], [295, 725]]) prop(x - 30, y - 30, 60, 60, "tree_3_1");
}
function spawn() {
  return { x: rig173?420:640, y: rig173?432:448, vx: 0, vy: 0, distance: 0 };
}
function step(p, dx, dy, speed) {
  const n = Math.hypot(dx, dy) || 1;
  const ax = dx / n * speed - p.vx, ay = dy / n * speed - p.vy;
  const k = Math.min(1, (dx || dy ? 950 : 1450) * dt / (Math.hypot(ax, ay) || 1));
  p.vx += ax * k;
  p.vy += ay * k;
  const x = p.x, y = p.y;
  for (const axis of ["x", "y"]) {
    const v = axis === "x" ? "vx" : "vy";
    p[axis] += p[v] * dt;
    if (p[axis] < 24 || p[axis] > (axis === "x" ? width : height) - 24 || truck173&&(rig173.inside(truck173,p)||truck173.line===p.id&&Math.hypot(p.x-886,p.y-738)>570||truck173.hose===p.id&&Math.hypot(p.x-(rig173.pump?.x??560),p.y-(rig173.pump?.y??752))>420) || nearBlocks(p.x,p.y).some(b=>obstructs137(b,p.x,p.y,eye137(p)))) {
      p[axis] = axis === "x" ? x : y;
      p[v] = 0;
    }
  }
  return Math.hypot(p.x - x, p.y - y);
}
// Vertical units are independent of map pixels. Layout blocks store height and bottom Z.
function propZ137(name){
 if(name.startsWith('site_window_site'))return 88
 if(name.includes('_site')&&/^(site_basin|kit_(double|single|toilet|radio|heat|aid|kitchen|drum|boiler|gas|gen)|chair_|table_round|basket_|plant_|tire_|pallet_jack_|toolbox_|cash_desk)/.test(name))return 95
 name=name.replace(/_site\d+$/,'')
 if(/^bush_/.test(name))return 62
 if(/^car_junk_/.test(name))return 140
 if(/^(box_wood_|storeshelf_metal_old_|park_bench_|street_water_container_)/.test(name))return name.startsWith('park_bench_')?60:105
 if(/^bm_(tree|pine)$/.test(name))return 300
 if(/^bm_(van|sedan|rust|green|taxi)$/.test(name))return name==='bm_van'?210:140
 if(/^bm_(split|seat)$/.test(name))return 60
 if(name.startsWith("bm_"))return name==="bm_bench"?60:name==="bm_cold"?235:110;
 const exact={office_chair_1:80.25,table_office_1:80.3,trash_can_10:160,trash_bag_2:17,toolbox_1:90.3,locker_series:260.35,car_1:140,forklift_1_body:150,train_car_1:400,tree_3_1:300,dumpster_opened:160.3,pallet_3:10,pallet_5:10,pallet_9:50,shelves_2_2:260,field_crate:95,generator_1:250.4,generator_medium_1:250,truck_cab_trailer1:250};
 if(name.startsWith('warehouse_shelves_'))return +name.split('_').pop()<=10?260.4:260;
 if(name.startsWith('barrel_top_'))return 110.35;
 if(name.startsWith('sandbags_'))return 120;
 return exact[name]??250;
}
function dim137(v,f,min=1){return Number.isFinite(v)?Math.min(500,Math.max(min,Math.round(v*10)/10)):f}
function top137(b){return (b[6]||0)+(b[5]??(b[4]===6?120:300))}
function rise137(p){return p.action?.name==='vault'?(p.action.rise||0)*Math.sin(Math.PI*p.action.progress):0}
function eye137(p){return rise137(p)+(p.prone||p.dead||p.ko||p.health===0?40:p.crouch?112:190)}
function gun137(p){return rise137(p)+(p.prone?40:p.crouch?96:160)}
function vaultable137(b){return !b.regionWater&&!b[6]&&top137(b)<=125&&Math.min(b[2],b[3])<=44}
function trace137(x,y,a,max=300,z=false,to=z,fan=null,index=0){
 if(typeof z==='boolean'){z=z?160:0;to=z}
 const dx=Math.cos(a)||1e-10,dy=Math.sin(a)||1e-10,slope=(to-z)/Math.max(.001,max)
 let end=Math.min(max,((dx>0?width-14:14)-x)/dx,((dy>0?height-14:14)-y)/dy),face=0
 const candidates=rayBlocks(x,y,dx,dy,Math.max(0,end))
 for(let i=0;i<candidates.length;i++){
  const b=candidates[i],x1=(b[0]-x)/dx,x2=x1+b[2]/dx,y1=(b[1]-y)/dy,y2=y1+b[3]/dy
  let lo=Math.max(Math.min(x1,x2),Math.min(y1,y2)),hi=Math.min(Math.max(x1,x2),Math.max(y1,y2))
  if(hi<lo||hi<=0||lo>end)continue
  const top=top137(b),base=b[6]||0
  if(fan&&z>top&&lo>=0){
    const start=Math.max(hi,lo*z/(z-base)),stop=Math.min(max,hi*z/(z-top))
    if(stop>start+0.2)(fan.shadows[index]??=[]).push(start,stop)
  }
  if(slope===0){if(z>top||z<base)continue}
  else{
    const a1=(base-z)/slope,a2=(top-z)/slope
    lo=Math.max(lo,Math.min(a1,a2));hi=Math.min(hi,Math.max(a1,a2))
  }
  if(lo>=0&&lo<=hi&&lo<end){end=lo;face=Math.min(max,hi,lo+(b[4]===4?24:160))}
 }
 if(fan)fan.ends[index]=face
 return end
}
function visible137(p,t,z=eye137(p),to=eye137(t)){
 const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy)
 return trace137(p.x,p.y,Math.atan2(dy,dx),d,z,to)>=d-.001
}
function shot137(p,a,range,units,spread=0){
 const ca=Math.cos(a),sa=Math.sin(a),start=gun137(p)
 let target=null,d=range
 for(const t of units){
  if(t.id===p.id||t.hp===0||t.health===0||t.ko||t.dead||(t.deck===3)!==(p.deck===3))continue
  const x=t.x-p.x,y=t.y-p.y,r=x*ca+y*sa
  if(r>0&&r<d&&Math.abs(x*sa-y*ca)<(t.type==="Ravager"?17:11)+r*spread&&visible137(p,t)){
   d=r;target=t
  }
 }
 const goal=target?Math.min(eye137(target)-3,gun137(target)):start
 const len=trace137(p.x,p.y,a,d,start,goal)
 return {len,target:len<d-.001?null:target}
}
function obstructs137(b,x,y,z){
 if(b.spriteKey&&/^tree_.*_site\d+$/.test(b.spriteKey))return Math.hypot(x-b[0]-b[2]/2,y-b[1]-b[3]/2)<16
 if(b.spriteKey&&/^bush_.*_site\d+$/.test(b.spriteKey))return false
 return (b[6]||0)<=z&&x>b[0]-9&&x<b[0]+b[2]+9&&y>b[1]-9&&y<b[1]+b[3]+9
}
function canPose137(p,cmd){
 const z=cmd==='prone'&&!p.prone?40:cmd==='crouch'&&(!p.crouch||p.prone)?112:190
 return !nearBlocks(p.x,p.y).some(b=>b[6]>0&&obstructs137(b,p.x,p.y,z))
}
function ray(...args){return trace137(...args)}
var lights = street141?street141.lights.slice():[[534, 302, 168, 0], [692, 301, 161, 1], [812, 303, 125, 0], [901, 137, 106, 1], [782, 132, 99, 1], [461, 71, 183, 1], [282, 256, 130, 0], [684, 73, 154, 0], [502, 543, 163, 1], [632, 542, 140, 0], [801, 802, 184, 0], [402, 801, 174, 1], [568, 650, 136, 1], [180, 393, 165, 1], [217, 525, 164, 0], [1e3, 383, 157, 0], [1050, 523, 188, 1], [1051, 164, 153, 1], [1024, 811, 174, 0], [112, 78, 156, 0], [251, 768, 150, 1], [616, 374, 156, 1], [920, 459, 134, 1], [1163, 401, 186, 0], [1140, 737, 146, 0], [974, 629, 123, 0], [108, 580, 121, 1]];
var vision = { near: 14, awareness: 56, dark: 65, far: 315, nv: 390, angle: 1.19, beam: 0.36, reach: 300, lit: 0.34 };
function clear(x, y, t, standing = false) {
  const dx = t.x - x, dy = t.y - y, d = Math.hypot(dx, dy);
  return ray(x, y, Math.atan2(dy, dx), d, standing) >= d - 1e-3;
}
function sees(p, t, players, fields = []) {
  if (p === t) return true;
  if((p.deck===1)!==(t.deck===1)||(p.deck===3)!==(t.deck===3))return false;
  const x = t.x - p.x, y = t.y - p.y, d = Math.hypot(x, y);
  if (d > (p.nv ? vision.nv : vision.far) || !visible137(p,t)) return false;
  if (obscured(p, t, fields)) return false;
  if (!p.npc && p.health > 0 && t.health > 0 && d <= vision.awareness) return true;
  if (d <= vision.near || (["Cinderback","Ravager"].includes(p.type) && d<165)) return true;
  if (x * Math.cos(p.a) + y * Math.sin(p.a) < d * Math.cos(vision.angle)) return false;
  if (d <= vision.dark || p.nv || t.light || (p.npc && t.flashUntil > performance.now())) return true;
  for (const f of fields) if (f.slot === 3 && Math.hypot(t.x - f.x, t.y - f.y) < 108 && visible137(f,t,12)) return true;
  if (truck173&&rig173.beams(truck173).some(q=>Math.hypot(t.x-q.x,t.y-q.y)<vision.reach&&Math.cos(Math.atan2(t.y-q.y,t.x-q.x)-q.a)>Math.cos(vision.beam)&&visible137(q,t,gun137(q))))return true;
  if (ambientAt(t) > 0.14 + 0.28 * d / vision.far) return true;
  for (const q of players) {
    if (!q.light || q !== p && !sees(p, q, [], fields)) continue;
    const dx = t.x - q.x, dy = t.y - q.y, len = Math.hypot(dx, dy);
    if (len <= vision.reach && dx * Math.cos(q.a) + dy * Math.sin(q.a) >= Math.cos(vision.beam) * len && visible137(q,t,gun137(q))) return true;
  }
  return false;
}
// Visual awareness for a player seat, separate from aiming and NPC detection.
function peripheralActor(observer,target,fields){
  if(observer.health<=0||(observer.deck===1)!==(target.deck===1)||(observer.deck===3)!==(target.deck===3))return false
  const d=Math.hypot(target.x-observer.x,target.y-observer.y)
  if(d>vision.far||!visible137(observer,target)||obscured(observer,target,fields))return false
  return d<=105||observer.nv||target.light||ambientAt(target)>.14+.28*d/vision.far
}
function vaultRoute(p) {
  if (p.prone || p.action || p.drag || p.carrying>=0) return;
  const u = Math.cos(p.a), v = Math.sin(p.a);
  for(const b of nearBlocks(p.x,p.y,80)){
    if(!vaultable137(b))continue;const [x,y,w,h]=b;
    const vertical = w > h || w === h && Math.abs(v) > Math.abs(u);
    const dir = vertical ? v : u;
    if (Math.abs(dir) < 0.58) continue;
    const sign = Math.sign(dir);
    const along = vertical ? p.x - x : p.y - y;
    const gap2 = sign * ((vertical ? y - p.y : x - p.x) + (sign < 0 ? vertical ? h : w : 0));
    if (along < 1 || along > (vertical ? w : h) - 1 || gap2 < 8.99 || gap2 > 34) continue;
    const length = gap2 + (vertical ? h : w) + 13;
    const dx = vertical ? 0 : length * sign, dy = vertical ? length * sign : 0;
    const clear2 = nearBlocks(p.x,p.y,length+20).every(([a, b, c, d]) => x === a && y === b && c === w && h === d || Math.max(p.x, p.x + dx) <= a - 9 || Math.min(p.x, p.x + dx) >= a + c + 9 || Math.max(p.y, p.y + dy) <= b - 9 || Math.min(p.y, p.y + dy) >= b + d + 9);
    if(clear2&&p.x+dx>=24&&p.x+dx<=width-24&&p.y+dy>=24&&p.y+dy<=height-24) return { rise:top137(b), obstacle: { x, y, w, h }, x: p.x, y: p.y, dx, dy, length, angle: Math.atan2(dy, dx) };
  }
}
var kit = [
  { name: "AK", cap: 30, reserve: 90, range: 300, delay: 155, damage: 2 },
  { name: "Mk 23", cap: 12, reserve: 36, range: 208, delay: 215, damage: 1 },
  { name: "870", cap: 6, reserve: 18, range: 175, delay: 685, damage: 3 },
  { name: "Flare", cap: 3, reserve: 0, range: 240, delay: 480, damage: 0 },
  { name: "Smoke", cap: 2, reserve: 0, range: 220, delay: 480, damage: 0 },
  { name: "P89", cap: 15, reserve: 45, range: 220, delay: 175, damage: 1 },
  { name: "SW457", cap: 7, reserve: 28, range: 180, delay: 260, damage: 2 },
  { name: "MP5", cap: 30, reserve: 90, range: 255, delay: 90, damage: 1 },
  { name: "Uzi", cap: 20, reserve: 80, range: 192, delay: 75, damage: 1 },
  { name: "M4", cap: 30, reserve: 90, range: 312, delay: 105, damage: 2 },
  { name: "Sawed", cap: 2, reserve: 16, range: 117, delay: 240, damage: 4 },
  { name: "Auto-5", cap: 5, reserve: 25, range: 182, delay: 340, damage: 3 },
  { name: "M4S90", cap: 7, reserve: 28, range: 190, delay: 295, damage: 3 }
];
var gadgetSlot = (slot) => slot === 3 || slot === 4;
var shotgunSlot = (slot) => slot === 2 || slot >= 10;
function throwLength(p, slot, a, d) {
  return Math.max(0, Math.min(d, ray(p.x, p.y, a, kit[slot].range + 6,gun137(p)) - 6));
}
function obscured(p, t, fields) {
  const x = t.x - p.x, y = t.y - p.y, d = x * x + y * y;
  if (d < 24 * 24) return false;
  return fields.some((f) => {
    if (f.slot !== 4) return false;
    const k = Math.max(0, Math.min(1, ((f.x - p.x) * x + (f.y - p.y) * y) / d));
    return (p.x + k * x - f.x) ** 2 + (p.y + k * y - f.y) ** 2 < 48 ** 2;
  });
}
var gates = street141?.doors ?? [
  { id:"freight", name: street141?"Co-op shutter":"Freight shutter", x: 552, y: 314, w: 124, h: 12 },
  { id:"dispatch", lock:true, swing:{x:882,y:264,w:6,h:56}, name: street141?"Pharmacy door":"Dispatch door", x: 832, y: 314, w: 56, h: 12 }
];
// Door geometry comes from the active map, including optional swing clearance.
const doorShapes = gates.map(g => ({
  closed:[g.x,g.y,g.w,g.h,4],
  open:g.swing && [g.swing.x,g.swing.y,g.swing.w,g.swing.h,4]
}))
function applyDoors(mask) {
  doorShapes.forEach((pair,i)=>{
    const open=!!(mask & (1<<i))
    for(const shape of [pair.closed,pair.open]){
      if(!shape)continue
      const index=blocks.indexOf(shape)
      if(shape===(open?pair.open:pair.closed)){
        if(index<0)blocks.push(shape)
      }else if(index>=0)blocks.splice(index,1)
    }
  })
}
function obstructed(i,mask,people){
  const area=mask & (1<<i)?gates[i]:gates[i].swing
  return !!area && people.some(person=>gap(area,person)<15)
}
function gap(g, p) {
  return Math.hypot(Math.max(0, g.x - p.x, p.x - g.x - g.w), Math.max(0, g.y - p.y, p.y - g.y - g.h));
}
function nearbyGate(p) {
  return gates.findIndex((g) => {
    if(g.h>g.w&&street141?.crewStarts){
      if(gap(g,p)>20||p.y<g.y||p.y>g.y+g.h)return false
      const dx=p.x<g.x?g.x-p.x:p.x-g.x-g.w
      return dx<=0||ray(p.x,p.y,p.x<g.x?0:Math.PI,dx)>=dx-.01
    }
    if (gap(g, p) > 20 || p.x < g.x || p.x > g.x + g.w) return false;
    const dy = p.y < g.y ? g.y - p.y : p.y - g.y - g.h;
    return dy <= 0 || ray(p.x, p.y, p.y < g.y ? Math.PI / 2 : -Math.PI / 2, dy) >= dy - 0.01;
  });
}
function toggleGate(mask, p, people, expected) {
  const i = nearbyGate(p);
  if (i < 0 || p.action || mask !== expected) return mask;
  if (obstructed(i, mask, people)) return mask;
  return mask ^ 1 << i;
}
function lampLevel(d, r) {
  const u = Math.max(0, Math.min(1, (d / (r * 1.22) - 0.01) / 0.99));
  return 1 - u * u * (3 - 2 * u);
}
let day175=false;function ambientAt(t) {
  if(day175)return 1
  let sum = 0;
  for (const [x, y, r] of lights) {
    const level = lampLevel(Math.hypot(t.x - x, t.y - y), r);
    if (level > 0 && visible137({x,y},t,235)) sum += level;
  }
  return Math.min(1, sum);
}
function placement(p, a) {
  const dx = Math.cos(a), dy = Math.sin(a);
  let reach = 28;
  for (const side of [-8, 0, 8]) {
    const d = ray(p.x - side * dy, p.y + side * dx, a, 40);
    reach = Math.min(reach, d - 10);
  }
  for (; reach >= 18; reach -= 1) {
    const x = p.x + dx * reach, y = p.y + dy * reach;
    if (!nearBlocks(x,y).some(([u, v, w, h]) => x > u - 9 && x < u + w + 9 && y > v - 9 && y < v + h + 9)) return reach;
  }
  return 0;
}
var fragile = props.flatMap(([x, y, w, h, key]) => {
  const material = /^barrel_top/.test(key) ? "metal" : /^sandbags/.test(key) ? "sand" : /^(site_window_site|field_crate|pallet_|table_office|office_chair)/.test(key) ? "wood" : "";
  if (!material) return [];
  const block = blocks.find((b) => b[0] === x && b[1] === y && b[2] === w && b[3] === h);
  return [{ x, y, w, h, key, material, block, max: material === "sand" ? 10 : material === "metal" ? 6 : 4 }];
});
function terrainState(hp) {
  fragile.forEach(({ block }, i) => {
    const at = blocks.indexOf(block);
    if (hp[i] === 0 && at >= 0) blocks.splice(at, 1);
    if (hp[i] !== 0 && at < 0) blocks.push(block);
  });
}
function gone(x, y) {
  return fragile.some((o) => o.x === x && o.y === y && !blocks.includes(o.block));
}
var panels = street141?street141.panels:[
  { x: 600, y: 444, label: "Main DB", bit: 16 },
  { x: 567, y: 291, label: "Receiving", bit: 1 },
  { x: 907, y: 346, label: "Dispatch", bit: 2 },
  { x: 525, y: 586, label: "Workshop", bit: 4 },
  { x: 667, y: 356, label: "Yard", bit: 8 }
];
var lamps = lights.slice();
var circuitOf = (i) => street141?.lights[i]?.[4] ?? (i === 2 || i === 3 || i === 4 ? 1 : i < 8 ? 0 : i <= 12 ? 2 : 3);
function powered(grid, i) {
  return !(grid.off & (16 | 1 << circuitOf(i))) && !(grid.broken & 1 << i);
}
var powerOff = 0;
var brokenMask = 0;
function switchGrid(grid) {
  day175=!!grid.day;powerOff = grid.off;
  brokenMask = grid.broken;
  lights.splice(0, lights.length, ...lamps.filter((l, i) => powered(grid, i)));
}
function panelNear(p) {
  return panels.findIndex((t) => {
    const d = Math.hypot(t.x - p.x, t.y - p.y);
    return d <= 20 && ray(p.x, p.y, Math.atan2(t.y - p.y, t.x - p.x), d) >= d - 0.01;
  });
}
function lampAim(p, a, d, limit, broken) {
  if (!Number.isFinite(d) || d < 0) return -1;
  const x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
  return lamps.findIndex(([u, v], i) => {
    const len = Math.hypot(u - p.x, v - p.y);
    return !(broken & 1 << i) && Math.hypot(x - u, y - v) <= 11 && len <= limit + 0.1 && ray(p.x, p.y, Math.atan2(v - p.y, u - p.x), len,gun137(p)) >= len - 0.01;
  });
}
var shapes = { wall: [84, 12, 4], partition: [12, 84, 4], container: [102, 43, 1], sandbags: [56, 16, 6], mud: [96, 64, -1], brush: [65, 48, -1] };
var layout = [];
var added = [];
function installLayout(items) {
  for (const b of added) {
    const i = blocks.indexOf(b);
    if (i >= 0) blocks.splice(i, 1);
  }
  added = [];
  layout = items;
  for (const { x, y, type, height, base } of items) {
    const [w, h, k] = shapes[type];
    if (k >= 0) {
      const b = [x,y,w,h,k,dim137(height,k===6?120:300),dim137(base,0,0)];
      blocks.push(b);
      added.push(b);
    }
  }
}
function surfaceAt(x, y) {
  return layout.find((o) => {
    const [w, h, k] = shapes[o.type];
    return k < 0 && x >= o.x && y >= o.y && x <= o.x + w && y <= o.y + h;
  })?.type;
}

// armour.ts
var gear = { damagedVest:{name:"Damaged plate vest",level:1}, flak: { name: "Flak jacket", level: 1 }, helmet: { name: "Helmet", level: 1 }, vest: { name: "Plate vest", level: 2 } };
function impact(person, slot, base, hits, die = () => 1 + Math.floor(Math.random() * 6), cover = 0) {
  const location = ["Leg", "Torso", "Torso", "Torso", "Arm", "Head"][die() - 1];
  const key = location === "Head" ? "helmet" : location === "Torso" ? "vest" : null;
  const level = key ? person[key] || 0 : 0;
  const modifier = [1, 5, 6, 7, 8].includes(slot) ? 1 : 0;
  const barrier = location === "Leg" || location === "Torso" ? cover : 0;
  const rating = level + barrier ? level + barrier + modifier : 0;
  const raw = base + hits - 1;
  const damage = rating >= base + 2 ? 0 : Math.max(0, raw - rating);
  const wear = !!(level && damage && die() === 1);
  if (wear) person[key]--;
  const text = location.toUpperCase() + (barrier ? " \xB7 COVER" : "") + " \xB7 " + (damage ? "-" + damage + " HP" : "DEFLECTED") + (level ? " \xB7 " + (raw - damage) + " stopped" : "") + (wear ? " \xB7 " + key + (person[key] ? " damaged" : " broken") : "");
  return { location, damage, wear, text };
}

// close.ts
function within(p, t, r = 36) {
  const dx = t.x - p.x, dy = t.y - p.y, d = Math.hypot(dx, dy);
  return d <= r && ray(p.x, p.y, Math.atan2(dy, dx), d) >= d - 1e-3;
}
function facing(p, t) {
  const dx = t.x - p.x, dy = t.y - p.y;
  return within(p, t) && dx * Math.cos(p.a) + dy * Math.sin(p.a) >= 0.35 * Math.hypot(dx, dy);
}
function rear(p, t) {
  const a = t.a ?? (t.id === 5 ? Math.PI : 0);
  return (p.x - t.x) * Math.cos(a) + (p.y - t.y) * Math.sin(a) < -1;
}
function blow(p, t, ko) {
  const surprise = rear(p, t);
  const dice = (p.prone ? [8, 6] : surprise ? [12, 12] : [10, 8]).map((n) => 1 + Math.floor(Math.random() * n));
  const hits = dice.reduce((s, n) => s + (n >= 10 ? 2 : n >= 6 ? 1 : 0), 0);
  t.a = Math.atan2(p.y - t.y, p.x - t.x);
  if (!hits) return "Evaded";
  if (ko) {
    const needed = (surprise || t.hp <= 2 ? 1 : 2) + (surprise && t.helmet && t.vest ? 1 : 0);
    if (hits < needed) return "Resisted \xB7 weaken or flank";
    t.ko = true;
    return "Unconscious";
  }
  const hit = impact(t, -1, 1, hits);
  t.hp = Math.max(0, t.hp - hit.damage);
  if (!t.hp) t.ko = true;
  return t.ko ? "Unconscious" : hit.text;
}
function pull(p) {
  const t = p.drag;
  const dx = p.x - t.x, dy = p.y - t.y, d = Math.hypot(dx, dy);
  if (d < 31) return true;
  const u = Math.min(d - 31, 1.25);
  const x = t.x + dx * u / d, y = t.y + dy * u / d;
  if (!within(p, t, 40) || nearBlocks(x,y).some(([a, b, w, h]) => x > a - 8 && x < a + w + 8 && y > b - 8 && y < b + h + 8)) return d < 37;
  t.x = x;
  t.y = y;
  t.a = Math.atan2(dy, dx) + Math.PI / 2;
  return true;
}

// trauma.ts
var seconds = [0, 180, 60, 20];
var rounds = [0, 24, 6, 1];
function fresh() {
  return { bleed: 0, remaining: 0, wound: "", dead: false, tried: [], locked: false, carrying: -1, rider: -1, notice: "", until: 0 };
}
function note(p, text) {
  p.notice = text;
  p.until = performance.now() + 3500;
}
function check(p, label, modifier = 0) {
  const dice = [8, 8];
  while (modifier < 0) {
    if (dice[0] > dice[1]) dice[0] -= 2;
    else dice[1] -= 2;
    modifier++;
  }
  if (modifier > 0) dice[0] = 10;
  const rolls = dice.map((n) => 1 + Math.floor(Math.random() * n));
  const hits = rolls.reduce((n, r) => n + (r >= 10 ? 2 : r >= 6 ? 1 : 0), 0);
  note(p, label + "  " + rolls.join(" / ") + "  \xB7  " + (hits ? hits + " success" : "failed"));
  return hits;
}
function rescueAlly(medic,patient){
  return !!patient&&!patient.dead&&!['Lurker','Cinderback','Spitter',"Ravager"].includes(patient.type)&&(medic.side||'Crew')===(patient.side||'Crew');
}
function trauma(seats,onDamage) {
  const get = (id) => seats.get(id)?.p;
  function release(p) {
    const rider = get(p.carrying), carrier = get(p.rider);
    if (rider) rider.rider = -1;
    if (carrier) carrier.carrying = -1;
    p.rider = p.carrying = -1;
  }
  function roll(p,label,bonus=0){
    const g=seats.get(p.id)?.grades,skill=label==='Stamina'?'Stamina':'Medical Aid'
    const sides=grade=>({A:12,B:10,C:8,D:6})[grade]
    const dice=[sides(g?.[skill==='Stamina'?'STR':'EMP'])||8,sides(g?.[skill])||(g?0:8)].filter(Boolean)
    while(bonus<0){
      const i=dice.indexOf(Math.max(...dice))
      if(dice[i]>6)dice[i]-=2
      else if(dice.length>1)dice.pop()
      bonus++
    }
    while(bonus-->0){
      const i=dice.indexOf(Math.min(...dice))
      if(dice[i]<12)dice[i]+=2
      else if(dice.length===1)dice.push(6)
    }
    const faces=dice.map(n=>1+Math.floor(Math.random()*n))
    const hits=faces.reduce((sum,n)=>sum+(n>=10?2:n>=6?1:0),0)
    return {hits,text:skill+' · '+dice.map((n,i)=>'d'+n+' ['+faces[i]+']').join(' + ')+' · '+(hits?hits+' success'+(hits===1?'':'es'):'Failed')}
  }
  function exposure(p,dt){
    if(p.dead||p.type==='Cinderback')return
    for(const [key,state] of Object.entries(p.conditions||{})){
      const illness=rig173.hazards[key]
      if(!illness)continue
      if(state.active){
        if(key==='water')p.thirst=Math.min(100,(p.thirst??10)+dt*.24)
        if(key==='food')p.food=Math.max(0,(p.food??85)-dt*.18)
        p.energy=Math.min(p.energy,key==='air'?25:45)
      }
      state.due-=dt
      if(state.due>0)continue
      const test=roll(p,'Stamina')
      if(test.hits){
        delete p.conditions[key]
        note(p,test.text+' · '+(state.active?'Recovered':'Exposure resisted'))
      }else{
        state.active=true;state.due=180
        note(p,test.text+' · '+illness.symptom)
      }
    }
    if(!p.infectionDue)return
    p.infectionDue-=dt
    if(p.infectionDue>0)return
    const test=roll(p,'Stamina')
    p.illness=test.hits?null:'Wound infection'
    p.infectionDue=test.hits?0:600
    note(p,test.text+(test.hits?' · Infection resisted':' · Fever'))
  }
  function medical(p,t,cmd,visible,finish=false){
    if(!close(p,t)||!visible(t)||(p.deck||0)!==(t.deck||0)||t.type==='Cinderback'||rig173.seated(truck173,t.id))return 'Patient out of reach'
    if(cmd==='splint'&&(!t.fracture||t.splinted||!p.bag.splint))return 'Requires an untreated fracture and splint'
    if(cmd==='dress'&&(!t.infectionDue||!p.bag.med||t.illness&&!p.bag.medbag))return 'Check patient and supplies'
    const condition=Object.keys(t.conditions||{}).find(k=>t.conditions[k].active)
    if(cmd==='treat'&&(!condition||!p.bag.remedy||!p.exam?.success||p.exam.id!==t.id||p.exam.condition!==condition))return 'Examine patient and bring a recovery kit'
    if(cmd==='purge'&&(!(t.dose>0)||!p.bag.radmed||p.exam?.id!==t.id||!(p.exam.rad>0)))return 'Scan patient with a Geiger counter and bring Rad purge'
    if(!finish)return ''
    const bag=p.bag,test=roll(p,'Medical Aid',bag.medbag?1:0)
    if(cmd==='purge'){
      if(!--bag.radmed)delete bag.radmed
      t.dose=Math.max(0,t.dose-(test.hits?60:30))
    }
    if(cmd==='treat'){
      if(!--bag.remedy)delete bag.remedy
      if(test.hits)delete t.conditions[condition]
    }
    if(cmd==='splint'||cmd==='dress'){
      const k=cmd==='splint'?'splint':'med'
      if(!--bag[k])delete bag[k]
      if(test.hits){
        if(cmd==='splint')t.splinted=true
        else {t.infectionDue=0;t.illness=null}
      }
    }
    const detail=test.hits>0,rate=Math.hypot(t.vx||0,t.vy||0)
    const active=Object.keys(t.conditions||{}).filter(k=>t.conditions[k].active)
    const diagnoses=active.map(k=>rig173.hazards[k].name)
    if(t.dose>=30)diagnoses.push(t.dose>=90?'Severe radiation sickness':'Radiation sickness')
    if(t.illness)diagnoses.push(t.illness)
    else if(t.infectionDue)diagnoses.push('Open wound · Infection risk')
    const pulse=Math.round(68+active.length*9+Math.min(65,rate*.42)+(4-t.health)*8+t.bleed*5+(t.illness?15:0)+(t.stress||0)*2)
    p.exam={id:t.id,cmd,roll:test.text,success:detail,at:Date.now(),
      pulse:bag.scope?pulse+' bpm':detail?(pulse>=100?'Rapid':'Steady'):'Present',
      temp:bag.thermometer?(36.7+(t.illness||active.includes("water")?2:0)+(t.exposure||0)*.012).toFixed(1)+'°C':null,
      health:t.health,bleed:t.bleed,wound:t.wound||(!t.health?'Incapacitated':t.health<4?'Trauma':'None visible'),
      fracture:detail?(t.fracture?t.fracture+(t.splinted?' · Splinted':' · Fracture'):'None detected'):null,
      infection:detail?(diagnoses.join(' / ')||'No signs detected'):null,
      residue:bag.geiger?rig173.residue(t):null,
      rad:bag.geiger?Math.ceil(t.dose||0):null,
      symptoms:[...active.map(k=>rig173.hazards[k].symptom),t.dose>=30?'Weakness · nausea':''].filter(Boolean).join(' / '),
      condition:detail?active[0]:null,
      splint:detail&&!!t.fracture&&!t.splinted,dress:detail&&!!t.infectionDue,ill:detail&&!!t.illness}
    return test.text
  }
  function save(p) {
    p.locked = false;
    if (!(truck173?roll(p,"Stamina").hits:check(p, "Stamina"))) {
      release(p);
      p.dead = true;
      p.health = p.bleed = 0;
      p.prone = true;
      p.action = null;
      p.light = p.nv = false;
      p.vx = p.vy = 0;
    }
  }
  function tick(p, dt2, round = false) {
    if (!p.bleed) return;
    p.remaining -= dt2 / (round ? rounds : seconds)[p.bleed];
    if (p.remaining <= 0) {
      p.remaining = 1;
      save(p);
    }
  }
  function hit(p, damage, critical, location = null) {
    if (p.dead) return;
    release(p);
    if(damage>0)onDamage?.(p,damage)
    p.health = Math.max(0, p.health - damage);
    p.action = null;
    p.vx = p.vy = 0;
    p.wound = location || ["Leg", "Torso", "Torso", "Torso", "Arm", "Head"][Math.floor(Math.random() * 6)];
    if(truck173&&damage>0&&p.type!=='Cinderback'){
      p.infectionDue ||= 300
      if((p.wound==='Arm'||p.wound==='Leg')&&(critical||damage>=2)){
        p.fracture=p.wound;p.splinted=false
      }
    }
    if (critical && !p.bleed) {
      p.bleed = 3;
      p.remaining = 1;
      p.locked = false;
    }
    if (!p.health) {
      p.prone = true;
      p.light = p.nv = false;
      p.tried = [];
      p.search = -1;
    }
    note(p, p.wound + " hit \xB7 \u2212" + damage);
  }
  function close(p, t) {
    if (!t || t.dead || t.rider >= 0) return false;
    const d = Math.hypot(p.x - t.x, p.y - t.y);
    return d <= 46;
  }
  function act(s, t, cmd, turn, now, visible) {
    const p = s.p;
    if (!close(p, t) || !visible(t) || p.carrying >= 0 || p.action || !p.health) return;
    if (cmd === "carry") {
      if (t.health || p.prone) return;
      if (t.bleed && !check(p, "Move casualty")) save(t);
      if (t.dead) {
        note(p, "Casualty died in transit");
        return;
      }
      p.vx = p.vy = 0;
      p.action = { name: "lift", start: now, duration: 680, progress: 0, angle: Math.atan2(t.y - p.y, t.x - p.x), reach: Math.hypot(t.x - p.x, t.y - p.y) };
      p.carrying = t.id;
      t.rider = p.id;
      t.x = p.x;
      t.y = p.y;
      return;
    }
    if (turn >= 0 && !p.slow) {
      note(p, "Slow action spent");
      return;
    }
    if(cmd==='bandage'){
      if(t!==p||!p.bag.med)return
      if(p.bleed)return act(s,p,'stabilize',turn,now,visible)
      if(p.health>=4||p.noDamageHealing){note(p,p.health>=4?'Already at full health':'Food and water required');return}
      if(turn>=0)p.slow=false
      p.vx=p.vy=0
      p.action={name:'bandage',target:p.id,start:now,duration:3000,progress:0}
      return
    }
    if(truck173&&['exam','splint','dress','treat','purge'].includes(cmd)){
      const error=medical(p,t,cmd,visible)
      if(error){note(p,error);return}
      if(turn>=0)p.slow=false
      p.vx=p.vy=0;if(cmd!=='treat'&&cmd!=='purge')p.exam=null
      p.action={name:cmd,target:t.id,start:now,duration:cmd==='exam'?1800:2600,progress:0}
      return
    }
    if(!rescueAlly(p,t))return;
    const stabilize = cmd === "stabilize";
    if (stabilize) {
      if (!t.bleed) return;
      if (t.locked) {
        note(p, "Wait for the next death save");
        return;
      }
    } else {
      if (t.health) return;
      if (t.tried.includes(s.key)) {
        note(p, "Another medic needed");
        return;
      }
    }
    if (turn >= 0) p.slow = false;
    p.vx = p.vy = 0;
    p.action = { name: cmd, target: t.id, stage: t.bleed, start: now, duration: stabilize ? [0, 4800, 3e3, 1400][t.bleed] : 1600, progress: 0 };
  }
  function finish(p, a, visible) {
    const t = get(a.target), s = seats.get(p.id);
    if (!close(p, t) || !visible(t) || !p.health){note(p,'Patient out of reach');return}
    if(a.name==='bandage'){
      if(t!==p||!p.bag.med||p.health>=4||p.noDamageHealing||p.bleed){note(p,'Treatment interrupted');return}
      if(!--p.bag.med)delete p.bag.med
      p.health++
      onDamage?.(p,-1)
      note(p,'Dressing applied · +1 HP')
      return
    }
    if(truck173&&['exam','splint','dress','treat','purge'].includes(a.name)){
      note(p,medical(p,t,a.name,visible,true));return
    }
    if(!rescueAlly(p,t))return;
    const stabilize = a.name === "stabilize";
    if (stabilize ? !t.bleed || t.locked || t.bleed !== a.stage : t.health || t.tried.includes(s.key)) return;
    const kit2 = p.bag.med > 0;
    if (kit2 && !--p.bag.med) delete p.bag.med;
    const mod=(kit2?1:0)-(t===p?2:0)
    const test=truck173&&roll(p,"Medical Aid",mod+(p.bag.medbag?1:0))
    if(test)note(p,test.text)
    const n=test?test.hits:check(p,"Medical Aid",mod);
    if(n&&truck173&&!t.illness)t.infectionDue=0
    if (stabilize) {
      if (n) {
        t.bleed--;
        t.remaining = 1;
      } else t.locked = true;
    } else {
      t.tried.push(s.key);
      if (n) {
        if(t.noDamageHealing){note(p,"Damage recovery requires food and water");return}
        const healed=Math.min(4,n)-t.health
        if(healed>0)onDamage?.(t,-healed)
        t.health = Math.min(4, n);
        t.ko = false;
        if(!t.forcedSleep){t.prone=false;t.crouch=false}
      }
    }
    if (t !== p) note(t, p.notice);
  }
  return { hit, release, tick, act, finish, save, exposure };
}

// loot.ts
// One pack unit per suppressor, including fitted ones. Loose units retain individual wear.
function looseCans(p){
  const fitted=Object.values(p.cans||{}).filter(m=>m.on&&m.life>0).length
  const n=Math.max(0,(p.bag?.suppressor||0)-fitted)
  const lives=p.canLife??=[]
  while(lives.length<n)lives.push(80)
  lives.length=n
  return lives
}
function removeCan(p,i){
  const mod=p.cans?.[i]
  if(!mod)return
  if(mod.life>0)looseCans(p).unshift(mod.life)
  delete p.cans[i]
}
function transferCans(p,o,amount){
  const pack=looseCans(p),stock=o.canLife??=[]
  while(stock.length<(o.stock.suppressor||0))stock.push(80)
  if(amount>0)pack.push(...stock.splice(0,amount))
  else{
    for(const i of Object.keys(p.cans||{})){
      if(pack.length>=-amount)break
      removeCan(p,i)
    }
    stock.push(...pack.splice(0,-amount))
  }
}
var goods = {
  damagedVest:["Damaged plate vest","AL1"],fieldPack:["Field pack","PACK"],scoutPack:["Scout pack","SCT"],expeditionPack:["Expedition pack","EXP"],
  suppressor:["Suppressor","SUP"],
  ...rig173?.garments,...rig173?.medicalGoods,
  ak: ["AK rounds", "7.62", 0],
  pistol: ["Mk 23 rounds", ".45", 1],
  shell: ["870 shells", "12G", 2],
  smoke: ["Smoke grenade", "SMK", 4],
  flare: ["Signal flare", "FLR", 3],
  food: ["Field ration", "RAT"],
  med: ["Trauma dressing", "MED"],
  cell: ["Dry cell", "BAT"],
  flak: ["Flak jacket", "AL1"],
  helmet: ["Helmet", "AL1"],
  vest: ["Plate vest", "AL2"],
  intel: ["Patrol orders", "DOC"],
  parts: ["Spare parts", "KIT"]
};
// Field inventory. Reserve is the compatibility total (loose plus stowed magazines).
const packTypes={scoutPack:['Scout pack',2],fieldPack:['Field pack',4],expeditionPack:['Expedition pack',6]}
const boxSlots=[0,1,5,6,7,8,9]
const magSum=m=>m.reduce((a,b)=>a+b,0)
function ensureMags(p){
  p.mags??={}
  p.packType??='fieldPack'
  for(const i of boxSlots){
    if(p.mags[i])continue
    const a=p.mags[i]=[]
    if(!p.owned[i])continue
    for(let n=p.reserve[i];n>0;n-=kit[i].cap)a.push(Math.min(n,kit[i].cap))
  }
}
function looseRounds(p,i){return Math.max(0,(p.reserve?.[i]||0)-magSum(p.mags?.[i]||[]))}
function magIndex(p,i,index){
  const mags=p.mags?.[i]||[]
  if(index!==undefined)return Number.isInteger(index)&&mags[index]>0?index:-1
  return mags.reduce((best,n,j)=>n>(mags[best]||0)?j:best,-1)
}
function finishReload(p,a){
  const i=p.slot
  if(!boxSlots.includes(i)||a.mag==null){
    const amount=Math.min(a.amount,kit[i].cap-p.ammo,looseRounds(p,i))
    p.ammo+=amount;p.reserve[i]-=amount
  }else{
    const n=p.mags[i][a.mag]
    if(!n)return
    p.mags[i][a.mag]=p.ammo
    p.reserve[i]+=p.ammo-n
    p.ammo=n
  }
  p.loaded[i]=p.ammo
}
const dimensions={
  scoutPack:[2,2],fieldPack:[3,2],expeditionPack:[3,3],
  helmet:[2,2],damagedVest:[3,3],vest:[3,3],flak:[3,2],face1:[2,2],medbag:[2,2],parts:[2,1],
  outer1:[2,2],outer2:[2,2],outer3:[2,3],torso1:[2,1],torso2:[2,1],legs1:[1,2],legs2:[1,2],
  feet3:[2,2],legs3:[1,2],torso3:[2,1],feet1:[2,2],feet2:[2,2],suppressor:[2,1],geiger:[1,2],splint:[1,2],scope:[2,1]
}
const packCache=new WeakMap()
function packing(owner,request,auto=false){
  const personal=!!owner.bag,bag=personal?owner.bag:owner.stock
  const rows=personal?[1,owner.vest?2:1,packTypes[owner.packType]?.[1]||4]:[({swift:8,tractor:12,tanker:20})[owner.bay]||24]
  const sig=JSON.stringify([rows,bag,owner.mags,owner.loaded?.slice(3,5),owner.reserve,owner.owned,Object.keys(owner.arms||{}),owner.positions])
  const cached=packCache.get(owner)
  if(!request&&!auto&&cached?.sig===sig)return cached.value
  const entries=[]
  const add=(key,n,w=1,h=1,max=1)=>{
    for(let j=0;n>0&&j<256;j++,n-=max)entries.push({id:key+(j?'~'+j:''),key,n:Math.min(n,max),w,h})
  }
  for(const [k,n] of Object.entries(bag)){
    if(!n||!Object.hasOwn(goods,k))continue
    const [w,h]=dimensions[k]||[1,1]
    add(k,n,w,h,({ak:30,pistol:24,shell:12,food:4,fresh:4,spoiled:4,med:4,cell:4,cartridge:3,radmed:4,remedy:4,intel:8})[k]||1)
  }
  for(const [i,arr] of Object.entries(owner.mags||{}))arr.forEach((v,j)=>add('mag'+i+'_'+j,1,1,[1,5,6].includes(+i)?1:2))
  if(personal){
    for(const [k,v] of Object.entries(goods)){
      const i=v[2]
      if(i==null)continue
      add(k,gadgetSlot(i)?owner.loaded?.[i]:looseRounds(owner,i),1,1,i===0?30:i===1?24:i===2?12:1)
    }
  }
  for(let i=0;i<kit.length;i++){
    if(gadgetSlot(i)||!(personal?owner.owned?.[i]:owner.arms?.[i]))continue
    // The issued rifle and sidearm have dedicated sling and holster positions.
    if(personal&&i<2)continue
    add('gun'+i,1,[1,5,6].includes(i)?2:[7,8,10].includes(i)?3:5,[1,5,6].includes(i)?1:2)
  }
  const used=rows.map(()=>new Set()),pos={},overflow=[]
  function place(t,g,i,r){
    if(!Number.isInteger(g)||!used[g]||!Number.isInteger(i)||i<0)return false
    const w=r?t.h:t.w,h=r?t.w:t.h
    if(i%6+w>6||Math.floor(i/6)+h>rows[g])return false
    const slots=[]
    for(let x=0;x<w;x++)for(let y=0;y<h;y++){
      const cell=i+x+y*6
      if(used[g].has(cell))return false
      slots.push(cell)
    }
    slots.forEach(c=>used[g].add(c))
    pos[t.id]=[g,i,!!r]
    return true
  }
  const old=owner.positions||{}
  if(request&&!entries.some(t=>t.id===request.item))return null
  for(const t of entries){
    const loc=old[t.id]
    if(!auto&&Array.isArray(loc)&&t.id!==request?.item)place(t,...loc)
  }
  if(request&&!place(entries.find(t=>t.id===request.item),request.group,request.cell,request.rotate===true))return null
  for(const t of entries.slice().sort((a,b)=>b.w*b.h-a.w*a.h)){
    if(pos[t.id])continue
    const order=!personal?[0]:t.key.startsWith('mag')?[1,2,0]:/^(food|cell|med|intel)$/.test(t.key)?[0,1,2]:[2,1,0]
    if(!order.some(g=>{
      for(let r=0;r<=Number(t.w!==t.h);r++)for(let i=0;i<rows[g]*6;i++)if(place(t,g,i,r))return true
    }))overflow.push(t.id)
  }
  const value={rows,used:used.map(s=>s.size),entries:entries.map(t=>[t.id,t.n,t.w,t.h,...(pos[t.id]||[-1,0,false])]),overflow}
  if(request||auto)return {pos,value}
  packCache.set(owner,{sig,value})
  return value
}
function rearrange(p,m){
  const prev=packing(p)
  const next=packing({...p,positions:Object.fromEntries(prev.entries.filter(x=>x[4]>=0).map(x=>[x[0],x.slice(4)]))},m.cmd==='arrange'?null:m,m.cmd==='arrange')
  if(!next||next.value.overflow.length>prev.overflow.length)return false
  p.positions=next.pos;return true
}
function swapPack(p,k){
  if(!Object.hasOwn(packTypes,k)||p.packType===k||!p.bag[k])return false
  const bag={...p.bag,[k]:p.bag[k]-1,[p.packType]:(p.bag[p.packType]||0)+1}
  const next=packing({...p,bag,packType:k},null,true)
  if(next.value.overflow.length)return false
  Object.assign(p,{bag,packType:k,positions:next.pos})
  return true
}

function fitPack(p,m){
  if(m&&Number.isInteger(m.cell)){
    const id=m.item+(p.bag[m.item]>1?'~'+(p.bag[m.item]-1):'')
    const n=packing(p,{item:id,cell:m.cell,group:m.group})
    if(n&&!n.value.overflow.length){p.positions=n.pos;return true}
  }
  if(!packing(p).overflow.length)return true
  const n=packing(p,null,true)
  if(n.value.overflow.length)return false
  p.positions=n.pos;return true
}
function changeEquipment(p,m,loot,fields,visible){
  const k=m.item,armor=typeof k==='string'&&Object.hasOwn(gear,k)
  const garment=typeof k==='string'&&rig173?.garments&&Object.hasOwn(rig173.garments,k)&&/^(face|torso|outer|legs|feet)([1-9])$/.exec(k)
  if(!armor&&!garment)return false
  const slot=armor?(k==='helmet'?'helmet':'vest'):garment[1]
  const current=armor?(p[slot]?slot==='helmet'?'helmet':p.plate?(p.vest===1?'damagedVest':'vest'):'flak':null):p.outfit?.[slot]?slot+p.outfit[slot]:null
  const remove=m.cmd==='unwear'
  if(remove?current!==k:current===k)return false
  const q={...p}
  const keys=['bag','positions','helmet','vest','plate','outfit','filterLife','packedDust','wornDust','baseDust']
  for(const key of keys)if(q[key]&&typeof q[key]==='object')q[key]=structuredClone(q[key])
  function apply(t){
    if(!remove&&!(t.bag[k]>0))return false
    if(armor){
      if(current)t.bag[current]=(t.bag[current]||0)+1
      if(!remove&&!--t.bag[k])delete t.bag[k]
      t[slot]=remove?0:gear[k].level
      if(slot==='vest')t.plate=!remove&&k!=='flak'
    }else{
      rig173.use(truck173,t,'wear:'+slot+':'+(remove?0:garment[2]),[],null,[])
      if((t.outfit?.[slot]||0)!==(remove?0:+garment[2]))return false
    }
    return true
  }
  if(m.source!=null){
    if(remove&&!apply(q))return false
    if(!loot.transfer(q,{cmd:remove?'store':'take',source:m.source,version:m.version,item:k},fields,visible,remove?null:apply,remove)){
      note(p,'Check container space and access');return false
    }
  }else if(!apply(q)||!fitPack(q,remove?m:null)){note(p,'Check free pack space');return false}
  for(const key of keys)p[key]=q[key]
  note(p,goods[k][0]+(remove?' removed':' fitted'))
  return true
}

var capacity = 24;
function load(bag) {
  return Object.entries(bag).reduce((n, [k, v]) => n + Number(v) * (k === "parts" ? 2 : 1), 0);
}
function groundKeys(t){
 return [...Object.keys(t.arms).map(i=>'gun'+i),...Object.keys(t.stock).filter(k=>t.stock[k]>0)].slice(0,3)
}
function directorItem(t){
 if(t.kind!=='ground')return [t.x,t.y,t.w,t.h,t.name]
 const text=[...Object.keys(t.arms).map(i=>kit[i]?.name||'Weapon'),...Object.entries(t.stock).map(([k,v])=>v+' × '+(goods[k]?.[0]||k))]
 return [t.x,t.y,t.w,t.h,text.join(' · '),groundKeys(t)]
}
function worldLoot(saved = null) {
  const list = [];
  function add2(kind, x, y, w, h, name, stock) {
    list.push({ id: list.length, kind, x, y, w, h, name, stock, arms: {}, version: 0 });
  }
  if(street141)for(const entry of street141.loot)add2(...structuredClone(entry));else{
  for (const [x, y, w, h, key] of props) {
    if (key === "locker_series") add2("locker", x, y, w, h, "Service lockers", { helmet: 1, cell: 2, med: 1, pistol: 12, flare: 1 });
    if (key === "field_crate") add2("crate", x, y, w, h, "Supply crate", { vest: 1, ak: 30, shell: 6, smoke: 1, food: 2 });
    if (key === "toolbox_1") add2("tools", x, y, w, h, "Toolbox", { parts: 2, cell: 1, flak: 1 });
  }
  add2("ground", 661, 443, 12, 10, "Field pouch", { ak: 15, med: 1, helmet: 1, vest: 1 });
  add2("ground", 769, 431, 12, 10, "Loose supplies", { food: 1, flare: 1 });
  const lockers = list.filter((o) => o.kind === "locker"), crates = list.filter((o) => o.kind === "crate");
  arm(lockers[0], 5);
  arm(lockers[1], 8);
  arm(lockers[2], 12);
  arm(crates[0], 7);
  arm(crates[1], 11);
  arm(list.at(-1), 10);
  }
  function arm(o, i) {
    o.arms[i] = { loaded: kit[i].cap, reserve: kit[i].cap * 2 };
  }

  if(!saved&&street141){
    const stash=list.find(o=>o.kind==="locker"&&/locker|armory|weapons/i.test(o.name))||list.find(o=>o.kind==="crate")
    if(stash){
      stash.stock.suppressor=1
      stash.stock.expeditionPack=1
      const extra=list.find(o=>o!==stash&&o.kind==="crate")
      if(extra)extra.stock.scoutPack=1
    }
  }
  if (saved) list.splice(0, list.length, ...saved);
  rig173?.seedGarments(list);
  if(rig173)for(const [bay,spec] of Object.entries(rig173.bays)){
    if(list.some(o=>o.bay===bay))continue
    add2('cargo',0,0,12,12,spec.name+' cargo',{})
    list.at(-1).bay=bay
  }
  function positionBay(o){
    if(!o.bay)return
    const v=truck173,pos=rig173.hatch(v,o.bay)
    o.x=pos.x-6;o.y=pos.y-6
    v.payload??={}
    v.payload[o.bay]=rig173.cargoMass(o)
    for(const key of Object.keys(o.condition199||{}))if(key.startsWith("gun")?!o.arms[key.slice(3)]:!o.stock[key])delete o.condition199[key]
    o.kg=rig173.cargoKg(v,o.bay)
    o.limit=rig173.bays[o.bay].limit
  }
  function syncCargo(){
    if(truck173)for(const o of list)if(o.bay)positionBay(o)
  }
  function fallen(t) {
    if(["Cinderback","Spitter"].includes(t.type)) return;
    const existing = list.find((o) => o.body === t.id);
    if (existing) {
      existing.x = t.x - 13;
      existing.y = t.y - 13;
      return;
    }
    if (t.id >= 5 && !list.some((o) => o.body === t.id)) {
      add2("body", t.x - 13, t.y - 13, 26, 26, "T" + (t.id - 4) + (t.ko ? " \xB7 Unconscious" : " \xB7 Dead"), { intel: 1, pistol: 7, food: 1, ak: 10 });
      list.at(-1).body = t.id;
      if (t.npc) {
        const o = list.at(-1);
        o.name = t.name + (t.dead ? " \xB7 Dead" : " \xB7 Down");
        for(const i of Object.keys(t.cans||{}))removeCan(t,i)
        o.canLife=looseCans(t).splice(0)
        o.stock = { ...t.bag };
        o.mags=t.mags||{};t.mags={}
        for(const i of boxSlots)t.reserve[i]-=magSum(o.mags[i]||[])
        if(t.packType)o.stock[t.packType]=(o.stock[t.packType]||0)+1
        t.bag = {};
        for (let k = 0; k < kit.length; k++) if (t.owned[k]) {
          o.arms[k] = { loaded: t.loaded[k], reserve: t.reserve[k] };
          t.owned[k] = false;
          t.loaded[k] = t.reserve[k] = 0;
        }
        t.ammo = 0;
      } else arm(list.at(-1), [9, 6, 7][t.id - 5]);
    }
  }
  function near(p, o, fields) {
    if(o.bay){
      positionBay(o)
      if(!rig173.accessible(truck173,o.bay,p)||rig173.held(truck173,p.id))return false
    }
    const x = Math.max(o.x, Math.min(p.x, o.x + o.w)), y = Math.max(o.y, Math.min(p.y, o.y + o.h));
    const d = Math.hypot(x - p.x, y - p.y);
    return d <= (o.bay?35:20) && !obscured(p, { x, y }, fields) && ray(p.x, p.y, Math.atan2(y - p.y, x - p.x), d) >= d - 0.01;
  }
  function snapshot(p, fields, visible) {
    const options = [], ground = [];
    for (const o of list) {
      if(o.bay)positionBay(o)
      if(o.concealed)continue
      const { stock, arms, packedDust,canLife,mags,positions, ...data } = o;
      const empty = !Object.keys(stock).length && !Object.keys(arms).length && !Object.values(mags||{}).some(a=>a.length);
      const center = { x: o.x + o.w / 2, y: o.y + o.h / 2 };
      const seen = o.kind === "ground" && visible(center);
      if (o.kind === "ground" && !empty && seen) ground.push({...data,icons:groundKeys(o)});
      if (o.kind === "ground" && !seen && o.id !== p.search) continue;
      if (o.kind === "body" && !visible(center) || !near(p, o, fields)) continue;
      if (o.kind === "ground" && empty && p.search !== o.id) continue;
      const preview = o.kind==="ground" ? [
        ...Object.keys(arms).map(i=>({key:"gun"+i,qty:1})),
        ...Object.entries(stock).filter(([key,qty])=>qty>0&&Object.hasOwn(goods,key)).map(([key,qty])=>({key,qty}))
      ] : undefined;
      options.push({ ...data, empty, preview });
    }
    const distance = (o) => Math.hypot(Math.max(0, o.x - p.x, p.x - o.x - o.w), Math.max(0, o.y - p.y, p.y - o.y - o.h));
    options.sort((a, b) => Number(a.empty) - Number(b.empty) || distance(a) - distance(b));
    const current = options.find((o) => o.id === p.search);
    if (!current) p.search = -1;
    const box=current&&list[current.id]
    return { ground, options, layout:box?packing(box):null, mags:box?.mags, arms: current ? list[current.id].arms : null, stock: current ? list[current.id].stock : null };
  }
  function transfer(p,m,fields,visible,fit,removing){
    const o=list.find(x=>x.id===m.source)
    if(!o||m.cmd==='search')return moveItems(p,m,fields,visible)
    const fieldsToCopy=['bag','positions','mags','reserve','owned','loaded','cans','canLife','packedDust']
    if(fit)fieldsToCopy.push('helmet','vest','plate','outfit','filterLife','wornDust','baseDust')
    const copy={...p}
    for(const key of fieldsToCopy)if(p[key])copy[key]=structuredClone(p[key])
    const dest=structuredClone(o)
    if(fit&&!dest.stock[m.item])return false
    const moved=moveItems(copy,m,fields,visible,dest,fit?1:Infinity)
    if(!moved){if(copy.notice)note(p,copy.notice);return moved}
    if(fit&&!fit(copy))return false
    const receiving=m.cmd==='store'?dest:copy
    let layout=packing(receiving)
    if(layout.overflow.length){
      const sorted=packing(receiving,null,true)
      if(sorted.value.overflow.length){note(p,m.cmd==='store'?'Container full':'No room · rearrange or change packs');return false}
      receiving.positions=sorted.pos
    }
    if(m.cmd==='store'&&removing&&!fitPack(copy)){note(p,'No space after removing gear');return false}
    if(dest.bay&&rig173.cargoMass(dest)>rig173.cargoMass(o)+o.limit-o.kg+1e-6&&m.cmd==='store'){
      note(p,'Cargo weight limit reached');return false
    }
    for(const k of [...fieldsToCopy,'ammo','slot','freshLife'])p[k]=copy[k]
    Object.assign(o,dest);o.version++;positionBay(o)
    return moved
  }
  function moveItems(p, m, fields, visible, candidate, fitLimit=Infinity) {
    const o = candidate||list.find((o2) => o2.id === m.source);
    if (!o || o.concealed || !near(p, o, fields) || ["body", "ground"].includes(o.kind) && !visible({ x: o.x + o.w / 2, y: o.y + o.h / 2 })) return;
    if (m.cmd === "search") {
      p.search = o.id;
      return true;
    }
    const quick=m.cmd==="quick";
    if(m.version!==o.version){if(o.bay)note(p,'Cargo changed · try again');return}
    const match=/^mag(0|1|5|6|7|8|9)_(\d+)$/.exec(m.item)
    if(match&&p.search===o.id&&!quick){
      const i=+match[1],j=+match[2],take=m.cmd==='take'
      o.mags??={};o.mags[i]??=[];p.mags[i]??=[]
      const [from,to]=take?[o.mags[i],p.mags[i]]:[p.mags[i],o.mags[i]]
      if(j>=from.length||to.length>=64||take&&p.reserve[i]+from[j]>2000)return false
      const [n]=from.splice(j,1)
      to.push(n);p.reserve[i]+=take?n:-n
      return true
    }
    if(o.bay&&m.cmd==='store'){
      const weapon=/^gun(\d+)$/.exec(m.item)
      const extra=weapon&&+weapon[1]>=5&&p.owned[+weapon[1]]?
        rig173.cargoMass({stock:{},arms:{[+weapon[1]]:{reserve:looseRounds(p,+weapon[1])}}}):
        Object.hasOwn(goods,m.item)?rig173.cargoMass({stock:{[m.item]:1},arms:{}}):Infinity
      if(o.kg+extra>o.limit+1e-6){note(p,'Cargo weight limit reached');return}
    }
    if(quick){
      if(o.kind!=="ground"||typeof m.item!=="string"||m.item==="all"||
        !(Object.hasOwn(o.stock,m.item)||(/^gun[0-9]+$/.test(m.item)&&Object.hasOwn(o.arms,m.item.slice(3)))))return
    }else if(p.search!==o.id)return;
    let moved = 0;
    const taking = quick || m.cmd === "take";
    if(taking&&m.item==="all"&&o.mags)for(const i of boxSlots){
      const mags=o.mags[i]
      if(!mags?.length||p.reserve[i]+magSum(mags)>2000)continue
      p.mags[i]??=[]
      p.mags[i].push(...mags);p.reserve[i]+=magSum(mags);o.mags[i]=[];moved++
    }
    for (let i = taking?0:5; i < kit.length; i++) {
      if(gadgetSlot(i))continue
      if (m.item !== "gun" + i && !(taking && m.item === "all")) continue;
      if (taking && o.arms[i] && !p.owned[i]) {
        p.owned[i] = true;
        p.loaded[i] = o.arms[i].loaded;
        p.reserve[i] += o.arms[i].reserve;
        if(boxSlots.includes(i)&&!o.arms[i].loose){
          p.mags[i]??=[]
          for(let n=o.arms[i].reserve;n>0;n-=kit[i].cap)p.mags[i].push(Math.min(n,kit[i].cap))
        }
        delete o.arms[i];
        moved++;
        if (m.item !== "all") p.slot = i;
      } else if (!taking && p.owned[i] && !o.arms[i]) {
        o.arms[i] = { loaded:p.loaded[i], reserve:looseRounds(p,i),loose:true };
        removeCan(p,i)
        p.owned[i] = false;
        p.loaded[i]=0;p.reserve[i]=magSum(p.mags[i]||[]);
        if (p.slot === i) p.slot = 0;
        moved++;
      }
    }
    for (const key of Object.keys(goods)) {
      if (m.item !== key && !(taking && m.item === "all")) continue;
      const slot = goods[key][2];
      const dest = slot === void 0 ? p.bag : gadgetSlot(slot) ? p.loaded : p.reserve;
      const index = slot ?? key;
      const have = dest[index] || 0;
      const free = slot === void 0 ? Math.max(0,2000-have) : gadgetSlot(slot) ? kit[slot].cap - have : kit[slot].reserve * 2 - have;
      let count=1
      if(o.bay&&m.stack===true){
        const unit=rig173.cargoMass({stock:{[key]:1},arms:{}})
        count=unit?Math.floor((o.limit-o.kg+1e-6)/unit):have
      }
      const amount = taking ? Math.min(o.stock[key] || 0, Math.max(0,free),fitLimit) : -Math.min(boxSlots.includes(slot)?looseRounds(p,slot):have,count);
      if (!amount) continue;
      if(rig173?.garments[key])rig173.moveResidue(taking?o:p,taking?p:o,key,Math.abs(amount),taking?have:(o.stock[key]||0))
      if(key==='fresh'){
        const from=taking?o:p,to=taking?p:o
        const life=from.freshLife||600
        to.freshLife=(taking?have:o.stock[key])?Math.min(to.freshLife||600,life):life
        if((taking?o.stock[key]:have)===Math.abs(amount))from.freshLife=0
      }
      if(key==="suppressor")transferCans(p,o,amount)
      dest[index] = have + amount;
      o.stock[key] = (o.stock[key] || 0) - amount;
      if (!o.stock[key]) delete o.stock[key];
      moved++;
    }
    p.ammo = p.loaded[p.slot];

    return moved;
  }
  return { snapshot, fallen, transfer, list, syncCargo, near };
}

// room.ts
var calls = ["Iris", "Finch", "Ash", "Pike", "Wren"];
var allowance = 400;
function soldier(id, all = false) {
  return { ...spawn(), ...fresh(), drag: null, stress: 0, suppressed: false, skip: false, bag: {}, helmet: 0, plate: false, vest: 0, health: 4, energy: 60, power: 55, owned: kit.map((_, i) => i < 5 || all), search: -1, id, x:street141?.streamed?street141.crewStarts[id%10][0]:street141?145-id*27:640-id*37, y:street141?.streamed?street141.crewStarts[id%10][1]:street141?468+id%2*32:448+id%2*26, a: 0, prone: false, action: null, nv: false, light: false, left: allowance, slow: true, slot: 0, loaded: kit.map((k, i) => i < 5 || all ? k.cap : 0), reserve: kit.map((k, i) => i < 5 || all ? k.reserve : 0), ammo: 30, ack: 0 };
}
function targets() {
  return [[843, 448], [345, 429], [608, 281]].map(([x, y], i) => ({ x, y, hp: 4, helmet: i ? 1 : 0, vest: i === 2 ? 2 : 0, id: 5 + i }));
}
function move(p, input, turn) {
  if (p.suppressed || p.health === 0 || p.action && ["pick", "force", "strike", "takedown", "lift", "lower", "vault", "bandage", "aid", "stabilize","exam","dress","splint","treat","purge"].includes(p.action.name)) return 0;
  if (turn !== -1 && (p.id !== turn || p.left <= 0)) {
    p.vx = p.vy = 0;
    return 0;
  }
  const x = p.x, y = p.y;
  const load188=truck173?rig173.loadout(truck173,p):{speed:1,drain:1,canRun:true}
  const cost = (p.drag || p.carrying >= 0 || p.prone ? 2 : p.crouch ? 1.35 : 1) * (surfaceAt(p.x, p.y) ? 1.6 : 1)/load188.speed;
  const sprint = !p.drag && !(p.carrying >= 0) && !p.prone && !p.crouch && input[2] === 148;
  let d = step(p, input[0], input[1], load188.speed*(p.drag ? 36 : p.carrying >= 0 ? 42 : p.prone ? 31 : p.crouch ? 52 : sprint && (p.energy <= 0||!load188.canRun) ? 88 : input[2]));
  if (p.drag && !pull(p)) {
    p.x = x;
    p.y = y;
    p.vx = p.vy = 0;
    return 0;
  }
  if ((sprint&&load188.canRun||load188.over) && p.energy > 0) p.energy = Math.max(0, p.energy - d * load188.drain / (load188.over?110:40));
  if (turn !== -1) {
    if (d > 0) {
      p.aimed = false;
      p.watch = null;
    }
    if (d * cost >= p.left) {
      const ratio = p.left / (d * cost);
      p.x = x + (p.x - x) * ratio;
      p.y = y + (p.y - y) * ratio;
      d = p.left / cost;
      p.vx = p.vy = 0;
    }
    p.left = Math.max(0, p.left - d * cost);
  }
  p.distance += d;
  return d;
}
function room(storage = null, all = false, directory = []) {
  const host=storage?.host
  let restoring=!!host
  const arrival=!!(rig173&&storage?.previous)
  let waitingForCrew=arrival,checkpoint=storage?.layout||null
  let grid = { day:false,rain:0,off: 0, broken: 0, locked: true, forced: false };
  if(arrival||storage?.drill||storage?.generated)Object.assign(grid,{day:true,temp:21,air:'local',radiation:'local'})
  function siteClimate(){
    if(!storage?.generated)return
    grid.cleanCistern??=true
    if(grid.air!=='toxic')grid.air='clear'
    if(grid.radiation!=='fallout')grid.radiation='clear'
  }
  siteClimate()
  switchGrid(grid);
  let loot = worldLoot();truck173=rig173?.create(street141?.vehicleStart);let pumpClock=performance.now()
  let integrity = fragile.map((f) => f.max), marks = [], sequence = 0;
  terrainState(integrity);
  function mark(t, a, kind, amount = 1) {
    marks.push({ id: ++sequence, x: Math.round(t.x), y: Math.round(t.y), a: Math.round(a * 100) / 100, kind, amount });
    if (marks.length > 96) marks.shift();
  }
  function damageProp(p, len, gun) {
    const x = p.x + Math.cos(p.a) * len, y = p.y + Math.sin(p.a) * len;
    const i = fragile.findIndex((o, i2) => integrity[i2] && x >= o.x - 0.01 && y >= o.y - 0.01 && x <= o.x + o.w + 0.01 && y <= o.y + o.h + 0.01);
    if (i < 0 || len >= gun.range) return "CLEAR";
    const f = fragile[i];
    integrity[i] = Math.max(0, integrity[i] - gun.damage);
    mark({ x: x - Math.cos(p.a) * 2, y: y - Math.sin(p.a) * 2 }, p.a, f.material, integrity[i] ? 1 : 4);
    if (!integrity[i]) {
      terrainState(integrity);
      const crate = loot.list.find((o) => o.x === f.x && o.y === f.y && o.kind === "crate");
      if (crate) {
        crate.kind = "ground";
        crate.name = "Spilled supplies";
        crate.version++;
      }
    }
    return f.material.toUpperCase() + " \xB7 " + (integrity[i] ? integrity[i] + "/" + f.max : "DESTROYED");
  }
  let doors = street141?.initialDoors ?? 0;
  applyDoors(doors);
  let fields = [];
  const seats = /* @__PURE__ */ new Map();
  let resetID = 0, turn = -1, round = 0, epoch = 0, bots = targets(), events = [], serial = 0;
  const care = trauma(seats,(p,damage)=>{
    if(p.file200&&host?.provision){
      host.provision(p.file200,'damage',damage)
      if(p.sheetDamage!=null)p.sheetDamage=Math.max(0,Math.min(p.hitCapacity??6,p.sheetDamage+damage))
    }
  });
  let live = true, hostile = false, nextFire = 0;
  const profiles = /* @__PURE__ */ new Map();
  installLayout([]);
  let removedTokens=[], stagedTokens=[];
  let spitterSeeded=false;
  let savedNPC = null, lastPersist = -1e3;
  let order = [], paused = false, control = 0, preview = false, overview = true, clockAI = 0, uid = 8, started = performance.now();
  const side = (p) => p.side || "Crew";
  const roster = () => [...seats.values()].map((v) => v.p);
  const clean = (text) => String(text || "").replace(/[^\p{L}\p{N} .’'-]/gu, "").slice(0, 20);
  const modes = ["Manual", "Guard", "Patrol", "Hostile", "Civilian", "Passive"];
  const npcLimit=40;
  const presets = { Ravager:[0,0,0], Spitter:[0,0,0], Lurker:[0,0,0], Cinderback:[0,0,0], Rifle: [0, 1, 1], Scout: [7, 0, 0], Breacher: [2, 2, 1], Medic: [1, 1, 0], Civilian: [1, 0, 0] };
  function clearSpot(x, y, r = 10) {
    return !(truck173&&rig173.inside(truck173,{x,y},r)) && Number.isFinite(x) && Number.isFinite(y) && x > 24 && y > 24 && x < width-24 && y < height-24 && !nearBlocks(x,y,r+20).some(([a, b, w, h]) => x > a - r && x < a + w + r && y > b - r && y < b + h + r);
  }
  function placementError(m, restore=false) {
    const type=m.type==='Zombie'?'Lurker':m.type;
    if(!Object.hasOwn(presets,type))return 'Unknown NPC template. Choose a creature or NPC from the list.';
    if(roster().filter(t=>t.npc).length>=npcLimit)return 'Field limit reached ('+npcLimit+' NPCs). Stage or remove an NPC first.';
    if(restore)return '';
    if(m.sourceFile&&[...seats.values()].some(s=>s.file===m.sourceFile))return 'This actor is already in the field. Select the existing unit, or choose Generic NPC template.';
    if(m.sourceFile&&!directory.some(a=>a.id===m.sourceFile))return 'Campaign actor unavailable. Reopen the field to refresh the roster.';
    if(!clearSpot(m.x,m.y,type==='Ravager'?14:10))return 'Placement blocked by terrain, a vehicle or the map boundary. Choose open ground.';
    if(roster().some(t=>Math.hypot(t.x-m.x,t.y-m.y)<(type==='Ravager'||t.type==='Ravager'?28:21)))return 'Too close to another token. Leave more room.';
    return '';
  }
  function deploy(m, restore = false) {
    if(m.type==='Zombie')m={...m,type:'Lurker',name:m.name?.replace(/^Zombie/, 'Lurker')}
    const {x,y,type}=m;
    const sheet=m.sourceFile&&directory.find(a=>a.id===m.sourceFile);
    const error=placementError(m,restore);
    if(error)return {error};
    if(!restore)while(seats.has(uid)||stagedTokens.some(q=>q.id===uid)||removedTokens.some(q=>q.id===uid))uid++;
    else if(!Number.isSafeInteger(m.id)||m.id<8||seats.has(m.id))return {error:'Token ID already in use.'};
    const [slot, vest, helmet] = presets[type], id = restore ? m.id : uid++;
    uid = Math.max(uid, id + 1);
    const entry = { id, x, y, type, bag: type === "Medic" ? { med: 4 } : {}, name: clean(m.name) || type + " " + (id - 7), side: ["Crew", "Neutral", "Enemy"].includes(m.side) ? m.side : "Enemy", mode: modes.includes(m.mode) ? m.mode : "Manual", slot, vest, helmet, route: [], npc: true };
    const agent = join(() => {
    }, false, "npc" + id, !restore&&sheet?structuredClone(sheet):null, restore ? m : {...entry,...(sheet?{sourceFile:sheet.id,name:clean(sheet.name),sprite:sheet.sprite}: {})});
    if (agent) {
      seats.get(id).agent = agent;
      if (turn >= 0) order.push(id);
      return {id,name:calls[id]};
    }
    return {error:"NPC could not be created. Reopen the field and try again."};
  }
  function setControl(n, watch = false, top = false) {
    const t = seats.get(n)?.p;
    if (["Lurker","Cinderback","Spitter","Ravager"].includes(t?.type) || !t || n !== 0 && !t.npc && !watch) return;
    control = n;
    preview = watch;
    overview = top;
    epoch++;
  }
  // Dialogue belongs to the room. Only the host chooses NPCs, portraits and participants.
  let talk=null,talkVersion=0,talkSerial=0;
  const voices139=['af_heart','af_bella','am_michael','am_fenrir','bf_emma','bm_george'];
  const cast139=new Map(directory.filter(a=>typeof a.id==='string'&&a.name).map(a=>[a.id,clean(a.name)]));
  const roles139=new Map();
  function role139(id){
    if(id===-1)return {id,name:'Narrator',file:'',voice:''};
    const entry=seats.get(id);
    if(!entry)return null;
    const name=calls[id];
    if(!entry.p.npc)return {id,name,file:entry.file||'',voice:'',player:!entry.gm};
    const matches=[...cast139].filter(([,n])=>n.toLowerCase()===name.toLowerCase());
    return {id,name,file:entry.p.sourceFile||(matches.length===1?matches[0][0]:''),voice:'',...roles139.get(id)};
  }
  function talkData(client){
    if(client.talkVersion===talkVersion)return undefined;
    client.talkVersion=talkVersion;
    if(!talk)return null;
    if(!client.gm&&talk.excluded.has(client.key))return {waiting:true,id:talk.id};
    const data={id:talk.id,lead:role139(talk.lead),lines:talk.lines.filter(line=>!talk.omitted.get(line.seq)?.has(client.key)),self:role139(client.p.id)};
    if(client.gm){
      data.cast=[role139(-1),...roster().filter(p=>p.npc||p.id===0).map(p=>role139(p.id))];
      data.people=[...seats.values()].filter(x=>!x.gm&&!x.p.npc&&!x.dummy).map(x=>({...role139(x.p.id),included:!talk.excluded.has(x.key)}));
    }
    return data;
  }
  function dialogueCommand(client,m){
    const gm=client.gm;
    if(gm&&m.op==='start'&&!talk){
      const lead=seats.get(m.n)?.p.npc?m.n:-1;
      talk={id:++talkSerial,lead,lines:[],omitted:new Map(),excluded:new Set(),wasPaused:paused};
      if(!paused)referee({op:'pause'});
    }else{
      if(!talk||m.scene!==talk.id||talk.excluded.has(client.key))return;
      if(gm&&m.op==='end'){
        if(!talk.wasPaused)referee({op:'pause'});
        talk=null;
      }else if(gm&&m.op==='audience'){
        const who=seats.get(m.n);
        if(!who||who.gm||who.p.npc)return;
        if(m.include)talk.excluded.delete(who.key);else talk.excluded.add(who.key);
      }else if(gm&&m.op==='speaker'){
        if(m.n!==-1&&m.n!==0&&!seats.get(m.n)?.p.npc)return;
        talk.lead=m.n;
        if(seats.get(m.n)?.p.npc){
          const role=role139(m.n);
          roles139.set(m.n,{file:m.file===''||cast139.has(m.file)?m.file:role.file,voice:m.voice===''||voices139.includes(m.voice)?m.voice:role.voice});
        }
      }else if(m.op==='line'||gm&&m.op==='check'){
        let role=role139(gm?talk.lead:client.p.id),body;
        if(m.op==='check'){
          const subject=seats.get(m.n),grades=subject?.grades;
          const fields={Recon:'INT',Survival:'INT',Tech:'INT',Command:'EMP','Medical Aid':'EMP',Persuasion:'EMP',Mobility:'AGL',Stamina:'STR'};
          if(!subject||subject.p.npc||talk.excluded.has(subject.key)||!Object.hasOwn(fields,m.skill))return;
          const dice=[grades?.[fields[m.skill]],grades?.[m.skill]].map(v=>({A:12,B:10,C:8,D:6})[v]).filter(Number.isInteger);
          const faces=dice.map(die);
          const count=faces.reduce((n,f)=>n+(f>=10?2:f>=6?1:0),0);
          role={...role139(m.n),check:true};
          body=m.skill+' · '+(faces.length?faces.join(' + ')+' · '+(count?count+' success'+(count===1?'':'es'):'Failure'):'No rating on linked sheet');
        }else{
          if(typeof m.text!=='string'||m.text.length>420)return;
          body=m.text.replace(/[\u0000-\u001f\u007f]/g,' ').trim();
          if(!body)return;
        }
        talk.lines.push({...role,text:body,seq:++talkSerial});
        if(talk.excluded.size)talk.omitted.set(talkSerial,new Set(talk.excluded));
        while(talk.lines.length>50||JSON.stringify(talk.lines).length>11500)talk.omitted.delete(talk.lines.shift().seq);
      }else return;
    }
    talkVersion++;broadcast();
  }

  function burn200(t){
    if(!t.health)return
    const n=t.fireDie200||8,damage=count([die(n),die(n)])
    t.fireDie200=damage?Math.min(12,n+2):0
    t.fireWait200=10
    if(damage)care.hit(t,damage,damage>=2,'Torso')
    note(t,damage?'Burning · −'+damage+' HP · roll to extinguish':'Fire out')
  }
  function fleet200(m){
    const v=truck173,r=rig173,k=m.vehicle
    if(!v||!r.units200.includes(k)||m.shift!==(v.shift200||0))return
    const d=r.condition(v,k),body=r.body200(v,k),crew=roster()
    const grades=t=>seats.get(t?.id)?.grades
    function report(text){
      v.log200=[...v.log200||[],text].slice(-4)
    }
    if(m.task==='end'){
      if(turn>=0)return report('End combat before advancing a fleet shift')
      return report(r.shift200(v,crew,grades,die,note))
    }
    if(d.wreck)return report('Wreck · no further operation')
    if(m.task==='scrap'&&k!=='tanker'&&!d.job&&r.parked(v,k)){
      d.scrap=!d.scrap
      return report(d.scrap?'Stripping authorised · start at cargo hatch':'Dismantling cancelled')
    }
    if(m.task==='reroute'&&d.fault==='Roadblock'){
      d.fault=null
      return report('Roadblock avoided · plot a different hex')
    }
    if(m.task==='assist'&&d.fault==='Bogged'&&k==='swift'&&v.engine&&!r.disabled(v,'tractor')&&v.fuel&&Math.hypot(v.x-body.x,v.y-body.y)<=250){
      d.fault=null
      return report('Mastodon pulled Swift free')
    }
    function damage(base,blast=0,k0=k,face0=null){
      const k=k0,body=r.body200(v,k)
      if(!base)return 'No damage'
      const face=face0||(blast&&['side','rear'].includes(m.face)?m.face:'front')
      const pos=r.transform(body,face==='side'?0:face==='front'?250:-250,face==='side'?250:0)
      pos.a=body.a+(face==='side'?-Math.PI/2:face==='front'?Math.PI:0)
      const contact=r.intercept(v,pos,300)
      const label=r.hit(v,pos,300,250,null,{
        contact:contact?.key===k?contact:{key:k,body,face,len:0,along:0,across:0},
        base,hits:1,blast,die,people:crew,box:loot.list.find(o=>o.bay===k),
        burn:burn200,
        explode(power,people){
          for(const t of people){
            const n=4+2*power,hits=count([die(n),die(n)])
            if(hits&&t.health){
              const h=impact(t,1,power,hits)
              if(h.damage)care.hit(t,h.damage,h.damage>=(power===1?2:3),h.location)
              note(t,'Blast · '+h.text)
            }
          }
        },
        wound(t,n){
          const h=impact(t,0,n,1)
          if(h.damage)care.hit(t,h.damage,h.damage>=3,h.location)
          return h.text
        },
        check(t,bail){
          if(die(({A:12,B:10,C:8,D:6})[grades(t)?.CUF]||6)<6){
            if(bail)t.bail199=true
            else{t.suppressed=true;t.pinnedUntil=performance.now()+2000}
          }
        }
      }).label
      return label
    }
    if(m.task==='ram'&&k!=='tanker'){
      const driver=seats.get(body.seats[0])?.p,other=k==='swift'?'tractor':'swift',b=r.body200(v,other)
      const dir=r.local(body,b),q=r.local(b,body)
      if(!driver?.health||!body.running||r.disabled(v,k)||turn>=0&&(turn!==driver.id||!driver.fast)||dir.x<0||dir.x>165||Math.abs(dir.y)>48)return report('Running vehicle and driver required · close on the other cab head-on')
      if(turn>=0)driver.fast=false
      const defender=seats.get(b.seats[0])?.p
      const hit=r.rating200(grades(driver),'Driving',0,die),opposed=defender?r.rating200(grades(defender),'Driving',0,die).hits:0
      const net=hit.hits-opposed
      if(net<=0)return report(hit.text+' · opposed '+opposed+' · missed')
      const front=Math.abs(q.x)>=Math.abs(q.y)?(q.x>0?'front':'rear'):'side'
      const rear=r.condition(v,other).rear
      const result=damage(d.rear+net-1,0,other,front)
      report(other+' · '+result+' / '+k+' · '+damage(rear))
    }
    if(m.task==='blast'&&[1,2,3,4].includes(m.power)&&Number.isInteger(m.base)&&m.base>=1&&m.base<=12)
      return report(k+' · '+damage(m.base,m.power))
    if(m.task==='ammo'&&[0,1,2,3,4].includes(m.power)){
      d.heavy=m.power
      return report(k+' · '+(m.power?'Heavy ammunition declared':'Heavy ammunition removed'))
    }
    if(m.task==='drive'&&k!=='tanker'&&Number.isInteger(m.terrain)&&m.terrain>=0&&m.terrain<=6){
      const driver=seats.get(body.seats[0])?.p
      if(!driver?.health||r.disabled(v,k)||!body.engine||!body.fuel||body.tyres?.some(t=>!t))return report('Seat a driver in an operable, fuelled vehicle')
      if(turn>=0)return report('End combat before rolling for travel')
      if(d.lastShift===m.shift&&d.terrain===m.terrain)return report('Already checked this terrain this shift')
      d.terrain=m.terrain;d.lastShift=m.shift;d.driven=true
      if(k==='tractor'&&v.trailer.attached)r.condition(v,'tanker').driven=true
      const mod=[3,1,-1,0,-1,-1,0][m.terrain]-(grid.rain===2?2:0)
      const roll=r.rating200(grades(driver),'Driving',mod,die,m.push===true)
      if(roll.wear){
        d.rel=Math.max(0,d.rel-roll.wear);d.cause='Pushed driving'
        if(!d.rel)r.halt200(v,k)
      }
      const result=roll.text+(!d.rel?' · breakdown':roll.hits?' · clear':' · '+r.mishap200(v,k,die(6)+die(6),m.terrain!==0,die,damage))
      note(driver,result);report(k+' · '+result)
    }
  }
  function referee(m) {
    if(m.op==='testLamp'&&storage?.generated&&!overview&&!preview&&m.n===control&&m.epoch===epoch){
      const actor=seats.get(control)?.p
      if(actor&&actor.health>0&&actor.power===0){
        actor.power=50
        note(actor,'GM test · Battery restored to 50%')
        persist()
      }
      return
    }
    if(m.op==='fleet200')return fleet200(m)
    const { x, y, op, n } = m, t = seats.get(n)?.p;
    if (op === "select") setControl(n, !!m.watch, !!m.top);
    if(op==='sky175'){
      if(['local','clear','fallout'].includes(m.radiation))grid.radiation=m.radiation
      if(['local','clear','toxic'].includes(m.air))grid.air=m.air
      siteClimate()
      if(typeof m.cleanCistern==='boolean')grid.cleanCistern=m.cleanCistern
      if(m.temp==='auto')delete grid.temp
      else if(Number.isInteger(m.temp)&&m.temp>=-40&&m.temp<=55)grid.temp=m.temp
      if(!grid.worldTime&&typeof m.day==='boolean')grid.day=m.day
      if([0,1,2].includes(m.rain))grid.rain=m.rain
      switchGrid(grid);persist();return
    }
    if (op === "pause") {
      const now = performance.now();
      if(typeof m.paused==="boolean" && m.paused===paused)return;
      if (!paused) {
        started = now;
        for(const p of roster()){p.vx=0;p.vy=0}
      }
      else {
        const span = now - started;
        nextFire+=span;clockAI+=span;
        for(const seat of seats.values()){seat.last=now;seat.shot+=span;if(seat.p.fireAt)seat.p.fireAt+=span}
        for (const a of roster()) {
          a.clock = now;
          if (a.action) a.action.start += span;
          if(a.heard?.until)a.heard.until+=span;
          if(a.lastSight?.until)a.lastSight.until+=span;
          for(const key of ['flashUntil','suspectUntil','stoneAt','planAfter','flankAfter'])if(a[key])a[key]+=span
          for(const obj of [a.contact,a.reportSound,a.tactic])if(obj?.until)obj.until+=span
          for(const obj of [a.fright,a.watchPoint,a.answer,a.lampFright])if(obj?.until)obj.until+=span
          if(a.packUntil)a.packUntil+=span
          if(a.tactic?.wait)a.tactic.wait+=span
          if(a.sound)a.sound.at+=span
          for(const record of Object.values(a.recognition||{}))record.at+=span
          if(a.nextFootNoise)a.nextFootNoise+=span;
          if (a.pinnedUntil) a.pinnedUntil += span;
        }
        for (const f of fields) {
          f.born += span;
          f.expires += span;
        }
      }
      paused = !paused;
      epoch++;
    }
    const feedback=message=>seats.get(0)?.send({report:message})
    const selected=Array.isArray(m.ids)?[...new Set(m.ids.slice(0,32))].map(id=>seats.get(id)?.p).filter(Boolean):t?[t]:[];
    const placementFeedback=(message,placed=0)=>seats.get(0)?.send({report:message,placement:{ok:placed>0,placed,sourceFile:m.sourceFile||''}});
    if(op==='placeGroup'){
      if(m.sourceFile||!Number.isInteger(m.count)||m.count<1||m.count>6)return placementFeedback('Choose a generic NPC and a count from 1 to 6.');
      let placed=0,reason='';
      for(let i=0;i<m.count;i++){
        const result=deploy({...m,x:x+(i%3)*32,y:y+Math.floor(i/3)*32});
        if(result.error)reason=result.error;
        else placed++;
      }
      return placementFeedback(placed+' of '+m.count+' tokens placed.'+(reason?' '+reason:''),placed);
    }
    if(['hideTokens','remove','removeGroup'].includes(op)){
      const batch=[];
      for(const unit of selected){
        if(!unit.npc||unit.rider>=0||unit.carrying>=0||unit.drag||rig173?.seated(truck173,unit.id)||rig173?.held(truck173,unit.id))continue;
        if(op==='hideTokens'&&(unit.sourceFile||stagedTokens.length>=npcLimit))continue;
        if(control===unit.id)setControl(0,false,true);
        care.release(unit);unit.action=unit.watch=unit.push=null;unit.vx=unit.vy=0;
        batch.push(structuredClone(unit));seats.delete(unit.id);
        if(turn===unit.id)next();
        order=order.filter(id=>id!==unit.id);
        if(op==='hideTokens')stagedTokens.push(batch.at(-1));
      }
      if(op!=='hideTokens'&&batch.length)removedTokens=batch;
      if(batch.length)epoch++;
      return feedback(batch.length+' of '+selected.length+' tokens '+(op==='hideTokens'?'staged.':'removed.'));
    }
    if(op==='restoreTokens'||op==='revealToken'){
      const list=op==='restoreTokens'?removedTokens:stagedTokens;
      let restored=0;
      for(const unit of [...list]){
        if(op==='revealToken'&&unit.id!==n)continue;
        if(seats.has(unit.id)||!clearSpot(unit.x,unit.y)||roster().some(q=>Math.hypot(q.x-unit.x,q.y-unit.y)<21)||unit.sourceFile&&[...seats.values()].some(q=>q.file===unit.sourceFile))continue;
        deploy({...unit,clock:performance.now()},true);
        if(seats.has(unit.id)){list.splice(list.indexOf(unit),1);restored++}
      }
      if(restored)epoch++;
      return feedback(restored?'Restored '+restored+' token(s).':'Clear the original position and check token capacity.');
    }
    if(op==='moveGroup'&&t){
      const dx=x-t.x,dy=y-t.y,ids=new Set(selected.map(q=>q.id));
      if(!selected.length||!ids.has(n)||selected.some(q=>q.action||q.deck||q.drag||q.carrying>=0||q.rider>=0||rig173?.seated(truck173,q.id)||!clearSpot(q.x+dx,q.y+dy)||roster().some(o=>!ids.has(o.id)&&Math.hypot(o.x-q.x-dx,o.y-q.y-dy)<21)))return feedback('Group move blocked.');
      for(const q of selected)Object.assign(q,{x:q.x+dx,y:q.y+dy,vx:0,vy:0});
      epoch++;return;
    }
    if(op==='resetAlarm'&&street141?.security){
      grid.siren=0;grid.alarmWait=5;grid.securityCut=false;delete grid.alarmReason
      return
    }
    if(op==='issueCan'&&t&&canFit(t.slot)&&t.owned[t.slot]){
      if(packing({...t,bag:{...t.bag,suppressor:(t.bag.suppressor||0)+1}}).overflow.length)return feedback("Pack full")
      looseCans(t)
      t.bag.suppressor=(t.bag.suppressor||0)+1
      if(t.cans?.[t.slot]?.life){looseCans(t);note(t,"Spare suppressor issued");return}
      t.cans??={}
      t.cans[t.slot]={life:80,on:true}
      note(t,'Suppressor fitted · '+kit[t.slot].name)
      return
    }
    if(op==='groupMode'){
      for(const unit of selected)if(unit.npc&&modes.includes(m.mode)){unit.mode=m.mode;unit.vx=unit.vy=0;if(m.mode==='Manual')unit.action=null}
      return;
    }
    if(op==='status'&&t){
      if(m.state==='bleed'){if(t.dead)return;t.bleed=t.bleed?0:1;t.remaining=1;t.locked=false}
      if(m.state==='suppressed'){t.suppressed=!t.suppressed;t.skip=t.suppressed;t.pinnedUntil=t.suppressed?performance.now()+2000:0}
      if(m.state==='dead'&&!t.file200){if(t.health)care.hit(t,t.health,false);t.dead=true;t.bleed=0}
      return;
    }
    if(op==='playerStart'){
      const sheet=directory.find(a=>a.id===m.sourceFile)
      if(!sheet||!clearSpot(x,y)||roster().some(p=>Math.hypot(p.x-x,p.y-y)<21))return feedback('Choose a Personnel sheet and clear ground.')
      const online=[...seats.values()].find(s=>s.file===sheet.id)
      if(online){
        if(online.p.npc||online.p.deck||online.p.rider>=0||online.p.action||online.p.drag||online.p.carrying>=0)return feedback('Finish the current action or remove the linked NPC first.')
        Object.assign(online.p,{x,y,vx:0,vy:0});epoch++
      }else{grid.playerStarts??={};grid.playerStarts[sheet.id]={x,y}}
      feedback(online?'Player moved.':'Entry position saved for '+sheet.name)
    }
    if(op==='dropSupply'){
      const weapon=typeof m.item==='string'&&/^gun(0|1|2|[5-9]|1[0-2])$/.exec(m.item)
      const slot=weapon?Number(weapon[1]):-1
      if(typeof m.item!=='string'||(weapon?m.qty!==1:!Object.hasOwn(goods,m.item))||!Number.isInteger(m.qty)||m.qty<1||m.qty>99||!clearSpot(x,y))return feedback('Choose a supply, quantity and clear ground.')
      let pile=loot.list.find(o=>o.kind==='ground'&&(!weapon||!o.arms[slot])&&Math.hypot(o.x+6-x,o.y+5-y)<12)
      if(!pile){
        pile=loot.list.find(o=>o.kind==='ground'&&!Object.keys(o.stock).length&&!Object.keys(o.arms).length&&!roster().some(p=>p.search===o.id))
        if(!pile&&loot.list.length>=512)return feedback('Ground item limit reached.')
        if(!pile){pile={id:loot.list.length};loot.list.push(pile)}
        Object.assign(pile,{kind:'ground',x:x-6,y:y-5,w:12,h:10,name:'Field supplies',stock:{},arms:{},version:0})
      }
      if(weapon)pile.arms[slot]={loaded:kit[slot].cap,reserve:0}
      else pile.stock[m.item]=Math.min(999,(pile.stock[m.item]||0)+m.qty)
      pile.version++
    }
    if(op==='condition'&&t){
      if(t.dead||t.forcedSleep)return feedback('This actor is dead or under forced sleep.')
      if(m.step===1||m.step===-1)m.hp=Math.max(0,Math.min(4,t.health+m.step));
      if(m.hp>t.health&&t.noDamageHealing)return feedback('Food and water are required before healing.');
      if(m.revive&&(t.health!==0||['Lurker','Spitter','Cinderback',"Ravager"].includes(t.type)))return;
      if(!Number.isInteger(m.hp)||m.hp<0||m.hp>4)return
      if(t.health>m.hp){
        const damage=t.health-m.hp;
        care.hit(t,damage,false);
        if(!m.hp&&t.file200&&host?.provision&&t.hitCapacity>t.sheetDamage){
          host.provision(t.file200,'damage',t.hitCapacity-t.sheetDamage);t.sheetDamage=t.hitCapacity;
        }
      }
      else if(t.health<m.hp){
        if(t.file200&&host?.provision){
          const next=Math.min((t.hitCapacity||5)-1,Math.max(0,4-m.hp)),delta=next-(t.sheetDamage??(4-t.health))
          host.provision(t.file200,'damage',delta);t.sheetDamage=next
        }
        if(m.hp)revealBody(t)
        t.health=m.hp;t.ko=false;t.bleed=0;t.tried=[]
      }
      if(!t.health||m.pose==='prone')t.prone=true
      else if(m.pose==='standing')t.prone=false
    }
    if (op === "place") {
      const result=deploy(m);
      return placementFeedback(result.error||result.name+' placed.',result.error?0:1);
    }
    if (op === "move" && t && clearSpot(x,y,t.type==="Ravager"?14:10) && !t.action && t.rider < 0 && t.carrying < 0 && !t.drag) {
      if(t.hiddenIn!=null)revealBody(t)
      Object.assign(t, { x, y, deck:0, vx: 0, vy: 0 });
      epoch++;
    }
    if (op === "settings" && t?.npc) {
      if (modes.includes(m.mode)) t.mode = m.mode;
      if (["Crew", "Enemy", "Neutral"].includes(m.side)) t.side = m.side;
      if (clean(m.name)) calls[t.id] = t.name = clean(m.name);
      if (m.clear) {
        t.route = [];
        t.way = 0;
      }
    }
    if (op === "point" && t?.npc && clearSpot(x, y) && t.route.length < 12) {
      t.route.push({ x, y });
      t.mode = "Patrol";
    }
    if (op === "earlier" && order.indexOf(n) > 0) {
      const i = order.indexOf(n);
      order.splice(i, 1);
      order.splice(i - 1, 0, n);
    }
    if (op === "power" && panels.some(panel=>panel.bit===m.bit)) {
      grid.off ^= m.bit;
      switchGrid(grid);
    }
    if (op === "door") {
      const index=gates.findIndex(g=>g.id===m.object)
      if(index<0 || typeof m.open!=="boolean" || !!(doors & (1<<index))===m.open)return
      if(obstructed(index,doors,roster()))return
      doors ^= 1<<index
      applyDoors(doors)
      if(gates[index].lock && m.open) grid.locked=false
    }
    if(op==='checkpoint193'){
      checkpoint=structuredClone({layout,units:roster().filter(p=>p.npc).map(p=>({
        name:calls[p.id],sourceFile:p.sourceFile,type:p.type,mode:p.mode,side:p.side,route:p.route,x:p.x,y:p.y,slot:p.slot
      }))})
      persist();storage?.flush?.(true);return
    }
    if(op==='recall193'&&checkpoint){referee({op:'restore',data:checkpoint});persist();storage?.flush?.(true);return}
    if (op === "restore" && turn < 0 && Array.isArray(m.data?.units) && Array.isArray(m.data.layout) && !roster().some((t2) => t2.carrying >= 0 || t2.drag || t2.action)) {
      for (const t2 of roster()) if (t2.npc) seats.delete(t2.id);
      setControl(0, false, true);
      installLayout([]);
      for (const o of m.data.layout.slice(0, 64)) if (Object.hasOwn(shapes, o.type)) {
        const [w, h] = shapes[o.type];
        referee({ op: "paint", type: o.type,height:o.height,base:o.base, x: o.x + w / 2, y: o.y + h / 2 });
      }
      for (const u of m.data.units.slice(0, npcLimit)) {
        const n2 = uid;
        deploy(u);
        if (seats.has(n2) && Array.isArray(u.route)) seats.get(n2).p.route = u.route.filter((q) => clearSpot(q.x, q.y)).slice(0, 12);
      }
    }
    if(op==="height"){
      const index=layout.findIndex(o=>o.type===m.type&&o.x===x&&o.y===y)
      if(index<0||shapes[m.type][2]<0||!Number.isFinite(m.height)||!Number.isFinite(m.base))return
      const [w,h]=shapes[m.type]
      if(roster().some(p=>obstructs137([x,y,w,h,4,0,dim137(m.base,0,0)],p.x,p.y,eye137(p))))return
      installLayout(layout.map((o,i)=>i===index?{...o,height:dim137(m.height,120),base:dim137(m.base,0,0)}:o))
    }
    if (op === "undo") {
      installLayout(layout.slice(0, -1));
    }
    if (op === "paint" && layout.length < 64 && Object.hasOwn(shapes, m.type) && Number.isFinite(x) && Number.isFinite(y)) {
      const [w, h, k] = shapes[m.type], a = Math.round(x - w / 2), b = Math.round(y - h / 2);
      if (a < 12 || b < 12 || a + w >= width-12 || b + h >= height-12) return;
      if (k >= 0 && (roster().some((t2) => t2.x > a - 12 && t2.x < a + w + 12 && t2.y > b - 12 && t2.y < b + h + 12) || nearBlocks(a+w/2,b+h/2,Math.max(w,h)+20).some(([u, v, l, d]) => a < u + l && a + w > u && b < v + d && b + h > v))) return;
      installLayout([...layout, { type:m.type,x:a,y:b,...(k>=0?{height:dim137(m.height,k===6?120:300),base:dim137(m.base,0,0)}:{}) }]);
    }
  }
  function guardFire(w, t) {
    if (w.holstered || w.action || w.suppressed || !w.health || !w.ammo || w.jam || gadgetSlot(w.slot) || !t.health || side(w) === side(t)) return false;
    const d = Math.hypot(t.x - w.x, t.y - w.y), gun = kit[w.slot];
    if (d > gun.range || !sees(w,t,roster(),fields)||!visible137(w,t,gun137(w),gun137(t))) return false;
    const a = Math.atan2(t.y - w.y, t.x - w.x);
    if (w.watch && Math.cos(a - w.watch.a) < 0.86) return false;
    if (roster().some((v) => v !== w && v !== t && v.health && Math.hypot(v.x - w.x, v.y - w.y) < d && Math.abs((v.y - w.y) * Math.cos(a) - (v.x - w.x) * Math.sin(a)) < 10 && (v.x - w.x) * Math.cos(a) + (v.y - w.y) * Math.sin(a) > 0)) return false;
    w.watch = null;
    w.a = a;
    w.loaded[w.slot] = --w.ammo;
    const dice = roll(w, d, t), hits = count(dice);
    const bodyHit=vehicleShot(w,d,d,t,dice)
    const label=bodyHit?bodyHit.label:hits?strike(t,w.slot,hits,w):"MISS";
    gunReport(w);
    events.push({ serial: ++serial, id: w.id, x: w.x, y: w.y, slot: w.slot, a, len:bodyHit?.len??d, dice, label });
    return true;
  }
  const count = (d) => d.reduce((sum, n) => sum + Number(n >= 6) + Number(n >= 10), 0);
  const die = (n) => 1 + Math.floor(Math.random() * n);
  function roll(w, d, target) {
    const penalty = (d > kit[w.slot].range * 0.65 ? 2 : 0) + (target && surfaceAt(target.x, target.y) === "brush" ? 2 : 0);
    const vehicle=truck173&&rig173.intercept(truck173,w,d)
    if(vehicle){
      const motor=vehicle.key==='tanker'&&vehicle.body.attached?truck173:vehicle.body
      const sizes=[...(w.sides||[10,8])]
      let steps=(motor.speed?1:2)+(w.aimed?1:0)-(vehicle.len>kit[w.slot].range*.65?1:0)
      while(steps-->0){
        const i=sizes.indexOf(Math.min(...sizes))
        sizes[i]=Math.min(12,sizes[i]+2)
      }
      return sizes.map(die)
    }
    return (w.sides || [10, 8]).map((n) => die(Math.max(6, n - penalty + (w.aimed ? 2 : 0) > 12 ? 12 : n - penalty + (w.aimed ? 2 : 0))));
  }
  // A sound stores a location, so an unseen operator can slip away after making noise.
  // Field scale: 20 units per metre. Radii are encounter tuning, not real acoustics.
  const canFit=i=>[0,1,5,6,7,8,9].includes(i)
  function gunReport(p){
    const mod=p.cans?.[p.slot],quiet=canFit(p.slot)&&mod?.on&&mod.life>0
    const pistol=[1,5,6].includes(p.slot)
    p.flashUntil=performance.now()+(quiet?65:500)
    hearNoise(p,quiet?(pistol?120:220):shotgunSlot(p.slot)?1150:pistol?680:900,quiet?'suppressed':'gun')
    if(quiet && --mod.life===0){
      delete p.cans[p.slot]
      if(!--p.bag.suppressor)delete p.bag.suppressor
      note(p,'Suppressor worn out')
    }
  }
  function hearNoise(source,radius,kind='impact'){
    const now=performance.now()
    radius=Math.round(radius*([1,.86,.68][grid.rain]??1))
    if(!source.sound||radius>source.sound.r*Math.max(0,1-(now-source.sound.at)/1100))
      source.sound={r:radius,at:now,kind}
    for(const z of roster()){
      if(!z.npc||!z.health||side(z)===side(source)||side(source)==='Neutral'||(z.deck||0)!==(source.deck||0)||
         (!overview&&!preview&&control===z.id))continue
      const infected=['Lurker','Spitter','Cinderback',"Ravager"].includes(z.type)
      if(!infected&&!armedAI(z))continue
      const d=gapAI(z,source),range=radius*(infected?1.3:z.type==='Scout'?1.12:1)
      if(d>range||d>range*(visible137(z,source)?1:.42))continue
      const pos={x:source.x,y:source.y,until:now+4000}
      if(infected){
        z.heard=pos
        if(z.type==='Lurker'&&['gun','suppressed'].includes(kind))z.fright={...pos,until:now+4500}
        continue
      }
      const faint=kind==='step'&&d>range*.45&&!(z.suspectUntil>now)
      z.suspectUntil=now+2500
      z.reportSound={...pos,faint}
    }
  }
  function exposure(p,now){
    if(p.light||p.flashUntil>now)return 1
    const movement=Math.min(1,Math.hypot(p.vx,p.vy)/100)
    return Math.min(1,(.29+.61*ambientAt(p)+movement*.38)*(p.prone?.35:p.crouch?.62:1)*(surfaceAt(p.x,p.y)==='brush'?.65:1))
  }
  function noticeEnemy(t,q,now,elapsed){
    if(turn>=0||!armedAI(t)||q.npc||q.flashUntil>now||q.light||gapAI(t,q)<22||t.contact?.id===q.id&&t.contact.until>now)return true
    const memory=t.recognition??={}
    const last=memory[q.id]
    const progress=Math.max(0,(last?.value||0)-Math.max(0,now-(last?.at||now)-160)/1700)
    const value=Math.min(1,progress+elapsed*exposure(q,now)*(t.type==='Scout'?1.25:1)*(t.suspectUntil>now?1.4:1)/(260+gapAI(t,q)*2))
    memory[q.id]={at:now,value}
    t.suspectUntil=now+1200
    return value>=1
  }
  function awareness(t,now){
    if(t.hiddenIn!=null)return 'Concealed'
    if(!t.health)return 'Down'
    if(t.mode==='Manual'||t.mode==='Passive')return t.mode
    if(t.type==="Lurker"){
      if(t.lampFright?.until>now||t.fright?.until>now)return "Fleeing"
      if(t.packUntil>now)return "Pack alerted"
      if(t.watchPoint?.until>now)return "Watching"
    }
    if(t.type==="Ravager"&&t.action?.name==="pounce")return "Pouncing"
    if(t.contact?.id!=null&&t.contact.until>now)return t.contact.until-now>5100?'Alerted':'Searching'
    if(t.contact?.until>now||t.heard?.until>now)return 'Investigating'
    if(t.lastSight?.until>now)return 'Hunting'
    return t.suspectUntil>now?'Suspicious':'Unaware'
  }
  function warnAllies(t,pos,now){
    if(now<t.shoutAfter)return
    t.shoutAfter=now+6000
    for(const ally of roster()){
      if(ally===t||!armedAI(ally)||!ally.health||side(ally)!==side(t)||(ally.deck||0)!==(t.deck||0)||
         ally.contact?.until>now||gapAI(t,ally)>240||gapAI(t,ally)>(visible137(t,ally)?240:100))continue
      ally.reportSound={x:pos.x,y:pos.y,until:now+2000}
      ally.suspectUntil=now+3500
    }
  }
  function checkFallen(t,now){
    if(now<t.checkBodyAt||t.contact?.until>now)return
    t.checkBodyAt=now+900
    const body=roster().find(q=>q.npc&&!q.health&&q.hiddenIn==null&&side(q)===side(t)&&!t.found?.includes(q.id)&&
      gapAI(t,q)<165&&sees(t,q,[],fields))
    if(!body)return
    t.found??=[]
    t.found.push(body.id)
    t.contact={x:body.x,y:body.y,until:now+5200}
    t.suspectUntil=now+8000
    warnAllies(t,body,now)
    if(side(t)==="Enemy")triggerAlarm(body,"Body discovered",now)
  }
  function hidingPlace(p){
    if(p.deck||p.rider>=0)return
    return loot.list.find(o=>!o.bay&&(o.kind==='crate'||o.kind==='locker'&&/\blockers?\b/i.test(o.name))&&loot.near(p,o,fields))
  }
  function concealedAt(o){
    return o&&roster().find(t=>t.npc&&!t.health&&t.hiddenIn===o.id)
  }
  function revealBody(t){
    delete t.hiddenIn
    const item=loot.list.find(o=>o.body===t.id)
    if(item){delete item.concealed;item.x=t.x-13;item.y=t.y-13}
  }
  function bodyAction(p,cmd){
    const o=hidingPlace(p),inside=concealedAt(o)
    if(!o)return 'Stand beside a locker or crate'
    if(cmd==='recoverBody'){
      if(!inside||p.drag)return 'No free grip or no body'
      for(let i=0;i<12;i++){
        const a=p.a+i*Math.PI/6,x=p.x+25*Math.cos(a),y=p.y+25*Math.sin(a)
        if(!clearSpot(x,y)||!within(p,{x,y})||roster().some(q=>q!==inside&&q.hiddenIn==null&&Math.hypot(q.x-x,q.y-y)<21))continue
        Object.assign(inside,{x,y});revealBody(inside)
        return 'Body recovered'
      }
      return 'Clear space beside the container'
    }
    if(inside)return 'Already occupied'
    const body=roster().find(t=>t.npc&&!t.health&&!t.deck&&t.hiddenIn==null&&(!p.drag||t.id===p.drag.id)&&
      (t.dead||t.ko)&&!t.bleed&&within(p,t,46)&&!roster().some(q=>q!==p&&q.drag?.id===t.id))
    if(!body)return 'Bring a dead or unconscious NPC closer'
    p.drag=null
    loot.fallen(body)
    body.hiddenIn=o.id
    const item=loot.list.find(q=>q.body===body.id)
    if(item){
      item.concealed=true
      for(const q of roster())if(q.search===item.id)q.search=-1
    }
    return 'Body concealed · '+o.name
  }
  function alarmPowered(){return !!street141?.security&&!(grid.off&(16|128))&&!grid.securityCut}
  function alarmStatus(){
    if(!street141?.security)return ''
    if(grid.securityCut)return 'Disabled'
    if(!alarmPowered())return 'No power'
    if(grid.siren>0)return 'ALARM '+Math.ceil(grid.siren)+'s'
    return grid.alarmWait>0?'Resetting':'Armed'
  }
  function alarmPoint(p){
    const cam=street141?.security
    return !!cam&&!p.deck&&within(p,cam,40)
  }
  function triggerAlarm(pos,reason,now){
    if(!alarmPowered()||grid.alarmWait>0||grid.siren>0)return
    grid.siren=15;grid.alarmWait=25;grid.alarmReason=reason
    for(const t of roster()){
      if(!t.npc||!t.health||t.deck||side(t)!=='Enemy'||(!overview&&!preview&&control===t.id))continue
      if(armedAI(t)){
        t.suspectUntil=now+15000
        if(!(t.contact?.id!=null&&t.contact.until>now))t.reportSound={x:pos.x,y:pos.y,until:now+4000}
      }else if(['Lurker','Cinderback','Spitter',"Ravager"].includes(t.type)&&gapAI(t,street141.security)<520)
        t.heard={...street141.security,until:now+9000}
    }
  }
  function stealthState(p,now){
    const r=Math.round((p.sound?.r||0)*Math.max(0,1-(now-(p.sound?.at||0))/1100))
    const place=hidingPlace(p)
    return {place:place?.name,occupied:!!concealedAt(place),alarm:alarmStatus(),atCamera:alarmPoint(p),exposure:Math.round(exposure(p,now)*100),noise:r,weapon:kit[p.slot]?.name,fit:canFit(p.slot),mod:p.cans?.[p.slot],spares:looseCans(p).length,nextLife:p.canLife[0]}
  }
  // Short local manoeuvres only. Never path to a live, unseen actor.
  const armedAI=t=>t.npc && ["Hostile","Patrol","Guard"].includes(t.mode) &&
    !["Lurker","Cinderback","Spitter","Ravager"].includes(t.type) && side(t)!=="Neutral" &&
    t.owned[t.slot] && !gadgetSlot(t.slot)
  const gapAI=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
  function laneAI(t,a,b){
    const steps=Math.ceil(gapAI(a,b)/8)
    for(let i=1;i<=steps;i++){
      const x=a.x+(b.x-a.x)*i/steps,y=a.y+(b.y-a.y)*i/steps
      if(!clearSpot(x,y,11))return false
    }
    return !roster().some(q=>q!==t&&q.health&&gapAI(q,b)<23)
  }
  let searchAfter=0
  function planAI(t,e,now){
    if(now<searchAfter||now<t.planAfter||gapAI(t,e)<60)return
    searchAfter=now+90
    t.planAfter=Math.max(now+1800,t.fireAt+100)
    const angle=Math.atan2(e.y-t.y,e.x-t.x)
    const squad=roster().filter(q=>armedAI(q)&&q.health&&side(q)===side(t)&&q.contact?.id===e.id&&q.contact.until>now&&gapAI(q,t)<230)
    const flank=squad.some(q=>q.id<t.id)&&!squad.some(q=>q.tactic?.kind==="flank")&&!(now<t.flankAfter)
    let fallback
    for(const sign of (t.id%2?[1,-1]:[-1,1])){
      for(const offset of [1.57,2.35,.95]){
        const a=angle+sign*offset
        let peek={x:t.x,y:t.y}
        for(const r of [24,48,72,96]){
          const p={x:t.x+r*Math.cos(a),y:t.y+r*Math.sin(a)}
          if(!laneAI(t,t,p))break
          if(squad.some(q=>q!==t&&q.tactic&&gapAI(q.tactic.goal,p)<30))continue
          if(!visible137(e,p,gun137(e),gun137(t))){
            if(!flank&&gapAI(peek,p)<=32)return {kind:"hide",goal:p,peek,until:now+2000}
            break
          }
          if(visible137(p,e,gun137(t),gun137(e))&&gapAI(p,e)<kit[t.slot].range){
            peek=p
            if(flank&&r>=72){t.flankAfter=now+8500;return {kind:"flank",goal:p,until:now+2000}}
            if(!fallback&&r>=48)fallback=p
          }
        }
      }
    }
    if(fallback&&!visible137(t,e,gun137(t),gun137(e)))return {kind:"shift",goal:fallback,until:now+1600}
  }
  function tacticsAI(t,e,now,elapsed){
    if(e)t.contact={x:e.x,y:e.y,id:e.id,until:now+5400}
    if(!t.ammo&&t.reserve[t.slot]>0){
      const index=magIndex(t,t.slot)
      t.action={name:"reload",mag:index<0?null:index,progress:0,start:now,duration:1930,amount:Math.min(kit[t.slot].cap,t.reserve[t.slot]),empty:true}
      t.vx=t.vy=0
      return true
    }
    if(t.mode==="Guard"||t.deck){delete t.tactic;return false}
    let m=t.tactic
    if(m&&now>=m.until)m=t.tactic=null
    if(e&&!m&&now<t.fireAt&&!t.holstered)m=t.tactic=planAI(t,e,now)
    if(m&&gapAI(t,m.goal)<7){
      t.vx=t.vy=0
      if(m.kind==="hide"){
        m.wait??=now+550
        if(now<m.wait)return true
        m=t.tactic={kind:"peek",goal:m.peek,until:now+1500}
      }else m=t.tactic=null
    }
    const goal=m?.goal||(!e&&t.contact?.until>now?t.contact:null)
    if(!goal)return false
    const a=Math.atan2(goal.y-t.y,goal.x-t.x)
    if(!m&&gapAI(t,goal)<26){
      t.vx=t.vy=0
      t.contact.scan??=t.a
      t.a=t.contact.scan+Math.sin(now/380)*1.5
      return true
    }
    if(!e)t.a=a
    let walk=a
    if(!m){
      const bias=t.id%2?1:-1
      walk=[0,.75,-.75,1.45,-1.45].map(v=>a+bias*v).find(b=>laneAI(t,t,{x:t.x+24*Math.cos(b),y:t.y+24*Math.sin(b)}))
      if(walk===undefined){t.vx=t.vy=0;return true}
    }
    const input=[Math.cos(walk),Math.sin(walk),m?88:52]
    for(let i=0;i<elapsed*.12;i++)move(t,input,-1)
    return true
  }
  // Search walkable ground, including sideways exits from recesses.
  function lurkerRoute(t, threat, destination){
    const size=16,queue=[{x:t.x,y:t.y}],seen=new Set(['0,0'])
    const startGap=gapAI(t,threat)
    let best=null,bestGap=destination?gapAI(t,destination):startGap
    for(let i=0;i<queue.length&&i<450;i++){
      const p=queue[i]
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const x=p.x+dx*size,y=p.y+dy*size,key=Math.round((x-t.x)/size)+','+Math.round((y-t.y)/size)
        if(seen.has(key))continue
        seen.add(key)
        if(!clearSpot(x,y,8)||!clearSpot((x+p.x)/2,(y+p.y)/2,8))continue
        const next={x,y},gap=gapAI(next,threat)
        if(!destination&&gap<Math.min(34,startGap))continue
        next.first=p.first||{x,y}
        const score=destination?gapAI(next,destination):gap
        if(destination?score<bestGap:score>bestGap+2){best=next.first;bestGap=score}
        if(destination?score<18:gap>startGap+70)return next.first
        queue.push(next)
      }
    }
    return best
  }
  function lurkerMove(t,point,speed,elapsed){
    if(!point){t.vx=t.vy=0;return}
    t.a=Math.atan2(point.y-t.y,point.x-t.x)
    const before=t.distance||0
    for(let i=0;i<elapsed*.12;i++)move(t,[Math.cos(t.a),Math.sin(t.a),speed],turn)
    t.stride=(t.stride||0)+t.distance-before
    const running=speed>65,length=running?25:15
    if(t.stride>=length){t.stride%=length;zombieSteps.push({x:t.x,y:t.y,deck:t.deck||0,running})}
  }
  // A switched-on flashlight is not enough: its actual beam must hit the creature.
  function lampThreat(t){
    return roster().filter(q=>{
      if(q===t||!q.health||!q.light||side(q)===side(t)||side(q)==="Neutral"||(q.deck||0)!==(t.deck||0)||q.hiddenIn!=null)return false;
      const dx=t.x-q.x,dy=t.y-q.y,d=Math.hypot(dx,dy)
      return d<=vision.reach&&dx*Math.cos(q.a)+dy*Math.sin(q.a)>=Math.cos(vision.beam)*d&&visible137(q,t,gun137(q))&&!obscured(q,t,fields)
    }).sort((a,b)=>gapAI(a,t)-gapAI(b,t))[0]
  }
  function lurkerThinks(t,enemy,now,elapsed){
    const light=lampThreat(t)
    if(light)t.lampFright={x:light.x,y:light.y,until:now+2200}
    const flash=t.lampFright?.until>now?t.lampFright:null
    const fright=flash||(t.fright?.until>now?t.fright:null)
    if(!fright&&t.packUntil>now&&roster().some(q=>q!==t&&q.health&&q.packUntil>now&&q.packId===t.packId&&gapAI(q,t)<240))return false
    const call=t.answer
    if(!fright&&call&&call.until>now){
      const caller=roster().find(q=>q.id===call.id&&q.health)
      if(caller){
        if(gapAI(t,caller)<78&&visible137(t,caller)){
          for(const q of [t,caller]){q.packUntil=now+14000;q.packId=caller.id}
          delete t.answer
          return false
        }
        lurkerMove(t,lurkerRoute(t,caller,caller),102,elapsed)
        return true
      }
    }
    const close=roster().filter(q=>q.health&&q!==t&&side(q)!==side(t)&&side(q)!=="Neutral"&&(q.deck||0)===(t.deck||0)&&q.hiddenIn==null&&gapAI(t,q)<155&&visible137(t,q)).sort((a,b)=>gapAI(a,t)-gapAI(b,t))[0]
    if(enemy||close){const q=close||enemy;t.watchPoint={x:q.x,y:q.y,until:now+3500}}
    const target=fright||close||enemy||(t.watchPoint?.until>now?t.watchPoint:null)
    if(!target){t.vx=t.vy=0;return true}
    const gap=gapAI(t,target)
    if(fright||gap<155){
      const exit=lurkerRoute(t,target,null)
      lurkerMove(t,exit,126,elapsed)
      if(!exit&&gap<155&&!t.called){
        t.called=true
        zombieSteps.push({x:t.x,y:t.y,deck:t.deck||0,scream:true})
        for(const q of roster())if(q!==t&&q.type==='Lurker'&&q.health&&(q.deck||0)===(t.deck||0)&&gapAI(q,t)<(visible137(q,t)?540:290))
          q.answer={id:t.id,until:now+16000}
      }
    }else{
      t.called=false
      t.a=Math.atan2(target.y-t.y,target.x-t.x)
      lurkerMove(t,gap>275?lurkerRoute(t,target,target):null,48,elapsed)
    }
    return true
  }
  // A Ravager commits to a fixed landing point. Its pounce is not a homing teleport.
  function ravagerClear(t,x,y){
    return clearSpot(x,y,14)&&!roster().some(q=>q!==t&&q.health&&(q.deck||0)===(t.deck||0)&&Math.hypot(q.x-x,q.y-y)<(q.type==="Ravager"?28:23))
  }
  function ravagerPounce(t,e,now){
    const gap=gapAI(t,e)
    if(t.deck||e.deck||gap<52||gap>115||now<(t.fireAt||0)||(turn>=0&&(!t.slow||t.left<gap-26)))return false
    const distance=gap-26,angle=Math.atan2(e.y-t.y,e.x-t.x)
    for(let at=Math.min(4,distance);at<=distance;at=Math.min(at+4,distance)){
      if(!ravagerClear(t,t.x+Math.cos(angle)*at,t.y+Math.sin(angle)*at))return false
      if(at===distance)break
    }
    t.a=angle;t.vx=t.vy=0;t.fireAt=now+4100
    if(turn>=0)t.slow=false
    t.action={name:"pounce",progress:0,start:now,duration:1250,angle,target:e.id,distance,travelled:0}
    return true
  }
  function ravagerThinks(t,enemy,now,elapsed){
    if(enemy)t.lastSight={x:enemy.x,y:enemy.y,until:now+4200}
    const goal=enemy||(t.heard?.until>now?t.heard:null)||(t.lastSight?.until>now?t.lastSight:null)||(t.mode==="Patrol"?t.route[t.way||0]:null)
    if(!goal||t.mode==="Civilian"){t.vx=t.vy=0;return}
    const gap=gapAI(t,goal)
    if(enemy){
      t.a=Math.atan2(enemy.y-t.y,enemy.x-t.x)
      if(gap<=34){
        t.vx=t.vy=0
        if(now>=(t.fireAt||0)&&(turn<0||t.slow)){
          t.fireAt=now+1800
          if(turn>=0)t.slow=false
          t.action={name:"claw",angle:t.a,target:enemy.id,progress:0,start:now,duration:850}
        }
        return
      }
      if(t.mode!=="Guard"&&ravagerPounce(t,enemy,now))return
    }
    if(t.mode==="Guard"||gap<14){t.vx=t.vy=0;if(t.mode==="Patrol")t.way=((t.way||0)+1)%Math.max(1,t.route.length);return}
    // Use a wider local clearance than the smaller Lurker. Don't ram a closed door.
    const a=Math.atan2(goal.y-t.y,goal.x-t.x),bias=t.id%2?1:-1
    const direction=[0,.55,-.55,1.1,-1.1,1.65,-1.65].map(v=>a+bias*v).find(b=>ravagerClear(t,t.x+Math.cos(b)*14,t.y+Math.sin(b)*14))
    if(direction===undefined){t.vx=t.vy=0;return}
    t.a=direction
    const before=t.distance||0,speed=enemy?108:64
    for(let i=0;i<elapsed*.12;i++){
      if(!ravagerClear(t,t.x+Math.cos(direction)*3,t.y+Math.sin(direction)*3)){t.vx=t.vy=0;break}
      move(t,[Math.cos(direction),Math.sin(direction),speed],turn)
    }
    t.stride=(t.stride||0)+t.distance-before
    if(t.stride>=24){t.stride%=24;zombieSteps.push({x:t.x,y:t.y,deck:t.deck||0,running:speed>65})}
  }
  const zombieSteps=[]
  function think(now) {
    if (now - clockAI < 48) return;
    const elapsed = Math.min(120, now - clockAI);
    clockAI = now;
    for (const t of roster()) {
      if(t.npc&&(!armedAI(t)||turn>=0||(!overview&&!preview&&control===t.id))){
        delete t.tactic;delete t.contact;delete t.reportSound;delete t.recognition
      }
      if (!t.npc || !t.health || t.suppressed || t.action || t.rider >= 0 || !overview && !preview && control === t.id || ["Manual", "Passive"].includes(t.mode)) continue;
      if (turn >= 0 && turn !== t.id) continue;
      const d = (q) => Math.hypot(t.x - q.x, t.y - q.y);
      if(t.reportSound){
        const sound=t.reportSound
        delete t.reportSound
        if(sound.until>=now && !roster().some(q=>q.health&&side(q)!==side(t)&&side(q)!=="Neutral"&&sees(t,q,roster(),fields)))
          {
            t.a=Math.atan2(sound.y-t.y,sound.x-t.x)
            if(turn<0&&armedAI(t)&&!sound.faint)t.contact={x:sound.x,y:sound.y,until:now+4200}
          }
      }
      const enemy = roster().filter((q) => q.health && side(q) !== side(t) && side(q) !== "Neutral" && sees(t, q, roster(), fields) && noticeEnemy(t,q,now,elapsed)).sort((a, b) => d(a) - d(b))[0];
      if(t.type==='Lurker'&&lurkerThinks(t,enemy,now,elapsed))continue
      if(t.type==='Ravager'){ravagerThinks(t,enemy,now,elapsed);continue}
      if(turn<0&&armedAI(t)){
        if(enemy){
          if(side(t)==='Enemy'&&!enemy.npc&&t.mode==='Guard')triggerAlarm(enemy,'Guard report',now)
          if(t.contact?.id!==enemy.id||t.contact.until<=now)warnAllies(t,enemy,now)
          t.a=Math.atan2(enemy.y-t.y,enemy.x-t.x)
        }else checkFallen(t,now)
        if(tacticsAI(t,enemy,now,elapsed))continue
        if(!enemy)t.vx=t.vy=0
      }
      let goal = t.mode === "Patrol" ? t.route[t.way || 0] : null;
      let speed=t.type==="Cinderback"?86:42
      if(["Lurker","Spitter","Cinderback","Ravager"].includes(t.type)){
        if(enemy){
          t.lastSight={x:enemy.x,y:enemy.y,until:now+2800}
          t.chaseMs=Math.min(5500,(t.chaseMs||0)+elapsed)
        }else t.chaseMs=Math.max(0,(t.chaseMs||0)-elapsed)
        if(t.type==="Lurker")speed=22+90*t.chaseMs/5500
        if(!enemy)goal=t.heard?.until>now?t.heard:t.lastSight?.until>now?t.lastSight:goal
        if(!goal&&!enemy)t.vx=t.vy=0
      }
      if (enemy && t.mode === "Civilian") goal = { x: 2 * t.x - enemy.x, y: 2 * t.y - enemy.y };
      else if (enemy && side(t) !== "Neutral") {
        t.a = Math.atan2(enemy.y - t.y, enemy.x - t.x);
        if(["Cinderback","Lurker","Spitter","Ravager"].includes(t.type)){
          if(t.type==="Spitter" && d(enemy)>29 && d(enemy)<=175 && now>=(t.fireAt||0) && (turn<0||t.slow) && (enemy.deck||0)===(t.deck||0)){
            t.vx=t.vy=0;t.fireAt=now+4200;
            if(turn>=0)t.slow=false;
            t.action={name:"spit",angle:t.a,tx:enemy.x,ty:enemy.y,progress:0,start:now,duration:1050};
            continue;
          }
          if(d(enemy)<=29){
            t.vx=t.vy=0;
            if(now >= (t.fireAt||0) && (turn<0||t.slow)){
              t.fireAt=now+1550;
              if(turn>=0)t.slow=false;
              t.action={name:"claw",angle:t.a,target:enemy.id,progress:0,start:now,duration:720};
            }
            continue;
          }
        } else if (d(enemy) <= kit[t.slot].range) {
          if(t.holstered && t.owned[t.slot] && !gadgetSlot(t.slot)){
            t.holstered=false
            t.fireAt=Math.max(t.fireAt||0,now+350)
          }
          t.vx = t.vy = 0;
          if (now >= (t.fireAt || 0) && (turn < 0 || t.slow) && guardFire(t, enemy)) {
            t.fireAt = now + 2600;
            if (turn >= 0) t.slow = false;
          }
          continue;
        }
        if (t.mode === "Hostile") goal = enemy;
      }
      if (goal && t.mode !== "Guard") {
        if (d(goal) < 9) {
          t.way = ((t.way || 0) + 1) % Math.max(1, t.route.length);
          continue;
        }
        t.a = Math.atan2(goal.y - t.y, goal.x - t.x);
        const startDistance=t.distance||0
        for (let i = 0; i < elapsed * 0.12; i++) move(t, [Math.cos(t.a), Math.sin(t.a), speed], turn);
        if(t.type==='Lurker'&&t.distance>startDistance){
          t.stride=(t.stride||0)+t.distance-startDistance
          const running=speed>65, length=running?25:15
          if(t.stride>=length){t.stride%=length;zombieSteps.push({x:t.x,y:t.y,deck:t.deck||0,running})}
        }
      }
    }
  }
  let lastSave = "", saveStatus = storage ? "Saved" : "Session";
  if (storage) {
    try {
      const raw = storage.read();
      if(arrival&&!raw){
        const old=storage.previous()
        if(old){
          const previous=JSON.parse(old)
          if(previous.version!==115)throw Error('Unknown workshop save')
          for(const [key,profile] of previous.profiles){
            const {x,y,a,berth,deck,...gear}=profile
            profiles.set(key,gear)
          }
        }
      }
      if (raw) {
        const data = JSON.parse(raw);
        if (data.version !== 115) throw Error("Unknown save");
        for (const [key, gear2] of data.profiles) profiles.set(key, gear2);
        checkpoint=data.checkpoint||checkpoint
        waitingForCrew=arrival&&!!data.waitingForCrew
        truck173=rig173?.create(data.tractor);removedTokens=data.removedTokens||[];stagedTokens=data.stagedTokens||[];spitterSeeded=!!data.spitterSeeded;savedNPC = data.units;
        installLayout(data.layout || []);
        grid = data.grid;siteClimate()
        switchGrid(grid);
        integrity = data.integrity;
        marks = data.marks;
        sequence = marks.at(-1)?.id || 0;
        terrainState(integrity);
        loot = worldLoot(data.list);
        bots = data.bots;
        doors = data.doors;
        applyDoors(doors);
        lastSave = raw;
      }
    } catch {
      if(storage?.flush)throw Error('Could not load field. Existing save left unchanged.')
      saveStatus = "Save unavailable";
      storage = null;
    }
  }
  function persist(force = true) {
    if(restoring||host&&!force||storage?.drill&&!host)return
    if (!force && performance.now() - lastPersist < 900) return;
    lastPersist = performance.now();
    for (const s of seats.values()) {
      if (s.dummy || s.p.npc) continue;
      const { bleed, remaining, locked, dead, wound, tried, bag, health, energy, power, owned, loaded, reserve, slot } = s.p;
      profiles.set(s.key, { mags:s.p.mags,positions:s.p.positions,packType:s.p.packType,cans:s.p.cans,canLife:s.p.canLife,prone:s.p.prone,holstered:s.p.holstered,skinDust:s.p.skinDust,wornDust:s.p.wornDust,baseDust:s.p.baseDust,packedDust:s.p.packedDust,dose:s.p.dose,filterLife:s.p.filterLife,conditions:s.p.conditions,inhaled:s.p.inhaled,taint:s.p.taint,freshLife:s.p.freshLife,food:s.p.food,fracture:s.p.fracture,splinted:s.p.splinted,infectionDue:s.p.infectionDue,illness:s.p.illness,outfit:s.p.outfit,clothing27:s.p.clothing27,exposure:s.p.exposure,thirst:s.p.thirst,bladder:s.p.bladder,bowel:s.p.bowel,canteen:s.p.canteen||0, berth:s.p.deck&&truck173?{...rig173.local(rig173.deckBody(truck173,s.p),s.p),deck:s.p.deck}:null, sheetVersion: s.version, x: s.p.x, y: s.p.y, a: s.p.a, jam: s.p.jam, stress: s.p.stress, plate: s.p.plate, helmet: s.p.helmet, vest: s.p.vest, bleed, remaining: Math.ceil(remaining * 100) / 100, locked, dead, wound, tried, bag, health, energy: Math.ceil(energy * 10) / 10, power: Math.ceil(power), owned, loaded, reserve, slot });
    }
    if (!storage) return;
    const raw = JSON.stringify({ version: 115, removedTokens, stagedTokens, spitterSeeded, checkpoint, waitingForCrew, tractor:rig173?.save(truck173), layout, units: roster().filter((p) => p.npc).map(({ clock, fireAt, action, drag, watch, push, ...t }) => ({ ...t, rider: -1, carrying: -1, ack: 0 })), grid, integrity, marks, profiles: [...profiles], list: loot.list, bots, doors });
    if (raw === lastSave) return;
    try {
      storage.write(raw);
      lastSave = raw;
      saveStatus = "Saved";
    } catch {
      saveStatus = "Save failed";
    }
  }
  function work175(p,tool=false,obj){
    p.sling175=false;p.job175=tool?1020:620;p.tool175=tool
    if(obj){
      const x=Math.max(obj.x,Math.min(p.x,obj.x+(obj.w||0))),y=Math.max(obj.y,Math.min(p.y,obj.y+(obj.h||0)))
      p.workAngle175=Math.atan2(y-p.y,x-p.x)
    }
    else p.workAngle175=p.a
  }
  function mutantHit(p,victim,label,damage){
    const hits=[10,8].reduce((h,n)=>h+Number(1+Math.floor(Math.random()*n)>=6),0)
    if(hits){
      const result=impact(victim,-1,damage,hits)
      mark(victim,p.a,result.damage?"blood":"plate",result.damage||1)
      if(result.damage)care.hit(victim,result.damage,result.damage>=3,result.location)
      note(victim,label+" · "+result.text)
    }else note(victim,label+" evaded")
  }
  function advance(p, now) {
    const elapsed = Math.max(0, now - (p.clock ?? now));
    p.clock = now;if(p.poseMs>0)p.poseMs=Math.max(0,p.poseMs-elapsed);if(p.job175)p.job175=Math.max(0,p.job175-elapsed);
    if (turn < 0 && p.suppressed && now >= p.pinnedUntil) {
      p.suppressed = p.skip = false;
    }
    if(truck173)care.exposure(p,elapsed/1e3)
    if (turn < 0) care.tick(p, elapsed / 1e3);
    if (p.until && now > p.until) p.notice = "";
    if (p.nv || p.light) {
      p.power = Math.max(0, p.power - elapsed * ((p.light ? 1 : 0) + (p.nv ? 2 : 0)) / 1e4);
      if (!p.power) p.nv = p.light = false;
    }
    const a = p.action;
    if (!a) return;
    a.progress = Math.min(1, (now - a.start) / a.duration);
    if (a.name === "vault") {
      const f = a.progress * a.progress * (3 - 2 * a.progress);
      p.x = a.x + a.dx * f;
      p.y = a.y + a.dy * f;
      p.a = a.angle;
    }
    if(a.name==="pounce"){
      if(!p.health||p.suppressed||(turn>=0&&turn!==p.id)){p.action=null;p.vx=p.vy=0;return}
      p.a=a.angle
      const fraction=Math.max(0,Math.min(1,(a.progress-.28)/.32))
      const wanted=a.distance*fraction
      while(!a.blocked&&a.travelled<wanted-.001){
        const step=Math.min(3,wanted-a.travelled),x=p.x+Math.cos(a.angle)*step,y=p.y+Math.sin(a.angle)*step
        if(!ravagerClear(p,x,y)||(turn>=0&&p.left<step)){a.blocked=true;break}
        p.x=x;p.y=y;p.distance+=step;a.travelled+=step
        if(turn>=0)p.left=Math.max(0,p.left-step)
      }
      if(!a.resolved&&a.progress>=.60){
        a.resolved=true
        const victim=seats.get(a.target)?.p
        if(victim?.health&&side(victim)!==side(p)&&(victim.deck||0)===(p.deck||0)&&gapAI(p,victim)<=34&&facing(p,victim)&&visible137(p,victim)){
          mutantHit(p,victim,"Pounce",3)
          a.landed=true
        }
      }
    }
    if(a.name==="spit" && !a.resolved && a.progress>=.9){
      a.resolved=true;
      const distance=Math.hypot(a.tx-p.x,a.ty-p.y);
      if(p.health && ray(p.x,p.y,a.angle,distance,eye137(p))>=distance-.01)
        fields.push({slot:-2,born:now,id:++serial,x:a.tx,y:a.ty,expires:now+4200,until:round+1,deck:p.deck||0,side:side(p),hits:[]});
    }
    if(a.name==="claw" && !a.resolved && a.progress>=.48){
      a.resolved=true;
      const victim=seats.get(a.target)?.p;
      if(p.health && victim?.health && side(victim)!==side(p) && (victim.deck||0)===(p.deck||0) && facing(p,victim) && sees(p,victim,roster(),fields)){
        mutantHit(p,victim,"Claws",p.type==="Ravager"?3:2)
      }
    }
    if (["strike", "takedown"].includes(a.name) && !a.resolved && a.progress >= 0.46) {
      a.resolved = true;
      const other = seats.get(a.target)?.p;
      const t = other?.npc ? { ...other, hp: other.health } : bots.find((t2) => t2.id === a.target);
      if (t?.hp && !t.ko && within(p, t) && (!a.lethal||other&&side(other)!==side(p)&&side(other)!=="Neutral"&&rear(p,t)&&facing(p,t)&&awareness(other,now)!=="Alerted")) {
        const before = t.hp;
        const silent=a.name==="takedown"&&rear(p,t)&&(!other||awareness(other,now)!=="Alerted")
        const text = blow(p, t, a.name === "takedown");
        hearNoise(p,silent&&t.ko?32:a.name==="takedown"?180:100,"melee")
        const killed=other&&a.lethal&&silent&&t.ko
        if(killed)t.hp=0
        if (t.hp < before) mark(t, a.angle, "blood", 1);
        a.landed = text !== "Evaded" && text.indexOf("Resisted") !== 0;
        note(p,killed?"Silent kill":text);
        if (other) {
          if(truck173&&t.hp<before)care.hit(other,before-t.hp,false,'Torso')
          if(killed){other.dead=true;other.bleed=0;other.light=other.nv=false}
          other.health = t.ko ? 0 : t.hp;
          other.a = t.a;
          if (!other.health) {
            other.prone = true;
            other.action = null;
            other.vx = other.vy = 0;
            other.ko = true;
            loot.fallen(other);
          }
        } else if (t.ko) loot.fallen(t);
      } else note(p, "Out of reach");
    }
    if (a.progress >= 1) {
      if ((a.name === "pick" || a.name === "force") && grid.locked && gates[nearbyGate(p)]?.lock) {
        grid.locked = false;
        grid.forced = a.name === "force";
        if (grid.forced) {
          mark({ x: 859, y: 332 }, Math.PI / 2, "wood", 4);
          hearNoise(p,520,"breach")
        }
        note(p, grid.forced ? "Lock broken \xB7 Space to open" : "Unlocked \xB7 Space to open");
      }
      if (a.name === "lower") {
        const rider = seats.get(p.carrying)?.p;
        if (rider) {
          const d = placement(p, a.angle);
          if (!d) {
            note(p, "Blocked \xB7 turn toward open ground");
            p.action = null;
            return;
          }
          rider.x = p.x + d * Math.cos(a.angle);
          rider.y = p.y + d * Math.sin(a.angle);
          care.release(p);
        }
      }
      if (["exam","dress","splint","treat","purge","bandage","aid","stabilize"].includes(a.name)) care.finish(p, a, (t) => sees(p, t, [], fields));
      if (a.name === "reload") {
        finishReload(p,a)
      }
      if (a.name === "throw") fields.push({ born: now, id: ++serial, slot: p.slot, x: a.tx, y: a.ty, expires: now + (p.slot === 3 ? 22e3 : 14e3), until: round + 2 });
      p.action = null;
    }
  }
  function protection(from, t) {
    const a = Math.atan2(t.y - from.y, t.x - from.x), d = Math.hypot(t.x - from.x, t.y - from.y);
    return !visible137(from,t,gun137(from),eye137(t)*.44)&&visible137(from,t,gun137(from),gun137(t)) ? 2 : 0;
  }
  function escape199(t){
    const v=truck173
    if(!v||!t.health||!t.deck&&!rig173.seated(v,t.id)){t.bail199=false;return}
    const body=t.deck?rig173.deckBody(v,t):v.swift?.seats.includes(t.id)?v.swift:v
    const x=rig173.local(body,t).x
    t.slow=false
    for(const gap of [64,88,110])for(const offset of [0,-25,25,-50,50])for(const sign of [-1,1]){
      const q=rig173.transform(body,x+offset,sign*gap)
      if(!clearSpot(q.x,q.y)||roster().some(o=>o!==t&&Math.hypot(o.x-q.x,o.y-q.y)<21))continue
      rig173.release(v,t)
      Object.assign(t,{x:q.x,y:q.y,deck:0,bail199:false,prone:true,vx:0,vy:0})
      note(t,'Bailed out · prone')
      return
    }
  }
  function vehicleShot(from,len,aim,target,dice,slot=from.slot??0,called=false){
    const contact=truck173&&rig173.intercept(truck173,from,len)
    if(!contact)return
    const crit=shotgunSlot(slot)?4:[1,5,7,8].includes(slot)?2:3
    return rig173.hit(truck173,from,len,aim,target,{
      people:roster(),box:loot.list.find(o=>o.bay===contact.key),called,
      explode(power,people){
        for(const t of people){
          const n=4+2*power,hits=count([die(n),die(n)])
          if(hits&&t.health){
            const h=impact(t,1,power,hits)
            if(h.damage)care.hit(t,h.damage,h.damage>=3,h.location)
            note(t,'Ammunition blast · '+h.text)
          }
        }
      },
      hits:count(dice),die,base:kit[slot].damage,crit,mod:[1,2,5,6,7,8,10,11,12].includes(slot)?1:0,
      wound(t,n){
        if(!live&&side(t)===side(from))return 'FRIENDLY SAFE'
        const hit=impact(t,slot,n,1)
        if(hit.damage)care.hit(t,hit.damage,hit.damage>=crit,hit.location)
        note(t,'Vehicle hit · '+hit.text)
        return hit.text
      },
      check(t,bail){
        const grade=seats.get(t.id)?.grades?.CUF
        if(die(({A:12,B:10,C:8,D:6})[grade]||6)>=6)return
        gainStress(t)
        if(bail){
          t.bail199=true
          note(t,'CUF failed · forced exit')
        }else{
          t.suppressed=true;t.skip=turn>=0;t.pinnedUntil=performance.now()+2000
          note(t,'Ricochet · suppressed')
        }
      }
    })
  }
  function strike(t, slot, hits, from) {
    const result = impact(t, slot, kit[slot].damage, hits, void 0, protection(from, t));
    mark(t, from.a, result.damage ? "blood" : "plate", result.damage >= t.health ? 4 : result.damage);
    if (result.damage) care.hit(t, result.damage, result.damage >= 3, result.location);
    const checked = t.health > 0;
    const friends = [...seats.values()].filter((v) => !v.dummy && v.p.health > 0).map((v) => v.p);
    const support = friends.some((v) => v !== t && sees(t, v, friends, fields));
    const failed = checked && Math.floor(Math.random() * 8) + 1 < 6 && (!support || Math.floor(Math.random() * 6) + 1 < 6);
    if (failed) {
      gainStress(t);
      t.prone = true;
      t.vx = t.vy = 0;
      t.drag = null;
      t.action = null;
      care.release(t);
      t.suppressed = true;
      t.skip = true;
      t.pinnedUntil = performance.now() + 2e3;
    }
    note(t, result.text + (failed ? " \xB7 Suppressed" : checked ? " \xB7 Steady" : ""));
    return result.text;
  }
  function sentry(now) {
    const b = bots[0];
    if (!hostile || !b?.hp || b.ko) return;
    if (b.pinned) {
      b.pinned = false;
      nextFire = now + 5200;
      return;
    }
    nextFire = now + 5200;
    const people = [...seats.values()].filter((s) => !s.dummy && s.p.health).map((s) => s.p);
    const d = (t2) => Math.hypot(t2.x - b.x, t2.y - b.y);
    const t = people.filter((p) => d(p)<=300 && visible137(b,p,gun137(b),gun137(p)) && sees({ ...b, a: b.a ?? Math.PI, nv: true }, p, people, fields)).sort((u, v) => d(u) - d(v))[0];
    if (!t) return;
    b.a = Math.atan2(t.y - b.y, t.x - b.x);
    const dice = [1 + Math.floor(Math.random() * 10), 1 + Math.floor(Math.random() * 8)];
    const hits = dice.reduce((n, r) => n + Math.floor(r / 6) + Number(r === 10), 0);
    const sentryHit=vehicleShot(b,d(t),d(t),t,dice,0);if (hits&&!sentryHit) strike(t, 0, hits, b);
    events.push({ serial: ++serial, id: b.id, slot: 0, x: b.x, y: b.y, a: b.a, len:sentryHit?.len??d(t), dice, label:sentryHit?sentryHit.label:hits ? "HIT" : "MISS" });
  }
  function broadcast() {
    if(restoring)return
    const now = paused ? started : performance.now();
    if(waitingForCrew&&(!overview||[...seats.values()].some(s=>!s.gm&&!s.p.npc)))waitingForCrew=false
    if(truck173){
      loot.syncCargo()
      const v=truck173,ps=roster()
      if(!paused&&v.hose==='swift'&&!v.damage199?.swift?.wreck){
       const fill=Math.min(rig173.capacity199(v,'swift')-v.swift.fuel,v.stock,Math.max(0,Math.min(.5,(now-pumpClock)/1000)*6))
       v.stock-=fill;v.swift.fuel+=fill
      }
      if(!paused&&v.hose==='plug'&&!v.damage199?.tractor?.wreck){
       const amount=Math.max(0,Math.min(.5,(now-pumpClock)/1000)*6)
       const fill=Math.min(rig173.capacity199(v,'tractor')-v.fuel,v.stock,amount)
       v.stock-=fill;v.fuel+=fill
      }
      if(!paused&&!waitingForCrew){const elapsed=Math.min(.5,(now-pumpClock)/1000);v.cleanCistern=!!grid.cleanCistern
       for(const state of Object.values(v.damage199||{}))if(state.fire>0&&turn<0)state.fire=Math.max(0,state.fire-elapsed)
       if(turn<0)for(const t of ps)if(t.fireDie200&&(t.fireWait200-=elapsed)<=0)burn200(t)
       rig173.tick(v,elapsed);rig173.simulate(v,elapsed,grid,ps)
       if(storage?.generated){
        v.siteDirty=!grid.cleanCistern
        const camera=street141.security
        if(camera){
          grid.siren=alarmPowered()?Math.max(0,(grid.siren||0)-elapsed):0
          grid.alarmWait=Math.max(0,(grid.alarmWait||0)-elapsed)
        }
        if(alarmPowered()&&!grid.alarmWait){
         for(const t of ps){
          const dx=t.x-camera.x,dy=t.y-camera.y
          if(t.npc||!t.health||t.deck||t.prone||dy<0||dy>52||Math.abs(dx)>dy*.55+8||rig173.seated(v,t.id))continue
          const d=Math.hypot(dx,dy)
          if(ray(camera.x,camera.y,Math.atan2(dy,dx),d,160)<d-.1)continue
          triggerAlarm(t,'Hall camera',now);note(t,'Security alarm · Hall camera');break
         }
        }
       }
       for(const container of loot.list)if(container.stock.fresh){
        const bit=street141?.fridgeBits?.get(container.x+','+container.y)
        if(!bit||grid.off&(bit|16))rig173.spoil(container,container.stock,elapsed)
       }}
      pumpClock=now
      for(const p of ps)if(!p.health){
       if(v.swift?.seats.includes(p.id))Object.assign(p,rig173.transform(v.swift,25,v.swift.seats[0]===p.id?-42:42))
       else if(rig173.seated(v,p.id))Object.assign(p,rig173.point(v,21,v.seats[0]===p.id?-49:49))
       rig173.release(v,p)
      }
      if(turn<0)for(const t of ps)if(t.bail199)escape199(t)
      rig173.sync(v,ps)
    }
    zombieSteps.length=0;
    if (!paused) think(now);
    if (!paused) for (const s of seats.values()) {if(waitingForCrew)s.p.clock=now;else advance(s.p, now)}
    if (!paused && turn < 0 && now >= nextFire && hostile) sentry(now);
    for (const { p } of seats.values()) {
      if (!p.health) {
        p.drag = null;
        p.watch = null;
      }
      if (p.npc && p.dead) loot.fallen(p);
      if (p.drag) {
        const t = seats.get(p.drag.id)?.p || bots.find((t2) => t2.id === p.drag.id);
        if (t) {
          if (!t.ko && Math.hypot(t.x - (t.sx ?? t.x), t.y - (t.sy ?? t.y)) > 11) {
            mark(t, p.drag.a, "smear");
            t.sx = t.x;
            t.sy = t.y;
          }
          if (!t.ko && t.sx == null) {
            t.sx = t.x;
            t.sy = t.y;
          }
          Object.assign(t, p.drag);
          t.downAngle = p.drag.a;
          loot.fallen(t);
        }
      }
      if (p.rider >= 0) {
        const c = seats.get(p.rider).p;
        p.x = c.x;
        p.y = c.y;
        p.a = c.a;
      }
    }
    for(const f of fields){
      if(f.slot!==-2 || (turn<0?now>=f.expires:round>=f.until))continue;
      for(const victim of roster()){
        if(!victim.health||side(victim)===f.side||(victim.deck||0)!==f.deck||f.hits.includes(victim.id)||Math.hypot(victim.x-f.x,victim.y-f.y)>15||!visible137(f,victim,12))continue;
        f.hits.push(victim.id);care.hit(victim,1,false,"Leg");note(victim,"Mutant acid");
      }
    }
    fields = fields.filter((f) => turn < 0 ? now < f.expires : round < f.until);
    persist(false);
    const players = [...seats.values()].map((s) => s.p);
    for (const [recipient, client] of seats) {
      if (client.p.npc) continue;
      const s = client.gm ? seats.get(control) || client : client, id = s.p.id;
      const visible = (t) => t === s.p || sees(s.p, t, players, fields);
      const nearby = fields.filter((f) => {
        const d = Math.hypot(f.x - s.p.x, f.y - s.p.y);
        return d <= (s.p.nv ? 390 : 315) && ray(s.p.x, s.p.y, Math.atan2(f.y - s.p.y, f.x - s.p.x), d,eye137(s.p),12) >= d - 1e-3;
      }).map(({ x, y, id: id2, slot, born, expires }) => ({ x, y, id: id2, slot, age: now - born, fade: turn < 0 ? Math.min(1, (expires - now) / 800) : 1 }));
      const direct=new Set(players.filter(visible));
      const filtered = players.filter(t=>t.hiddenIn==null&&(direct.has(t)||peripheralActor(s.p,t,fields))).map((t) => t === s.p ? { ...t, tried: void 0 } : { peripheral:!direct.has(t),rescueAlly:rescueAlly(s.p,t),forcedSleep:t.forcedSleep,sprite:t.sprite,swiftRest:t.swiftRest,poseCue:t.poseCue,poseMs:t.poseMs, outfit:t.outfit, drag: t.drag ? { id: t.drag.id } : null, health: t.health, dead: t.dead, rider: t.rider, carrying: t.carrying, bleed: t.bleed, remaining: t.remaining, wound: t.wound, locked: t.locked, attempted: t.tried.includes(s.key), type:t.type,npc: t.npc, side: t.side, id: t.id, slot: t.slot, x: t.x, y: t.y, vx: t.vx, vy: t.vy, distance: t.distance, a: t.a, deck:t.deck||0,holstered:t.holstered,sling175:t.sling175,job175:t.job175,tool175:t.tool175,workAngle175:t.workAngle175,light: t.light, prone:t.prone,crouch:t.crouch, action: t.action ? { name: t.action.name, landed:t.action.landed,rise:t.action.rise, angle: t.action.angle, reach: t.action.reach, progress: t.action.progress, duration: t.action.duration, empty: t.action.empty, amount: t.action.amount, ...t.action.name === "throw" && visible({ x: t.action.tx, y: t.action.ty }) ? { tx: t.action.tx, ty: t.action.ty } : {} } : null });
      const seen = events.filter((e) => filtered.some((t) => t.id === e.id) || bots.some((t) => t.id === e.id && visible(t))).map((e) => {
        const { id: owner, x, y, a, len } = e;
        const tip = { x: x + Math.cos(a) * len, y: y + Math.sin(a) * len };
        const full = visible(tip);
        const safeLen = full ? len : Math.min(120, ray(x, y, a));
        return owner === id ? { id: owner, slot: e.slot, x, y, a, len: safeLen, dice: e.dice, label: full ? e.label : "UNCONFIRMED" } : { id: owner, slot: e.slot, x, y, a, len: safeLen };
      });
      const visibleIds = new Set(filtered.map((t) => t.id));
      const names = calls.map((name, n) => client.gm || visibleIds.has(n) ? name : "Unknown");
      const desk = client.gm ? { overview, preview, control,npcLimit,removedCount:removedTokens.length,staged:stagedTokens.map(q=>({id:q.id,name:q.name})),hasCheckpoint:!!checkpoint,
        playerStarts:grid.playerStarts||{},items:overview?loot.list.filter(t=>t.kind!=='ground'||Object.keys(t.stock).length||Object.keys(t.arms).length).map(directorItem):undefined,
        gates:gates.map((g,i)=>({id:g.id,name:g.name,x:g.x,y:g.y,w:g.w,h:g.h,
          open:!!(doors & (1<<i)),locked:!!(g.lock&&grid.locked),blocked:obstructed(i,doors,players)})),
        circuits:panels.map(({bit,label})=>({bit,label,on:!(grid.off&bit)})), units: players.map((t) => ({ compatible:canFit(t.slot)&&!!t.owned[t.slot],weapon:kit[t.slot]?.name,life:t.cans?.[t.slot]?.life,awareness:awareness(t,now),intent:t.tactic?.kind,noise:t.sound?.at>now-1100?t.sound.r:0,id: t.id, x: t.x, y: t.y, a: t.a, health: t.health,file:t.file200,dead:t.dead,bleed:t.bleed,suppressed:t.suppressed,prone:t.prone,forcedSleep:t.forcedSleep, side: side(t), mode: t.mode, type: t.type,...(["Lurker","Cinderback","Spitter","Ravager"].includes(t.type)?{vx:t.vx,vy:t.vy,distance:t.distance,action:t.action&&{name:t.action.name,progress:t.action.progress}}:{}), slot: t.slot, ammo: t.ammo, route: t.route, npc: t.npc, watch: t.watch, slow: t.slow, left: t.left, fast: t.fast, stress: t.stress })) } : null;
      const footsteps=[]
      for(const z of zombieSteps){
        const dx=z.x-s.p.x,dy=z.y-s.p.y,d=Math.hypot(dx,dy),reach=z.scream?540:z.running?225:145
        if(d>=reach||!s.p.health)continue
        const muffled=(s.p.deck||0)!==z.deck||!visible137(s.p,z)
        const level=(1-d/reach)*(z.running?.65:.42)*(muffled?.28:1)
        if(level<.025)continue
        const bearing=Math.atan2(dy,dx)-s.p.a
        footsteps.push({scream:z.scream,side:Math.sin(bearing),front:Math.cos(bearing),level,running:z.running,muffled})
      }
      ensureMags(s.p)
      client.send({ packing:packing(s.p),stealth:stealthState(s.p,now),footsteps,tractor:truck173&&{...truck173,log200:client.gm?truck173.log200:undefined,
        fires200:players.filter(t=>t.fireDie200&&t.health&&Math.hypot(t.x-s.p.x,t.y-s.p.y)<=40).map(t=>({id:t.id,x:t.x,y:t.y}))}, dialogue139:talkData(client), desk, calls: names, order: order.filter((i) => client.gm || visibleIds.has(i)), paused, layout, grid, integrity, sequence, marks: marks.filter(visible), hostile, live, saveStatus:storage?.status?.()||saveStatus, loot: loot.snapshot(s.p, fields, visible), doors, fields: nearby, players: filtered, online: players.filter((p) => !p.npc).length - Number(!!seats.get(4)?.dummy), turn, round, epoch, resetID, bots: bots.filter((t) => visible(t) || s.p.drag?.id === t.id), events: seen, id, gm: client.gm });
    }
    events = [];
  }
  function next() {
    if(truck173&&turn>=0&&turn===order.at(-1))for(const d of Object.values(truck173.damage199||{}))if(d.fire>0)d.fire=Math.max(0,d.fire-10)
    const eligible = roster().filter((t) => !t.dead && !t.forcedSleep && !seats.get(t.id).dummy && t.health > 0).map((t) => t.id);
    if (turn < 0) {
      order = eligible;
      for (let i = order.length - 1; i > 0; i--) {
        const j = die(i + 1) - 1;
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    const ids = order.filter((i) => eligible.includes(i));
    const previous = order.indexOf(turn);
    const entering = turn < 0;
    const id = entering ? ids[0] : ids.find((i) => order.indexOf(i) > previous);
    if (turn >= 0 && id === void 0) sentry(performance.now());
    if (id === void 0 || turn < 0) round++;
    turn = id ?? ids[0] ?? -1;
    const active = seats.get(turn)?.p;
    if (seats.get(4)?.dummy && round > 1 && turn === ids[0]) care.tick(seats.get(4).p, 1, true);
    if (active) {
      active.fast = true;
      active.watch = null;
      active.aimed = false;
      active.push = null;
      active.suppressed = !!active.skip;
      active.skip = false;
      if (!entering) {
        for (const t of roster()) if (!t.health && t.bleed && turn === ids[0]) care.tick(t, 1, true);
      }
      if (!entering) care.tick(active, 1, true);
      active.movedRisk = false;
      active.left = active.suppressed ? 0 : allowance;
      active.slow = !active.suppressed;
      if(active.fireDie200)burn200(active)
      if(active.bail199)escape199(active)
    }
    for (const { p } of seats.values()) p.vx = p.vy = 0;
    epoch++;
  }
  function join(send, gm = false, identity = "", actor = null, npc = null, resume = null) {
    const id = resume ? resume.p.id : npc ? npc.id : gm ? seats.has(0) ? -1 : 0 : [1, 2, 3, 4].find((i) => !seats.has(i)) ?? -1;
    if (id < 0) return null;
    const key = resume ? resume.key : gm ? "gm-" + (actor?.id || "local") : identity ? "player-" + identity : "seat-" + id;
    if ([...seats.values()].some((v) => v.key === key)) return null;
    let player,s
    if(resume){s={...resume,send};player=s.p;npc=player.npc?player:null}
    else {
    if (actor?.version && actor.version !== profiles.get(key)?.sheetVersion && !(actor.fieldBase196 && profiles.get(key)?.sheetVersion>=actor.fieldBase196 && profiles.get(key)?.sheetVersion<actor.version)) profiles.delete(key);
    player = Object.assign(soldier(id, all || !!npc), { fast: true, health: 4 - Math.max(0, Math.min(4, Number(actor?.damage) || 0)), stress: Math.max(0, Math.min(6, Number(actor?.stress) || 0)) }, profiles.get(key) || {}, npc || {});
    if (npc) {
      if(!npc.sourceFile||!npc.owned)player.owned = kit.map((_, i) => i === player.slot || i === 1);
      if(["Lurker","Cinderback","Spitter","Ravager"].includes(player.type)){
        player.owned.fill(false);player.reserve.fill(0);player.loaded.fill(0);player.ammo=0;
      }
      calls[id] = npc.name;
    }
    if (actor) {
      calls[id] = clean(actor.name) || "Operator";
      player.sides = [actor.agility, actor.ranged].map((v, i) => ({ A: 12, B: 10, C: 8, D: 6 })[v] || [10, 8][i]);
      if (actor.gear && !profiles.has(key)) {
        const g = actor.gear;
        for (const k of ["bag","mags","packType","positions","outfit","clothing27", "cans", "canLife", "helmet", "vest", "plate", "owned", "reserve", "loaded", "slot"]) if (g[k] != null) player[k] = g[k];
      }
      if (!profiles.has(key) && actor.arms?.length && !actor.gear) {
        const ix = actor.arms.findIndex((w) => w >= 0);
        const initial = /* @__PURE__ */ new Set();
        actor.arms.forEach((k, i) => {
          if (k >= 0 && !initial.has(k)) {
            initial.add(k);
            player.owned[k] = true;
            player.loaded[k] = Math.min(kit[k].cap, actor.ammo[i]);
            player.reserve[k] = kit[k].reserve;
          }
        });
        if (ix >= 0) {
          const k = actor.arms[ix];
          player.slot = k;
          player.owned[k] = true;
          player.loaded[k] = Math.min(kit[k].cap, actor.ammo[ix]);
        }
      }
    }
    if((arrival||street141?.crewStarts?.length)&&!npc&&!Number.isFinite(profiles.get(key)?.x)){
      // Stagger the party across the clear aisle between the two bays.
      const spots=street141?.crewStarts??[[458,549],[495,527],[500,568],[536,529],[540,568],[580,548],[620,548]]
      for(let j=0;j<spots.length;j++){
        const [x,y]=spots[(id+j)%spots.length]
        if(clearSpot(x,y,12)&&!roster().some(t=>Math.hypot(t.x-x,t.y-y)<25)){
          Object.assign(player,{x,y,a:-Math.PI/2,holstered:true})
          break
        }
      }
    }
    if(!npc&&actor&&grid.playerStarts?.[actor.id]){
      Object.assign(player,grid.playerStarts[actor.id],{berth:null,deck:0})
      delete grid.playerStarts[actor.id]
    }
    if(!npc&&!gm&&actor?.id){
      const linked=[...seats.values()].find(q=>q.file===actor.id&&q.p.npc);
      if(linked){
        const token=linked.p;
        care.release(token);if(truck173)rig173.release(truck173,token);
        if(control===token.id)setControl(0,false,true);
        seats.delete(token.id);order=order.map(n=>n===token.id?id:n);if(turn===token.id)turn=id;
        Object.assign(player,token,{id,npc:false,sourceFile:undefined,type:'Rifle',side:'Crew',mode:'Manual',action:null,watch:null,drag:null,vx:0,vy:0,clock:performance.now()});
        epoch++;
      }
    }
    if(storage?.drill&&gm){Object.assign(player,{x:710,y:510,a:Math.PI/2,sprite:"natasha",holstered:true});overview=false}
    if(truck173&&player.berth){
      const {x,y,deck}=player.berth
      Object.assign(player,rig173.transform(rig173.deckBody(truck173,{deck}),x,y),{deck})
    }
    player.deck=player.deck||0
    if(!player.deck){
    if (!npc && (!clearSpot(player.x, player.y, 9) || roster().some((t) => Math.hypot(player.x - t.x, player.y - t.y) < 18))) {
      for (let k = 0; k < 200; k++) {
        const x = 640 + (k % 15 - 7) * 23, y = 448 + (Math.floor(k / 15) - 6) * 23;
        if (clearSpot(x, y) && !roster().some((t) => Math.hypot(x - t.x, y - t.y) < 22)) {
          player.x = x;
          player.y = y;
          break;
        }
      }
    }
    // A returning actor may have saved on the footprint of new scenery.
    if(street141 && !clearSpot(player.x,player.y,9)){
      relocate:for(let r=4;r<=96;r+=4)for(let k=0;k<24;k++){
        const x=player.x+r*Math.cos(k*Math.PI/12),y=player.y+r*Math.sin(k*Math.PI/12)
        if(clearSpot(x,y)&&!roster().some(a=>Math.hypot(a.x-x,a.y-y)<20)){
          Object.assign(player,{x,y,vx:0,vy:0})
          break relocate
        }
      }
    }
    }
    player.strDie=({A:12,B:10,C:8,D:6})[actor?.grades?.STR]||npc?.strDie||8
    if (!player.health) player.prone = true;
    if(actor&&!profiles.has(key)&&actor.packs)for(const k of Object.keys(packTypes)){
      if(actor.packs[k])player.bag[k]=Math.max(player.bag[k]||0,actor.packs[k])
    }
    if(actor&&!profiles.has(key)&&Number.isInteger(actor.suppressors)&&actor.suppressors>0)
      player.bag.suppressor=Math.max(player.bag.suppressor||0,Math.min(actor.suppressors,99))
    if(player.cans&&!player.canLife){
      // Migrate legacy GM-fitted slots once.
      player.canLife=[]
      for(const [i,m] of Object.entries(player.cans)){
        if(m.life>0)player.bag.suppressor=(player.bag.suppressor||0)+1
        if(!m.on||!m.life){if(m.life)player.canLife.push(m.life);delete player.cans[i]}
      }
    }
    // Legacy index zero supplied starter clothes. Only migrate that convention once.
    if(rig173?.garments&&!player.clothing27&&!['Lurker','Spitter','Cinderback',"Ravager"].includes(player.type)){
      player.outfit={...player.outfit}
      for(const slot of ['torso','legs','feet'])if(!player.outfit[slot])player.outfit[slot]=3
      player.clothing27=true
    }
    ensureMags(player)
    player.ammo = player.loaded[player.slot];
    player.file200=npc?player.sourceFile:actor?.id
    s = { key,grades:actor?.grades,talkVersion:0,version: actor?.version, file: player.file200, p: player, send, gm, credit: 36, last: performance.now(), shot: -500 };
    }
    if(player.sourceFile){s.file=player.file200=player.sourceFile}
    seats.set(id, s);
    if (!npc && turn >= 0 && !order.includes(id)) order.push(id);
    if(gm&&!host)loadNPCs()
    if (!npc) {if(talk)talkVersion++;broadcast()}
    return {
      leave() {
        if(truck173)rig173.release(truck173,s.p);care.release(s.p);
        persist();
        if (!seats.delete(id)) return;
        if(talk)talkVersion++;
        if (control === id) setControl(0, false, true);
        if (turn === id) next();
        order = order.filter((k) => k !== id);
        broadcast();
      },
      receive(m) {
        if (!m || seats.get(id) !== s) return;
        if(m.cmd==="dialogue139"&&!npc)return dialogueCommand(s,m)
        if(talk){
          if(gm&&m.cmd==='desk'&&['place','placeGroup'].includes(m.op))s.send({report:'End the active dialogue before placing NPCs.',placement:{ok:false,placed:0,sourceFile:m.sourceFile||''}});
          return;
        }
        if (gm && m.cmd === "desk") {
          referee(m);
          broadcast();
          return;
        }
        if (gm && !["mode", "end", "live"].includes(m.cmd)) {
          if (overview || preview) return;
          if (control !== 0) return seats.get(control)?.agent?.receive(m);
        }
        if (paused) return;
        if (m.cmd === "say") {
          if (typeof m.text !== "string" || m.text.length > 200) return;
          const text = m.text.replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").trim();
          if (text) for (const peer of seats.values()) peer.send({ chat: { id, text } });
          return;
        }
        if (m.epoch !== epoch) return;
        const p = s.p, now = performance.now();
        if(p.forcedSleep&&!(gm&&["mode","end","live"].includes(m.cmd)))return
        advance(p, now);
        if (gm && m.cmd === "hostile") {
          hostile = !hostile;
          nextFire = now + 3200;
          broadcast();
          return;
        }
        if (gm && m.cmd === "live") {
          live = !live;
          broadcast();
          return;
        }
        if (m.cmd === "shut") {
          p.search = -1;
          broadcast();
          return;
        }
        if ((m.cmd === "mode" || m.cmd === "end") && [...seats.values()].some((v) => v.p.action)) return;
        if (m.cmd === "mode" && gm) {
          if(m.target && m.target===(turn<0?"arcade":"tabletop"))return;
          if (turn < 0) {
            round = 0;
            next();
            for (const f of fields) f.until = round + 2 * (f.expires - now) / (f.slot === 3 ? 22e3 : 14e3);
          } else {
            for (const f of fields) f.expires = now + (f.until - round) * (f.slot === 3 ? 11e3 : 7e3);
            turn = -1;
            order = [];
            for (const { p: p2 } of seats.values()) {
              p2.fast = p2.slow = true;
              p2.watch = p2.push = null;
            }
            ;
            for (const v of seats.values()) if (v.p.suppressed) v.p.pinnedUntil = now + 2e3;
            epoch++;
          }
          broadcast();
          return;
        }
        if (m.cmd === "end" && turn >= 0 && (turn === id || gm)) {
          next();
          broadcast();
          return;
        }
        if (!p.health || p.suppressed) return;
        if (p.action?.name !== "vault" && Number.isFinite(m.a)) p.a = m.a;
        if (m.cmd === "lamp" || m.cmd === "nv") {
          if (!p.power) {
            note(p,p.bag?.cell?'Battery empty · Use a dry cell in inventory':'Battery empty · Dry cell required')
            broadcast()
            return
          }
          if (m.cmd === "lamp") p.light = !p.light;
          else p.nv = !p.nv;
          broadcast();
          return;
        }
        if (turn !== -1 && turn !== id) return;
        if(m.cmd==='tractor'&&typeof m.key==='string'&&/^wear:(face|torso|outer|legs|feet):[0-9]$/.test(m.key)){
          const [,slot,n]=m.key.split(':')
          m={cmd:+n?'wear':'unwear',item:slot+(+n||p.outfit?.[slot]||0)}
        }
        if(m.cmd==='wear'||m.cmd==='unwear'){
          const cost=typeof m.item==='string'&&Object.hasOwn(gear,m.item)?'slow':'fast'
          if(p.action||p.drag||p.rider>=0||p.carrying>=0||(p.npc&&!p.sourceFile)||turn>=0&&!p[cost])return
          if(changeEquipment(p,m,loot,fields,t=>sees(p,t,roster(),fields))&&turn>=0)p[cost]=false
          broadcast();return
        }
        if(truck173&&m.cmd==='tractor'){
          if(p.action||p.drag||p.rider>=0||p.carrying>=0||(p.npc&&!p.sourceFile)||turn>=0&&!p.fast&& !String(m.key).startsWith('extinguish:'))return
          const choice=rig173.options(truck173,p).find(o=>o.key===m.key)
          if(typeof m.key==='string'&&m.key.startsWith('extinguish:')){
            if(turn>=0&&!p.slow)return
            const who=seats.get(+m.key.split(':')[1])?.p
            if(!who?.fireDie200||Math.hypot(who.x-p.x,who.y-p.y)>40)return
            const check=rig173.rating200(s.grades,'Mobility',0,die)
            if(check.hits)who.fireDie200=0
            if(turn>=0)p.slow=false
            note(p,check.text);broadcast();return
          }
          const previousLitres=p.canteen||0
          const result=rig173.use(truck173,p,m.key,roster(),clearSpot,nearBlocks(p.x,p.y,400))
          if(choice?.key==='swiftHorn'&&result===choice.label)hearNoise(p,500)
          if(choice&&result?.includes('booked ·'))work175(p,true,choice.obj)
          if(!p.action&&choice&&result===choice.label&&!rig173.seated(truck173,id)&&!rig173.held(truck173,id))
            work175(p,/^(patch|repair|fit|glass|lamp)/.test(m.key),choice.obj)
          const cues=[[/^Drank /,'drink'],[/^Cooked ·/,'eat'],[/^(Hot|Cold) (shower|wash)/,'wash'],[/^(Used toilet|Bowels emptied|Bladder emptied)$/,'toilet']]
          const cue=cues.find(([pattern])=>pattern.test(result))
          if(result?.startsWith('Cooked ·'))provision(p,'food')
          if(result?.startsWith('Drank '))provision(p,m.key==='drinkWater'?'water':'drink',0.25)
          if(m.key==='canteenWater'&&p.canteen>previousLitres||m.key==='dumpWater'&&previousLitres>p.canteen)provision(p,'waterStock',(p.canteen-previousLitres)/2)
          if(result?.startsWith('Drank ')&&m.key==='drinkWater'||result?.startsWith('Canteen ·')||result==='Canteen emptied')provision(p,'canteen',p.canteen||0)
          if(cue&&result!=='Drank soda'){p.poseCue=cue[1];p.poseMs=1000}
          note(p,result)
          if(turn>=0)p.fast=false
          broadcast();return
        }
        const seated173=truck173&&rig173.seated(truck173,id),held173=truck173&&rig173.held(truck173,id)
        if((seated173||held173)&&m.cmd!=='input')return
        if (m.cmd === "input" && Array.isArray(m.steps) && m.steps.length <= 36) {
          s.credit = Math.min(host?72:48, s.credit + (now - s.last) * 0.12);
          s.last = now;
          for (const u of m.steps) {
            if (!Array.isArray(u) || ![-1, 0, 1].includes(u[0]) || ![-1, 0, 1].includes(u[1]) || ![42, 88, 112, 148].includes(u[2]) || u[3] !== p.ack + 1) break;
            p.ack++;
            if (s.credit >= 1) {
              const moved = seated173?rig173.drive(truck173,p,u,roster(),nearBlocks(p.x,p.y,450),turn,(npc,damage)=>{
                npc.prone=true;npc.watch=null
                care.hit(npc,damage,damage>=3,'Torso')
                mark(npc,truck173.a,'blood',damage)
                if(!npc.health)loot.fallen(npc)
                note(p,'Vehicle impact · '+damage+' damage')
              }):move(p,held173?[u[0],u[1],42]:u,turn);
              if(moved)p.job175=0;
              if(moved&&!p.npc&&now>=(p.nextFootNoise||0)){
                p.nextFootNoise=now+320;
                const gear=truck173&&rig173.loadout(truck173,p)
                const burden=gear?Math.max(1,.5+gear.kg/gear.limit):1
                const terrain=surfaceAt(p.x,p.y)
                const stepRadius=p.prone?12:p.crouch?24:u[2]===148?280:u[2]>=88?165:70
                hearNoise(p,stepRadius*burden*(terrain==="brush"?.65:terrain?1.2:1),"step")
              }
              if (moved && turn >= 0) {
                p.watch = null;
                p.aimed = false;
                for (const w of roster()) if (w.watch && guardFire(w, p) && (!p.health || p.suppressed)) break;
              }
              if (moved && p.bleed && p.distance - (p.bledAt ?? -20) > 16) {
                mark(p, p.a, "smear");
                p.bledAt = p.distance;
              }
              if (moved && p.bleed && !p.movedRisk) {
                p.movedRisk = true;
                care.save(p);
              }
              if (!moved && turn < 0) p.movedRisk = false;
              s.credit--;
            }
          }
        }
        if (p.action || m.cmd === "input") return;
        if(["moveStack","arrange","swapPack","loadMag","emptyMag"].includes(m.cmd)){
          if(p.drag||p.carrying>=0||p.rider>=0||turn>=0&&!p.fast)return
          let ok=false
          if(m.cmd==="moveStack"||m.cmd==="arrange"){
            ok=rearrange(p,m)
          }else if(m.cmd==="swapPack"){
            ok=swapPack(p,m.item)
          }else{
            const i=m.weapon,j=m.mag
            if(!boxSlots.includes(i)||!Number.isInteger(j)||j<0||j>=p.mags[i].length)return
            const before=p.mags[i][j]
            const amount=Math.min(looseRounds(p,i),kit[i].cap-before)
            if(m.cmd==="loadMag"&&amount>0){p.mags[i][j]+=amount;ok=true}
            if(m.cmd==="emptyMag"&&before&&[0,1].includes(i)){
              p.mags[i][j]=0
              if(packing(p).overflow.length)p.mags[i][j]=before
              else ok=true
            }
          }
          if(ok&&turn>=0&&!["moveStack","arrange"].includes(m.cmd))p.fast=false
          if(!ok)note(p,"Check free space and compatible ammunition")
          broadcast();return
        }
        if(p.deck&&['vault','quick','search','door','panel','switch','take','lift','drag','lock','force'].includes(m.cmd))return
        if(['hideBody','recoverBody','cutSecurity'].includes(m.cmd)){
          if(p.deck||p.carrying>=0||p.rider>=0||turn>=0&&!p.slow)return
          let msg
          if(m.cmd==='cutSecurity'){
            if(!alarmPoint(p)||grid.securityCut||p.drag)return
            grid.securityCut=true;grid.siren=0;grid.alarmWait=0
            msg='Camera and alarm disabled'
          }else msg=bodyAction(p,m.cmd)
          if(turn>=0&&/^(Body |Camera )/.test(msg))p.slow=false
          note(p,msg);broadcast();return
        }
        if(m.cmd==='toggleCan'||m.cmd==='stone'){
          if(p.drag||p.carrying>=0||p.rider>=0||p.deck||turn>=0&&!p.fast)return
          if(m.cmd==='toggleCan'){
            const mod=p.cans?.[p.slot]
            if(!canFit(p.slot)||!p.owned[p.slot])return
            if(mod?.on){removeCan(p,p.slot);note(p,"Suppressor packed")}
            else{
              const life=looseCans(p).shift()
              if(!life)return note(p,"No suppressor in pack")
              p.cans??={}
              p.cans[p.slot]={life,on:true}
              note(p,"Suppressor fitted")
            }
          }else{
            if(now<p.stoneAt)return
            const dist=Math.min(170,ray(p.x,p.y,p.a,170,45)-6)
            if(dist<20)return note(p,'Throw blocked')
            p.stoneAt=now+3500
            const stone={x:p.x+Math.cos(p.a)*dist,y:p.y+Math.sin(p.a)*dist,side:side(p),deck:p.deck}
            hearNoise(stone,220,'stone')
            note(p,'Stone landed · '+(dist/20).toFixed(1)+' m')
          }
          if(turn>=0)p.fast=false
          broadcast();return
        }
        if(m.cmd==='holster' &&!p.drag&&p.carrying<0&&p.rider<0){
          p.holstered=!p.holstered;p.watch=p.push=null;p.aimed=false;work175(p);p.job175=280;p.sling175=true
          note(p,p.holstered?'Holstered · B to draw':'Weapon drawn');broadcast();return
        }
        if(p.holstered&&['fire','push','reload','watch','aim','clear'].includes(m.cmd))return
        if(['fire','equip','reload'].includes(m.cmd))p.job175=0
        if (m.cmd === "push" && p.push) {
          const shot = p.push;
          p.push = null;
          const t = seats.get(shot.id)?.p;
          if (!t?.health || shot.epoch !== epoch || shot.slot !== p.slot || Math.hypot(t.x - shot.x, t.y - shot.y) > 1 || !sees(p, t, roster(), fields)) return;
          const dice2 = shot.dice.map((n, i) => n === 1 ? n : die((p.sides || [10, 8])[i]));
          const hits = count(dice2);
          gainStress(p);
          if (dice2.filter((n) => n === 1).length >= 2) p.jam = true;
          note(p, (hits ? strike(t, p.slot, hits, p) : "Miss") + (p.jam ? " \xB7 JAM" : " \xB7 Pushed"));
          broadcast();
          return;
        }
        if (["aim", "watch", "clear"].includes(m.cmd)) {
          if (turn < 0 && m.cmd !== "clear" || turn >= 0 && !p.fast || gadgetSlot(p.slot)) return;
          if (m.cmd === "clear") {
            if (!p.jam) return;
            p.jam = false;p.poseCue='jam';p.poseMs=850;
          }
          if (m.cmd === "aim") p.aimed = true;
          if (m.cmd === "watch") {
            if (!p.slow || !p.ammo || p.jam) return;
            p.watch = { a: p.a };
            p.slow = false;
          }
          if (turn >= 0) p.fast = false;
          broadcast();
          return;
        }
        if(m.cmd==='wheelStance'){
          if(typeof m.crouch!=='boolean'||p.action)return
          if(!p.prone&&p.crouch===m.crouch)return
          m={...m,cmd:p.prone&&!m.crouch?'prone':'crouch'}
        }
        if((m.cmd==="prone"||m.cmd==="crouch")&&!canPose137(p,m.cmd)){note(p,"Insufficient clearance");broadcast();return}
        if (turn >= 0 && ["equip", "prone","crouch"].includes(m.cmd)) {
          if (m.cmd === "equip" && (!Number.isInteger(m.slot) || !p.owned[m.slot] || p.slot === m.slot)) return;
          if (!p.fast) return;
          p.fast = false;
        }
        if (m.cmd === "drag" && p.drag) {
          p.drag = null;
          broadcast();
          return;
        }
        if (p.drag) return;
        if (p.carrying < 0 && m.cmd === "drag") {
          const t = roster().find((t2) => t2.npc && t2.id === m.slot && t2.hiddenIn==null && !t2.health);
          if (t && !p.prone && within(p, t, 36) && sees(p, t, [], fields) && ![...seats.values()].some((v) => v.p.drag?.id === t.id)) {
            p.drag = { id: t.id, x: t.x, y: t.y, a: t.a ?? 1.1 };
            p.search = -1;
          } else note(p, p.prone ? "Stand first [Z]" : "Move closer or check grip");
          broadcast();
          return;
        }
        const lethal=m.cmd==="silentKill"
        if(lethal){
          const target=roster().find(q=>q.npc&&q.health&&side(q)!==side(p)&&side(q)!=="Neutral"&&rear(p,q)&&facing(p,q)&&sees(p,q,[],fields)&&awareness(q,now)!=="Alerted"&&!["Cinderback","Spitter"].includes(q.type))
          if(!target){note(p,"Approach an unaware enemy from behind");broadcast();return}
          m={...m,cmd:"takedown",slot:target.id}
        }
        if (p.carrying < 0 && ["strike", "takedown"].includes(m.cmd)) {
          const t = roster().find((t2) => t2.npc && t2.id !== id && t2.id === m.slot && t2.health);
          if (turn >= 0 && !p.slow) {
            note(p, "Slow action spent");
            broadcast();
            return;
          }
          if (!t || !facing(p, t) || !sees(p, t, [], fields)) {
            note(p, "Face a nearby enemy");
            broadcast();
            return;
          }
          if (turn >= 0) p.slow = false;
          p.vx = p.vy = 0;
          p.action = { lethal,name: m.cmd, angle: Math.atan2(t.y - p.y, t.x - p.x), target: t.id, progress: 0, start: now, duration: m.cmd === "strike" ? 490 : 790 };
          broadcast();
          return;
        }
        if (m.cmd === "drop") {
          if (p.carrying >= 0) {
            p.vx = p.vy = 0;
            if (!placement(p, p.a)) {
              note(p, "Blocked \xB7 turn toward open ground");
              broadcast();
              return;
            }
            p.action = { name: "lower", start: now, duration: 540, progress: 0, angle: p.a, reach: placement(p, p.a) };
          }
          broadcast();
          return;
        }
        if (p.carrying >= 0 && m.cmd !== "door") return;
        if (["aid", "stabilize", "carry"].includes(m.cmd)||truck173&&["exam","dress","splint","treat","purge"].includes(m.cmd)) {
          care.act(s, seats.get(m.slot)?.p, m.cmd, turn, now, (t) => sees(p, t, [], fields));
          broadcast();
          return;
        }
        if (m.cmd === "repair" && turn < 0 && p.plate && p.vest === 1 && p.bag.parts) {
          if (!--p.bag.parts) delete p.bag.parts;
          p.vest = 2;
          work175(p,true);note(p, "Plate patched");
          broadcast();
          return;
        }
        if(m.cmd==='use'&&m.item==='med'){
          care.act(s,p,'bandage',turn,now,()=>true)
          broadcast();return
        }
        if (m.cmd === "use") {
          const k = m.item;
          if(truck173&&['fresh','spoiled','discard'].includes(k)){
            const item=k==='discard'?'spoiled':k
            if(!(p.bag[item]>0))return
            if(!--p.bag[item])delete p.bag[item]
            if(k!=='discard'){provision(p,'meal');p.poseCue='eat';p.poseMs=1000;
              p.food=Math.min(100,(p.food??85)+(k==='fresh'?50:15))
              if(k==='fresh')p.energy=Math.min(100,p.energy+35)
              else {rig173.expose(p,'food');note(p,'Spoiled meal · Exposure risk')}
            }
            broadcast();return
          }
          if (!["food", "cell"].includes(k) || !(p.bag[k] > 0)) return;
          const stat = k === "food" ? "energy" : "power";
          const cap = 100;
          if (p[stat] >= cap&&!(truck173&&k==='food'&&(p.food??85)<100)) return;
          if(truck173&&k==='food')p.food=Math.min(100,(p.food??85)+40)
          if(k==='food'){provision(p,'food');p.poseCue='eat';p.poseMs=1000}
          p[stat] = Math.min(cap, p[stat] + 50);
          if (!--p.bag[k]) delete p.bag[k];
          broadcast();
          return;
        }
        if (["search", "take", "store","quick"].includes(m.cmd)) {
          const moved=loot.transfer(p, m, fields, (t) => sees(p, t, [...seats.values()].map((v) => v.p), fields));
          if(moved){
            const object=loot.list[m.source]
            work175(p,false,object)
            p.poseCue=object.kind==='ground'?'pickup':'reach';p.poseMs=p.job175=720
          }
          if(m.cmd==="quick"&&moved!==undefined)note(p,moved?"Picked up · "+(goods[m.item]?.[0]||kit[Number(m.item.slice(3))]?.name||"Item"):"No space for this item");
          broadcast();
          return;
        }
        if (m.cmd === "switch") {
          const i = panelNear(p);
          if (i < 0 || m.slot !== i || m.expected !== grid.off || p.carrying >= 0) return;
          work175(p,false,panels[i]);grid.off ^= panels[i].bit;
          switchGrid(grid);
          broadcast();
          return;
        }
        if (m.cmd === "door" || m.cmd === "force") {
          if (gates[nearbyGate(p)]?.lock && grid.locked) {
            if (p.carrying >= 0 || m.slot !== doors) return;
            if (turn >= 0 && !p.slow) {
              note(p, "Slow action spent");
              broadcast();
              return;
            }
            if ([...seats.values()].some((v) => ["pick", "force"].includes(v.p.action?.name))) {
              note(p, "Lock in use");
              broadcast();
              return;
            }
            const force = m.cmd === "force";
            p.action = { name: force ? "force" : "pick", start: now, duration: force ? 820 : 2800, progress: 0 };
            p.vx = p.vy = 0;
            if (turn >= 0) p.slow = false;
            broadcast();
            return;
          }
          if (m.cmd === "force") return;
          if (turn >= 0 && turn !== id || p.action) return;
          const nextMask = toggleGate(doors, p, [...bots, ...Array.from(seats.values(), (v) => v.p)], m.slot);
          if (nextMask !== doors) {
            work175(p,false,gates[nearbyGate(p)]);p.poseCue='reach';p.poseMs=p.job175=720;doors = nextMask;hearNoise(p,p.crouch?36:105,"door");
            applyDoors(doors);
            broadcast();
          }
          return;
        }
        if (m.cmd === "equip" && Number.isInteger(m.slot) && kit[m.slot] && p.owned[m.slot]) {
          p.holstered=false;p.slot = m.slot;
          p.ammo = p.loaded[p.slot];
          broadcast();
          return;
        }
        if (m.cmd==="prone"||m.cmd==="crouch"){
          p.crouch=m.cmd==="crouch"&&(!p.crouch||p.prone);
          p.prone=m.cmd==="prone"&&!p.prone;
          p.aimed=false;p.watch=null;
          p.vx = p.vy = 0;
          broadcast();
          return;
        }
        if (m.cmd === "vault") {
          const route = vaultRoute(p);
          if (!route || turn >= 0 && p.left < route.length) return;
          if (turn >= 0) p.left -= route.length;
          p.vx = p.vy = 0;
          p.a = route.angle;
          p.distance += route.length;
          p.action = { ...route, name: "vault", progress: 0, start: now, duration: 420+route.rise*2.15 };
          broadcast();
          return;
        }
        if (turn >= 0 && !p.slow && !(m.cmd === "reload" && p.fast)) return;
        const gun = kit[p.slot];
        if (m.cmd === "reload" && (p.ammo < gun.cap||m.mag!=null) && p.reserve[p.slot] > 0) {
          if(m.mag!=null&&m.weapon!==p.slot)return
          const mag=boxSlots.includes(p.slot)?magIndex(p,p.slot,m.mag):null
          if(mag===-1){note(p,"Fill an empty magazine in inventory");broadcast();return}
          const amount = Math.min(gun.cap - p.ammo, p.reserve[p.slot]);
          const duration = p.slot === 10 ? 1550 : shotgunSlot(p.slot) ? 780 + amount * 390 : [1, 5, 6].includes(p.slot) ? p.ammo ? 1080 : 1350 : p.ammo ? 1470 : 1930;
          p.action = { name: "reload", mag,progress: 0, start: now, duration, amount, empty: !p.ammo };
          if (turn >= 0) {
            if (p.fast) p.fast = false;
            else p.slow = false;
          }
          ;
          broadcast();
          return;
        }
        if (p.jam) {
          note(p, "Jammed \xB7 U to clear");
          return;
        }
        if (m.cmd !== "fire" || p.ammo === 0 || now - s.shot < gun.delay) return;
        if (gadgetSlot(p.slot)) {
          if (!Number.isFinite(m.distance)) return;
          const dist = throwLength(p, p.slot, p.a, m.distance);
          if (dist < 22) return;
          p.loaded[p.slot] = --p.ammo;
          p.action = { name: "throw", progress: 0, start: now, duration: 570, tx: p.x + Math.cos(p.a) * dist, ty: p.y + Math.sin(p.a) * dist };
          if (turn >= 0) p.slow = false;
          broadcast();
          return;
        }
        s.shot = now;
        gunReport(p);
        p.loaded[p.slot] = --p.ammo;
        if (turn >= 0) p.slow = false;
        let {len,target}=shot137(p,p.a,gun.range,[...bots,...Array.from(seats.values(),s=>s.p)],shotgunSlot(p.slot)?(p.slot===10?.125:.067):0);
        const cos=Math.cos(p.a),sin=Math.sin(p.a);
        const dice = [1 + Math.floor(Math.random() * 10), 1 + Math.floor(Math.random() * 8)];
        dice.splice(0, 2, ...roll(p, len, target));
        p.push = null;
        const hit173=vehicleShot(p,len,m.distance,target,dice,p.slot,p.aimed)
        p.aimed = false;
        if(hit173){len=hit173.len;target=null}
        const lamp = hit173?-1:lampAim(p, p.a, m.distance, len, grid.broken);
        let label = "CLEAR";
        if (lamp >= 0) {
          const [x, y] = lamps[lamp];
          len = Math.hypot(x - p.x, y - p.y);
          target = null;
          grid.broken |= 1 << lamp;
          switchGrid(grid);
          mark({ x, y }, p.a, "glass", 2);
          label = "LIGHT OUT";
        } else if(hit173) label=hit173.label;else if (!target) label = damageProp(p, len, gun);
        if (target?.hp) {
          const hits = dice.reduce((n, r) => n + Math.floor(r / 6) + Number(r === 10), 0);
          if (hits) {
            const result = impact(target, p.slot, gun.damage, hits, void 0, protection(p, target));
            target.hp = Math.max(0, target.hp - result.damage);
            mark(target, p.a, result.damage ? "blood" : "plate", !target.hp ? 4 : result.damage);
            label = (target.hp ? "" : "DOWN \xB7 ") + result.text;
            if (!target.hp) loot.fallen(target);
            else if (Math.random() < 5 / 8) {
              target.pinned = true;
              label += " \xB7 SUPPRESSED";
            }
          } else label = "MISS";
        } else if (target && (live || side(target) !== side(p)) && !target.dead) {
          const hits = dice.reduce((n, r) => n + Math.floor(r / 6) + Number(r === 10), 0);
          if (hits) label = strike(target, p.slot, hits, p);
          else {
            label = "MISS";
            if (turn >= 0 && sees(p, target, roster(), fields)) p.push = { id: target.id, epoch, slot: p.slot, x: target.x, y: target.y, dice };
          }
        } else if (target) label = "ALLY BLOCKED";
        events.push({ serial: ++serial, id, slot: p.slot, x: p.x, y: p.y, a: p.a, len, dice, label });
        broadcast();
      }
    };
  }
  function loadNPCs(){
      const list = savedNPC ?? (street141?(street141.encounter||[]):targets().map((v, i) => ({ ...v, type: ["Rifle", "Scout", "Breacher"][i], name: ["Rail guard", "Lookout", "Dispatcher"][i] })));
      bots = [];
      if(storage?.drill&&!savedNPC){
        for(const [x,y] of [[720,619],[680,620],[644,680],[693,700]]){
          const id=uid
          deploy({x,y,type:"Lurker",mode:"Hostile",side:"Enemy"})
          if(seats.has(id))seats.get(id).p.a=Math.PI/2
        }
      }
      for (const m of list) deploy(m, !!savedNPC);
      const seed=street141?.encounter?.find(unit=>unit.type==="Spitter");
      if(seed&&!spitterSeeded){
        if(savedNPC&&!savedNPC.some(unit=>unit.type==="Spitter"))deploy(seed);
        spitterSeeded=roster().some(unit=>unit.type==="Spitter");
      }

  }
  if(host){
    const z=host.runtime
    if(z){
      removedTokens=z.removedTokens||[];stagedTokens=z.stagedTokens||[];
      ({pumpClock,fields,resetID,turn,round,epoch,serial,live,hostile,nextFire,order,paused,control,preview,overview,clockAI,uid,started,talkVersion,talkSerial,talk,truck173,sequence}=z)
      if(!z.friendlyFireConfigured)live=true
      if(truck173&&!truck173.swift)truck173.swift=rig173.create(truck173).swift
      calls.splice(0,calls.length,...z.calls)
      for(const [id,role] of z.roles)roles139.set(id,role)
      for(const rec of z.seats){
        const agent=join(host.sender(rec.key),rec.gm,'',null,null,rec)
        if(rec.p.npc)seats.get(rec.p.id).agent=agent
        else host.agents.set(rec.key,agent)
      }
    }else loadNPCs()
    restoring=false
    host.dump=()=>({friendlyFireConfigured:true,removedTokens,stagedTokens,pumpClock,fields,resetID,turn,round,epoch,serial,live,hostile,nextFire,order,paused,control,preview,overview,clockAI,uid,started,talkVersion,talkSerial,talk,truck173,sequence,calls,roles:[...roles139],
      seats:[...seats.values()].map(({send,agent,...s})=>s)})
    host.releaseGM=()=>{
      talk=null;talkVersion++
      if(paused)referee({op:'pause'})
      if(turn>=0){
        const now=performance.now()
        for(const f of fields)f.expires=now+(f.until-round)*(f.slot===3?11000:7000)
        for(const {p} of seats.values()){
          p.fast=p.slow=true;p.watch=p.push=null
          if(p.suppressed)p.pinnedUntil=now+2000
        }
      }
      turn=-1;order=[];epoch++;overview=true;control=0;preview=false
    }
  }
  loot.syncCargo()
  function provision(p,kind,amount=1){if(p.file200)host?.provision?.(p.file200,kind,amount)}
  function gainStress(p){
    p.stress++
    if(p.file200&&host?.stress){
      host.stress(p.file200)
      const grade=seats.get(p.id)?.grades||{},die=g=>({A:12,B:10,C:8,D:6})[g]||8
      if(p.sleepDeprived&&p.stress>=Math.ceil((die(grade.INT)+die(grade.EMP))/4)){
        p.forcedSleep=true;p.prone=true;p.vx=p.vy=0;p.action=null
      }
    }
  }
  function campaign(rows){
    const time=rows?.[0]?.time
    if(time){grid.worldTime=time;const hour=Number(time.slice(0,2));grid.day=day175=hour>=5&&hour<20}
    for(const s of seats.values()){
      const r=rows?.find(r=>r.file&&r.file===s.file)
      if(!r)continue
      const p=s.p
      if(r.hungryMinutes!=null){
        p.campaignNeeds=true;p.food=Math.max(0,100-r.hungryMinutes/14.4);p.thirst=Math.min(100,r.thirstyMinutes/14.4)
        const die=g=>({A:12,B:10,C:8,D:6})[g]||8
        const cap=Math.ceil((die(s.grades?.STR)+die(s.grades?.AGL))/4)
        p.hitCapacity=cap
        const boxes=d=>d>=cap?0:Math.max(1,4-d)
        if(p.sheetDamage!==r.damage){const hp=boxes(r.damage||0);p.health=p.sheetDamage==null?Math.min(p.health||((r.damage||0)>=4?hp:0),hp):Math.max(0,Math.min(hp,p.health+hp-boxes(p.sheetDamage)));p.sheetDamage=r.damage}
        p.noDamageHealing=r.hungryMinutes>=1440||r.thirstyMinutes>=1440
        if(r.dead){p.dead=true;p.health=0}
        if(p.sheetCanteen===undefined){p.canteen=r.canteen??(p.canteen||Math.min(5,(r.waterRations||0)*2));p.packedWater=Math.max(0,(r.waterRations||0)*2-p.canteen);p.sheetCanteen=true}
      }
      if(s.version>=r.base&&r.base!=null&&s.version<=r.version)s.version=r.version
      p.stress=r.stress||0
      p.sleepDeprived=!!r.deprived;p.forcedSleep=!!r.forced
      if(p.forcedSleep){p.vx=p.vy=0;p.action=p.watch=p.drag=null;p.prone=true;if(turn===p.id)next()}
    }
  }
  return { join, broadcast, persist, campaign, saved: (file, v) => {
    for (const s of seats.values()) if (s.file === file) s.version = v;
    persist();
  }, records: () => [...seats.values()].filter((s) => !s.p.npc && !s.dummy).map(({ p }) => {
    const { bag, helmet, vest, plate, owned, reserve, loaded, slot } = p;
    return { file: seats.get(p.id)?.file, id: p.id, damage: p.sheetDamage??(4 - p.health), stress: Math.min(6, p.stress), gear: { outfit:p.outfit,clothing27:p.clothing27,mags:p.mags,packType:p.packType,positions:p.positions,cans:p.cans,canLife:p.canLife,bag, helmet, vest, plate, owned, reserve, loaded, slot } };
  }) };
}
export {
  allowance,
  calls,
  move,
  room
};

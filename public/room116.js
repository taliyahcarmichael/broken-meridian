// ../iris/Orsa-115/sim.ts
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
  add(x, y, w, h, key.startsWith("sandbags_") ? 6 : 5);
}
function wall(x, y, w, h) {
  add(x, y, w, h, 4);
}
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
function spawn() {
  return { x: 640, y: 448, vx: 0, vy: 0, distance: 0 };
}
function step(p, dx, dy, speed) {
  const n = Math.hypot(dx, dy) || 1;
  const ax = dx / n * speed - p.vx, ay = dy / n * speed - p.vy;
  const k = Math.min(1, (dx || dy ? 950 : 1450) * dt / (Math.hypot(ax, ay) || 1));
  p.vx += ax * k;
  p.vy += ay * k;
  const x = p.x, y = p.y, r = 9;
  for (const axis of ["x", "y"]) {
    const v = axis === "x" ? "vx" : "vy";
    p[axis] += p[v] * dt;
    if (p[axis] < 24 || p[axis] > (axis === "x" ? width : height) - 24 || blocks.some(([a, b, w, h]) => p.x > a - r && p.x < a + w + r && p.y > b - r && p.y < b + h + r)) {
      p[axis] = axis === "x" ? x : y;
      p[v] = 0;
    }
  }
  return Math.hypot(p.x - x, p.y - y);
}
function ray(x, y, a, max = 300, standing = false) {
  let end = max;
  const dx = Math.cos(a) || 1e-9, dy = Math.sin(a) || 1e-9;
  for (const [u, v, w, h, kind] of blocks) {
    if (standing && kind === 6) continue;
    const x1 = (u - x) / dx, x2 = (u + w - x) / dx, y1 = (v - y) / dy, y2 = (v + h - y) / dy;
    const near = Math.max(Math.min(x1, x2), Math.min(y1, y2));
    if (near >= 0 && near <= Math.min(Math.max(x1, x2), Math.max(y1, y2))) end = Math.min(end, near);
  }
  return Math.min(end, ((dx > 0 ? width - 14 : 14) - x) / dx, ((dy > 0 ? height - 14 : 14) - y) / dy);
}
var lights = [[534, 302, 168, 0], [692, 301, 161, 1], [812, 303, 125, 0], [901, 137, 106, 1], [782, 132, 99, 1], [461, 71, 183, 1], [282, 256, 130, 0], [684, 73, 154, 0], [502, 543, 163, 1], [632, 542, 140, 0], [801, 802, 184, 0], [402, 801, 174, 1], [568, 650, 136, 1], [180, 393, 165, 1], [217, 525, 164, 0], [1e3, 383, 157, 0], [1050, 523, 188, 1], [1051, 164, 153, 1], [1024, 811, 174, 0], [112, 78, 156, 0], [251, 768, 150, 1], [616, 374, 156, 1], [920, 459, 134, 1], [1163, 401, 186, 0], [1140, 737, 146, 0], [974, 629, 123, 0], [108, 580, 121, 1]];
var vision = { near: 14, dark: 65, far: 315, nv: 390, angle: 1.19, beam: 0.36, reach: 300, lit: 0.34 };
function clear(x, y, t, standing = false) {
  const dx = t.x - x, dy = t.y - y, d = Math.hypot(dx, dy);
  return ray(x, y, Math.atan2(dy, dx), d, standing) >= d - 1e-3;
}
function sees(p, t, players, fields = []) {
  if (p === t) return true;
  const x = t.x - p.x, y = t.y - p.y, d = Math.hypot(x, y);
  if (d > (p.nv ? vision.nv : vision.far) || !clear(p.x, p.y, t, !p.prone && !t.prone)) return false;
  if (obscured(p, t, fields)) return false;
  if (d <= vision.near) return true;
  if (x * Math.cos(p.a) + y * Math.sin(p.a) < d * Math.cos(vision.angle)) return false;
  if (d <= vision.dark || p.nv || t.light) return true;
  for (const f of fields) if (f.slot === 3 && Math.hypot(t.x - f.x, t.y - f.y) < 108 && clear(f.x, f.y, t)) return true;
  if (ambientAt(t) > 0.14 + 0.28 * d / vision.far) return true;
  for (const q of players) {
    if (!q.light || q !== p && !sees(p, q, [], fields)) continue;
    const dx = t.x - q.x, dy = t.y - q.y, len = Math.hypot(dx, dy);
    if (len <= vision.reach && dx * Math.cos(q.a) + dy * Math.sin(q.a) >= Math.cos(vision.beam) * len && clear(q.x, q.y, t, !q.prone && !t.prone)) return true;
  }
  return false;
}
function vaultRoute(p) {
  if (p.prone || p.action) return;
  const u = Math.cos(p.a), v = Math.sin(p.a);
  for (const [x, y, w, h, name] of props) {
    if (gone(x, y)) continue;
    if (!/^(sandbags_|pallet_)/.test(name)) continue;
    const vertical = w > h || w === h && Math.abs(v) > Math.abs(u);
    const dir = vertical ? v : u;
    if (Math.abs(dir) < 0.58) continue;
    const sign = Math.sign(dir);
    const along = vertical ? p.x - x : p.y - y;
    const gap2 = sign * ((vertical ? y - p.y : x - p.x) + (sign < 0 ? vertical ? h : w : 0));
    if (along < 1 || along > (vertical ? w : h) - 1 || gap2 < 8.99 || gap2 > 34) continue;
    const length = gap2 + (vertical ? h : w) + 13;
    const dx = vertical ? 0 : length * sign, dy = vertical ? length * sign : 0;
    const clear2 = blocks.every(([a, b, c, d]) => x === a && y === b && c === w && h === d || Math.max(p.x, p.x + dx) <= a - 9 || Math.min(p.x, p.x + dx) >= a + c + 9 || Math.max(p.y, p.y + dy) <= b - 9 || Math.min(p.y, p.y + dy) >= b + d + 9);
    if (clear2) return { obstacle: { x, y, w, h }, x: p.x, y: p.y, dx, dy, length, angle: Math.atan2(dy, dx) };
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
  return Math.max(0, Math.min(d, ray(p.x, p.y, a, kit[slot].range + 6, !p.prone) - 6));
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
var gates = [
  { name: "Freight shutter", x: 552, y: 314, w: 124, h: 12 },
  { name: "Dispatch door", x: 832, y: 314, w: 56, h: 12 }
];
var leaf = [882, 264, 6, 56, 4];
var slabs = gates.map((g) => [g.x, g.y, g.w, g.h, 4]);
function applyDoors(mask) {
  const j = blocks.indexOf(leaf);
  if (mask & 2 && j < 0) blocks.push(leaf);
  if (!(mask & 2) && j >= 0) blocks.splice(j, 1);
  slabs.forEach((s, i) => {
    const index = blocks.indexOf(s);
    if (mask & 1 << i) {
      if (index >= 0) blocks.splice(index, 1);
    } else if (index < 0) blocks.push(s);
  });
}
function gap(g, p) {
  return Math.hypot(Math.max(0, g.x - p.x, p.x - g.x - g.w), Math.max(0, g.y - p.y, p.y - g.y - g.h));
}
function nearbyGate(p) {
  return gates.findIndex((g) => {
    if (gap(g, p) > 38 || p.x < g.x || p.x > g.x + g.w) return false;
    const dy = p.y < g.y ? g.y - p.y : p.y - g.y - g.h;
    return dy <= 0 || ray(p.x, p.y, p.y < g.y ? Math.PI / 2 : -Math.PI / 2, dy) >= dy - 0.01;
  });
}
function toggleGate(mask, p, people, expected) {
  const i = nearbyGate(p);
  if (i < 0 || p.action || mask !== expected) return mask;
  if (mask & 1 << i && people.some((q) => q.hp !== 0 && gap(gates[i], q) < 15)) return mask;
  if (i === 1 && !(mask & 2) && people.some((q) => q.hp !== 0 && gap({ x: 882, y: 264, w: 6, h: 56 }, q) < 15)) return mask;
  return mask ^ 1 << i;
}
function lampLevel(d, r) {
  const u = Math.max(0, Math.min(1, (d / (r * 1.22) - 0.01) / 0.99));
  return 1 - u * u * (3 - 2 * u);
}
function ambientAt(t) {
  let sum = 0;
  for (const [x, y, r] of lights) {
    const level = lampLevel(Math.hypot(t.x - x, t.y - y), r);
    if (level > 0 && clear(x, y, t)) sum += level;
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
    if (!blocks.some(([u, v, w, h]) => x > u - 9 && x < u + w + 9 && y > v - 9 && y < v + h + 9)) return reach;
  }
  return 0;
}
var fragile = props.flatMap(([x, y, w, h, key]) => {
  const material = /^barrel_top/.test(key) ? "metal" : /^sandbags/.test(key) ? "sand" : /^(field_crate|pallet_|table_office|office_chair)/.test(key) ? "wood" : "";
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
var panels = [
  { x: 600, y: 444, label: "Main DB", bit: 16 },
  { x: 567, y: 291, label: "Receiving", bit: 1 },
  { x: 907, y: 346, label: "Dispatch", bit: 2 },
  { x: 525, y: 586, label: "Workshop", bit: 4 },
  { x: 667, y: 356, label: "Yard", bit: 8 }
];
var lamps = lights.slice();
var circuitOf = (i) => i === 2 || i === 3 || i === 4 ? 1 : i < 8 ? 0 : i <= 12 ? 2 : 3;
function powered(grid, i) {
  return !(grid.off & (16 | 1 << circuitOf(i))) && !(grid.broken & 1 << i);
}
var powerOff = 0;
var brokenMask = 0;
function switchGrid(grid) {
  powerOff = grid.off;
  brokenMask = grid.broken;
  lights.splice(0, lights.length, ...lamps.filter((l, i) => powered(grid, i)));
}
function panelNear(p) {
  return panels.findIndex((t) => {
    const d = Math.hypot(t.x - p.x, t.y - p.y);
    return d <= 29 && ray(p.x, p.y, Math.atan2(t.y - p.y, t.x - p.x), d) >= d - 0.01;
  });
}
function lampAim(p, a, d, limit, broken) {
  if (!Number.isFinite(d) || d < 0) return -1;
  const x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
  return lamps.findIndex(([u, v], i) => {
    const len = Math.hypot(u - p.x, v - p.y);
    return !(broken & 1 << i) && Math.hypot(x - u, y - v) <= 11 && len <= limit + 0.1 && ray(p.x, p.y, Math.atan2(v - p.y, u - p.x), len, !p.prone) >= len - 0.01;
  });
}

// ../iris/Orsa-115/armour.ts
var gear = { flak: { name: "Flak jacket", level: 1 }, helmet: { name: "Helmet", level: 1 }, vest: { name: "Plate vest", level: 2 } };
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

// ../iris/Orsa-115/close.ts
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
    const needed = surprise || t.hp <= 2 ? 1 : 2;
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
  if (!within(p, t, 40) || blocks.some(([a, b, w, h]) => x > a - 8 && x < a + w + 8 && y > b - 8 && y < b + h + 8)) return d < 37;
  t.x = x;
  t.y = y;
  t.a = Math.atan2(dy, dx) + Math.PI / 2;
  return true;
}

// ../iris/Orsa-115/trauma.ts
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
function trauma(seats) {
  const get = (id) => seats.get(id)?.p;
  function release(p) {
    const rider = get(p.carrying), carrier = get(p.rider);
    if (rider) rider.rider = -1;
    if (carrier) carrier.carrying = -1;
    p.rider = p.carrying = -1;
  }
  function save(p) {
    p.locked = false;
    if (!check(p, "Stamina")) {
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
    p.health = Math.max(0, p.health - damage);
    p.action = null;
    p.vx = p.vy = 0;
    p.wound = location || ["Leg", "Torso", "Torso", "Torso", "Arm", "Head"][Math.floor(Math.random() * 6)];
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
    if (!close(p, t) || !visible(t) || !p.health) return;
    const stabilize = a.name === "stabilize";
    if (stabilize ? !t.bleed || t.locked || t.bleed !== a.stage : t.health || t.tried.includes(s.key)) return;
    const kit2 = p.bag.med > 0;
    if (kit2 && !--p.bag.med) delete p.bag.med;
    const n = check(p, "Medical Aid", (kit2 ? 1 : 0) - (t === p ? 2 : 0));
    if (stabilize) {
      if (n) {
        t.bleed--;
        t.remaining = 1;
      } else t.locked = true;
    } else {
      t.tried.push(s.key);
      if (n) t.health = Math.min(4, n);
    }
    if (t !== p) note(t, p.notice);
  }
  return { hit, release, tick, act, finish, save };
}

// ../iris/Orsa-115/loot.ts
var goods = {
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
var capacity = 24;
function load(bag) {
  return Object.entries(bag).reduce((n, [k, v]) => n + Number(v) * (k === "parts" ? 2 : 1), 0);
}
function worldLoot(saved = null) {
  const list = [];
  function add2(kind, x, y, w, h, name, stock) {
    list.push({ id: list.length, kind, x, y, w, h, name, stock, arms: {}, version: 0 });
  }
  for (const [x, y, w, h, key] of props) {
    if (key === "locker_series") add2("locker", x, y, w, h, "Service lockers", { helmet: 1, cell: 2, med: 1, pistol: 12, flare: 1 });
    if (key === "field_crate") add2("crate", x, y, w, h, "Supply crate", { vest: 1, ak: 30, shell: 6, smoke: 1, food: 2 });
    if (key === "toolbox_1") add2("tools", x, y, w, h, "Toolbox", { parts: 2, cell: 1, flak: 1 });
  }
  add2("ground", 661, 443, 12, 10, "Field pouch", { ak: 15, med: 1, helmet: 1, vest: 1 });
  add2("ground", 769, 431, 12, 10, "Loose supplies", { food: 1, flare: 1 });
  function arm(o, i) {
    o.arms[i] = { loaded: kit[i].cap, reserve: kit[i].cap * 2 };
  }
  const lockers = list.filter((o) => o.kind === "locker"), crates = list.filter((o) => o.kind === "crate");
  arm(lockers[0], 5);
  arm(lockers[1], 8);
  arm(lockers[2], 12);
  arm(crates[0], 7);
  arm(crates[1], 11);
  arm(list.at(-1), 10);
  if (saved) list.splice(0, list.length, ...saved);
  function fallen(t) {
    const existing = list.find((o) => o.body === t.id);
    if (existing) {
      existing.x = t.x - 13;
      existing.y = t.y - 13;
      return;
    }
    if (t.id >= 5 && !list.some((o) => o.body === t.id)) {
      add2("body", t.x - 13, t.y - 13, 26, 26, "T" + (t.id - 4) + (t.ko ? " \xB7 Unconscious" : " \xB7 Dead"), { intel: 1, pistol: 7, food: 1, ak: 10 });
      list.at(-1).body = t.id;
      arm(list.at(-1), [9, 6, 7][t.id - 5]);
    }
  }
  function near(p, o, fields) {
    const x = Math.max(o.x, Math.min(p.x, o.x + o.w)), y = Math.max(o.y, Math.min(p.y, o.y + o.h));
    const d = Math.hypot(x - p.x, y - p.y);
    return d <= 35 && !obscured(p, { x, y }, fields) && ray(p.x, p.y, Math.atan2(y - p.y, x - p.x), d) >= d - 0.01;
  }
  function snapshot(p, fields, visible) {
    const options = [], ground = [];
    for (const o of list) {
      const { stock, arms, ...data } = o;
      const empty = !Object.keys(stock).length && !Object.keys(arms).length;
      const center = { x: o.x + o.w / 2, y: o.y + o.h / 2 };
      const seen = o.kind === "ground" && visible(center);
      if (o.kind === "ground" && !empty && seen) ground.push(data);
      if (o.kind === "ground" && !seen && o.id !== p.search) continue;
      if (o.kind === "body" && !visible(center) || !near(p, o, fields)) continue;
      if (o.kind === "ground" && empty && p.search !== o.id) continue;
      options.push({ ...data, empty });
    }
    const distance = (o) => Math.hypot(Math.max(0, o.x - p.x, p.x - o.x - o.w), Math.max(0, o.y - p.y, p.y - o.y - o.h));
    options.sort((a, b) => Number(a.empty) - Number(b.empty) || distance(a) - distance(b));
    const current = options.find((o) => o.id === p.search);
    if (!current) p.search = -1;
    return { ground, options, arms: current ? list[current.id].arms : null, stock: current ? list[current.id].stock : null };
  }
  function transfer(p, m, fields, visible) {
    const o = list.find((o2) => o2.id === m.source);
    if (!o || !near(p, o, fields) || ["body", "ground"].includes(o.kind) && !visible({ x: o.x + o.w / 2, y: o.y + o.h / 2 })) return;
    if (m.cmd === "search") {
      p.search = o.id;
      return;
    }
    if (p.search !== o.id || m.version !== o.version) return;
    let moved = 0;
    const taking = m.cmd === "take";
    for (let i = 5; i < kit.length; i++) {
      if (m.item !== "gun" + i && !(taking && m.item === "all")) continue;
      if (taking && o.arms[i] && !p.owned[i]) {
        p.owned[i] = true;
        p.loaded[i] = o.arms[i].loaded;
        p.reserve[i] = o.arms[i].reserve;
        delete o.arms[i];
        moved++;
        if (m.item !== "all") p.slot = i;
      } else if (!taking && p.owned[i] && !o.arms[i]) {
        o.arms[i] = { loaded: p.loaded[i], reserve: p.reserve[i] };
        p.owned[i] = false;
        p.loaded[i] = p.reserve[i] = 0;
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
      const free = slot === void 0 ? Math.floor((capacity - load(p.bag)) / (key === "parts" ? 2 : 1)) : gadgetSlot(slot) ? kit[slot].cap - have : kit[slot].reserve * 2 - have;
      const amount = taking ? Math.min(o.stock[key] || 0, free) : -Math.min(have, 1);
      if (!amount) continue;
      dest[index] = have + amount;
      o.stock[key] = (o.stock[key] || 0) - amount;
      if (!o.stock[key]) delete o.stock[key];
      moved++;
    }
    p.ammo = p.loaded[p.slot];
    if (moved) o.version++;
  }
  return { snapshot, fallen, transfer, list };
}

// <stdin>
var calls = ["Iris", "Finch", "Ash", "Pike", "Wren"];
var allowance = 400;
function soldier(id, all = false) {
  return { ...spawn(), ...fresh(), drag: null, stress: 0, suppressed: false, skip: false, bag: {}, helmet: 0, plate: false, vest: 0, health: 4, energy: 60, power: 55, owned: kit.map((_, i) => i < 5 || all), search: -1, id, x: 640 - id * 37, y: 448 + id % 2 * 26, a: 0, prone: false, action: null, nv: false, light: false, left: allowance, slow: true, slot: 0, loaded: kit.map((k, i) => i < 5 || all ? k.cap : 0), reserve: kit.map((k, i) => i < 5 || all ? k.reserve : 0), ammo: 30, ack: 0 };
}
function targets() {
  return [[843, 448], [345, 429], [608, 281]].map(([x, y], i) => ({ x, y, hp: 4, helmet: i ? 1 : 0, vest: i === 2 ? 2 : 0, id: 5 + i }));
}
function move(p, input, turn) {
  if (p.suppressed || p.health === 0 || p.action && ["pick", "force", "strike", "takedown", "lift", "lower", "vault", "aid", "stabilize"].includes(p.action.name)) return 0;
  if (turn !== -1 && (p.id !== turn || p.left <= 0)) {
    p.vx = p.vy = 0;
    return 0;
  }
  const x = p.x, y = p.y;
  const cost = p.drag || p.carrying >= 0 || p.prone ? 2 : 1;
  const sprint = !p.drag && !(p.carrying >= 0) && !p.prone && input[2] === 148;
  let d = step(p, input[0], input[1], p.drag ? 36 : p.carrying >= 0 ? 42 : p.prone ? 31 : sprint && p.energy <= 0 ? 88 : input[2]);
  if (p.drag && !pull(p)) {
    p.x = x;
    p.y = y;
    p.vx = p.vy = 0;
    return 0;
  }
  if (sprint && p.energy > 0) p.energy = Math.max(0, p.energy - d / 40);
  if (turn !== -1) {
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
function room(storage = null, all = false) {
  let grid = { off: 0, broken: 0, locked: true, forced: false };
  switchGrid(grid);
  let loot = worldLoot();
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
  let doors = 0;
  applyDoors(doors);
  let fields = [];
  const seats = /* @__PURE__ */ new Map();
  let resetID = 0, turn = -1, round = 0, epoch = 0, bots = targets(), events = [], serial = 0;
  const care = trauma(seats);
  let live = false, hostile = false, nextFire = 0;
  const profiles = /* @__PURE__ */ new Map();
  let lastSave = "", saveStatus = storage ? "Saved" : "Session";
  if (storage) {
    try {
      const raw = storage.read();
      if (raw) {
        const data = JSON.parse(raw);
        if (data.version !== 115) throw Error("Unknown save");
        for (const [key, gear2] of data.profiles) profiles.set(key, gear2);
        grid = data.grid;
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
      saveStatus = "Save unavailable";
      storage = null;
    }
  }
  function persist() {
    for (const s of seats.values()) {
      if (s.dummy) continue;
      const { bleed, remaining, locked, dead, wound, tried, bag, health, energy, power, owned, loaded, reserve, slot } = s.p;
      profiles.set(s.key, { stress: s.p.stress, plate: s.p.plate, helmet: s.p.helmet, vest: s.p.vest, bleed, remaining: Math.ceil(remaining * 100) / 100, locked, dead, wound, tried, bag, health, energy: Math.ceil(energy * 10) / 10, power: Math.ceil(power), owned, loaded, reserve, slot });
    }
    if (!storage) return;
    const raw = JSON.stringify({ version: 115, grid, integrity, marks, profiles: [...profiles], list: loot.list, bots, doors });
    if (raw === lastSave) return;
    try {
      storage.write(raw);
      lastSave = raw;
      saveStatus = "Saved";
    } catch {
      saveStatus = "Save failed";
    }
  }
  function advance(p, now) {
    const elapsed = Math.max(0, now - (p.clock ?? now));
    p.clock = now;
    if (turn < 0 && p.suppressed && now >= p.pinnedUntil) {
      p.suppressed = p.skip = false;
    }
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
    if (["strike", "takedown"].includes(a.name) && !a.resolved && a.progress >= 0.46) {
      a.resolved = true;
      const t = bots.find((t2) => t2.id === a.target);
      if (t?.hp && !t.ko && within(p, t)) {
        const before = t.hp;
        const text = blow(p, t, a.name === "takedown");
        if (t.hp < before) mark(t, a.angle, "blood", 1);
        a.landed = text !== "Evaded" && text.indexOf("Resisted") !== 0;
        note(p, text);
        if (t.ko) loot.fallen(t);
      } else note(p, "Out of reach");
    }
    if (a.progress >= 1) {
      if ((a.name === "pick" || a.name === "force") && grid.locked && nearbyGate(p) === 1) {
        grid.locked = false;
        grid.forced = a.name === "force";
        if (grid.forced) {
          mark({ x: 859, y: 332 }, Math.PI / 2, "wood", 4);
          const guard = bots[0];
          if (guard.hp && !guard.ko) guard.a = Math.atan2(p.y - guard.y, p.x - guard.x);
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
      if (a.name === "aid" || a.name === "stabilize") care.finish(p, a, (t) => sees(p, t, [], fields));
      if (a.name === "reload") {
        p.reserve[p.slot] -= a.amount;
        p.ammo += a.amount;
        p.loaded[p.slot] = p.ammo;
      }
      if (a.name === "throw") fields.push({ born: now, id: ++serial, slot: p.slot, x: a.tx, y: a.ty, expires: now + (p.slot === 3 ? 22e3 : 14e3), until: round + 2 });
      p.action = null;
    }
  }
  function protection(from, t) {
    const a = Math.atan2(t.y - from.y, t.x - from.x), d = Math.hypot(t.x - from.x, t.y - from.y);
    return ray(from.x, from.y, a, d) < d - 0.01 && ray(from.x, from.y, a, d, true) >= d - 0.01 ? 2 : 0;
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
      t.stress++;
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
    if (!hostile || !b.hp || b.ko) return;
    if (b.pinned) {
      b.pinned = false;
      nextFire = now + 5200;
      return;
    }
    nextFire = now + 5200;
    const people = [...seats.values()].filter((s) => !s.dummy && s.p.health).map((s) => s.p);
    const d = (t2) => Math.hypot(t2.x - b.x, t2.y - b.y);
    const t = people.filter((p) => d(p) <= 300 && sees({ ...b, a: b.a ?? Math.PI, nv: true }, p, people, fields)).sort((u, v) => d(u) - d(v))[0];
    if (!t) return;
    b.a = Math.atan2(t.y - b.y, t.x - b.x);
    const dice = [1 + Math.floor(Math.random() * 10), 1 + Math.floor(Math.random() * 8)];
    const hits = dice.reduce((n, r) => n + Math.floor(r / 6) + Number(r === 10), 0);
    if (hits) strike(t, 0, hits, b);
    events.push({ serial: ++serial, id: b.id, slot: 0, x: b.x, y: b.y, a: b.a, len: d(t), dice, label: hits ? "HIT" : "MISS" });
  }
  function broadcast() {
    const now = performance.now();
    for (const s of seats.values()) advance(s.p, now);
    if (turn < 0 && now >= nextFire && hostile) sentry(now);
    for (const { p } of seats.values()) {
      if (!p.health) p.drag = null;
      if (p.drag) {
        const t = bots.find((t2) => t2.id === p.drag.id);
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
    fields = fields.filter((f) => turn < 0 ? now < f.expires : round < f.until);
    persist();
    const players = [...seats.values()].map((s) => s.p);
    for (const [id, s] of seats) {
      const visible = (t) => sees(s.p, t, players, fields);
      const nearby = fields.filter((f) => {
        const d = Math.hypot(f.x - s.p.x, f.y - s.p.y);
        return d <= (s.p.nv ? 390 : 315) && ray(s.p.x, s.p.y, Math.atan2(f.y - s.p.y, f.x - s.p.x), d, !s.p.prone) >= d - 1e-3;
      }).map(({ x, y, id: id2, slot, born, expires }) => ({ x, y, id: id2, slot, age: now - born, fade: turn < 0 ? Math.min(1, (expires - now) / 800) : 1 }));
      const filtered = players.filter(visible).map((t) => t === s.p ? { ...t, tried: void 0 } : { drag: t.drag ? { id: t.drag.id } : null, health: t.health, dead: t.dead, rider: t.rider, carrying: t.carrying, bleed: t.bleed, remaining: t.remaining, wound: t.wound, locked: t.locked, attempted: t.tried.includes(s.key), id: t.id, slot: t.slot, x: t.x, y: t.y, vx: t.vx, vy: t.vy, distance: t.distance, a: t.a, light: t.light, prone: t.prone, action: t.action ? { name: t.action.name, landed: t.action.landed, angle: t.action.angle, reach: t.action.reach, progress: t.action.progress, duration: t.action.duration, empty: t.action.empty, amount: t.action.amount, ...t.action.name === "throw" && visible({ x: t.action.tx, y: t.action.ty }) ? { tx: t.action.tx, ty: t.action.ty } : {} } : null });
      const seen = events.filter((e) => filtered.some((t) => t.id === e.id) || bots.some((t) => t.id === e.id && visible(t))).map((e) => {
        const { id: owner, x, y, a, len } = e;
        const tip = { x: x + Math.cos(a) * len, y: y + Math.sin(a) * len };
        const full = visible(tip);
        const safeLen = full ? len : Math.min(120, ray(x, y, a));
        return owner === id ? { id: owner, slot: e.slot, x, y, a, len: safeLen, dice: e.dice, label: full ? e.label : "UNCONFIRMED" } : { id: owner, slot: e.slot, x, y, a, len: safeLen };
      });
      s.send({ calls: [...calls], grid, integrity, sequence, marks: marks.filter(visible), hostile, live, saveStatus, loot: loot.snapshot(s.p, fields, visible), doors, fields: nearby, players: filtered, online: players.length - Number(!!seats.get(4)?.dummy), turn, round, epoch, resetID, bots: bots.filter((t) => visible(t) || s.p.drag?.id === t.id), events: seen, id, gm: s.gm });
    }
    events = [];
  }
  function next() {
    const ids = [...seats.keys()].filter((i) => !seats.get(i).dummy).sort((a, b) => a - b);
    const entering = turn < 0;
    const id = ids.find((i) => i > turn);
    if (turn >= 0 && id === void 0) sentry(performance.now());
    if (id === void 0 || turn < 0) round++;
    turn = id ?? ids[0] ?? -1;
    const active = seats.get(turn)?.p;
    if (seats.get(4)?.dummy && round > 1 && turn === ids[0]) care.tick(seats.get(4).p, 1, true);
    if (active) {
      active.suppressed = !!active.skip;
      active.skip = false;
      if (!entering) care.tick(active, 1, true);
      active.movedRisk = false;
      active.left = active.suppressed ? 0 : allowance;
      active.slow = !active.suppressed;
    }
    for (const { p } of seats.values()) p.vx = p.vy = 0;
    epoch++;
  }
  function join(send, gm = false, identity = "", actor = null) {
    const id = gm ? seats.has(0) ? -1 : 0 : calls.findIndex((_, i) => i > 0 && !seats.has(i));
    if (id < 0) return null;
    const key = gm ? "gm" : identity ? "player-" + identity : "seat-" + id;
    if ([...seats.values()].some((v) => v.key === key)) return null;
    const player = Object.assign(soldier(id, all), profiles.get(key) || { health: 4 - Math.max(0, Math.min(4, Number(actor?.damage) || 0)), stress: Math.max(0, Math.min(6, Number(actor?.stress) || 0)) });
    if (actor) calls[id] = String(actor.name || "Operator").replace(/[^\p{L}\p{N} .’'-]/gu, "").slice(0, 20) || "Operator";
    if (!player.health) player.prone = true;
    player.ammo = player.loaded[player.slot];
    const s = { key, p: player, send, gm, credit: 36, last: performance.now(), shot: -500 };
    seats.set(id, s);
    broadcast();
    return {
      leave() {
        care.release(s.p);
        persist();
        if (!seats.delete(id)) return;
        if (turn === id) next();
        broadcast();
      },
      receive(m) {
        if (!m || seats.get(id) !== s) return;
        if (m.cmd === "say") {
          if (typeof m.text !== "string" || m.text.length > 200) return;
          const text = m.text.replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").trim();
          if (text) for (const peer of seats.values()) peer.send({ chat: { id, text } });
          return;
        }
        if (m.epoch !== epoch) return;
        const p = s.p, now = performance.now();
        if (m.cmd === "reset" && gm) {
          hostile = live = false;
          if (seats.get(4)?.dummy) seats.delete(4);
          for (const [i, v] of seats) {
            v.p = soldier(i, all);
            v.shot = -500;
            v.credit = 36;
            v.last = now;
          }
          grid = { off: 0, broken: 0, locked: true, forced: false };
          switchGrid(grid);
          integrity = fragile.map((f) => f.max);
          terrainState(integrity);
          marks = [];
          profiles.clear();
          loot = worldLoot();
          doors = 0;
          applyDoors(doors);
          fields = [];
          resetID++;
          bots = targets();
          turn = -1;
          round = 0;
          epoch++;
          broadcast();
          return;
        }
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
        if (gm && m.cmd === "drill") {
          const old = seats.get(4);
          if (old && !old.dummy) {
            note(p, "Wren seat occupied");
            broadcast();
            return;
          }
          if (old) care.release(old.p);
          const t = soldier(4);
          const d = Math.min(32, Math.max(0, ray(p.x, p.y, p.a, 40) - 10));
          t.x = p.x + d * Math.cos(p.a);
          t.y = p.y + d * Math.sin(p.a);
          care.hit(t, 4, true);
          seats.set(4, { dummy: true, p: t, send: () => {
          } });
          p.bag.med = Math.max(p.bag.med || 0, 4);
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
          if (turn < 0) {
            round = 0;
            next();
            for (const f of fields) f.until = round + 2 * (f.expires - now) / (f.slot === 3 ? 22e3 : 14e3);
          } else {
            for (const f of fields) f.expires = now + (f.until - round) * (f.slot === 3 ? 11e3 : 7e3);
            turn = -1;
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
          if (!p.power) return;
          if (m.cmd === "lamp") p.light = !p.light;
          else p.nv = !p.nv;
          broadcast();
          return;
        }
        if (turn !== -1 && turn !== id) return;
        if (m.cmd === "input" && Array.isArray(m.steps) && m.steps.length <= 36) {
          s.credit = Math.min(48, s.credit + (now - s.last) * 0.12);
          s.last = now;
          for (const u of m.steps) {
            if (!Array.isArray(u) || ![-1, 0, 1].includes(u[0]) || ![-1, 0, 1].includes(u[1]) || ![42, 88, 148].includes(u[2]) || u[3] !== p.ack + 1) break;
            p.ack++;
            if (s.credit >= 1) {
              const moved = move(p, u, turn);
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
        if (m.cmd === "drag" && p.drag) {
          p.drag = null;
          broadcast();
          return;
        }
        if (p.drag) return;
        if (p.carrying < 0 && m.cmd === "drag") {
          const t = bots.find((t2) => t2.id === m.slot && (!t2.hp || t2.ko));
          if (t && !p.prone && within(p, t, 36) && sees(p, t, [], fields) && ![...seats.values()].some((v) => v.p.drag?.id === t.id)) {
            p.drag = { id: t.id, x: t.x, y: t.y, a: t.a ?? 1.1 };
            p.search = -1;
          } else note(p, p.prone ? "Stand first [Z]" : "Move closer or check grip");
          broadcast();
          return;
        }
        if (p.carrying < 0 && ["strike", "takedown"].includes(m.cmd)) {
          const t = bots.find((t2) => t2.id === m.slot && t2.hp && !t2.ko);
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
          p.action = { name: m.cmd, angle: Math.atan2(t.y - p.y, t.x - p.x), target: t.id, progress: 0, start: now, duration: m.cmd === "strike" ? 490 : 790 };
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
        if (["aid", "stabilize", "carry"].includes(m.cmd)) {
          care.act(s, seats.get(m.slot)?.p, m.cmd, turn, now, (t) => sees(p, t, [], fields));
          broadcast();
          return;
        }
        if (m.cmd === "repair" && turn < 0 && p.plate && p.vest === 1 && p.bag.parts) {
          if (!--p.bag.parts) delete p.bag.parts;
          p.vest = 2;
          note(p, "Plate patched");
          broadcast();
          return;
        }
        if (m.cmd === "wear" && (m.item === "helmet" || m.item === "vest" || m.item === "flak")) {
          const key2 = m.item;
          const slot = key2 === "flak" ? "vest" : key2;
          if (p[slot] >= gear[key2].level || !p.bag[key2] || turn >= 0 && !p.slow) return;
          p[slot] = gear[key2].level;
          if (slot === "vest") p.plate = key2 === "vest";
          if (!--p.bag[key2]) delete p.bag[key2];
          if (turn >= 0) p.slow = false;
          note(p, gear[key2].name + " fitted");
          broadcast();
          return;
        }
        if (m.cmd === "use") {
          const k = m.item;
          if (!["food", "cell"].includes(k) || !(p.bag[k] > 0)) return;
          const stat = k === "food" ? "energy" : "power";
          const cap = 100;
          if (p[stat] >= cap) return;
          p[stat] = Math.min(cap, p[stat] + 50);
          if (!--p.bag[k]) delete p.bag[k];
          broadcast();
          return;
        }
        if (["search", "take", "store"].includes(m.cmd)) {
          loot.transfer(p, m, fields, (t) => sees(p, t, [...seats.values()].map((v) => v.p), fields));
          broadcast();
          return;
        }
        if (m.cmd === "switch") {
          const i = panelNear(p);
          if (i < 0 || m.slot !== i || m.expected !== grid.off || p.carrying >= 0) return;
          grid.off ^= panels[i].bit;
          switchGrid(grid);
          broadcast();
          return;
        }
        if (m.cmd === "door" || m.cmd === "force") {
          if (nearbyGate(p) === 1 && grid.locked) {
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
            doors = nextMask;
            applyDoors(doors);
            broadcast();
          }
          return;
        }
        if (m.cmd === "equip" && Number.isInteger(m.slot) && kit[m.slot] && p.owned[m.slot]) {
          p.slot = m.slot;
          p.ammo = p.loaded[p.slot];
          broadcast();
          return;
        }
        if (m.cmd === "prone") {
          p.prone = !p.prone;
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
          p.action = { ...route, name: "vault", progress: 0, start: now, duration: 680 };
          broadcast();
          return;
        }
        if (turn >= 0 && !p.slow) return;
        const gun = kit[p.slot];
        if (m.cmd === "reload" && p.ammo < gun.cap && p.reserve[p.slot] > 0) {
          const amount = Math.min(gun.cap - p.ammo, p.reserve[p.slot]);
          const duration = p.slot === 10 ? 1550 : shotgunSlot(p.slot) ? 780 + amount * 390 : [1, 5, 6].includes(p.slot) ? p.ammo ? 1080 : 1350 : p.ammo ? 1470 : 1930;
          p.action = { name: "reload", progress: 0, start: now, duration, amount, empty: !p.ammo };
          if (turn >= 0) p.slow = false;
          broadcast();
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
        p.loaded[p.slot] = --p.ammo;
        if (turn >= 0) p.slow = false;
        let len = ray(p.x, p.y, p.a, gun.range, !p.prone), target = null;
        const cos = Math.cos(p.a), sin = Math.sin(p.a);
        for (const t of [...bots, ...[...seats.values()].map((v) => v.p)]) {
          if (t.id === id || t.hp === 0 || t.ko || t.dead) continue;
          const x = t.x - p.x, y = t.y - p.y, d = x * cos + y * sin;
          if (d > 0 && d < len && Math.abs(x * sin - y * cos) < (shotgunSlot(p.slot) ? 11 + d * (p.slot === 10 ? 0.125 : 0.067) : 11) && (!t.prone || ray(p.x, p.y, p.a) >= d)) {
            target = t;
            len = d;
          }
        }
        const dice = [1 + Math.floor(Math.random() * 10), 1 + Math.floor(Math.random() * 8)];
        const lamp = lampAim(p, p.a, m.distance, len, grid.broken);
        let label = "CLEAR";
        if (lamp >= 0) {
          const [x, y] = lamps[lamp];
          len = Math.hypot(x - p.x, y - p.y);
          target = null;
          grid.broken |= 1 << lamp;
          switchGrid(grid);
          mark({ x, y }, p.a, "glass", 2);
          label = "LIGHT OUT";
        } else if (!target) label = damageProp(p, len, gun);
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
        } else if (target && live && !target.dead) {
          const hits = dice.reduce((n, r) => n + Math.floor(r / 6) + Number(r === 10), 0);
          if (hits) label = "ALLY \xB7 " + strike(target, p.slot, hits, p);
          else label = "MISS";
        } else if (target) label = "ALLY BLOCKED";
        events.push({ serial: ++serial, id, slot: p.slot, x: p.x, y: p.y, a: p.a, len, dice, label });
        broadcast();
      }
    };
  }
  return { join, broadcast };
}
export {
  allowance,
  calls,
  move,
  room
};

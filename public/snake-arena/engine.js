/* Snake Arena engine: shared by the Node server (require) and the browser (window.SnakeEngine, solo bots). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SnakeEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var ARENA_R = 3200;      // huge jungle island (world units)
  var FOOD_COUNT = 3200;   // fruit kept alive on the whole island
  var FOOD_MAX = 6000;     // hard cap (scattered mass included)
  var SEG = 10;            // px between trail points
  var HEAD_R = 13;         // collision radius
  var FOOD_R = 16;         // pickup radius
  var TURN = 4.8;          // rad/s max angular velocity (curvature bound)
  var TURN_ACC = 30;       // rad/s^2 angular acceleration (eased, circular-arc steering)
  var STEER_K = 6.0;       // proportional steering gain
  var BASE_SPEED = 168;
  var BOOST_SPEED = 285;
  var MIN_SCORE = 12;
  var GRID = 128;          // spatial hash cell for food lookups

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function makeFood(world, x, y, v) {
    if (x === undefined) {
      var a = Math.random() * Math.PI * 2;
      var d = Math.sqrt(Math.random()) * (ARENA_R - 30);
      x = Math.cos(a) * d; y = Math.sin(a) * d;
    }
    if (x * x + y * y > (ARENA_R - 12) * (ARENA_R - 12)) {
      var k = (ARENA_R - 20) / Math.sqrt(x * x + y * y || 1);
      x *= k; y *= k;
    }
    world.foodSeq += 1;
    return { id: world.foodSeq, x: x, y: y, v: v || (Math.random() < 0.18 ? 3 : 1) };
  }

  function createWorld() {
    var w = { r: ARENA_R, snakes: [], food: [], foodSeq: 0, time: 0, maxSnakes: 16 };
    for (var i = 0; i < FOOD_COUNT; i++) w.food.push(makeFood(w));
    return w;
  }

  function snakePxLen(score) { return Math.min(2800, 140 + score * 6.5); }

  function addSnake(world, id, name, skin) {
    if (world.snakes.length >= world.maxSnakes) return null;
    var a = Math.random() * Math.PI * 2;
    var d = Math.sqrt(Math.random()) * (world.r * 0.8);
    var s = {
      id: id,
      name: String(name || 'guest').slice(0, 14),
      skin: ((Number(skin) || 0) % 20 + 20) % 20,
      x: Math.cos(a) * d,
      y: Math.sin(a) * d,
      angle: Math.random() * Math.PI * 2,
      target: 0,
      boost: false,
      om: 0,
      score: MIN_SCORE,
      alive: true,
      respawnAt: 0,
      pts: [],
      kills: 0
    };
    s.target = s.angle;
    var n = Math.max(8, Math.ceil(snakePxLen(s.score) / SEG));
    for (var i = 0; i < n; i++) s.pts.push({ x: s.x - Math.cos(s.angle) * i * SEG, y: s.y - Math.sin(s.angle) * i * SEG });
    world.snakes.push(s);
    return s;
  }

  function trimTrail(s) {
    var maxPts = Math.max(10, Math.ceil(snakePxLen(s.score) / SEG));
    if (s.pts.length > maxPts) s.pts.length = maxPts;
  }

  /** Scatter a dead snake's whole mass along its body as edible chunks (slither-style). */
  function dropMass(world, s) {
    var pts = s.pts;
    var total = Math.max(2, s.score);
    var n = Math.min(48, Math.max(6, Math.round(total / 8)));
    var per = total / n;
    for (var i = 0; i < n; i++) {
      if (world.food.length >= FOOD_MAX) break;
      var p = pts[Math.min(pts.length - 1, Math.floor(i * pts.length / n))] || s;
      var ang = Math.random() * Math.PI * 2;
      var dist = 8 + Math.random() * 34;
      var cx = p.x + Math.cos(ang) * dist, cy = p.y + Math.sin(ang) * dist;
      if (cx * cx + cy * cy > (world.r - 20) * (world.r - 20)) { cx = p.x; cy = p.y; }
      world.food.push({ id: ++world.foodSeq, x: cx, y: cy, v: Math.max(1, Math.round(per * 10) / 10) });
    }
  }

  function killSnake(world, s, killer) {
    if (!s.alive) return;
    s.alive = false;
    s.respawnAt = world.time + 2.5;
    dropMass(world, s);
    if (killer && killer.id !== s.id) killer.kills += 1;
  }

  var GRID_OFF = 4096;
  function cellKey(gx, gy) { return ((gx + GRID_OFF) * 8192) + (gy + GRID_OFF); }
  /** Food spatial hash, rebuilt into reusable arrays each tick (numeric keys, no per-tick Map churn). */
  function buildFoodGrid(world) {
    var g = world._grid;
    if (!g) { g = world._grid = new Map(); }
    var it = g.values();
    for (var v = it.next(); !v.done; v = it.next()) v.value.length = 0;
    var food = world.food;
    for (var i = 0; i < food.length; i++) {
      var f = food[i];
      var k = cellKey(Math.floor(f.x / GRID), Math.floor(f.y / GRID));
      var arr = g.get(k);
      if (arr) arr.push(i); else g.set(k, [i]);
    }
    return g;
  }

  /** Advance the simulation by dt seconds (already capped by caller). */
  function step(world, dt) {
    world.time += dt;
    var i, j, s;
    var grid = buildFoodGrid(world);
    var eaten = null;
    for (i = 0; i < world.snakes.length; i++) {
      s = world.snakes[i];
      if (!s.alive) continue;
      // speed & boost
      var boosting = s.boost && s.score > MIN_SCORE;
      var speed = boosting ? BOOST_SPEED : BASE_SPEED;
      if (boosting) {
        s.score -= 7 * dt;
        if (s.score < MIN_SCORE) s.score = MIN_SCORE;
        if (Math.random() < dt * 9 && world.food.length < FOOD_MAX) {
          var bx = s.x - Math.cos(s.angle) * 18 + rnd(-5, 5), by = s.y - Math.sin(s.angle) * 18 + rnd(-5, 5);
          if (bx * bx + by * by < (world.r - 20) * (world.r - 20)) world.food.push({ id: ++world.foodSeq, x: bx, y: by, v: 1 });
        }
      }
      // --- circular-arc steering (mathematical) ---
      // heading error to target, wrapped to [-pi, pi]
      var da = s.target - s.angle;
      da = da - Math.PI * 2 * Math.round(da / (Math.PI * 2));
      // angular velocity bound: tighter turn radius at base speed, a bit wider while boosting
      var maxOm = TURN * Math.pow(BASE_SPEED / speed, 0.45);
      var desiredOm = Math.max(-maxOm, Math.min(maxOm, da * STEER_K));
      // ease angular velocity (angular acceleration limit) -> smooth arcs, no snapping
      var dOm = desiredOm - s.om;
      var maxDOm = TURN_ACC * dt;
      s.om += Math.max(-maxDOm, Math.min(maxDOm, dOm));
      if (Math.abs(da) < 0.015) s.om *= 0.82; // settle when aligned
      var a0 = s.angle;
      var a1 = a0 + s.om * dt;
      // exact integration of the arc: x' = x + (v/w)(sin a1 - sin a0), y' = y - (v/w)(cos a1 - cos a0)
      if (Math.abs(s.om) > 1e-5) {
        var radius = speed / s.om;
        s.x += radius * (Math.sin(a1) - Math.sin(a0));
        s.y -= radius * (Math.cos(a1) - Math.cos(a0));
      } else {
        s.x += Math.cos(a0) * speed * dt;
        s.y += Math.sin(a0) * speed * dt;
      }
      s.angle = a1 - Math.PI * 2 * Math.round(a1 / (Math.PI * 2));
      // trail
      var head = s.pts[0];
      if (!head || Math.hypot(s.x - head.x, s.y - head.y) >= SEG) s.pts.unshift({ x: s.x, y: s.y });
      else { head.x = s.x; head.y = s.y; }
      trimTrail(s);
      // border
      if (Math.hypot(s.x, s.y) > world.r - HEAD_R) { killSnake(world, s, null); continue; }
      // food (spatial hash: only the 3x3 cells around the head)
      var cx = Math.floor(s.x / GRID), cy = Math.floor(s.y / GRID);
      for (var gy = cy - 1; gy <= cy + 1; gy++) {
        for (var gx = cx - 1; gx <= cx + 1; gx++) {
          var cell = grid.get(cellKey(gx, gy));
          if (!cell) continue;
          for (var ci = 0; ci < cell.length; ci++) {
            var fi = cell[ci];
            var f = world.food[fi];
            if (!f || f._eaten) continue;
            var fx = f.x - s.x, fy = f.y - s.y;
            if (fx * fx + fy * fy < FOOD_R * FOOD_R) {
              s.score += f.v;
              f._eaten = 1;
              if (!eaten) eaten = [];
              eaten.push(fi);
            }
          }
        }
      }
    }
    if (eaten) {
      var out = [];
      for (i = 0; i < world.food.length; i++) if (!world.food[i]._eaten) out.push(world.food[i]);
      world.food = out;
      while (world.food.length < FOOD_COUNT) world.food.push(makeFood(world));
    }
    // snake collisions (point-to-segment distance against other bodies)
    for (i = 0; i < world.snakes.length; i++) {
      s = world.snakes[i];
      if (!s.alive) continue;
      for (j = 0; j < world.snakes.length; j++) {
        if (i === j) continue;
        var o = world.snakes[j];
        if (!o.alive || o.score < 14) continue;
        var skip = Math.floor(4 * (o.score / 40) / 1);
        for (var k = Math.max(6, skip); k < o.pts.length; k += 1) {
          var p = o.pts[k];
          var q = o.pts[k - 1] || p;
          if (Math.abs(p.x - s.x) > HEAD_R + SEG + 4 || Math.abs(p.y - s.y) > HEAD_R + SEG + 4) continue;
          // distance from head to segment q->p (closest point on the body)
          var vx = p.x - q.x, vy = p.y - q.y;
          var l2 = vx * vx + vy * vy;
          var t = l2 > 0 ? Math.max(0, Math.min(1, ((s.x - q.x) * vx + (s.y - q.y) * vy) / l2)) : 0;
          var dx = s.x - (q.x + vx * t), dy = s.y - (q.y + vy * t);
          if (dx * dx + dy * dy < HEAD_R * HEAD_R) { killSnake(world, s, o); break; }
        }
        if (!s.alive) break;
      }
    }
    // respawn (bots in solo mode)
    for (i = 0; i < world.snakes.length; i++) {
      s = world.snakes[i];
      if (!s.alive && s.respawnAt > 0 && world.time >= s.respawnAt && s.bot) respawn(world, s);
    }
  }

  function respawn(world, s) {
    var a = Math.random() * Math.PI * 2;
    var d = Math.sqrt(Math.random()) * (world.r * 0.8);
    s.x = Math.cos(a) * d; s.y = Math.sin(a) * d;
    s.angle = Math.random() * Math.PI * 2; s.target = s.angle;
    s.score = MIN_SCORE; s.alive = true; s.boost = false; s.respawnAt = 0; s.om = 0;
    s.pts = [];
    var n = Math.max(8, Math.ceil(snakePxLen(s.score) / SEG));
    for (var i = 0; i < n; i++) s.pts.push({ x: s.x - Math.cos(s.angle) * i * SEG, y: s.y - Math.sin(s.angle) * i * SEG });
  }

  /** Simple bot brain for solo practice (only looks at nearby fruit so it scales on the big map). */
  function botThink(world, s) {
    var best = null, bestD = Infinity;
    for (var i = 0; i < world.food.length; i++) {
      var f = world.food[i];
      var dx = f.x - s.x, dy = f.y - s.y;
      var d2 = dx * dx + dy * dy;
      if (d2 > 620 * 620) continue;
      var d = Math.sqrt(d2) / (1 + (f.v - 1) * 0.35);
      if (d < bestD) { bestD = d; best = f; }
    }
    var tx = best ? best.x : s.x + Math.cos(s.angle) * 300, ty = best ? best.y : s.y + Math.sin(s.angle) * 300;
    // stay inside the arena: steer to the centre when near the rim
    var r = Math.hypot(s.x, s.y);
    if (r > world.r - 280) { tx = 0; ty = 0; }
    else if (r > world.r - 600 && best) { tx = s.x * 0.4 + best.x * 0.6; ty = s.y * 0.4 + best.y * 0.6; }
    var want = Math.atan2(ty - s.y, tx - s.x);
    var da = want - s.angle;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    s.target = s.angle + da;
    // avoid nearest danger: crude lookahead
    var ax = s.x + Math.cos(s.angle) * 70, ay = s.y + Math.sin(s.angle) * 70;
    for (var j = 0; j < world.snakes.length; j++) {
      var o = world.snakes[j];
      if (o === s || !o.alive) continue;
      if (Math.abs(o.x - s.x) > 600 || Math.abs(o.y - s.y) > 600) continue;
      for (var k = 0; k < o.pts.length; k += 3) {
        var pt = o.pts[k];
        if (Math.hypot(pt.x - ax, pt.y - ay) < 44) {
          s.target = s.angle + (k % 2 ? 1.9 : -1.9);
          return;
        }
      }
    }
  }

  return {
    ARENA_R: ARENA_R, FOOD_COUNT: FOOD_COUNT, SEG: SEG, HEAD_R: HEAD_R, FOOD_R: FOOD_R, COLORS: [],
    MIN_SCORE: MIN_SCORE, TURN: TURN, BASE_SPEED: BASE_SPEED, BOOST_SPEED: BOOST_SPEED, SKIN_COUNT: 20,
    createWorld: createWorld, addSnake: addSnake, step: step, respawn: respawn, botThink: botThink, makeFood: makeFood,
    snakePxLen: snakePxLen, dropMass: dropMass
  };
});

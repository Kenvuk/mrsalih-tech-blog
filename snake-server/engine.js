/* Snake Arena engine: shared by the Node server (require) and the browser (window.SnakeEngine, solo bots). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SnakeEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var ARENA_R = 780;
  var FOOD_COUNT = 300;
  var SEG = 8;             // px between trail points
  var HEAD_R = 13;         // collision radius
  var FOOD_R = 17;
  var TURN = 4.6;          // rad/s max turn
  var BASE_SPEED = 168;
  var BOOST_SPEED = 285;
  var MIN_SCORE = 12;
  var COLORS = ['cobalt', 'vermilion', 'plum', 'olive', 'teal'];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function makeFood(world, x, y, v) {
    if (x === undefined) {
      var a = Math.random() * Math.PI * 2;
      var d = Math.sqrt(Math.random()) * (ARENA_R - 24);
      x = Math.cos(a) * d; y = Math.sin(a) * d;
    }
    world.foodSeq += 1;
    return { id: world.foodSeq, x: x, y: y, v: v || (Math.random() < 0.14 ? 2 : 1) };
  }

  function createWorld() {
    var w = { r: ARENA_R, snakes: [], food: [], foodSeq: 0, time: 0, maxSnakes: 16 };
    for (var i = 0; i < FOOD_COUNT; i++) w.food.push(makeFood(w));
    return w;
  }

  function addSnake(world, id, name, color) {
    if (world.snakes.length >= world.maxSnakes) return null;
    var a = Math.random() * Math.PI * 2;
    var d = Math.sqrt(Math.random()) * (world.r * 0.55);
    var s = {
      id: id,
      name: String(name || 'guest').slice(0, 14),
      color: color || COLORS[Math.floor(Math.random() * COLORS.length)],
      x: Math.cos(a) * d,
      y: Math.sin(a) * d,
      angle: Math.random() * Math.PI * 2,
      target: 0,
      boost: false,
      score: MIN_SCORE,
      alive: true,
      respawnAt: 0,
      pts: [],
      kills: 0
    };
    s.target = s.angle;
    for (var i = 0; i < 40; i++) s.pts.push({ x: s.x - Math.cos(s.angle) * i * SEG, y: s.y - Math.sin(s.angle) * i * SEG });
    world.snakes.push(s);
    return s;
  }

  function snakePxLen(score) { return Math.min(1400, 90 + score * 7); }

  function trimTrail(s) {
    var maxPts = Math.max(10, Math.ceil(snakePxLen(s.score) / SEG));
    if (s.pts.length > maxPts) s.pts.length = maxPts;
  }

  function dropFoodAlong(world, s) {
    var pts = s.pts;
    for (var i = 4; i < pts.length; i += 5) {
      if (world.food.length > 900) break;
      world.food.push(makeFood(world, pts[i].x + rnd(-4, 4), pts[i].y + rnd(-4, 4), 1));
    }
  }

  function killSnake(world, s, killer) {
    if (!s.alive) return;
    s.alive = false;
    s.respawnAt = world.time + 2.5;
    dropFoodAlong(world, s);
    if (killer && killer.id !== s.id) killer.kills += 1;
  }

  /** Advance the simulation by dt seconds (already capped by caller). */
  function step(world, dt) {
    world.time += dt;
    var i, j, s;
    for (i = 0; i < world.snakes.length; i++) {
      s = world.snakes[i];
      if (!s.alive) continue;
      // steer
      var da = s.target - s.angle;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      var maxTurn = TURN * dt;
      s.angle += Math.max(-maxTurn, Math.min(maxTurn, da));
      // speed & boost
      var boosting = s.boost && s.score > MIN_SCORE;
      var speed = boosting ? BOOST_SPEED : BASE_SPEED;
      if (boosting) {
        s.score -= 7 * dt;
        if (s.score < MIN_SCORE) s.score = MIN_SCORE;
        if (Math.random() < dt * 9 && world.food.length < 1200) world.food.push(makeFood(world, s.x - Math.cos(s.angle) * 16 + rnd(-5, 5), s.y - Math.sin(s.angle) * 16 + rnd(-5, 5), 1));
      }
      s.x += Math.cos(s.angle) * speed * dt;
      s.y += Math.sin(s.angle) * speed * dt;
      // trail
      var head = s.pts[0];
      if (!head || Math.hypot(s.x - head.x, s.y - head.y) >= SEG) s.pts.unshift({ x: s.x, y: s.y });
      else { head.x = s.x; head.y = s.y; }
      trimTrail(s);
      // border
      if (Math.hypot(s.x, s.y) > world.r - HEAD_R) { killSnake(world, s, null); continue; }
      // food
      for (j = world.food.length - 1; j >= 0; j--) {
        var f = world.food[j];
        if (Math.hypot(f.x - s.x, f.y - s.y) < FOOD_R) {
          s.score += f.v;
          world.food.splice(j, 1);
          if (world.food.length < FOOD_COUNT) world.food.push(makeFood(world));
        }
      }
    }
    // snake collisions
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
          if (Math.abs(p.x - s.x) > HEAD_R + 4 || Math.abs(p.y - s.y) > HEAD_R + 4) continue;
          if (Math.hypot(p.x - s.x, p.y - s.y) < HEAD_R) { killSnake(world, s, o); break; }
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
    var d = Math.sqrt(Math.random()) * (world.r * 0.5);
    s.x = Math.cos(a) * d; s.y = Math.sin(a) * d;
    s.angle = Math.random() * Math.PI * 2; s.target = s.angle;
    s.score = MIN_SCORE; s.alive = true; s.boost = false; s.respawnAt = 0;
    s.pts = [];
    for (var i = 0; i < 40; i++) s.pts.push({ x: s.x - Math.cos(s.angle) * i * SEG, y: s.y - Math.sin(s.angle) * i * SEG });
  }

  /** Simple bot brain for solo practice. */
  function botThink(world, s) {
    var best = null, bestD = Infinity;
    for (var i = 0; i < world.food.length; i++) {
      var f = world.food[i];
      var d = Math.hypot(f.x - s.x, f.y - s.y) / (f.v || 1);
      if (d < bestD) { bestD = d; best = f; }
    }
    var tx = best ? best.x : 0, ty = best ? best.y : 0;
    // stay inside the arena
    var r = Math.hypot(s.x, s.y);
    if (r > world.r - 90) { tx = -s.x; ty = -s.y; }
    var want = Math.atan2(ty - s.y, tx - s.x);
    var da = want - s.angle;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    s.target = s.angle + da;
    // avoid nearest danger: crude lookahead
    var ax = s.x + Math.cos(s.angle) * 60, ay = s.y + Math.sin(s.angle) * 60;
    for (var j = 0; j < world.snakes.length; j++) {
      var o = world.snakes[j];
      if (o === s || !o.alive) continue;
      for (var k = 0; k < o.pts.length; k += 3) {
        if (Math.hypot(o.pts[k].x - ax, o.pts[k].y - ay) < 34) {
          s.target = s.angle + (k % 2 ? 1.9 : -1.9);
          return;
        }
      }
    }
  }

  return {
    ARENA_R: ARENA_R, SEG: SEG, HEAD_R: HEAD_R, FOOD_R: FOOD_R, COLORS: COLORS, MIN_SCORE: MIN_SCORE,
    createWorld: createWorld, addSnake: addSnake, step: step, respawn: respawn, botThink: botThink, makeFood: makeFood
  };
});

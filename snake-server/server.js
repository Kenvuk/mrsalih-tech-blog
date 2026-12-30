/* Snake Arena server — plain Node, no dependencies. WebSocket on /ws, health on /health.
 * Run:  node server.js   (listens on 127.0.0.1:8100; env PORT / HOST to override)
 */
const http = require('http');
const crypto = require('crypto');
const Engine = require('./engine.js');

const PORT = Number(process.env.PORT || 8100);
const HOST = process.env.HOST || '127.0.0.1';
const TICK = 1 / 60;
const SEND_EVERY = 2;
const MAX_BUFFER = 8192;
const MAX_PLAYERS = 16;

const world = Engine.createWorld();
const clients = new Map(); // snakeId -> conn
let nextId = 1;

function wsFrame(str) {
  const payload = Buffer.from(str, 'utf8');
  const len = payload.length;
  let head;
  if (len < 126) head = Buffer.from([0x81, len]);
  else if (len < 65536) { head = Buffer.alloc(4); head[0] = 0x81; head[1] = 126; head.writeUInt16BE(len, 2); }
  else { head = Buffer.alloc(10); head[0] = 0x81; head[1] = 127; head.writeBigUInt64BE(BigInt(len), 2); }
  return Buffer.concat([head, payload]);
}
function wsPong(data) {
  if (data.length > 125) return null;
  return Buffer.concat([Buffer.from([0x8a, data.length]), data]);
}

function cleanup(conn) {
  if (conn.closed) return;
  conn.closed = true;
  if (conn.snake) {
    const idx = world.snakes.indexOf(conn.snake);
    if (idx >= 0) world.snakes.splice(idx, 1);
    clients.delete(conn.snake.id);
    conn.snake = null;
  }
  try { conn.socket.destroy(); } catch (e) { /* ignore */ }
}

function parseFrames(conn) {
  const out = [];
  let buf = conn.buf;
  while (buf.length >= 2) {
    const b0 = buf[0], b1 = buf[1];
    const opcode = b0 & 0x0f;
    const masked = (b1 & 0x80) !== 0;
    let len = b1 & 0x7f;
    let off = 2;
    if (len === 126) { if (buf.length < 4) break; len = buf.readUInt16BE(2); off = 4; }
    else if (len === 127) { if (buf.length < 10) break; len = Number(buf.readBigUInt64BE(2)); off = 10; }
    const maskOff = off;
    if (masked) off += 4;
    if (buf.length < off + len) break;
    const data = Buffer.from(buf.subarray(off, off + len));
    if (masked) { const m = buf.subarray(maskOff, maskOff + 4); for (let i = 0; i < data.length; i++) data[i] ^= m[i % 4]; }
    out.push({ opcode, data });
    buf = buf.subarray(off + len);
  }
  conn.buf = buf;
  return out;
}

function onMessage(conn, msg) {
  if (msg.t === 'ping') { safeSend(conn, { t: 'pong', c: msg.c }); return; }
  if (msg.t === 'join') {
    if (!conn.snake) {
      if (clients.size >= MAX_PLAYERS) { safeSend(conn, { t: 'full' }); return; }
      const id = nextId++;
      const name = String(msg.name || 'guest').replace(/[<>&"']/g, '').trim().slice(0, 14) || 'guest';
      const sk = Number.isFinite(Number(msg.skin)) ? Math.floor(Number(msg.skin)) : 0;
      const s = Engine.addSnake(world, id, name, sk);
      if (!s) { safeSend(conn, { t: 'full' }); return; }
      conn.snake = s;
      clients.set(id, conn);
      safeSend(conn, { t: 'welcome', id, r: world.r, seg: Engine.SEG });
    } else if (!conn.snake.alive) {
      Engine.respawn(world, conn.snake);
    }
    return;
  }
  if (msg.t === 'skin' && conn.snake) {
    conn.snake.skin = ((Math.floor(Number(msg.sk)) || 0) % 20 + 20) % 20;
    return;
  }
  if (msg.t === 'i' && conn.snake) {
    const a = Number(msg.a);
    if (Number.isFinite(a)) conn.snake.target = a;
    conn.snake.boost = !!msg.b;
    const v = Number(msg.v);
    if (Number.isFinite(v)) conn.viewR = Math.max(260, Math.min(900, v));
    return;
  }
}

function safeSend(conn, obj) {
  if (conn.closed) return;
  try { conn.socket.write(wsFrame(JSON.stringify(obj))); } catch (e) { /* ignore */ }
}

function handleUpgrade(req, socket) {
  const key = req.headers['sec-websocket-key'];
  if (!key || !/^\/ws(\?.*)?$/.test(req.url || '')) { socket.destroy(); return; }
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  socket.setNoDelay(true);
  socket.setTimeout(0);
  const conn = { socket, snake: null, viewR: 500, buf: Buffer.alloc(0), msgs: 0, msgWindow: Date.now(), closed: false };
  socket.on('data', (chunk) => {
    if (conn.closed) return;
    conn.buf = Buffer.concat([conn.buf, chunk]);
    if (conn.buf.length > MAX_BUFFER) { cleanup(conn); return; }
    const frames = parseFrames(conn);
    for (const f of frames) {
      if (f.opcode === 8) { try { socket.end(); } catch (e) {} cleanup(conn); return; }
      if (f.opcode === 9) { const p = wsPong(f.data); if (p) socket.write(p); continue; }
      if (f.opcode !== 1) continue;
      const now = Date.now();
      if (now - conn.msgWindow > 1000) { conn.msgWindow = now; conn.msgs = 0; }
      if (++conn.msgs > 75) continue;
      let msg;
      try { msg = JSON.parse(f.data.toString('utf8')); } catch (e) { continue; }
      if (msg && typeof msg === 'object') onMessage(conn, msg);
    }
  });
  socket.on('close', () => cleanup(conn));
  socket.on('error', () => cleanup(conn));
  socket.on('end', () => cleanup(conn));
}

function snakeState(s, cx, cy, R) {
  const base = { i: s.id, n: s.name, sk: s.skin, sc: Math.round(s.score), a: s.alive ? 1 : 0, kl: s.kills, x: Math.round(s.x), y: Math.round(s.y), ang: Math.round(s.angle *100) / 100, om: Math.round(s.om * 1000) / 1000 };
  if (!s.alive) { base.p = []; return base; }
  const p = [];
  // skip the whole trail only when the snake body is far outside this client's window
  if (Math.abs(s.x - cx) < R + 300 && Math.abs(s.y - cy) < R + 300) {
    const pts = s.pts;
    const step = pts.length > 110 ? Math.ceil(pts.length / 110) : 1;
    for (let k = 0; k < pts.length; k += step) {
      const q = pts[k];
      if (Math.abs(q.x - cx) < R && Math.abs(q.y - cy) < R) p.push(Math.round(q.x), Math.round(q.y));
    }
  }
  base.p = p;
  return base;
}

function broadcast() {
  if (!clients.size) return;
  const now = Date.now();
  for (const [, conn] of clients) {
    if (conn.closed) continue;
    const me = conn.snake;
    // viewers without a snake (joined but not spawned yet) get a window around the arena centre
    const cx = me ? me.x : 0, cy = me ? me.y : 0;
    const R = (conn.viewR || 500) + 260;
    const R2 = R * R;
    const st = new Array(world.snakes.length);
    for (let i = 0; i < world.snakes.length; i++) st[i] = snakeState(world.snakes[i], cx, cy, R);
    const fd = [];
    const food = world.food;
    for (let i = 0; i < food.length; i++) {
      const f = food[i];
      const dx = f.x - cx, dy = f.y - cy;
      if (dx * dx + dy * dy < R2) fd.push([Math.round(f.x), Math.round(f.y), Math.round(f.v * 10) / 10]);
    }
    const payload = wsFrame(JSON.stringify({ t: 's', ts: now, st, fd, k: world.snakes.length }));
    try { conn.socket.write(payload); } catch (e) { /* ignore */ }
  }
}

let last = Date.now();
let acc = 0;
let ticks = 0;
setInterval(() => {
  const now = Date.now();
  let dt = (now - last) / 1000; last = now;
  if (dt > 0.25) dt = 0.25;
  acc += dt;
  while (acc >= TICK) { Engine.step(world, TICK); acc -= TICK; ticks++; }
  if (ticks % SEND_EVERY === 0) broadcast();
  for (const [, conn] of clients) { if (conn.closed || conn.socket.destroyed || !conn.socket.writable) cleanup(conn); }
}, 16);

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    res.end(JSON.stringify({ ok: true, players: clients.size, snakes: world.snakes.length, food: world.food.length, uptime: Math.round(process.uptime()) }));
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('snake arena\n');
});
server.on('upgrade', (req, socket) => handleUpgrade(req, socket));
server.listen(PORT, HOST, () => console.log('snake-arena listening on http://' + HOST + ':' + PORT));

'use strict';

const crypto = require('crypto');
const http = require('http');
const path = require('path');
const express = require('express');
const { WebSocketServer } = require('ws');

const PORT = parseInt(process.env.PORT || '8080', 10);
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const app = express();
app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '10m',
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

const server = http.createServer(app);
const duelWss = new WebSocketServer({ noServer: true, maxPayload: 32 * 1024 });

server.on('upgrade', (req, socket, head) => {
  let pathname = '/';
  try {
    pathname = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`).pathname;
  } catch {
    socket.destroy();
    return;
  }
  if (pathname === '/ws/duel') {
    duelWss.handleUpgrade(req, socket, head, (ws) => {
      duelWss.emit('connection', ws, req);
    });
  } else {
    socket.destroy();
  }
});

// =========================================================================
// SKY STRIKER ACE BO3 DUEL — ROOM-CODE 1v1 MULTIPLAYER RELAY (/ws/duel)
// =========================================================================
const duelRooms = new Map();
const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const VALID_ACES = new Set(['kagari', 'shizuku', 'hayate', 'kaina', 'zero']);
const RECONNECT_GRACE_MS = 25000;
const DEAD_SOCKET_MS = 45000;

function makeSessionToken() {
  return crypto.randomBytes(10).toString('hex');
}

function sendMsg(ws, obj) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(obj));
  }
}

function sanitizeLineup(arr, fallback) {
  if (!Array.isArray(arr) || arr.length !== 3) return [...fallback];
  return arr.map((id, i) => (VALID_ACES.has(id) ? id : fallback[i]));
}

function generateRoomCode() {
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
    }
    if (!duelRooms.has(code)) return code;
  }
  return `D${String(Date.now()).slice(-4)}`;
}

function clearGraceTimer(room, role) {
  if (!room) return;
  if (role === 'host' && room.hostGraceTimer) {
    clearTimeout(room.hostGraceTimer);
    room.hostGraceTimer = null;
  }
  if (role === 'guest' && room.guestGraceTimer) {
    clearTimeout(room.guestGraceTimer);
    room.guestGraceTimer = null;
  }
}

function finalizeLeave(room, role, reasonMsg) {
  if (!room) return;
  clearGraceTimer(room, role);
  if (role === 'host') {
    if (room.guest && room.guest.readyState === 1) {
      room.guest.duelRoom = null;
      room.guest.duelRole = null;
      sendMsg(room.guest, { type: 'peer_left', role: 'host', message: reasonMsg || 'Host left the room.' });
    }
    clearGraceTimer(room, 'guest');
    duelRooms.delete(room.code);
  } else if (role === 'guest') {
    room.guest = null;
    room.guestToken = null;
    room.started = false;
    if (room.host && room.host.readyState === 1) {
      sendMsg(room.host, { type: 'peer_left', role: 'guest', message: reasonMsg || 'Friend disconnected.' });
    }
  }
}

function leaveDuelRoom(ws, immediate = true) {
  const room = ws.duelRoom;
  if (!room) return;
  const role = ws.duelRole;
  ws.duelRoom = null;
  ws.duelRole = null;

  if (role === 'host' && room.host !== ws) return;
  if (role === 'guest' && room.guest !== ws) return;

  if (role === 'host') room.host = null;
  if (role === 'guest') room.guest = null;

  if (immediate) {
    finalizeLeave(room, role, role === 'host' ? 'Host left the room.' : 'Friend left the room.');
    return;
  }

  const peer = role === 'host' ? room.guest : room.host;
  if (peer && peer.readyState === 1) {
    sendMsg(peer, {
      type: 'peer_reconnecting',
      role,
      graceMs: RECONNECT_GRACE_MS,
      message: 'Friend reconnecting…'
    });
  }

  clearGraceTimer(room, role);
  const timer = setTimeout(() => {
    if (!duelRooms.has(room.code)) return;
    if (role === 'host' && !room.host) {
      finalizeLeave(room, 'host', 'Host disconnected.');
    } else if (role === 'guest' && !room.guest) {
      finalizeLeave(room, 'guest', 'Friend disconnected.');
    }
  }, RECONNECT_GRACE_MS);

  if (role === 'host') room.hostGraceTimer = timer;
  else room.guestGraceTimer = timer;
}

duelWss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.lastSeenAt = Date.now();
  ws.duelRoom = null;
  ws.duelRole = null;

  ws.on('pong', () => {
    ws.isAlive = true;
    ws.lastSeenAt = Date.now();
  });

  ws.on('message', (raw) => {
    ws.isAlive = true;
    ws.lastSeenAt = Date.now();
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === 'ping') {
      sendMsg(ws, { type: 'pong', t: msg.t || Date.now() });
      return;
    }

    if (msg.type === 'create_room') {
      leaveDuelRoom(ws, true);
      const code = generateRoomCode();
      const hostLineup = sanitizeLineup(msg.lineup, ['kagari', 'hayate', 'zero']);
      const hostToken = makeSessionToken();
      const room = {
        code,
        host: ws,
        hostToken,
        hostGraceTimer: null,
        guest: null,
        guestToken: null,
        guestGraceTimer: null,
        hostLineup,
        guestLineup: ['shizuku', 'kaina', 'zero'],
        started: false,
        createdAt: Date.now()
      };
      duelRooms.set(code, room);
      ws.duelRoom = room;
      ws.duelRole = 'host';
      sendMsg(ws, { type: 'room_created', code, role: 'host', token: hostToken, hostLineup });
      return;
    }

    if (msg.type === 'join_room') {
      const code = String(msg.code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (!code || code.length < 4 || code.length > 6) {
        sendMsg(ws, { type: 'error', message: 'Enter a valid 4–6 character Room Code.' });
        return;
      }
      const room = duelRooms.get(code);
      if (!room || (!room.host && !room.hostGraceTimer)) {
        if (room) duelRooms.delete(code);
        sendMsg(ws, { type: 'error', message: `Room "${code}" not found. Check the code and try again.` });
        return;
      }
      if (room.host === ws) {
        sendMsg(ws, { type: 'error', message: 'You are already hosting this room.' });
        return;
      }
      if (room.guest && room.guest.readyState === 1) {
        sendMsg(ws, { type: 'error', message: `Room "${code}" is full (2/2 players).` });
        return;
      }
      leaveDuelRoom(ws, true);
      clearGraceTimer(room, 'guest');
      const guestToken = makeSessionToken();
      room.guest = ws;
      room.guestToken = guestToken;
      room.guestLineup = sanitizeLineup(msg.lineup, ['shizuku', 'kaina', 'zero']);
      ws.duelRoom = room;
      ws.duelRole = 'guest';
      sendMsg(ws, {
        type: 'room_joined',
        code: room.code,
        role: 'guest',
        token: guestToken,
        hostLineup: room.hostLineup,
        guestLineup: room.guestLineup
      });
      if (room.host && room.host.readyState === 1) {
        sendMsg(room.host, { type: 'peer_joined', code: room.code, guestLineup: room.guestLineup });
      }
      return;
    }

    if (msg.type === 'rejoin_room') {
      const code = String(msg.code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      const role = msg.role === 'host' ? 'host' : (msg.role === 'guest' ? 'guest' : null);
      const token = String(msg.token || '');
      const room = duelRooms.get(code);
      if (!room || !role || !token) {
        sendMsg(ws, { type: 'rejoin_failed', message: 'Room expired.' });
        return;
      }
      const expectedToken = role === 'host' ? room.hostToken : room.guestToken;
      if (!expectedToken || token !== expectedToken) {
        sendMsg(ws, { type: 'rejoin_failed', message: 'Session expired.' });
        return;
      }
      clearGraceTimer(room, role);
      if (role === 'host') {
        if (room.host && room.host !== ws) {
          room.host.duelRoom = null;
          room.host.duelRole = null;
          try { room.host.close(); } catch {}
        }
        room.host = ws;
        if (msg.lineup) room.hostLineup = sanitizeLineup(msg.lineup, room.hostLineup);
      } else {
        if (room.guest && room.guest !== ws) {
          room.guest.duelRoom = null;
          room.guest.duelRole = null;
          try { room.guest.close(); } catch {}
        }
        room.guest = ws;
        if (msg.lineup) room.guestLineup = sanitizeLineup(msg.lineup, room.guestLineup);
      }
      ws.duelRoom = room;
      ws.duelRole = role;

      const peer = role === 'host' ? room.guest : room.host;
      const peerOnline = Boolean(peer && peer.readyState === 1);
      sendMsg(ws, {
        type: 'room_rejoined',
        code: room.code,
        role,
        peerConnected: peerOnline,
        peerLineup: role === 'host' ? room.guestLineup : room.hostLineup,
        started: room.started
      });
      if (peerOnline) {
        sendMsg(peer, { type: 'peer_reconnected', role, code: room.code });
      }
      return;
    }

    if (msg.type === 'update_lineup') {
      const room = ws.duelRoom;
      if (!room) return;
      if (ws.duelRole === 'host') {
        room.hostLineup = sanitizeLineup(msg.lineup, room.hostLineup);
        if (room.guest && room.guest.readyState === 1) sendMsg(room.guest, { type: 'peer_lineup', lineup: room.hostLineup });
      } else if (ws.duelRole === 'guest') {
        room.guestLineup = sanitizeLineup(msg.lineup, room.guestLineup);
        if (room.host && room.host.readyState === 1) sendMsg(room.host, { type: 'peer_lineup', lineup: room.guestLineup });
      }
      return;
    }

    if (msg.type === 'start_match') {
      const room = ws.duelRoom;
      if (!room || ws.duelRole !== 'host') return;
      if (!room.guest || room.guest.readyState !== 1) {
        sendMsg(ws, { type: 'error', message: 'Waiting for your friend to join before starting!' });
        return;
      }
      if (msg.lineup) room.hostLineup = sanitizeLineup(msg.lineup, room.hostLineup);
      room.started = true;
      const payload = { type: 'match_started', hostLineup: room.hostLineup, guestLineup: room.guestLineup };
      sendMsg(room.host, payload);
      sendMsg(room.guest, payload);
      return;
    }

    if (msg.type === 'leave_room') {
      leaveDuelRoom(ws, true);
      sendMsg(ws, { type: 'left_room' });
      return;
    }

    if (msg.type === 'relay') {
      const room = ws.duelRoom;
      if (!room) return;
      const peer = ws.duelRole === 'host' ? room.guest : room.host;
      if (peer && peer.readyState === 1) {
        peer.send(JSON.stringify({ type: 'relay', from: ws.duelRole, payload: msg.payload }));
      }
    }
  });

  ws.on('close', () => leaveDuelRoom(ws, false));
});

setInterval(() => {
  const now = Date.now();
  for (const ws of duelWss.clients) {
    if (now - (ws.lastSeenAt || now) > DEAD_SOCKET_MS) {
      ws.terminate();
      continue;
    }
    try { ws.ping(); } catch {}
  }
  for (const [code, room] of duelRooms.entries()) {
    const hasHost = Boolean((room.host && room.host.readyState === 1) || room.hostGraceTimer);
    if (!hasHost || (now - room.createdAt > 2 * 60 * 60 * 1000 && !room.guest)) {
      clearGraceTimer(room, 'host');
      clearGraceTimer(room, 'guest');
      duelRooms.delete(code);
    }
  }
}, 15000);

server.listen(PORT, HOST, () => {
  console.log(`Sky Striker Ace BO3 Duel listening on http://${HOST}:${PORT}`);
});

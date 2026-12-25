// =========================================================================
// SKY STRIKER ACE (BO3 3D ACTION DUEL) — RESILIENT ROOM-CODE MULTIPLAYER CLIENT
// Connects to /ws/duel with 8s app-level keepalive & automatic 25s rejoin_room!
// =========================================================================

export function createDuelNetClient(handlers = {}) {
  let ws = null;
  let keepAliveTimer = null;
  let reconnectTimer = null;
  let reconnectStartedAt = 0;
  let reconnectAttempt = 0;
  let intentionalLeave = false;
  let pendingQueue = [];

  const RECONNECT_WINDOW_MS = 25000;

  const net = {
    status: 'idle', // idle | connecting | waiting | connected | reconnecting | disconnected
    role: null,     // null | 'host' | 'guest'
    code: '',
    token: '',
    lastLineup: ['kagari', 'hayate', 'zero'],
    peerConnected: false,
    peerReconnecting: false,
    peerLineup: ['shizuku', 'kaina', 'zero'],
    rttMs: 0,

    isOnline() {
      return (this.role === 'host' || this.role === 'guest') && (this.peerConnected || this.peerReconnecting);
    },

    isHost() {
      return this.role === 'host';
    },

    isGuest() {
      return this.role === 'guest';
    },

    _setStatus(status, detail = '') {
      this.status = status;
      handlers.onStatusChange?.(status, detail, this);
    },

    _clearReconnect() {
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      reconnectStartedAt = 0;
      reconnectAttempt = 0;
    },

    _scheduleReconnect() {
      if (intentionalLeave || !this.code || !this.role || !this.token) return;
      if (!reconnectStartedAt) reconnectStartedAt = Date.now();
      const elapsed = Date.now() - reconnectStartedAt;
      if (elapsed >= RECONNECT_WINDOW_MS) {
        this._clearReconnect();
        this.role = null;
        this.code = '';
        this.token = '';
        this.peerConnected = false;
        this.peerReconnecting = false;
        this._setStatus('disconnected', 'Disconnected');
        handlers.onDisconnected?.();
        return;
      }

      const delay = Math.min(2400, 450 + reconnectAttempt * 450);
      reconnectAttempt++;
      this._setStatus('reconnecting', `Reconnecting to Room ${this.code}…`);
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(() => {
        if (intentionalLeave || !this.code || !this.token) return;
        this._openSocket(true);
      }, delay);
    },

    _openSocket(isRejoin = false) {
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        return;
      }
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${proto}//${window.location.host}/ws/duel`;
      if (!isRejoin) this._setStatus('connecting', 'Connecting…');

      const sock = new WebSocket(url);
      ws = sock;

      sock.addEventListener('open', () => {
        if (ws !== sock) return;
        if (isRejoin && this.code && this.role && this.token) {
          sock.send(JSON.stringify({
            type: 'rejoin_room',
            code: this.code,
            role: this.role,
            token: this.token,
            lineup: this.lastLineup
          }));
        }
        while (pendingQueue.length > 0 && sock.readyState === WebSocket.OPEN) {
          sock.send(JSON.stringify(pendingQueue.shift()));
        }
        clearInterval(keepAliveTimer);
        // 8-second app-level heartbeat keeps Cloud Run, iPad Safari, and mobile NATs alive!
        keepAliveTimer = setInterval(() => {
          if (ws === sock && sock.readyState === WebSocket.OPEN) {
            sock.send(JSON.stringify({ type: 'ping', t: Date.now() }));
          }
        }, 8000);
      });

      sock.addEventListener('message', (evt) => {
        if (ws !== sock) return;
        let msg;
        try {
          msg = JSON.parse(evt.data);
        } catch {
          return;
        }
        if (!msg || typeof msg.type !== 'string') return;

        if (msg.type === 'pong') {
          if (msg.t) this.rttMs = Math.max(1, Date.now() - msg.t);
          return;
        }

        if (msg.type === 'room_created') {
          this._clearReconnect();
          intentionalLeave = false;
          this.role = 'host';
          this.code = msg.code;
          this.token = msg.token || '';
          this.peerConnected = false;
          this.peerReconnecting = false;
          this._setStatus('waiting', `Waiting for friend… (Room ${this.code})`);
          handlers.onRoomCreated?.(msg);
          return;
        }

        if (msg.type === 'room_joined') {
          this._clearReconnect();
          intentionalLeave = false;
          this.role = 'guest';
          this.code = msg.code;
          this.token = msg.token || '';
          this.peerConnected = true;
          this.peerReconnecting = false;
          if (Array.isArray(msg.hostLineup) && msg.hostLineup.length === 3) {
            this.peerLineup = msg.hostLineup;
          }
          this._setStatus('connected', `Connected! Room ${this.code}`);
          handlers.onRoomJoined?.(msg);
          return;
        }

        if (msg.type === 'room_rejoined') {
          this._clearReconnect();
          this.peerConnected = Boolean(msg.peerConnected);
          this.peerReconnecting = false;
          if (Array.isArray(msg.peerLineup) && msg.peerLineup.length === 3) {
            this.peerLineup = msg.peerLineup;
          }
          if (this.peerConnected) {
            this._setStatus('connected', `Connected! Room ${this.code}`);
          } else {
            this._setStatus('waiting', `Waiting for friend… (Room ${this.code})`);
          }
          handlers.onReconnected?.(msg);
          return;
        }

        if (msg.type === 'rejoin_failed') {
          this._clearReconnect();
          this.role = null;
          this.code = '';
          this.token = '';
          this.peerConnected = false;
          this.peerReconnecting = false;
          this._setStatus('disconnected', msg.message || 'Disconnected');
          handlers.onDisconnected?.();
          return;
        }

        if (msg.type === 'peer_joined') {
          this.peerConnected = true;
          this.peerReconnecting = false;
          if (Array.isArray(msg.guestLineup) && msg.guestLineup.length === 3) {
            this.peerLineup = msg.guestLineup;
          }
          this._setStatus('connected', `Connected! Friend joined ${this.code}`);
          handlers.onPeerJoined?.(msg);
          return;
        }

        if (msg.type === 'peer_reconnecting') {
          this.peerReconnecting = true;
          this._setStatus('reconnecting', `Friend reconnecting… (${this.code})`);
          handlers.onPeerReconnecting?.(msg);
          return;
        }

        if (msg.type === 'peer_reconnected') {
          this.peerConnected = true;
          this.peerReconnecting = false;
          this._setStatus('connected', `Connected! Room ${this.code}`);
          handlers.onPeerReconnected?.(msg);
          return;
        }

        if (msg.type === 'peer_lineup') {
          if (Array.isArray(msg.lineup) && msg.lineup.length === 3) {
            this.peerLineup = msg.lineup;
          }
          handlers.onPeerLineup?.(this.peerLineup);
          return;
        }

        if (msg.type === 'match_started') {
          handlers.onMatchStarted?.(msg);
          return;
        }

        if (msg.type === 'peer_left') {
          this.peerConnected = false;
          this.peerReconnecting = false;
          if (msg.role === 'host') {
            this._clearReconnect();
            this.role = null;
            this.code = '';
            this.token = '';
            this._setStatus('disconnected', msg.message || 'Host disconnected');
          } else {
            this._setStatus('waiting', msg.message || 'Friend disconnected · Waiting…');
          }
          handlers.onPeerLeft?.(msg);
          return;
        }

        if (msg.type === 'left_room') {
          this._clearReconnect();
          this.role = null;
          this.code = '';
          this.token = '';
          this.peerConnected = false;
          this.peerReconnecting = false;
          this._setStatus('idle', 'Solo vs. AI');
          return;
        }

        if (msg.type === 'error') {
          handlers.onError?.(msg.message || 'Room error');
          return;
        }

        if (msg.type === 'relay') {
          handlers.onRelay?.(msg.payload, msg.from);
        }
      });

      sock.addEventListener('close', () => {
        if (ws !== sock) return;
        clearInterval(keepAliveTimer);
        ws = null;
        if (!intentionalLeave && this.code && this.role && this.token) {
          // Transparently auto-reconnect & rejoin the exact same room within the 25s grace window!
          this._scheduleReconnect();
        } else if (!this.code) {
          this._setStatus('idle', 'Solo vs. AI');
        }
      });

      sock.addEventListener('error', () => {
        // Close event follows immediately; only show error in lobby if not auto-reconnecting
        if (!this.code) {
          handlers.onError?.('Could not reach server. Solo vs. AI is still ready!');
        }
      });
    },

    _send(obj) {
      intentionalLeave = false;
      this._openSocket(false);
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(obj));
      } else {
        pendingQueue.push(obj);
      }
    },

    createRoom(lineup) {
      if (Array.isArray(lineup) && lineup.length === 3) this.lastLineup = [...lineup];
      this._send({ type: 'create_room', lineup: this.lastLineup });
    },

    joinRoom(code, lineup) {
      if (Array.isArray(lineup) && lineup.length === 3) this.lastLineup = [...lineup];
      const clean = String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (clean.length < 4 || clean.length > 6) {
        handlers.onError?.('Enter a valid 4–6 character Room Code.');
        return;
      }
      this._send({ type: 'join_room', code: clean, lineup: this.lastLineup });
    },

    updateLineup(lineup) {
      if (Array.isArray(lineup) && lineup.length === 3) this.lastLineup = [...lineup];
      if (this.code && ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'update_lineup', lineup: this.lastLineup }));
      }
    },

    startMatch(lineup) {
      if (Array.isArray(lineup) && lineup.length === 3) this.lastLineup = [...lineup];
      if (this.role === 'host') {
        this._send({ type: 'start_match', lineup: this.lastLineup });
      }
    },

    leaveRoom() {
      intentionalLeave = true;
      this._clearReconnect();
      pendingQueue = [];
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'leave_room' }));
      }
      this.role = null;
      this.code = '';
      this.token = '';
      this.peerConnected = false;
      this.peerReconnecting = false;
      this._setStatus('idle', 'Solo vs. AI');
    },

    sendRelay(payload) {
      if (!this.peerConnected || !ws || ws.readyState !== WebSocket.OPEN) return;
      ws.send(JSON.stringify({ type: 'relay', payload }));
    }
  };

  // Immediate rejoin when iPad/phone regains Wi-Fi or returns from background!
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
      if (!intentionalLeave && net.code && net.token && (!ws || ws.readyState !== WebSocket.OPEN)) {
        net._openSocket(true);
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && !intentionalLeave && net.code && net.token) {
        if (!ws || ws.readyState !== WebSocket.OPEN) {
          net._openSocket(true);
        } else {
          ws.send(JSON.stringify({ type: 'ping', t: Date.now() }));
        }
      }
    });
  }

  return net;
}

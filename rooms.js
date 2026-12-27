import { randomUUID } from 'node:crypto';
import { validatePlayerState } from '../security/validate.js';
import { SERVER_CONFIG } from '../shared/config.js';

export class RoomManager {
  constructor() { this.players = new Map(); }

  join(socket, nickname = 'Explorer') {
    if (this.players.size >= SERVER_CONFIG.maxPlayersPerRoom) {
      socket.send(JSON.stringify({ type: 'notice', message: 'ROOM_FULL' }));
      socket.close(1008, 'Room full');
      return null;
    }
    const id = randomUUID();
    const player = { id, nickname: String(nickname).slice(0, 18), x: 0, y: 1.15, z: 0, yaw: 0, socket, lastInputAt: Date.now(), lastSnapshotAt: 0 };
    this.players.set(id, player);
    socket.send(JSON.stringify({ type: 'welcome', id }));
    this.broadcastSnapshot();
    return player;
  }

  input(player, state) {
    const now = Date.now();
    const result = validatePlayerState(state, player, now - player.lastInputAt);
    if (!result.ok) return;
    Object.assign(player, result.state);
    player.lastInputAt = now;
  }

  remove(player) {
    if (!player) return;
    this.players.delete(player.id);
    this.broadcastSnapshot();
  }

  broadcastSnapshot() {
    const snapshot = JSON.stringify({
      type: 'snapshot',
      players: [...this.players.values()].map(({ id, nickname, x, y, z, yaw }) => ({ id, nickname, x, y, z, yaw }))
    });
    for (const player of this.players.values()) {
      if (player.socket.readyState === 1) player.socket.send(snapshot);
    }
  }

  tick() { this.broadcastSnapshot(); }
}

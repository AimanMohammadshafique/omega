import { SERVER_CONFIG } from '../shared/config.js';

export function validatePlayerState(state, previous, elapsedMs) {
  if (!state || typeof state !== 'object') return { ok: false, reason: 'invalid_state' };
  const { x, y, z, yaw } = state;
  if (![x, y, z, yaw].every(Number.isFinite)) return { ok: false, reason: 'non_finite' };
  if (Math.abs(x) > SERVER_CONFIG.worldLimit || Math.abs(z) > SERVER_CONFIG.worldLimit || y < -5 || y > 60) {
    return { ok: false, reason: 'out_of_bounds' };
  }
  if (previous) {
    const distance = Math.hypot(x - previous.x, z - previous.z);
    const seconds = Math.max(0.05, Math.min(elapsedMs / 1000, 1));
    if (distance > SERVER_CONFIG.maxMovePerSecond * seconds + 1.8) return { ok: false, reason: 'movement_limit' };
  }
  return { ok: true, state: { x, y, z, yaw } };
}

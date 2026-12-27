export const SERVER_CONFIG = Object.freeze({
  host: process.env.HOST || '0.0.0.0',
  port: Number(process.env.PORT || 3001),
  maxPlayersPerRoom: Number(process.env.MAX_PLAYERS_PER_ROOM || 24),
  snapshotRateMs: 100,
  worldLimit: 270,
  maxMovePerSecond: 12
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePlayerState } from '../server/security/validate.js';

test('accepts finite in-bounds player state', () => {
  const result = validatePlayerState({ x: 2, y: 1, z: -4, yaw: 0.2 }, null, 100);
  assert.equal(result.ok, true);
});

test('rejects non-finite coordinates', () => {
  const result = validatePlayerState({ x: Infinity, y: 1, z: 0, yaw: 0 }, null, 100);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'non_finite');
});

test('rejects movement beyond the sanity limit', () => {
  const previous = { x: 0, y: 1, z: 0 };
  const result = validatePlayerState({ x: 30, y: 1, z: 0, yaw: 0 }, previous, 100);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'movement_limit');
});

test('rejects positions outside the map bounds', () => {
  const result = validatePlayerState({ x: 400, y: 1, z: 0, yaw: 0 }, null, 100);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'out_of_bounds');
});

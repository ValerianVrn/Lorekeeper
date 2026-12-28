import { expect, test } from 'vitest';
import { healthLayers } from '../../src/ui/duel/layers.ts';

test('health over 250 is laid out as several bars, the last ones emptied first', () => {
  expect(healthLayers(600, 600)).toEqual({ bars: [1, 1, 0.4], left: 3, track: 1 });
  expect(healthLayers(500, 600)).toEqual({ bars: [1, 1, 0], left: 2, track: 1 });
  expect(healthLayers(100, 600)).toEqual({ bars: [0.4, 0, 0], left: 1, track: 1 });
  expect(healthLayers(0, 600).left).toBe(0);
});

test('less than one bar has a shorter track, and is full at the start', () => {
  const { bars, left, track } = healthLayers(150, 150);
  expect(bars).toEqual([0.6]);
  expect(track).toBe(0.6);
  expect(left).toBe(1);
});

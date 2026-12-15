import { expect, test } from 'bun:test';

import { createLevelMeterGeometry } from './createLevelMeterGeometry.js';

test('maps processed values to a caller-supplied scale and clips overflow', () => {
  expect(
    createLevelMeterGeometry(
      { heldPeak: 12, heldPeakUntil: 1, peak: 12, rms: 4, timestamp: 1 },
      { maximum: 10, minimum: 0, unit: 'volts' },
    ),
  ).toEqual({ heldPeak: 1, rms: 0.4 });
});

test('requires a non-degenerate named scale', () => {
  expect(() =>
    createLevelMeterGeometry(
      { heldPeak: 0, heldPeakUntil: 0, peak: 0, rms: 0, timestamp: 0 },
      { maximum: 0, minimum: 0, unit: '' },
    ),
  ).toThrow(RangeError);
});

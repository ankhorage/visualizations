import { expect, test } from 'bun:test';

import { processLevelMeter } from './processLevelMeter.js';

test('calculates absolute peak and RMS from a source-neutral sample buffer', () => {
  expect(
    processLevelMeter(
      { kind: 'samples', samples: [-2, 1, Number.NaN, 2], timestamp: 100 },
      { holdDuration: 50, smoothing: 0 },
    ),
  ).toEqual({ heldPeak: 2, heldPeakUntil: 150, peak: 2, rms: Math.sqrt(3), timestamp: 100 });
});

test('smooths measurements and retains peak markers until their hold duration expires', () => {
  const initial = processLevelMeter(
    { kind: 'scalar', timestamp: 100, value: 8 },
    { holdDuration: 50, smoothing: 0.5 },
  );
  const held = processLevelMeter(
    { kind: 'scalar', timestamp: 120, value: 2 },
    { holdDuration: 50, smoothing: 0.5 },
    initial,
  );
  const expired = processLevelMeter(
    { kind: 'scalar', timestamp: 151, value: 2 },
    { holdDuration: 50, smoothing: 0.5 },
    held,
  );

  expect(held).toMatchObject({ heldPeak: 8, heldPeakUntil: 150, peak: 5, rms: 5 });
  expect(expired).toMatchObject({ heldPeak: 3.5, heldPeakUntil: 201, peak: 3.5, rms: 3.5 });
});

test('rejects invalid controls and samples received out of chronological order', () => {
  expect(() =>
    processLevelMeter(
      { kind: 'scalar', timestamp: 100, value: 1 },
      { holdDuration: -1, smoothing: 0 },
    ),
  ).toThrow(RangeError);

  const previous = processLevelMeter(
    { kind: 'scalar', timestamp: 100, value: 1 },
    { holdDuration: 0, smoothing: 0 },
  );
  expect(() =>
    processLevelMeter(
      { kind: 'scalar', timestamp: 99, value: 1 },
      { holdDuration: 0, smoothing: 0 },
      previous,
    ),
  ).toThrow(RangeError);
});

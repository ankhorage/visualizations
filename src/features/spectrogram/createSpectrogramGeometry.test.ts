import { expect, test } from 'bun:test';

import { createSpectrogramGeometry } from './createSpectrogramGeometry.js';

const scales = {
  frequency: { maximum: 10, minimum: 0, mode: 'linear' as const, unit: 'Hz' },
  magnitude: { maximum: 10, minimum: 0, mode: 'linear' as const, unit: 'volts' },
  time: { maximum: 10, minimum: 0, unit: 'ms' },
};

test('maps explicit time-frequency and magnitude scales through the caller color mapping', () => {
  const geometry = createSpectrogramGeometry(
    {
      frames: [
        {
          spectrum: {
            bins: [
              { frequency: 0, magnitude: 0 },
              { frequency: 10, magnitude: 10 },
            ],
            frequencyUnit: 'Hz',
            kind: 'frequency-bins',
            magnitudeUnit: 'volts',
          },
          timestamp: 10,
        },
      ],
      maximumFrames: 2,
      timeUnit: 'ms',
    },
    scales,
    { colors: ['#low', '#high'] },
    4,
    4,
  );

  expect(geometry).toEqual({
    cells: [
      { color: '#low', height: 1, width: 1, x: 3, y: 3 },
      { color: '#high', height: 1, width: 1, x: 3, y: 0 },
    ],
  });
});

test('bounds geometry to display cells and retains the greatest magnitude per cell', () => {
  const geometry = createSpectrogramGeometry(
    {
      frames: [
        {
          spectrum: {
            bins: [
              { frequency: 1, magnitude: 2 },
              { frequency: 2, magnitude: 9 },
            ],
            frequencyUnit: 'Hz',
            kind: 'frequency-bins',
            magnitudeUnit: 'volts',
          },
          timestamp: 1,
        },
        {
          spectrum: {
            bins: [{ frequency: 5, magnitude: 4 }],
            frequencyUnit: 'Hz',
            kind: 'frequency-bins',
            magnitudeUnit: 'volts',
          },
          timestamp: 2,
        },
      ],
      maximumFrames: 2,
      timeUnit: 'ms',
    },
    scales,
    { colors: ['#low', '#high'] },
    1,
    1,
  );

  expect(geometry.cells).toEqual([{ color: '#high', height: 1, width: 1, x: 0, y: 0 }]);
  expect(geometry.cells.length).toBeLessThanOrEqual(1);
});

test('rejects incompatible units and empty color mappings', () => {
  const history = { frames: [], maximumFrames: 1, timeUnit: 'ms' };

  expect(() =>
    createSpectrogramGeometry(
      history,
      { ...scales, time: { ...scales.time, unit: 's' } },
      { colors: ['#a'] },
      1,
      1,
    ),
  ).toThrow(RangeError);
  expect(() => createSpectrogramGeometry(history, scales, { colors: [] }, 1, 1)).toThrow(
    RangeError,
  );
});

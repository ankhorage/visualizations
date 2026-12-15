import { expect, test } from 'bun:test';

import { createSpectrumGeometry } from './createSpectrumGeometry.js';

test('maps bins through explicit linear frequency and magnitude scales', () => {
  expect(
    createSpectrumGeometry(
      {
        bins: [
          { frequency: 0, magnitude: 0 },
          { frequency: 5, magnitude: 5 },
          { frequency: 10, magnitude: 10 },
        ],
        frequencyUnit: 'Hz',
        kind: 'frequency-bins',
        magnitudeUnit: 'volts',
      },
      { maximum: 10, minimum: 0, mode: 'linear', unit: 'Hz' },
      { maximum: 10, minimum: 0, mode: 'linear', unit: 'volts' },
      100,
      40,
    ),
  ).toEqual({
    bars: [
      { height: 0, width: 50, x: 0, y: 40 },
      { height: 20, width: 50, x: 50, y: 20 },
      { height: 40, width: 1, x: 100, y: 0 },
    ],
  });
});

test('maps logarithmic scales and rejects their invalid zero lower bound', () => {
  const geometry = createSpectrumGeometry(
    {
      bins: [{ frequency: 10, magnitude: 10 }],
      frequencyUnit: 'Hz',
      kind: 'frequency-bins',
      magnitudeUnit: 'volts',
    },
    { maximum: 100, minimum: 1, mode: 'logarithmic', unit: 'Hz' },
    { maximum: 100, minimum: 1, mode: 'logarithmic', unit: 'volts' },
    100,
    100,
  );

  expect(geometry.bars[0]).toMatchObject({ height: 50, x: 50, y: 50 });
  expect(() =>
    createSpectrumGeometry(
      { bins: [], frequencyUnit: 'Hz', kind: 'frequency-bins', magnitudeUnit: 'volts' },
      { maximum: 100, minimum: 0, mode: 'logarithmic', unit: 'Hz' },
      { maximum: 100, minimum: 1, mode: 'logarithmic', unit: 'volts' },
      100,
      100,
    ),
  ).toThrow(RangeError);
});

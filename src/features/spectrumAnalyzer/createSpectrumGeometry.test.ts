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
      { height: 20, width: 49, x: 50, y: 20 },
      { height: 40, width: 1, x: 99, y: 0 },
    ],
  });
});

test('keeps the maximum-frequency endpoint visible with linear and logarithmic scales', () => {
  const linearGeometry = createSpectrumGeometry(
    {
      bins: [{ frequency: 10, magnitude: 10 }],
      frequencyUnit: 'Hz',
      kind: 'frequency-bins',
      magnitudeUnit: 'volts',
    },
    { maximum: 10, minimum: 0, mode: 'linear', unit: 'Hz' },
    { maximum: 10, minimum: 0, mode: 'linear', unit: 'volts' },
    100,
    100,
  );
  const geometry = createSpectrumGeometry(
    {
      bins: [
        { frequency: 1, magnitude: 1 },
        { frequency: 10, magnitude: 10 },
        { frequency: 100, magnitude: 100 },
      ],
      frequencyUnit: 'Hz',
      kind: 'frequency-bins',
      magnitudeUnit: 'volts',
    },
    { maximum: 100, minimum: 1, mode: 'logarithmic', unit: 'Hz' },
    { maximum: 100, minimum: 1, mode: 'logarithmic', unit: 'volts' },
    100,
    100,
  );

  expect(linearGeometry.bars[0]).toMatchObject({ width: 1, x: 99 });
  expect(geometry.bars).toMatchObject([{ x: 0 }, { x: 50 }, { width: 1, x: 99 }]);
  expect(geometry.bars.every((bar) => bar.x + bar.width <= 100)).toBe(true);
});

test('bounds spectrum geometry to the display resolution and retains the largest magnitude per column', () => {
  const geometry = createSpectrumGeometry(
    {
      bins: [
        { frequency: 0, magnitude: 1 },
        { frequency: 1, magnitude: 10 },
        { frequency: 5, magnitude: 2 },
        { frequency: 10, magnitude: 4 },
      ],
      frequencyUnit: 'Hz',
      kind: 'frequency-bins',
      magnitudeUnit: 'volts',
    },
    { maximum: 10, minimum: 0, mode: 'linear', unit: 'Hz' },
    { maximum: 10, minimum: 0, mode: 'linear', unit: 'volts' },
    2,
    10,
  );

  expect(geometry.bars).toEqual([
    { height: 10, width: 1, x: 0, y: 0 },
    { height: 4, width: 1, x: 1, y: 6 },
  ]);
});

test('rejects logarithmic scales with an invalid zero lower bound', () => {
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

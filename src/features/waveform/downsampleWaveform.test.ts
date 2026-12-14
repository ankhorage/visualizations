import { expect, test } from 'bun:test';

import { downsampleWaveform } from './downsampleWaveform.js';

test('preserves extrema and means within a bounded number of columns', () => {
  expect(downsampleWaveform({ channels: [[-1, 0, 3, 2, -4, 5]], kind: 'static' }, 3)).toEqual([
    [
      { end: 2, maximum: 0, mean: -0.5, minimum: -1, start: 0 },
      { end: 4, maximum: 3, mean: 2.5, minimum: 2, start: 2 },
      { end: 6, maximum: 5, mean: 0.5, minimum: -4, start: 4 },
    ],
  ]);
});

test('keeps sampled signals source-neutral and bounds every channel independently', () => {
  const result = downsampleWaveform(
    {
      channels: [
        [1, 2, 3, 4],
        [8, 6],
      ],
      kind: 'sampled',
      sampleRate: 120,
      timestamp: 1_700_000_000,
    },
    2,
  );

  expect(result).toHaveLength(2);
  expect(result[0]).toHaveLength(2);
  expect(result[1]).toHaveLength(2);
});

test('rejects an unbounded or invalid display limit', () => {
  expect(() => downsampleWaveform({ channels: [[]], kind: 'static' }, 0)).toThrow(RangeError);
});

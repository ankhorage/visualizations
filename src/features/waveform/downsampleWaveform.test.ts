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

test('accumulates a large bucket without spreading and ignores non-finite samples', () => {
  const samples = Array.from({ length: 200_000 }, (_, index) => index - 100_000);
  samples[10] = Number.NaN;
  samples[20] = Number.NEGATIVE_INFINITY;
  samples[30] = Number.POSITIVE_INFINITY;

  expect(downsampleWaveform({ channels: [samples], kind: 'static' }, 1)).toEqual([
    [
      {
        end: 200_000,
        maximum: 99_999,
        mean: 0.9997149957249358,
        minimum: -100_000,
        start: 0,
      },
    ],
  ]);
});

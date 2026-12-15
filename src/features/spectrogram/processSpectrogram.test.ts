import { expect, test } from 'bun:test';

import { processSpectrogram } from './processSpectrogram.js';

test('processes SpectrumAnalyzer inputs and retains only the configured bounded history', () => {
  const initial = { frames: [], maximumFrames: 2, timeUnit: 'ms' };
  const first = processSpectrogram(initial, {
    spectrum: frequencyBins(2),
    timestamp: 10,
  });
  const second = processSpectrogram(first, {
    spectrum: {
      kind: 'samples',
      sampleRate: 4,
      samples: [0, 1, 0, -1],
      valueUnit: 'volts',
    },
    timestamp: 20,
  });
  const result = processSpectrogram(second, {
    spectrum: frequencyBins(4),
    timestamp: 30,
  });

  expect(result.frames.map((frame) => frame.timestamp)).toEqual([20, 30]);
  expect(result.frames[0]?.spectrum.bins).toEqual([
    { frequency: 0, magnitude: 0 },
    { frequency: 1, magnitude: 1 },
    { frequency: 2, magnitude: 0 },
  ]);
  expect(result.frames[1]?.spectrum).toEqual(frequencyBins(4));
});

function frequencyBins(magnitude: number) {
  return {
    bins: [{ frequency: 1, magnitude }],
    frequencyUnit: 'Hz' as const,
    kind: 'frequency-bins' as const,
    magnitudeUnit: 'volts' as const,
  };
}

test('rejects unbounded history and timestamps that do not strictly advance', () => {
  expect(() =>
    processSpectrogram(
      { frames: [], maximumFrames: 0, timeUnit: 'ms' },
      {
        spectrum: { bins: [], frequencyUnit: 'Hz', kind: 'frequency-bins', magnitudeUnit: 'volts' },
        timestamp: 1,
      },
    ),
  ).toThrow(RangeError);
  expect(() =>
    processSpectrogram(
      {
        frames: [
          {
            spectrum: {
              bins: [],
              frequencyUnit: 'Hz',
              kind: 'frequency-bins',
              magnitudeUnit: 'volts',
            },
            timestamp: 1,
          },
        ],
        maximumFrames: 1,
        timeUnit: 'ms',
      },
      {
        spectrum: { bins: [], frequencyUnit: 'Hz', kind: 'frequency-bins', magnitudeUnit: 'volts' },
        timestamp: 1,
      },
    ),
  ).toThrow(RangeError);
});

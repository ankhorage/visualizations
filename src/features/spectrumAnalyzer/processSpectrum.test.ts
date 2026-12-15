import { expect, test } from 'bun:test';

import { processSpectrum } from './processSpectrum.js';

test('returns validated source-neutral frequency bins without requiring a provider or FFT', () => {
  const bins = {
    bins: [
      { frequency: 1, magnitude: 2 },
      { frequency: 4, magnitude: 3 },
    ],
    frequencyUnit: 'cycles/m',
    kind: 'frequency-bins' as const,
    magnitudeUnit: 'volts',
  };

  expect(processSpectrum(bins)).toBe(bins);
});

test('calculates one-sided FFT magnitudes from a source-neutral sampled frame', () => {
  const spectrum = processSpectrum({
    kind: 'samples',
    sampleRate: 8,
    samples: [0, 1, 0, -1, 0, 1, 0, -1],
    valueUnit: 'volts',
  });

  expect(spectrum).toEqual({
    bins: [
      { frequency: 0, magnitude: 0 },
      { frequency: 1, magnitude: 0 },
      { frequency: 2, magnitude: 1 },
      { frequency: 3, magnitude: 0 },
      { frequency: 4, magnitude: 0 },
    ],
    frequencyUnit: 'Hz',
    kind: 'frequency-bins',
    magnitudeUnit: 'volts',
  });
});

test('rejects invalid source-neutral bins and sampled frames before processing', () => {
  expect(() =>
    processSpectrum({
      bins: [
        { frequency: 2, magnitude: 1 },
        { frequency: 1, magnitude: 1 },
      ],
      frequencyUnit: 'Hz',
      kind: 'frequency-bins',
      magnitudeUnit: 'volts',
    }),
  ).toThrow(RangeError);
  expect(() =>
    processSpectrum({
      kind: 'samples',
      sampleRate: 8,
      samples: [0, 1, 2],
      valueUnit: 'volts',
    }),
  ).toThrow(RangeError);
});

import { expect, test } from 'bun:test';

import * as entrypoint from './index.js';

test('loads the package entrypoint', () => {
  expect(entrypoint).toBeDefined();
});

test('exposes waveform processing without a renderer dependency', () => {
  expect(entrypoint.downsampleWaveform).toBeDefined();
});

test('exposes level-meter processing without a renderer dependency', () => {
  expect(entrypoint.processLevelMeter).toBeDefined();
});

test('exposes spectrum processing without a renderer dependency', () => {
  expect(entrypoint.processSpectrum).toBeDefined();
});

test('exposes bounded spectrogram processing without a renderer dependency', () => {
  expect(entrypoint.processSpectrogram).toBeDefined();
});

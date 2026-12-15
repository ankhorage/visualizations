import type { SpectrumFrequencyBins, SpectrumInput } from '../../types/spectrumAnalyzer.js';

/*** Return supplied frequency bins unchanged or calculate one-sided magnitudes from a source-neutral sampled frame. */
export function processSpectrum(input: SpectrumInput): SpectrumFrequencyBins {
  if (input.kind === 'frequency-bins') {
    validateFrequencyBins(input);
    return input;
  }

  validateSampledSignal(input);
  const transformed = transformRealSamples(input.samples);

  return {
    bins: transformed.map((value, index) => ({
      frequency: (index * input.sampleRate) / input.samples.length,
      magnitude: normalizeMagnitude(value, index, input.samples.length),
    })),
    frequencyUnit: 'Hz',
    kind: 'frequency-bins',
    magnitudeUnit: input.valueUnit,
  };
}

/*** Validate fully calculated bins before a renderer relies on their ordered finite values and explicit units. */
function validateFrequencyBins(input: SpectrumFrequencyBins) {
  if (input.frequencyUnit.trim().length === 0 || input.magnitudeUnit.trim().length === 0) {
    throw new RangeError('Spectrum frequency and magnitude units must be non-empty.');
  }

  const invalidBin = input.bins.find(
    (bin, index) =>
      !Number.isFinite(bin.frequency) ||
      bin.frequency < 0 ||
      !Number.isFinite(bin.magnitude) ||
      bin.magnitude < 0 ||
      (index > 0 && bin.frequency <= (input.bins[index - 1]?.frequency ?? -1)),
  );
  if (invalidBin !== undefined) {
    throw new RangeError(
      'Spectrum bins require finite non-negative magnitudes and ascending frequencies.',
    );
  }
}

/*** Validate a finite power-of-two frame because the local radix-two FFT requires that bounded shape. */
function validateSampledSignal(input: Extract<SpectrumInput, { readonly kind: 'samples' }>) {
  if (!Number.isFinite(input.sampleRate) || input.sampleRate <= 0) {
    throw new RangeError('Spectrum sampled signals require a positive finite sampleRate.');
  }
  if (input.valueUnit.trim().length === 0) {
    throw new RangeError('Spectrum sampled signals require a non-empty valueUnit.');
  }
  if (
    !isPowerOfTwo(input.samples.length) ||
    input.samples.some((sample) => !Number.isFinite(sample))
  ) {
    throw new RangeError(
      'Spectrum sampled signals require finite samples in a non-empty power-of-two frame.',
    );
  }
}

interface ComplexValue {
  readonly imaginary: number;
  readonly real: number;
}

/*** Transform a real-valued frame with a recursive radix-two FFT and retain its one-sided complex spectrum. */
function transformRealSamples(samples: readonly number[]): readonly ComplexValue[] {
  const transformed = transformFft(samples);
  return transformed.slice(0, samples.length / 2 + 1);
}

/*** Split a power-of-two frame into even and odd samples before recombining their frequency coefficients. */
function transformFft(samples: readonly number[]): readonly ComplexValue[] {
  if (samples.length === 1) {
    return [{ imaginary: 0, real: samples.at(0) ?? 0 }];
  }

  const even = transformFft(samples.filter((_sample, index) => index % 2 === 0));
  const odd = transformFft(samples.filter((_sample, index) => index % 2 === 1));
  const halfLength = samples.length / 2;

  return Array.from({ length: samples.length }, (_value, index) => {
    const position = index % halfLength;
    const evenValue = even.at(position) ?? { imaginary: 0, real: 0 };
    const oddValue = odd.at(position) ?? { imaginary: 0, real: 0 };
    const angle = (-2 * Math.PI * position) / samples.length;
    const transformedReal = oddValue.real * Math.cos(angle) - oddValue.imaginary * Math.sin(angle);
    const transformedImaginary =
      oddValue.real * Math.sin(angle) + oddValue.imaginary * Math.cos(angle);

    return index < halfLength
      ? {
          imaginary: evenValue.imaginary + transformedImaginary,
          real: evenValue.real + transformedReal,
        }
      : {
          imaginary: evenValue.imaginary - transformedImaginary,
          real: evenValue.real - transformedReal,
        };
  });
}

/*** Convert one FFT coefficient to an amplitude-preserving one-sided magnitude. */
function normalizeMagnitude(value: ComplexValue, index: number, sampleCount: number): number {
  const magnitude = Math.hypot(value.real, value.imaginary) / sampleCount;
  return index === 0 || index === sampleCount / 2 ? magnitude : magnitude * 2;
}

/*** Recognize the bounded frame lengths supported by the radix-two transform. */
function isPowerOfTwo(value: number): boolean {
  return Number.isSafeInteger(value) && value > 0 && (value & (value - 1)) === 0;
}

import type { SpectrumFrequencyBins, SpectrumScale } from '../../types/spectrumAnalyzer.js';

interface SpectrumGeometry {
  readonly bars: readonly SpectrumGeometryBar[];
}

interface SpectrumGeometryBar {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

/*** Map source-neutral spectrum bins into bounded renderer bars using caller-selected frequency and magnitude scales. */
export function createSpectrumGeometry(
  spectrum: SpectrumFrequencyBins,
  frequencyScale: SpectrumScale,
  magnitudeScale: SpectrumScale,
  width: number,
  height: number,
): SpectrumGeometry {
  validateSpectrumGeometryInput(spectrum, frequencyScale, magnitudeScale, width, height);
  const visibleBins = spectrum.bins.filter(
    (bin) => bin.frequency >= frequencyScale.minimum && bin.frequency <= frequencyScale.maximum,
  );

  return {
    bars: visibleBins.map((bin, index) => {
      const x = scaleValue(bin.frequency, frequencyScale) * width;
      const nextX =
        index === visibleBins.length - 1
          ? width
          : scaleValue(visibleBins[index + 1].frequency, frequencyScale) * width;
      const normalizedMagnitude = scaleValue(bin.magnitude, magnitudeScale);
      const barHeight = normalizedMagnitude * height;

      return {
        height: barHeight,
        width: Math.max(1, nextX - x),
        x,
        y: height - barHeight,
      };
    }),
  };
}

/*** Reject ambiguous scales, incompatible units, and invalid renderer bounds before producing coordinates. */
function validateSpectrumGeometryInput(
  spectrum: SpectrumFrequencyBins,
  frequencyScale: SpectrumScale,
  magnitudeScale: SpectrumScale,
  width: number,
  height: number,
) {
  validateScale(frequencyScale);
  validateScale(magnitudeScale);
  if (
    frequencyScale.unit !== spectrum.frequencyUnit ||
    magnitudeScale.unit !== spectrum.magnitudeUnit
  ) {
    throw new RangeError('Spectrum scale units must match the supplied frequency-bin units.');
  }
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('Spectrum renderer width and height must be positive finite numbers.');
  }
}

/*** Validate an explicit numeric scale, including the positive lower bound necessary for logarithmic mapping. */
function validateScale(scale: SpectrumScale) {
  if (
    !Number.isFinite(scale.minimum) ||
    !Number.isFinite(scale.maximum) ||
    scale.minimum >= scale.maximum
  ) {
    throw new RangeError(
      'Spectrum scales require finite minimum and maximum values in ascending order.',
    );
  }
  if (scale.mode === 'logarithmic' && scale.minimum <= 0) {
    throw new RangeError('Logarithmic spectrum scales require a positive minimum value.');
  }
  if (scale.unit.trim().length === 0) {
    throw new RangeError('Spectrum scales require a non-empty unit.');
  }
}

/*** Normalize and clip a value with the linear or logarithmic scale selected by the caller. */
function scaleValue(value: number, scale: SpectrumScale): number {
  const normalized =
    scale.mode === 'linear'
      ? (value - scale.minimum) / (scale.maximum - scale.minimum)
      : Math.log(value / scale.minimum) / Math.log(scale.maximum / scale.minimum);

  return Math.min(1, Math.max(0, normalized));
}

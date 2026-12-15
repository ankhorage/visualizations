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

interface SpectrumDisplayBin {
  readonly frequency: number;
  readonly magnitude: number;
  readonly x: number;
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
  const displayBins = createDisplayBins(spectrum, frequencyScale, width);

  return {
    bars: displayBins.map((bin, index) => {
      const nextX = displayBins[index + 1]?.x ?? width;
      const normalizedMagnitude = scaleValue(bin.magnitude, magnitudeScale);
      const barHeight = normalizedMagnitude * height;

      return {
        height: barHeight,
        width: nextX - bin.x,
        x: bin.x,
        y: height - barHeight,
      };
    }),
  };
}

/*** Retain the greatest magnitude in each display column so geometry cannot exceed the available horizontal resolution. */
function createDisplayBins(
  spectrum: SpectrumFrequencyBins,
  frequencyScale: SpectrumScale,
  width: number,
): readonly SpectrumDisplayBin[] {
  const binsByColumn = spectrum.bins.reduce((columns, bin) => {
    if (bin.frequency < frequencyScale.minimum || bin.frequency > frequencyScale.maximum) {
      return columns;
    }

    const x = getDisplayX(bin.frequency, frequencyScale, width);
    const existing = columns.get(x);
    if (existing === undefined || bin.magnitude > existing.magnitude) {
      columns.set(x, { ...bin, x });
    }
    return columns;
  }, new Map<number, SpectrumDisplayBin>());

  return [...binsByColumn.values()];
}

/*** Convert a frequency to its drawable display column while keeping the upper scale endpoint visible. */
function getDisplayX(frequency: number, scale: SpectrumScale, width: number): number {
  const maximumX = Math.max(0, width - 1);
  const maximumColumn = Math.max(0, Math.ceil(width) - 1);
  const column = Math.min(Math.floor(scaleValue(frequency, scale) * width), maximumColumn);

  return Math.min(column, maximumX);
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

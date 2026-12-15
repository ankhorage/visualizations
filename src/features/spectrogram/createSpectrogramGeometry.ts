import type {
  SpectrogramColorMapping,
  SpectrogramHistory,
  SpectrogramScales,
  SpectrogramTimeScale,
} from '../../types/spectrogram.js';
import type { SpectrumFrequencyBins, SpectrumScale } from '../../types/spectrumAnalyzer.js';

interface SpectrogramGeometry {
  readonly cells: readonly SpectrogramGeometryCell[];
}

interface SpectrogramGeometryCell {
  readonly color: string;
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

interface SpectrogramDisplayCell {
  readonly magnitude: number;
  readonly x: number;
  readonly y: number;
}

/*** Map a bounded time-frequency history to display cells capped by the available horizontal and vertical resolution. */
export function createSpectrogramGeometry(
  history: SpectrogramHistory,
  scales: SpectrogramScales,
  colorMapping: SpectrogramColorMapping,
  width: number,
  height: number,
): SpectrogramGeometry {
  validateSpectrogramGeometryInput(history, scales, colorMapping, width, height);
  const cells = createDisplayCells(history, scales, width, height);

  return {
    cells: [...cells.values()].map((cell) => ({
      color: colorForMagnitude(cell.magnitude, scales.magnitude, colorMapping),
      height: Math.min(1, height - cell.y),
      width: Math.min(1, width - cell.x),
      x: cell.x,
      y: cell.y,
    })),
  };
}

/*** Retain the greatest magnitude at each drawable time-frequency cell so geometry stays within display resolution. */
function createDisplayCells(
  history: SpectrogramHistory,
  scales: SpectrogramScales,
  width: number,
  height: number,
): ReadonlyMap<string, SpectrogramDisplayCell> {
  return history.frames.reduce((cells, frame) => {
    if (frame.timestamp < scales.time.minimum || frame.timestamp > scales.time.maximum)
      return cells;

    const x = displayCoordinate(frame.timestamp, scales.time, width);
    frame.spectrum.bins.forEach((bin) => {
      if (bin.frequency < scales.frequency.minimum || bin.frequency > scales.frequency.maximum)
        return;

      const y = Math.max(
        0,
        Math.ceil(height) - 1 - displayCoordinate(bin.frequency, scales.frequency, height),
      );
      const existing = cells.get(`${x}:${y}`);
      if (existing === undefined || bin.magnitude > existing.magnitude) {
        cells.set(`${x}:${y}`, { magnitude: bin.magnitude, x, y });
      }
    });
    return cells;
  }, new Map<string, SpectrogramDisplayCell>());
}

/*** Convert a scaled value to a visible display coordinate while retaining the upper endpoint. */
function displayCoordinate(
  value: number,
  scale: SpectrogramTimeScale | SpectrumScale,
  size: number,
): number {
  const maximumCoordinate = Math.max(0, size - 1);
  const maximumColumn = Math.max(0, Math.ceil(size) - 1);
  const column = Math.min(Math.floor(normalizeValue(value, scale) * size), maximumColumn);

  return Math.min(column, maximumCoordinate);
}

/*** Select a palette color from a normalized magnitude without coupling rendering to a theme or provider. */
function colorForMagnitude(
  magnitude: number,
  scale: SpectrumScale,
  colorMapping: SpectrogramColorMapping,
): string {
  const colorIndex = Math.min(
    colorMapping.colors.length - 1,
    Math.floor(normalizeValue(magnitude, scale) * colorMapping.colors.length),
  );

  return colorMapping.colors.at(colorIndex) ?? '';
}

/*** Reject mismatched units and invalid bounds before source-neutral values become renderer coordinates. */
function validateSpectrogramGeometryInput(
  history: SpectrogramHistory,
  scales: SpectrogramScales,
  colorMapping: SpectrogramColorMapping,
  width: number,
  height: number,
) {
  validateTimeScale(scales.time);
  validateSpectrumScale(scales.frequency);
  validateSpectrumScale(scales.magnitude);
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new RangeError('Spectrogram renderer width and height must be positive finite numbers.');
  }
  if (
    colorMapping.colors.length === 0 ||
    colorMapping.colors.some((color) => color.trim().length === 0)
  ) {
    throw new RangeError('Spectrogram color mappings require at least one non-empty color.');
  }
  if (history.timeUnit !== scales.time.unit) {
    throw new RangeError('Spectrogram time scale units must match the history time unit.');
  }
  history.frames.forEach((frame) => validateFrameUnits(frame.spectrum, scales));
}

/*** Ensure every processed spectrum shares the explicit frequency and magnitude units selected for display. */
function validateFrameUnits(spectrum: SpectrumFrequencyBins, scales: SpectrogramScales) {
  if (
    spectrum.frequencyUnit !== scales.frequency.unit ||
    spectrum.magnitudeUnit !== scales.magnitude.unit
  ) {
    throw new RangeError('Spectrogram scales must match every processed spectrum unit.');
  }
}

/*** Validate the time range that maps retained history timestamps to horizontal coordinates. */
function validateTimeScale(scale: SpectrogramTimeScale) {
  if (
    !Number.isFinite(scale.minimum) ||
    !Number.isFinite(scale.maximum) ||
    scale.minimum >= scale.maximum ||
    scale.unit.trim().length === 0
  ) {
    throw new RangeError(
      'Spectrogram time scales require finite ascending bounds and a non-empty unit.',
    );
  }
}

/*** Validate spectrum scales including the positive lower bound required for logarithmic normalization. */
function validateSpectrumScale(scale: SpectrumScale) {
  if (
    !Number.isFinite(scale.minimum) ||
    !Number.isFinite(scale.maximum) ||
    scale.minimum >= scale.maximum ||
    scale.unit.trim().length === 0
  ) {
    throw new RangeError(
      'Spectrogram spectrum scales require finite ascending bounds and a non-empty unit.',
    );
  }
  if (scale.mode === 'logarithmic' && scale.minimum <= 0) {
    throw new RangeError('Logarithmic spectrogram scales require a positive minimum value.');
  }
}

/*** Normalize and clip a value through its selected linear or logarithmic scale. */
function normalizeValue(value: number, scale: SpectrogramTimeScale | SpectrumScale): number {
  const normalized =
    'mode' in scale && scale.mode === 'logarithmic'
      ? Math.log(value / scale.minimum) / Math.log(scale.maximum / scale.minimum)
      : (value - scale.minimum) / (scale.maximum - scale.minimum);

  return Math.min(1, Math.max(0, normalized));
}

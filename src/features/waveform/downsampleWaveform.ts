import type { WaveformColumn, WaveformData } from '../../types/waveform.js';

/*** Bound each signal channel to display buckets while retaining extrema and mean values. */
export function downsampleWaveform(
  waveform: WaveformData,
  maximumColumns: number,
): readonly (readonly WaveformColumn[])[] {
  if (!Number.isSafeInteger(maximumColumns) || maximumColumns < 1) {
    throw new RangeError('maximumColumns must be a positive safe integer.');
  }

  return waveform.channels.map((channel) => downsampleChannel(channel, maximumColumns));
}

/*** Reduce one channel without allocating more buckets than its source or configured display bound. */
function downsampleChannel(
  channel: readonly number[],
  maximumColumns: number,
): readonly WaveformColumn[] {
  const columnCount = Math.min(channel.length, maximumColumns);

  return Array.from({ length: columnCount }, (_, index) => {
    const start = Math.floor((index * channel.length) / columnCount);
    const end = Math.floor(((index + 1) * channel.length) / columnCount);
    const samples = channel.slice(start, end).filter(Number.isFinite);
    const total = samples.reduce((sum, sample) => sum + sample, 0);

    return {
      end,
      maximum: samples.length === 0 ? 0 : Math.max(...samples),
      mean: samples.length === 0 ? 0 : total / samples.length,
      minimum: samples.length === 0 ? 0 : Math.min(...samples),
      start,
    };
  });
}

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
    return downsampleBucket(channel, start, end);
  });
}

/*** Accumulate one bucket without allocating or spreading its potentially large sample set. */
function downsampleBucket(channel: readonly number[], start: number, end: number): WaveformColumn {
  let count = 0;
  let maximum = Number.NEGATIVE_INFINITY;
  let minimum = Number.POSITIVE_INFINITY;
  let total = 0;

  for (let index = start; index < end; index += 1) {
    const sample = channel.at(index);
    if (sample === undefined || !Number.isFinite(sample)) continue;

    count += 1;
    maximum = Math.max(maximum, sample);
    minimum = Math.min(minimum, sample);
    total += sample;
  }

  return {
    end,
    maximum: count === 0 ? 0 : maximum,
    mean: count === 0 ? 0 : total / count,
    minimum: count === 0 ? 0 : minimum,
    start,
  };
}

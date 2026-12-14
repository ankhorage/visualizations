import type { WaveformData } from '../../types/waveform.js';

import { downsampleWaveform } from './downsampleWaveform.js';

interface WaveformGeometry {
  readonly channels: readonly WaveformGeometryChannel[];
}

interface WaveformGeometryChannel {
  readonly columns: readonly WaveformGeometryColumn[];
}

interface WaveformGeometryColumn {
  readonly maximumY: number;
  readonly meanY: number;
  readonly minimumY: number;
  readonly width: number;
  readonly x: number;
}

/*** Convert bounded signal buckets into source-independent coordinates for a renderer. */
export function createWaveformGeometry(
  waveform: WaveformData,
  width: number,
  height: number,
  maximumColumns: number,
): WaveformGeometry {
  const channels = downsampleWaveform(waveform, maximumColumns);
  const extent = resolveWaveformExtent(channels);

  return {
    channels: channels.map((channel) => ({
      columns: channel.map((column, index) => ({
        maximumY: valueToY(column.maximum, extent.minimum, extent.maximum, height),
        meanY: valueToY(column.mean, extent.minimum, extent.maximum, height),
        minimumY: valueToY(column.minimum, extent.minimum, extent.maximum, height),
        width: channel.length === 0 ? 0 : width / channel.length,
        x: channel.length === 0 ? 0 : (index * width) / channel.length,
      })),
    })),
  };
}

/*** Find a stable display extent across every channel so their scales remain comparable. */
function resolveWaveformExtent(channels: ReturnType<typeof downsampleWaveform>): {
  readonly maximum: number;
  readonly minimum: number;
} {
  const values = channels.flatMap((channel) =>
    channel.flatMap((column) => [column.minimum, column.maximum]),
  );
  const minimum = values.length === 0 ? -1 : Math.min(...values);
  const maximum = values.length === 0 ? 1 : Math.max(...values);

  return minimum === maximum
    ? { maximum: maximum + 1, minimum: minimum - 1 }
    : { maximum, minimum };
}

/*** Map a scalar sample value into a top-origin renderer coordinate. */
function valueToY(value: number, minimum: number, maximum: number, height: number): number {
  return ((maximum - value) / (maximum - minimum)) * height;
}

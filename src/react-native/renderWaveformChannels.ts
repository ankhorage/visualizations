import { createElement } from 'react';
import { View } from 'react-native';

import type { createWaveformGeometry } from '../features/waveform/createWaveformGeometry.js';
import type { WaveformStyle } from '../types/waveform.js';

type WaveformColumns = ReturnType<typeof createWaveformGeometry>['channels'][number]['columns'];

interface RenderWaveformChannelsInput {
  readonly barGap: number;
  readonly channelCount: number;
  readonly channelIndex: number;
  readonly color: string;
  readonly columns: WaveformColumns;
  readonly height: number;
  readonly variant: WaveformStyle;
}

/*** Draw one signal channel in its own vertical band with the selected waveform style. */
export function renderWaveformChannels({
  barGap,
  channelCount,
  channelIndex,
  color,
  columns,
  height,
  variant,
}: RenderWaveformChannelsInput) {
  const channelHeight = height / channelCount;

  return columns.flatMap((column, index) => {
    const top = scaleChannelY(column.maximumY, height, channelHeight, channelIndex);
    const bottom = scaleChannelY(column.minimumY, height, channelHeight, channelIndex);
    const mean = scaleChannelY(column.meanY, height, channelHeight, channelIndex);

    if (variant === 'filled') {
      return [
        renderFilledColumn(
          column.x,
          column.width,
          mean,
          channelIndex,
          channelHeight,
          color,
          barGap,
          index,
        ),
      ];
    }
    if (variant === 'line') {
      return renderLineColumn(
        columns,
        index,
        column.x,
        mean,
        height,
        channelHeight,
        channelIndex,
        color,
      );
    }

    return [
      renderBarColumn(column.x, column.width, top, bottom, color, barGap, channelIndex, index),
    ];
  });
}

/*** Scale full-renderer coordinates into an individual channel band. */
function scaleChannelY(value: number, height: number, channelHeight: number, channelIndex: number) {
  return (value / height) * channelHeight + channelIndex * channelHeight;
}

/*** Render one extrema-preserving bar. */
function renderBarColumn(
  x: number,
  width: number,
  top: number,
  bottom: number,
  color: string,
  barGap: number,
  channelIndex: number,
  index: number,
) {
  return createElement(View, {
    key: `bar-${channelIndex}-${index}`,
    style: {
      backgroundColor: color,
      height: Math.max(1, bottom - top),
      left: x,
      position: 'absolute',
      top,
      width: Math.max(1, width - barGap),
    },
  });
}

/*** Render one filled mean-to-baseline column. */
function renderFilledColumn(
  x: number,
  width: number,
  mean: number,
  channelIndex: number,
  channelHeight: number,
  color: string,
  barGap: number,
  index: number,
) {
  const baseline = channelIndex * channelHeight + channelHeight / 2;

  return createElement(View, {
    key: `filled-${channelIndex}-${index}`,
    style: {
      backgroundColor: color,
      height: Math.abs(baseline - mean),
      left: x,
      opacity: 0.35,
      position: 'absolute',
      top: Math.min(baseline, mean),
      width: Math.max(1, width - barGap),
    },
  });
}

/*** Connect adjacent mean points with a thin React Native line segment. */
function renderLineColumn(
  columns: WaveformColumns,
  index: number,
  x: number,
  mean: number,
  height: number,
  channelHeight: number,
  channelIndex: number,
  color: string,
) {
  if (index === 0) return [];
  const previous = columns[index - 1];
  const previousMean = scaleChannelY(previous.meanY, height, channelHeight, channelIndex);
  const deltaX = x - previous.x;
  const deltaY = mean - previousMean;

  return [
    createElement(View, {
      key: `line-${channelIndex}-${index}`,
      style: {
        backgroundColor: color,
        height: 1,
        left: previous.x,
        position: 'absolute',
        top: previousMean,
        transform: [{ translateY: deltaY / 2 }, { rotate: `${Math.atan2(deltaY, deltaX)}rad` }],
        width: Math.hypot(deltaX, deltaY),
      },
    }),
  ];
}

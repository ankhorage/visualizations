import { createElement } from 'react';
import { View } from 'react-native';

import { createSpectrogramGeometry } from '../features/spectrogram/createSpectrogramGeometry.js';

import { renderVisualization } from './renderVisualization.js';
import type { SpectrogramProps } from './types.js';

/*** Render bounded source-neutral time-frequency cells with caller-selected scales and color mapping. */
export function Spectrogram(props: SpectrogramProps) {
  const geometry = createSpectrogramGeometry(
    props.data,
    props.scales,
    props.colorMapping,
    props.width,
    props.height,
  );

  return renderVisualization({
    accessibilityLabel: props.accessibilityLabel,
    children: geometry.cells.map((cell, index) =>
      createElement(View, {
        key: `spectrogram-cell-${index}`,
        pointerEvents: 'none',
        style: {
          backgroundColor: cell.color,
          height: cell.height,
          left: cell.x,
          position: 'absolute',
          top: cell.y,
          width: cell.width,
        },
      }),
    ),
    height: props.height,
    style: props.style,
    width: props.width,
  });
}

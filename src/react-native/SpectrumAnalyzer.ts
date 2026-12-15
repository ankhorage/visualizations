import { createElement } from 'react';
import { View } from 'react-native';

import { createSpectrumGeometry } from '../features/spectrumAnalyzer/createSpectrumGeometry.js';

import type { SpectrumAnalyzerProps } from './types.js';

/*** Render source-neutral frequency bins with explicit scales using React Native primitives that also map to the web. */
export function SpectrumAnalyzer(props: SpectrumAnalyzerProps) {
  const geometry = createSpectrumGeometry(
    props.data,
    props.frequencyScale,
    props.magnitudeScale,
    props.width,
    props.height,
  );

  return createElement(
    View,
    {
      accessibilityLabel: props.accessibilityLabel,
      accessibilityRole: 'image',
      accessible: true,
      style: [
        { height: props.height, overflow: 'hidden', position: 'relative', width: props.width },
        props.style,
      ],
    },
    ...geometry.bars.map((bar, index) =>
      createElement(View, {
        key: `spectrum-bar-${index}`,
        pointerEvents: 'none',
        style: {
          backgroundColor: props.color ?? '#5b5bd6',
          height: bar.height,
          left: bar.x,
          position: 'absolute',
          top: bar.y,
          width: Math.max(1, bar.width - (props.barGap ?? 1)),
        },
      }),
    ),
  );
}

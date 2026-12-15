import { createElement } from 'react';
import { View } from 'react-native';

import { createLevelMeterGeometry } from '../features/levelMeter/createLevelMeterGeometry.js';

import type { LevelMeterProps } from './types.js';

/*** Render a processed source-neutral level meter with an explicit scale using React Native primitives that also map to the web. */
export function LevelMeter(props: LevelMeterProps) {
  const geometry = createLevelMeterGeometry(props.state, props.scale);
  const rmsHeight = geometry.rms * props.height;
  const peakTop = props.height - geometry.heldPeak * props.height;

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
    createElement(View, {
      pointerEvents: 'none',
      style: {
        backgroundColor: props.backgroundColor ?? '#e5e7eb',
        height: props.height,
        left: 0,
        position: 'absolute',
        top: 0,
        width: props.width,
      },
    }),
    createElement(View, {
      pointerEvents: 'none',
      style: {
        backgroundColor: props.color ?? '#5b5bd6',
        height: rmsHeight,
        left: 0,
        position: 'absolute',
        top: props.height - rmsHeight,
        width: props.width,
      },
    }),
    createElement(View, {
      pointerEvents: 'none',
      style: {
        backgroundColor: props.peakColor ?? '#111111',
        height: 1,
        left: 0,
        position: 'absolute',
        top: peakTop,
        width: props.width,
      },
    }),
  );
}

import type { StyleProp, ViewStyle } from 'react-native';

import type { WaveformData, WaveformRange, WaveformStyle } from '../types/waveform.js';

/** Props for the controlled source-neutral React Native Waveform renderer. */
export interface WaveformProps {
  readonly accessibilityLabel: string;
  readonly data: WaveformData;
  readonly height: number;
  readonly width: number;
  readonly barGap?: number;
  readonly color?: string;
  readonly cursor?: number;
  readonly cursorColor?: string;
  readonly maximumColumns?: number;
  readonly progress?: number;
  readonly progressColor?: string;
  readonly range?: WaveformRange;
  readonly style?: StyleProp<ViewStyle>;
  readonly variant?: WaveformStyle;
  readonly onRangeChange?: (range: WaveformRange) => void;
  readonly onSeek?: (progress: number) => void;
}

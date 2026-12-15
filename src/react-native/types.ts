import type { StyleProp, ViewStyle } from 'react-native';

import type { LevelMeterScale, LevelMeterState } from '../types/levelMeter.js';
import type {
  SpectrogramColorMapping,
  SpectrogramHistory,
  SpectrogramScales,
} from '../types/spectrogram.js';
import type { SpectrumFrequencyBins, SpectrumScale } from '../types/spectrumAnalyzer.js';
import type { WaveformData, WaveformRange, WaveformStyle } from '../types/waveform.js';

/** Props for the source-neutral React Native SpectrumAnalyzer renderer. */
export interface SpectrumAnalyzerProps {
  readonly accessibilityLabel: string;
  readonly data: SpectrumFrequencyBins;
  readonly frequencyScale: SpectrumScale;
  readonly height: number;
  readonly magnitudeScale: SpectrumScale;
  readonly width: number;
  readonly barGap?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}

/** Props for the source-neutral React Native Spectrogram renderer. */
export interface SpectrogramProps {
  readonly accessibilityLabel: string;
  readonly colorMapping: SpectrogramColorMapping;
  readonly data: SpectrogramHistory;
  readonly height: number;
  readonly scales: SpectrogramScales;
  readonly width: number;
  readonly style?: StyleProp<ViewStyle>;
}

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

/** Props for the source-neutral React Native LevelMeter renderer. */
export interface LevelMeterProps {
  readonly accessibilityLabel: string;
  readonly height: number;
  readonly scale: LevelMeterScale;
  readonly state: LevelMeterState;
  readonly width: number;
  readonly backgroundColor?: string;
  readonly color?: string;
  readonly peakColor?: string;
  readonly style?: StyleProp<ViewStyle>;
}

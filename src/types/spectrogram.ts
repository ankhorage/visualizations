import type { SpectrumFrequencyBins, SpectrumInput, SpectrumScale } from './spectrumAnalyzer.js';

/** A timestamped source-neutral spectrum input that can be appended to a spectrogram history. */
export interface SpectrogramFrameInput {
  readonly spectrum: SpectrumInput;
  readonly timestamp: number;
}

/** A timestamped processed spectrum retained in a bounded spectrogram history. */
export interface SpectrogramFrame {
  readonly spectrum: SpectrumFrequencyBins;
  readonly timestamp: number;
}

/** A bounded source-neutral time-frequency history with an explicit timestamp unit. */
export interface SpectrogramHistory {
  readonly frames: readonly SpectrogramFrame[];
  readonly maximumFrames: number;
  readonly timeUnit: string;
}

/** The explicit scale used to map spectrogram timestamps to horizontal display coordinates. */
export interface SpectrogramTimeScale {
  readonly maximum: number;
  readonly minimum: number;
  readonly unit: string;
}

/** A caller-owned ordered palette used to map normalized magnitudes to display colors. */
export interface SpectrogramColorMapping {
  readonly colors: readonly string[];
}

/** The explicit numeric scales required to render a spectrogram without inferred units. */
export interface SpectrogramScales {
  readonly frequency: SpectrumScale;
  readonly magnitude: SpectrumScale;
  readonly time: SpectrogramTimeScale;
}

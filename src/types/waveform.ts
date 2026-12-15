/** Source-neutral samples for one simultaneous signal channel. */
export type WaveformChannelSamples = readonly number[];

/** A serializable, precomputed waveform with one or more signal channels. */
export interface WaveformStaticSignal {
  readonly channels: readonly WaveformChannelSamples[];
  readonly kind: 'static';
}

/** A timestamped sampled waveform frame supplied by a live source. */
export interface WaveformSampledSignal {
  readonly channels: readonly WaveformChannelSamples[];
  readonly kind: 'sampled';
  readonly sampleRate: number;
  readonly timestamp: number;
}

/** Input accepted by the Waveform processor and renderers. */
export type WaveformData = WaveformSampledSignal | WaveformStaticSignal;

/** One bounded display bucket retaining its source extrema and average. */
export interface WaveformColumn {
  readonly end: number;
  readonly maximum: number;
  readonly mean: number;
  readonly minimum: number;
  readonly start: number;
}

/** A normalized, controlled interval in the displayed signal. */
export interface WaveformRange {
  readonly end: number;
  readonly start: number;
}

/** Visual representation selected by a Waveform renderer. */
export type WaveformStyle = 'bars' | 'filled' | 'line';

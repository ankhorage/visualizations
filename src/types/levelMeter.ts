/** A source-neutral scalar measurement at an explicit point in time, measured in milliseconds. */
export interface LevelMeterScalarInput {
  readonly kind: 'scalar';
  readonly timestamp: number;
  readonly value: number;
}

/** A source-neutral finite or non-finite sample buffer measured at an explicit point in time. */
export interface LevelMeterSampleInput {
  readonly kind: 'samples';
  readonly samples: readonly number[];
  readonly timestamp: number;
}

/** Input accepted by the level-meter processor without requiring an audio provider. */
export type LevelMeterInput = LevelMeterSampleInput | LevelMeterScalarInput;

/** The numeric domain that a level-meter renderer maps to its visible bounds. */
export interface LevelMeterScale {
  readonly maximum: number;
  readonly minimum: number;
  readonly unit: string;
}

/** Processing controls for exponential display smoothing and peak-marker hold time in milliseconds. */
export interface LevelMeterProcessingOptions {
  readonly holdDuration: number;
  readonly smoothing: number;
}

/** Immutable output retained between source-neutral level-meter processing steps. */
export interface LevelMeterState {
  readonly heldPeak: number;
  readonly heldPeakUntil: number;
  readonly peak: number;
  readonly rms: number;
  readonly timestamp: number;
}

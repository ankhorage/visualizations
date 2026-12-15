/** A source-neutral non-negative magnitude measured at an explicit frequency. */
export interface SpectrumFrequencyBin {
  readonly frequency: number;
  readonly magnitude: number;
}

/** Precomputed source-neutral frequency bins with explicit units for both axes. */
export interface SpectrumFrequencyBins {
  readonly bins: readonly SpectrumFrequencyBin[];
  readonly frequencyUnit: string;
  readonly kind: 'frequency-bins';
  readonly magnitudeUnit: string;
}

/** A sampled numeric frame that requires local frequency analysis before rendering. */
export interface SpectrumSampledSignal {
  readonly kind: 'samples';
  readonly sampleRate: number;
  readonly samples: readonly number[];
  readonly valueUnit: string;
}

/** Input accepted by spectrum processing without coupling to an audio or signal provider. */
export type SpectrumInput = SpectrumFrequencyBins | SpectrumSampledSignal;

/** The explicit numeric scale used for either frequency or magnitude display coordinates. */
export interface SpectrumScale {
  readonly maximum: number;
  readonly minimum: number;
  readonly mode: 'linear' | 'logarithmic';
  readonly unit: string;
}

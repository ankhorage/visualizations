import type {
  LevelMeterInput,
  LevelMeterProcessingOptions,
  LevelMeterState,
} from '../../types/levelMeter.js';

/*** Measure source-neutral scalar or sample input and advance immutable RMS, peak, smoothing, and hold state. */
export function processLevelMeter(
  input: LevelMeterInput,
  options: LevelMeterProcessingOptions,
  previous?: LevelMeterState,
): LevelMeterState {
  validateProcessingInput(input, options, previous);

  const measured = measureLevelMeterInput(input);
  const peak = smoothLevel(measured.peak, previous?.peak, options.smoothing);
  const rms = smoothLevel(measured.rms, previous?.rms, options.smoothing);
  const heldPeak = resolveHeldPeak(peak, input.timestamp, options.holdDuration, previous);

  return {
    heldPeak: heldPeak.value,
    heldPeakUntil: heldPeak.until,
    peak,
    rms,
    timestamp: input.timestamp,
  };
}

/*** Verify time ordering and display controls before updating deterministic processing state. */
function validateProcessingInput(
  input: LevelMeterInput,
  options: LevelMeterProcessingOptions,
  previous: LevelMeterState | undefined,
) {
  if (!Number.isFinite(input.timestamp)) {
    throw new RangeError('Level meter timestamps must be finite milliseconds.');
  }
  if (!Number.isFinite(options.holdDuration) || options.holdDuration < 0) {
    throw new RangeError('Level meter holdDuration must be a non-negative finite number.');
  }
  if (!Number.isFinite(options.smoothing) || options.smoothing < 0 || options.smoothing > 1) {
    throw new RangeError('Level meter smoothing must be between zero and one.');
  }
  if (input.kind === 'scalar' && !Number.isFinite(input.value)) {
    throw new RangeError('Level meter scalar values must be finite.');
  }
  if (previous !== undefined && input.timestamp < previous.timestamp) {
    throw new RangeError('Level meter timestamps must not move backwards.');
  }
}

/*** Extract absolute peak and root-mean-square measurements while ignoring invalid sample values. */
function measureLevelMeterInput(input: LevelMeterInput): {
  readonly peak: number;
  readonly rms: number;
} {
  if (input.kind === 'scalar') {
    const magnitude = Math.abs(input.value);
    return { peak: magnitude, rms: magnitude };
  }

  const measurement = input.samples.reduce(
    (result, sample) => {
      if (!Number.isFinite(sample)) return result;

      const magnitude = Math.abs(sample);
      return {
        count: result.count + 1,
        peak: Math.max(result.peak, magnitude),
        sumOfSquares: result.sumOfSquares + sample ** 2,
      };
    },
    { count: 0, peak: 0, sumOfSquares: 0 },
  );

  return {
    peak: measurement.peak,
    rms: measurement.count === 0 ? 0 : Math.sqrt(measurement.sumOfSquares / measurement.count),
  };
}

/*** Retain a fraction of the prior display value so callers control how quickly a meter reacts. */
function smoothLevel(value: number, previous: number | undefined, smoothing: number): number {
  return previous === undefined ? value : previous * smoothing + value * (1 - smoothing);
}

/*** Keep the greatest display peak until its caller-supplied hold duration expires. */
function resolveHeldPeak(
  peak: number,
  timestamp: number,
  holdDuration: number,
  previous: LevelMeterState | undefined,
): { readonly until: number; readonly value: number } {
  if (previous === undefined || peak >= previous.heldPeak || timestamp > previous.heldPeakUntil) {
    return { until: timestamp + holdDuration, value: peak };
  }

  return { until: previous.heldPeakUntil, value: previous.heldPeak };
}

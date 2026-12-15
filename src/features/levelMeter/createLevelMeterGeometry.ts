import type { LevelMeterScale, LevelMeterState } from '../../types/levelMeter.js';

interface LevelMeterGeometry {
  readonly heldPeak: number;
  readonly rms: number;
}

/*** Normalize processed level-meter values into renderer coordinates using the caller's explicit numeric scale. */
export function createLevelMeterGeometry(
  state: LevelMeterState,
  scale: LevelMeterScale,
): LevelMeterGeometry {
  validateLevelMeterScale(scale);

  return {
    heldPeak: normalizeLevel(state.heldPeak, scale),
    rms: normalizeLevel(state.rms, scale),
  };
}

/*** Reject ambiguous or degenerate renderer scales before values are displayed. */
function validateLevelMeterScale(scale: LevelMeterScale) {
  if (
    !Number.isFinite(scale.minimum) ||
    !Number.isFinite(scale.maximum) ||
    scale.minimum >= scale.maximum
  ) {
    throw new RangeError(
      'Level meter scales require finite minimum and maximum values in ascending order.',
    );
  }
  if (scale.unit.trim().length === 0) {
    throw new RangeError('Level meter scales require a non-empty unit.');
  }
}

/*** Map a raw measurement into the visible unit interval while clipping values outside the selected scale. */
function normalizeLevel(value: number, scale: LevelMeterScale): number {
  return Math.min(1, Math.max(0, (value - scale.minimum) / (scale.maximum - scale.minimum)));
}

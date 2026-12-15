import type { SpectrogramFrameInput, SpectrogramHistory } from '../../types/spectrogram.js';
import { processSpectrum } from '../spectrumAnalyzer/processSpectrum.js';

/*** Append a processed source-neutral spectrum frame while retaining only the configured bounded history. */
export function processSpectrogram(
  history: SpectrogramHistory,
  input: SpectrogramFrameInput,
): SpectrogramHistory {
  validateHistory(history);
  validateInputTimestamp(history, input.timestamp);
  const frame = { spectrum: processSpectrum(input.spectrum), timestamp: input.timestamp };
  const frames = [...history.frames, frame].slice(-history.maximumFrames);

  return { ...history, frames };
}

/*** Reject malformed history because its frame cap, unit, and chronological order are processing invariants. */
function validateHistory(history: SpectrogramHistory) {
  if (!Number.isSafeInteger(history.maximumFrames) || history.maximumFrames <= 0) {
    throw new RangeError(
      'Spectrogram history requires a positive safe-integer maximumFrames value.',
    );
  }
  if (history.timeUnit.trim().length === 0) {
    throw new RangeError('Spectrogram history requires a non-empty timeUnit.');
  }
  if (history.frames.length > history.maximumFrames) {
    throw new RangeError('Spectrogram history cannot contain more frames than maximumFrames.');
  }

  const invalidFrame = history.frames.find(
    (frame, index) =>
      !Number.isFinite(frame.timestamp) ||
      (index > 0 && frame.timestamp <= (history.frames[index - 1]?.timestamp ?? -Infinity)),
  );
  if (invalidFrame !== undefined) {
    throw new RangeError('Spectrogram history frames require finite ascending timestamps.');
  }
}

/*** Require a finite timestamp later than the retained history so each time-frequency column has a clear order. */
function validateInputTimestamp(history: SpectrogramHistory, timestamp: number) {
  const latestTimestamp = history.frames.at(-1)?.timestamp;
  if (
    !Number.isFinite(timestamp) ||
    (latestTimestamp !== undefined && timestamp <= latestTimestamp)
  ) {
    throw new RangeError(
      'Spectrogram frames require finite timestamps ascending from the current history.',
    );
  }
}

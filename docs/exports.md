# Public API

## downsampleWaveform

Kind: `function`
Module: `src/features/waveform/downsampleWaveform.ts`
Source: `src/features/waveform/downsampleWaveform.ts:4:1`

Bound each signal channel to display buckets while retaining extrema and mean values.

### Signatures

- `(waveform: WaveformData, maximumColumns: number) => readonly (readonly WaveformColumn[])[]`
  - maximumColumns: `number`
  - waveform: `WaveformData`
  - returns: `readonly (readonly WaveformColumn[])[]`

## LevelMeterInput

Kind: `unknown`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:16:1`

## LevelMeterProcessingOptions

Kind: `type`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:26:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| holdDuration | property | `number` | yes |  |
| smoothing | property | `number` | yes |  |

## LevelMeterSampleInput

Kind: `type`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"samples"` | yes |  |
| samples | property | `readonly number[]` | yes |  |
| timestamp | property | `number` | yes |  |

## LevelMeterScalarInput

Kind: `type`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:2:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"scalar"` | yes |  |
| timestamp | property | `number` | yes |  |
| value | property | `number` | yes |  |

## LevelMeterScale

Kind: `type`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| maximum | property | `number` | yes |  |
| minimum | property | `number` | yes |  |
| unit | property | `string` | yes |  |

## LevelMeterState

Kind: `type`
Module: `src/types/levelMeter.ts`
Source: `src/types/levelMeter.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| heldPeak | property | `number` | yes |  |
| heldPeakUntil | property | `number` | yes |  |
| peak | property | `number` | yes |  |
| rms | property | `number` | yes |  |
| timestamp | property | `number` | yes |  |

## processLevelMeter

Kind: `function`
Module: `src/features/levelMeter/processLevelMeter.ts`
Source: `src/features/levelMeter/processLevelMeter.ts:8:1`

Measure source-neutral scalar or sample input and advance immutable RMS, peak, smoothing, and hold state.

### Signatures

- `(input: LevelMeterInput, options: LevelMeterProcessingOptions, previous?: LevelMeterState | undefined) => LevelMeterState`
  - input: `LevelMeterInput`
  - options: `LevelMeterProcessingOptions`
  - previous: `LevelMeterState | undefined` (optional)
  - returns: `LevelMeterState`

## processSpectrogram

Kind: `function`
Module: `src/features/spectrogram/processSpectrogram.ts`
Source: `src/features/spectrogram/processSpectrogram.ts:5:1`

Append a processed source-neutral spectrum frame while retaining only the configured bounded history.

### Signatures

- `(history: SpectrogramHistory, input: SpectrogramFrameInput) => SpectrogramHistory`
  - history: `SpectrogramHistory`
  - input: `SpectrogramFrameInput`
  - returns: `SpectrogramHistory`

## processSpectrum

Kind: `function`
Module: `src/features/spectrumAnalyzer/processSpectrum.ts`
Source: `src/features/spectrumAnalyzer/processSpectrum.ts:4:1`

Return supplied frequency bins unchanged or calculate one-sided magnitudes from a source-neutral sampled frame.

### Signatures

- `(input: SpectrumInput) => SpectrumFrequencyBins`
  - input: `SpectrumInput`
  - returns: `SpectrumFrequencyBins`

## SpectrogramColorMapping

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colors | property | `readonly string[]` | yes |  |

## SpectrogramFrame

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| spectrum | property | `SpectrumFrequencyBins` | yes |  |
| timestamp | property | `number` | yes |  |

## SpectrogramFrameInput

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| spectrum | property | `SpectrumInput` | yes |  |
| timestamp | property | `number` | yes |  |

## SpectrogramHistory

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| frames | property | `readonly SpectrogramFrame[]` | yes |  |
| maximumFrames | property | `number` | yes |  |
| timeUnit | property | `string` | yes |  |

## SpectrogramScales

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| frequency | property | `SpectrumScale` | yes |  |
| magnitude | property | `SpectrumScale` | yes |  |
| time | property | `SpectrogramTimeScale` | yes |  |

## SpectrogramTimeScale

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| maximum | property | `number` | yes |  |
| minimum | property | `number` | yes |  |
| unit | property | `string` | yes |  |

## SpectrumFrequencyBin

Kind: `type`
Module: `src/types/spectrumAnalyzer.ts`
Source: `src/types/spectrumAnalyzer.ts:2:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| frequency | property | `number` | yes |  |
| magnitude | property | `number` | yes |  |

## SpectrumFrequencyBins

Kind: `type`
Module: `src/types/spectrumAnalyzer.ts`
Source: `src/types/spectrumAnalyzer.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bins | property | `readonly SpectrumFrequencyBin[]` | yes |  |
| frequencyUnit | property | `string` | yes |  |
| kind | property | `"frequency-bins"` | yes |  |
| magnitudeUnit | property | `string` | yes |  |

## SpectrumInput

Kind: `unknown`
Module: `src/types/spectrumAnalyzer.ts`
Source: `src/types/spectrumAnalyzer.ts:24:1`

## SpectrumSampledSignal

Kind: `type`
Module: `src/types/spectrumAnalyzer.ts`
Source: `src/types/spectrumAnalyzer.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"samples"` | yes |  |
| sampleRate | property | `number` | yes |  |
| samples | property | `readonly number[]` | yes |  |
| valueUnit | property | `string` | yes |  |

## SpectrumScale

Kind: `type`
Module: `src/types/spectrumAnalyzer.ts`
Source: `src/types/spectrumAnalyzer.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| maximum | property | `number` | yes |  |
| minimum | property | `number` | yes |  |
| mode | property | `"linear" \| "logarithmic"` | yes |  |
| unit | property | `string` | yes |  |

## WaveformChannelSamples

Kind: `unknown`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:2:1`

## WaveformColumn

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end | property | `number` | yes |  |
| maximum | property | `number` | yes |  |
| mean | property | `number` | yes |  |
| minimum | property | `number` | yes |  |
| start | property | `number` | yes |  |

## WaveformData

Kind: `unknown`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:19:1`

## WaveformRange

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end | property | `number` | yes |  |
| start | property | `number` | yes |  |

## WaveformSampledSignal

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| channels | property | `readonly WaveformChannelSamples[]` | yes |  |
| kind | property | `"sampled"` | yes |  |
| sampleRate | property | `number` | yes |  |
| timestamp | property | `number` | yes |  |

## WaveformStaticSignal

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| channels | property | `readonly WaveformChannelSamples[]` | yes |  |
| kind | property | `"static"` | yes |  |

## WaveformStyle

Kind: `unknown`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:37:1`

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

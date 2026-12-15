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

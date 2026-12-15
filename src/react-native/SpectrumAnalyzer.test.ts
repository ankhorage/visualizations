import { expect, mock, test } from 'bun:test';

interface TestElement {
  readonly children: readonly unknown[];
  readonly props: { readonly style?: Record<string, unknown> };
}

void mock.module('react', () => ({
  createElement: (
    _type: unknown,
    props: { readonly style?: Record<string, unknown> },
    ...children: readonly unknown[]
  ): TestElement => ({ children, props }),
  useState: <Value>(value: Value) => [value, () => undefined],
}));

void mock.module('react-native', () => ({ Pressable: 'Pressable', View: 'View' }));

const { SpectrumAnalyzer } = await import('./SpectrumAnalyzer.js');

test('renders geometry from caller-supplied spectrum bins and explicit scales', () => {
  const spectrum = asTestElement(
    SpectrumAnalyzer({
      accessibilityLabel: 'Signal spectrum',
      color: '#spectrum',
      data: {
        bins: [
          { frequency: 0, magnitude: 0 },
          { frequency: 10, magnitude: 4 },
        ],
        frequencyUnit: 'Hz',
        kind: 'frequency-bins',
        magnitudeUnit: 'volts',
      },
      frequencyScale: { maximum: 10, minimum: 0, mode: 'linear', unit: 'Hz' },
      height: 20,
      magnitudeScale: { maximum: 4, minimum: 0, mode: 'linear', unit: 'volts' },
      width: 100,
    }),
  );
  const bars = asTestElements(spectrum.children[0]);

  expect(spectrum.children).toHaveLength(1);
  expect(bars[0]?.props.style).toMatchObject({ backgroundColor: '#spectrum', height: 0, left: 0 });
  expect(bars[1]?.props.style).toMatchObject({ height: 20, left: 99, top: 0 });
});

/*** Narrow the keyed children collection passed directly to React without expanding its argument list. */
function asTestElements(value: unknown): readonly TestElement[] {
  if (!Array.isArray(value)) throw new TypeError('Expected a mocked React element collection.');
  return value.map(asTestElement);
}

/*** Narrow the mocked element structure used to inspect renderer output without a native runtime. */
function asTestElement(value: unknown): TestElement {
  if (!isTestElement(value)) throw new TypeError('Expected a mocked React element.');
  return value;
}

/*** Identify element values emitted by the local React mock. */
function isTestElement(value: unknown): value is TestElement {
  return (
    typeof value === 'object' &&
    value !== null &&
    'children' in value &&
    Array.isArray(value.children) &&
    'props' in value &&
    typeof value.props === 'object' &&
    value.props !== null
  );
}

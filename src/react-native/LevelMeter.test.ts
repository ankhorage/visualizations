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

const { LevelMeter } = await import('./LevelMeter.js');

test('renders processed RMS and held-peak values using a supplied scale', () => {
  const meter = asTestElement(
    LevelMeter({
      accessibilityLabel: 'Voltage level',
      backgroundColor: '#background',
      color: '#rms',
      height: 100,
      peakColor: '#peak',
      scale: { maximum: 10, minimum: 0, unit: 'volts' },
      state: { heldPeak: 8, heldPeakUntil: 10, peak: 8, rms: 4, timestamp: 1 },
      width: 20,
    }),
  );
  const children = meter.children.map(asTestElement);

  expect(children[0]?.props.style).toMatchObject({ backgroundColor: '#background' });
  expect(children[1]?.props.style).toMatchObject({
    backgroundColor: '#rms',
    height: 40,
    top: 60,
  });
  expect(children[2]?.props.style).toMatchObject({
    backgroundColor: '#peak',
    top: 20,
  });
});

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

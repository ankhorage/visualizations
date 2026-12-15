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
}));

void mock.module('react-native', () => ({ View: 'View' }));

const { Spectrogram } = await import('./Spectrogram.js');

test('renders bounded caller-colored time-frequency geometry', () => {
  const spectrogram = asTestElement(
    Spectrogram({
      accessibilityLabel: 'Signal history',
      colorMapping: { colors: ['#low', '#high'] },
      data: {
        frames: [
          {
            spectrum: {
              bins: [{ frequency: 10, magnitude: 10 }],
              frequencyUnit: 'Hz',
              kind: 'frequency-bins',
              magnitudeUnit: 'volts',
            },
            timestamp: 10,
          },
        ],
        maximumFrames: 1,
        timeUnit: 'ms',
      },
      height: 20,
      scales: {
        frequency: { maximum: 10, minimum: 0, mode: 'linear', unit: 'Hz' },
        magnitude: { maximum: 10, minimum: 0, mode: 'linear', unit: 'volts' },
        time: { maximum: 10, minimum: 0, unit: 'ms' },
      },
      width: 100,
    }),
  );
  const cells = asTestElements(spectrogram.children[0]);
  const [cell] = cells;

  expect(spectrogram.children).toHaveLength(1);
  expect(cell).toBeDefined();
  expect(cell.props.style).toMatchObject({ backgroundColor: '#high', left: 99, top: 0 });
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

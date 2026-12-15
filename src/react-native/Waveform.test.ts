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

const { Waveform } = await import('./Waveform.js');

test('renders a zero-based progress overlay independently from the selected range', () => {
  const waveform = asTestElement(
    Waveform({
      accessibilityLabel: 'Waveform',
      data: { channels: [[-1, 0, 1]], kind: 'static' },
      height: 20,
      progress: 0.75,
      progressColor: '#overlay',
      range: { end: 0.5, start: 0.2 },
      width: 100,
    }),
  );
  const content = asTestElement(waveform.children[0]);
  const overlays = content.children
    .filter(isTestElement)
    .filter((child) => child.props.style?.backgroundColor === '#overlay');

  expect(overlays).toHaveLength(2);
  expect(overlays[0]?.props.style).toMatchObject({ left: 0, opacity: 0.12, width: 75 });
  expect(overlays[1]?.props.style).toMatchObject({ left: 20, opacity: 0.2, width: 30 });

  const rangeOnlyWaveform = asTestElement(
    Waveform({
      accessibilityLabel: 'Waveform',
      data: { channels: [[-1, 0, 1]], kind: 'static' },
      height: 20,
      progressColor: '#overlay',
      range: { end: 0.5, start: 0.2 },
      width: 100,
    }),
  );
  const rangeOnlyContent = asTestElement(rangeOnlyWaveform.children[0]);
  const rangeOnlyOverlays = rangeOnlyContent.children
    .filter(isTestElement)
    .filter((child) => child.props.style?.backgroundColor === '#overlay');

  expect(rangeOnlyOverlays).toHaveLength(1);
  expect(rangeOnlyOverlays[0]?.props.style).toMatchObject({ left: 20, opacity: 0.2, width: 30 });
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

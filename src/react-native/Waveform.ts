import { createElement, useState } from 'react';
import { type GestureResponderEvent, Pressable, View } from 'react-native';

import { createWaveformGeometry } from '../features/waveform/createWaveformGeometry.js';

import { renderWaveformChannels } from './renderWaveformChannels.js';
import type { WaveformProps } from './types.js';

/*** Render a bounded source-neutral waveform using React Native primitives that also map to the web. */
export function Waveform(props: WaveformProps) {
  const [pressStart, setPressStart] = useState<number | undefined>(undefined);
  const geometry = createWaveformGeometry(
    props.data,
    props.width,
    props.height,
    props.maximumColumns ?? Math.max(1, Math.floor(props.width)),
  );
  const interactive = props.onRangeChange !== undefined || props.onSeek !== undefined;
  const progress = props.progress === undefined ? undefined : clampProgress(props.progress);
  const cursor = props.cursor === undefined ? undefined : clampProgress(props.cursor);
  const interactionProps = createInteractionProps(props, progress, pressStart, setPressStart);
  const content = createWaveformContent(props, geometry, progress, cursor);

  return createElement(
    Pressable,
    {
      accessibilityActions: interactive
        ? [{ name: 'decrement' }, { name: 'increment' }]
        : undefined,
      accessibilityLabel: props.accessibilityLabel,
      accessibilityRole: interactive ? 'adjustable' : 'image',
      accessible: true,
      disabled: !interactive,
      ...interactionProps,
      style: [
        { height: props.height, overflow: 'hidden', position: 'relative', width: props.width },
        props.style,
      ],
    },
    content,
  );
}

/*** Compose press and accessibility handlers that emit, but never own, controlled signal state. */
function createInteractionProps(
  props: WaveformProps,
  progress: number | undefined,
  pressStart: number | undefined,
  setPressStart: (value: number | undefined) => void,
) {
  return {
    onAccessibilityAction: ({
      nativeEvent,
    }: {
      readonly nativeEvent: { readonly actionName: string };
    }) => {
      if (props.onSeek === undefined) return;
      props.onSeek(clampProgress((progress ?? 0) + accessibilityDelta(nativeEvent.actionName)));
    },
    onPressIn: (event: GestureResponderEvent) => {
      setPressStart(eventToProgress(event, props.width));
    },
    onPressOut: (event: GestureResponderEvent) => {
      setPressStart(undefined);
      notifyInteraction(props, pressStart, eventToProgress(event, props.width));
    },
  };
}

/*** Compose rendered signal, controlled overlays, and cursor without introducing a playback provider. */
function createWaveformContent(
  props: WaveformProps,
  geometry: ReturnType<typeof createWaveformGeometry>,
  progress: number | undefined,
  cursor: number | undefined,
) {
  const color = props.color ?? '#5b5bd6';
  const overlayColor = props.progressColor ?? '#2f2f8f';

  return createElement(
    View,
    { style: { height: props.height, position: 'absolute', width: props.width } },
    ...geometry.channels.flatMap((channel, channelIndex) =>
      renderWaveformChannels({
        barGap: props.barGap ?? 1,
        channelCount: geometry.channels.length,
        channelIndex,
        color,
        columns: channel.columns,
        height: props.height,
        variant: props.variant ?? 'bars',
      }),
    ),
    progress === undefined
      ? undefined
      : renderOverlay(0, progress, progress, props.width, props.height, overlayColor),
    renderOverlay(
      props.range === undefined ? undefined : clampProgress(props.range.start),
      props.range === undefined ? undefined : clampProgress(props.range.end),
      undefined,
      props.width,
      props.height,
      overlayColor,
    ),
    renderCursor(cursor, props.width, props.height, props.cursorColor ?? '#111111'),
  );
}

/*** Render controlled progress or selected-range overlays without owning signal state. */
function renderOverlay(
  start: number | undefined,
  end: number | undefined,
  progress: number | undefined,
  width: number,
  height: number,
  color: string,
) {
  if (start === undefined) return undefined;
  const resolvedEnd = progress ?? end ?? start;

  return createElement(View, {
    key: progress === undefined ? 'range' : 'progress',
    pointerEvents: 'none',
    style: {
      backgroundColor: color,
      height,
      left: width * Math.min(start, resolvedEnd),
      opacity: progress === undefined ? 0.2 : 0.12,
      position: 'absolute',
      top: 0,
      width: width * Math.abs(resolvedEnd - start),
    },
  });
}

/*** Render a caller-supplied cursor without coupling the component to a playback clock. */
function renderCursor(cursor: number | undefined, width: number, height: number, color: string) {
  if (cursor === undefined) return undefined;

  return createElement(View, {
    key: 'cursor',
    pointerEvents: 'none',
    style: {
      backgroundColor: color,
      height,
      left: width * cursor,
      position: 'absolute',
      top: 0,
      width: 1,
    },
  });
}

/*** Emit only controlled seek or range updates from a completed press gesture. */
function notifyInteraction(props: WaveformProps, start: number | undefined, end: number) {
  if (props.onRangeChange !== undefined && start !== undefined && start !== end) {
    props.onRangeChange({ end: Math.max(start, end), start: Math.min(start, end) });
    return;
  }

  props.onSeek?.(end);
}

/*** Translate a native press coordinate into the normalized controlled interaction contract. */
function eventToProgress(event: GestureResponderEvent, width: number): number {
  return clampProgress(event.nativeEvent.locationX / width);
}

/*** Map accessible adjustment actions to a small normalized seek increment. */
function accessibilityDelta(actionName: string): number {
  return actionName === 'increment' ? 0.05 : -0.05;
}

/*** Keep controlled cursor, progress, and interaction values inside the rendered signal bounds. */
function clampProgress(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
}

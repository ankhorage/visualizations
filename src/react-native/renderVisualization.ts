import { createElement } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

/*** Render the shared accessible, bounded React Native container used by source-neutral visualizations. */
export function renderVisualization({
  accessibilityLabel,
  children,
  height,
  style,
  width,
}: RenderVisualizationInput) {
  return createElement(
    View,
    {
      accessibilityLabel,
      accessibilityRole: 'image',
      accessible: true,
      style: [{ height, overflow: 'hidden', position: 'relative', width }, style],
    },
    ...children,
  );
}

interface RenderVisualizationInput {
  readonly accessibilityLabel: string;
  readonly children: readonly ReturnType<typeof createElement>[];
  readonly height: number;
  readonly style: StyleProp<ViewStyle> | undefined;
  readonly width: number;
}

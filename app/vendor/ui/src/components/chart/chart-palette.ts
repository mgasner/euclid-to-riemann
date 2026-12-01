import type { CSSProperties } from "react";

export const chartPalette = [
  "var(--background-color-chart-1)",
  "var(--background-color-chart-2)",
  "var(--background-color-chart-3)",
  "var(--background-color-chart-4)",
  "var(--background-color-chart-5)",
  "var(--background-color-chart-6)",
] as const;

export type ChartColor = (typeof chartPalette)[number] | "var(--background-color-chart-other)";

export type ChartSeries = {
  key: string;
  label: string;
  /** Assign by stable series identity, rather than a filtered row's position. */
  color: ChartColor;
};

export function chartSwatchStyle(
  color: ChartColor,
): CSSProperties & { "--chart-swatch": ChartColor } {
  return { "--chart-swatch": color };
}

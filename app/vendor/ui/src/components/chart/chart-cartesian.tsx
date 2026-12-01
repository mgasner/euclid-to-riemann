import {
  Area,
  Bar,
  BarStack,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ChartSeries } from "./chart-palette";
import { ChartTooltipContent } from "./chart-tooltip";

export type ChartDatum = Readonly<Record<string, string | number | null>>;
export type ChartCartesianProps = {
  data: readonly ChartDatum[];
  categoryKey: string;
  series: readonly ChartSeries[];
  type?: "bar" | "line" | "area";
  stacked?: boolean;
  grid?: boolean;
  formatValue?: (value: number) => string;
  formatCategory?: (value: string) => string;
};

const axisTick = { fill: "var(--text-color-neutral-subtle)", fontSize: "var(--text-sm)" };
const margin = { bottom: 0, left: 0, right: 12, top: 8 };
function formatNumber(value: number) {
  return value.toLocaleString();
}
function formatLabel(value: string) {
  return value;
}

/** Shared Cartesian presentation for already-shaped data. Missing values remain gaps. */
export function ChartCartesian({
  data,
  categoryKey,
  series,
  type = "bar",
  stacked = false,
  grid = true,
  formatValue = formatNumber,
  formatCategory = formatLabel,
}: ChartCartesianProps) {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
      <ComposedChart accessibilityLayer data={[...data]} margin={margin}>
        {grid ? (
          <CartesianGrid vertical={false} stroke="var(--border-color-neutral-subtle)" />
        ) : null}
        <XAxis
          dataKey={categoryKey}
          axisLine={false}
          tickLine={false}
          tick={axisTick}
          tickMargin={8}
          minTickGap={24}
          tickFormatter={formatCategory}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={axisTick}
          tickMargin={8}
          width={64}
          tickFormatter={formatValue}
        />
        <Tooltip
          isAnimationActive={false}
          cursor={
            type === "bar"
              ? { fill: "var(--background-color-tint)" }
              : { stroke: "var(--border-color-neutral-subtle)" }
          }
          content={({ active, label, payload }) => {
            if (!active) return null;
            const items = series.flatMap((item) => {
              const point = payload.find((entry) => entry.dataKey === item.key);
              if (typeof point?.value !== "number") return [];
              return [
                {
                  color: item.color,
                  key: item.key,
                  label: item.label,
                  value: formatValue(point.value),
                },
              ];
            });
            return (
              <ChartTooltipContent
                label={label === undefined ? undefined : formatCategory(String(label))}
                items={items}
              />
            );
          }}
        />
        {type === "bar" && stacked ? (
          <BarStack radius={2}>
            {series.map((item) => (
              <Bar
                key={item.key}
                dataKey={item.key}
                name={item.label}
                fill={item.color}
                maxBarSize={40}
                isAnimationActive={false}
              />
            ))}
          </BarStack>
        ) : (
          series.map((item) => {
            if (type === "line")
              return (
                <Line
                  key={item.key}
                  dataKey={item.key}
                  name={item.label}
                  stroke={item.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, stroke: "var(--background-color-layer-1)" }}
                  type="linear"
                  isAnimationActive={false}
                />
              );
            if (type === "area")
              return (
                <Area
                  key={item.key}
                  dataKey={item.key}
                  name={item.label}
                  stroke={item.color}
                  fill={item.color}
                  fillOpacity={0.16}
                  activeDot={{ r: 4, stroke: "var(--background-color-layer-1)" }}
                  strokeWidth={2}
                  type="linear"
                  stackId={stacked ? "values" : undefined}
                  isAnimationActive={false}
                />
              );
            return (
              <Bar
                key={item.key}
                dataKey={item.key}
                name={item.label}
                fill={item.color}
                radius={2}
                maxBarSize={40}
                isAnimationActive={false}
              />
            );
          })
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}

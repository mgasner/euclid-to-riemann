import { chartSwatchStyle } from "./chart-palette";
import type { ChartSeries } from "./chart-palette";

export function ChartLegend({ series }: { series: readonly ChartSeries[] }) {
  return (
    <ul
      aria-label="Chart legend"
      className="m-0 flex list-none flex-wrap items-center gap-x-4 gap-y-2 p-0 text-base text-neutral-subtle"
      data-slot="chart-legend"
    >
      {series.map((item) => (
        <li key={item.key} className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-sm bg-(--chart-swatch)"
            style={chartSwatchStyle(item.color)}
          />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

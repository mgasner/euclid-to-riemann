import type { ReactNode } from "react";

import type { ChartColor } from "./chart-palette";
import { chartSwatchStyle } from "./chart-palette";

export type ChartTooltipItem = { key: string; label: string; value: ReactNode; color: ChartColor };

/** Presentation only: consumers format dates, money, units, and totals before rendering. */
export function ChartTooltipContent({
  label,
  items,
}: {
  label?: ReactNode;
  items: readonly ChartTooltipItem[];
}) {
  if (items.length === 0) return null;
  return (
    <div
      className="min-w-36 max-w-xs px-3 py-2 text-base text-neutral-strong material-menu"
      data-slot="chart-tooltip"
    >
      {label === undefined ? null : <div className="mb-2">{label}</div>}
      <dl className="m-0 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5">
        {items.map((item) => (
          <TooltipRow key={item.key} item={item} />
        ))}
      </dl>
    </div>
  );
}

function TooltipRow({ item }: { item: ChartTooltipItem }) {
  return (
    <>
      <dt className="flex min-w-0 items-center gap-2 text-base text-neutral-subtle">
        <span
          aria-hidden
          className="size-2 shrink-0 rounded-sm bg-(--chart-swatch)"
          style={chartSwatchStyle(item.color)}
        />
        <span className="min-w-0 break-words">{item.label}</span>
      </dt>
      <dd className="m-0 text-right text-base tabular-nums">{item.value}</dd>
    </>
  );
}

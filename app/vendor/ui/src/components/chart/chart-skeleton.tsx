import { Skeleton } from "../skeleton/skeleton";

const barHeights = ["h-2/5", "h-3/5", "h-1/2", "h-4/5", "h-2/3", "h-1/3", "h-1/2"];

export function ChartSkeleton({
  type = "bar",
  stacked = false,
}: {
  type?: "bar" | "line" | "area";
  stacked?: boolean;
}) {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col gap-2 pt-2 pr-3 pb-2 pl-16"
      data-slot="chart-skeleton"
    >
      <div className="relative min-h-0 flex-1 border-b border-neutral-subtle">
        <div className="absolute inset-0 flex flex-col justify-between">
          <div className="border-t border-neutral-subtle" />
          <div className="border-t border-neutral-subtle" />
          <div className="border-t border-neutral-subtle" />
        </div>
        {type === "bar" ? (
          <div className="relative flex h-full items-end justify-around gap-3 px-2">
            {barHeights.map((height, index) => (
              <div
                key={index}
                className={`flex min-w-0 flex-1 items-end justify-center gap-1 ${height}`}
              >
                <Skeleton className="h-full w-full max-w-10" />
                {stacked ? null : <Skeleton className="h-2/3 w-full max-w-10" />}
              </div>
            ))}
          </div>
        ) : (
          <svg
            viewBox="0 0 600 200"
            preserveAspectRatio="none"
            className="relative h-full w-full animate-pulse motion-reduce:animate-none"
          >
            {type === "area" ? (
              <path
                d="M0 150 L100 120 L200 145 L300 60 L400 85 L500 35 L600 70 V200 H0 Z"
                fill="var(--background-color-tint)"
              />
            ) : null}
            <path
              d="M0 150 L100 120 L200 145 L300 60 L400 85 L500 35 L600 70"
              fill="none"
              stroke="var(--border-color-neutral-strong)"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
      </div>
      <div className="flex justify-around gap-3">
        {barHeights.map((_, index) => (
          <Skeleton key={index} className="h-3 w-6" />
        ))}
      </div>
    </div>
  );
}

import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { Empty } from "../empty/empty";
import { ChartSkeleton } from "./chart-skeleton";

export type ChartFrameProps = Omit<ComponentProps<"figure">, "title"> & {
  title: string;
  description?: ReactNode;
  legend?: ReactNode;
  state?: "ready" | "loading" | "empty" | "error";
  emptyMessage?: string;
  errorMessage?: string;
  action?: ReactNode;
  height?: "sm" | "md" | "lg" | number;
  hideCaption?: boolean;
  loading?: ReactNode;
};

const heights = { lg: "h-80", md: "h-64", sm: "h-44" };

export function ChartFrame({
  title,
  description,
  legend,
  state = "ready",
  emptyMessage = "No data for this period",
  errorMessage = "Could not load chart",
  action,
  height = "md",
  hideCaption = false,
  className,
  children,
  loading = <ChartSkeleton />,
  ...props
}: ChartFrameProps) {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <figure
      {...props}
      aria-labelledby={titleId}
      aria-describedby={description === undefined ? undefined : descriptionId}
      aria-busy={state === "loading" || undefined}
      className={cn("m-0 flex min-w-0 flex-col gap-3 text-base text-neutral-strong", className)}
      data-slot="chart-frame"
    >
      <figcaption className={hideCaption ? "sr-only" : "flex items-start justify-between gap-3"}>
        <div className="min-w-0">
          <div id={titleId}>{title}</div>
          {description === undefined ? null : (
            <div id={descriptionId} className="mt-1 text-base text-neutral-subtle">
              {description}
            </div>
          )}
        </div>
        {action}
      </figcaption>
      <div
        className={cn(
          "relative min-w-0 [&_.recharts-surface_[tabindex='-1']:focus]:outline-none [&_.recharts-tooltip-wrapper:focus]:outline-none [&_.recharts-surface:focus:not(:focus-visible)]:outline-none [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:outline-offset-2 [&_.recharts-surface:focus-visible]:outline-(--ring-color-neutral-strong)",
          typeof height === "number" ? undefined : heights[height],
        )}
        style={typeof height === "number" ? { height } : undefined}
        data-slot="chart-plot"
      >
        {state === "ready" ? children : null}
        {state === "loading" ? (
          <div role="status" aria-label={`Loading ${title}`} className="h-full">
            {loading}
          </div>
        ) : null}
        {state === "empty" ? (
          <Empty title={emptyMessage} className="h-full justify-center" />
        ) : null}
        {state === "error" ? (
          <div
            role="alert"
            className="flex h-full items-center justify-center text-center text-base text-danger"
          >
            {errorMessage}
          </div>
        ) : null}
      </div>
      {state === "ready" ? legend : null}
    </figure>
  );
}

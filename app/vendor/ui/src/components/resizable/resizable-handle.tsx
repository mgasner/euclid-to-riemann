import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type ResizableHandleProps = Omit<ComponentProps<"div">, "role"> & {
  orientation?: "horizontal" | "vertical";
  variant?: "pane" | "column";
  dragging?: boolean;
  /**
   * A pane handle draws its own resting line; turn it off when an edge it sits on already shows
   * one.
   */
  divider?: boolean;
};

export function ResizableHandle({
  className,
  orientation = "vertical",
  variant = "pane",
  dragging = false,
  divider = true,
  ...props
}: ResizableHandleProps) {
  return (
    <div
      aria-orientation={orientation}
      className={cn(
        "group/resizable-handle relative touch-none outline-none select-none",
        orientation === "horizontal" ? "cursor-ns-resize" : "cursor-ew-resize",
        variant === "pane" &&
          (orientation === "horizontal"
            ? "before:absolute before:inset-x-0 before:top-1/2 before:h-full before:min-h-2 before:-translate-y-1/2 before:content-['']"
            : "before:absolute before:inset-y-0 before:left-1/2 before:w-full before:min-w-2 before:-translate-x-1/2 before:content-['']"),
        className,
      )}
      data-slot="resizable-handle"
      data-dragging={dragging || undefined}
      role="separator"
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute",
          divider && "bg-(--border-color-neutral-subtle)",
          variant === "column"
            ? "inset-y-0 left-1/2 w-px opacity-0 group-hover/list-items:opacity-100 group-focus-within/list-items:opacity-100 group-data-[dragging]/resizable-handle:opacity-100 group-hover/resizable-handle:bg-accent group-focus-visible/resizable-handle:bg-accent group-data-[dragging]/resizable-handle:bg-accent"
            : "after:absolute after:inset-0 after:opacity-0 after:transition-opacity after:content-[''] group-hover/resizable-handle:after:opacity-100 group-focus-visible/resizable-handle:after:opacity-100 group-active/resizable-handle:after:opacity-100 motion-reduce:after:transition-none",
          variant === "pane" &&
            (orientation === "horizontal"
              ? "inset-x-0 top-1/2 h-px -translate-y-1/2 after:bg-[linear-gradient(to_right,transparent_0%,var(--ring-color-info-strong)_35%,var(--ring-color-info-strong)_65%,transparent_100%)]"
              : "inset-y-0 left-1/2 w-px -translate-x-1/2 after:bg-[linear-gradient(to_bottom,transparent_0%,var(--ring-color-info-strong)_35%,var(--ring-color-info-strong)_65%,transparent_100%)]"),
        )}
      />
    </div>
  );
}

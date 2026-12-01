import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export function Card({
  className,
  interactive = false,
  radius = "xl",
  ...props
}: ComponentProps<"div"> & {
  interactive?: boolean;
  /** Small tiles in a dense grid use the tighter `lg` corner. */
  radius?: "lg" | "xl";
}) {
  return (
    <div
      {...props}
      className={cn(
        "material-medium min-w-0",
        radius === "lg" && "rounded-lg",
        interactive &&
          "relative isolate before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] hover:before:bg-tint-subtle has-[:focus-visible]:before:bg-tint-subtle active:before:bg-tint",
        className,
      )}
      data-slot="card"
    />
  );
}

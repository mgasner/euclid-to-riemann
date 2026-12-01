import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type KbdProps = ComponentProps<"kbd"> & {
  /** `outline` is the hairline keycap of legends such as the command palette footer. */
  variant?: "filled" | "outline";
};

export function Kbd({ className, variant = "filled", ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        "pointer-events-none inline-flex h-4 min-w-4 items-center justify-center font-sans text-sm leading-none tracking-wide text-neutral-weak select-none",
        variant === "filled"
          ? "rounded-sm bg-tint-subtle px-1"
          : "rounded-[4px] border-[0.5px] border-neutral px-0.5",
        className,
      )}
      {...props}
    />
  );
}

import {
  IconChevronDownOutline18,
  IconChevronExpandYOutline18,
  IconChevronLeftOutline18,
  IconChevronRightOutline18,
  IconChevronUpOutline18,
} from "nucleo-ui-outline-18";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type ChevronDirection = "down" | "expand" | "left" | "right" | "up";

const ICONS = {
  down: IconChevronDownOutline18,
  expand: IconChevronExpandYOutline18,
  left: IconChevronLeftOutline18,
  right: IconChevronRightOutline18,
  up: IconChevronUpOutline18,
} satisfies Record<ChevronDirection, unknown>;

export type ChevronProps = Omit<ComponentProps<"span">, "children"> & {
  direction?: ChevronDirection;
};

/**
 * The chevron on a button that opens a menu or a select. It draws at 9px inside a 16px box, so it
 * stays quieter than the label without moving anything around it.
 */
export function Chevron({ className, direction = "down", ...props }: ChevronProps) {
  const Icon = ICONS[direction];
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-4 shrink-0 items-center justify-center transition-[opacity,rotate,transform] motion-reduce:transition-none",
        className,
      )}
      data-slot="chevron"
      {...props}
    >
      <Icon className="size-2.25" strokeWidth={2} />
    </span>
  );
}

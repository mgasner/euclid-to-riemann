import {
  IconCaretDownOutline18,
  IconCaretLeftOutline18,
  IconCaretRightOutline18,
  IconCaretUpOutline18,
} from "nucleo-ui-outline-18";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type CaretDirection = "down" | "left" | "right" | "up";

const ICONS = {
  down: IconCaretDownOutline18,
  left: IconCaretLeftOutline18,
  right: IconCaretRightOutline18,
  up: IconCaretUpOutline18,
} satisfies Record<CaretDirection, unknown>;

export type CaretProps = Omit<ComponentProps<"span">, "children"> & {
  direction?: CaretDirection;
};

/**
 * A small filled triangle for submenus, in place of a 16px chevron. It sits in a 16px box, so it
 * takes a chevron's place without moving anything around it. Buttons that open a menu keep their
 * chevron.
 */
export function Caret({ className, direction = "down", ...props }: CaretProps) {
  const Icon = ICONS[direction];
  return (
    <span
      aria-hidden
      // Half strength, like the home section carets: a hint of direction, not a second label.
      className={cn(
        "flex size-4 shrink-0 items-center justify-center opacity-50 transition-[opacity,rotate,transform] motion-reduce:transition-none",
        className,
      )}
      data-slot="caret"
      {...props}
    >
      <Icon className="size-2.5 [&>path]:fill-current" strokeWidth={0} />
    </span>
  );
}

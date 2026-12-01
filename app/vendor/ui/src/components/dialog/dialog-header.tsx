import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type DialogHeaderProps = ComponentProps<"div">;

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      className={cn("flex flex-col gap-2 pr-8 text-left", className)}
      data-slot="dialog-header"
      {...props}
    />
  );
}

import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type SheetHeaderProps = ComponentProps<"div">;

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      className={cn("flex flex-col gap-2 pr-8", className)}
      data-slot="sheet-header"
      {...props}
    />
  );
}

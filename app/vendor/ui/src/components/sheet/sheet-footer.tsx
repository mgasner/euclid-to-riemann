import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type SheetFooterProps = ComponentProps<"div">;

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      data-slot="sheet-footer"
      {...props}
    />
  );
}

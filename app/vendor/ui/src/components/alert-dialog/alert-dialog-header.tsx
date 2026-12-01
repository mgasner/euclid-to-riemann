import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type AlertDialogHeaderProps = ComponentProps<"div">;

export function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      className={cn(
        "grid place-items-center gap-2 text-center",
        "has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr]",
        "sm:group-data-[layout=default]/alert-dialog:place-items-start sm:group-data-[layout=default]/alert-dialog:text-left",
        className,
      )}
      data-slot="alert-dialog-header"
      {...props}
    />
  );
}

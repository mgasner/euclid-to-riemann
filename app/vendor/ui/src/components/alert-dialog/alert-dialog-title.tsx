import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { cn } from "../../lib/cn";

export type AlertDialogTitleProps = AlertDialogPrimitive.Title.Props;

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      className={cn("text-lg text-neutral-strong", className)}
      data-slot="alert-dialog-title"
      {...props}
    />
  );
}

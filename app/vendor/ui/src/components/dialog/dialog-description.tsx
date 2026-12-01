import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "../../lib/cn";

export type DialogDescriptionProps = DialogPrimitive.Description.Props;

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      className={cn("text-base text-neutral-subtle", className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

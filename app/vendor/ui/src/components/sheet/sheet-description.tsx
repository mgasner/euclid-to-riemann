import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "../../lib/cn";

export type SheetDescriptionProps = DialogPrimitive.Description.Props;

export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <DialogPrimitive.Description
      className={cn("text-base text-neutral-subtle", className)}
      data-slot="sheet-description"
      {...props}
    />
  );
}

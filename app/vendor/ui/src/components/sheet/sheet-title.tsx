import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "../../lib/cn";

export type SheetTitleProps = DialogPrimitive.Title.Props;

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <DialogPrimitive.Title
      className={cn("text-lg text-neutral-strong", className)}
      data-slot="sheet-title"
      {...props}
    />
  );
}

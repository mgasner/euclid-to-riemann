import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

export type SheetCloseProps = DialogPrimitive.Close.Props;

export function SheetClose(props: SheetCloseProps) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />;
}

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

export type SheetRootProps = DialogPrimitive.Root.Props;

export function SheetRoot(props: SheetRootProps) {
  return <DialogPrimitive.Root data-slot="sheet-root" {...props} />;
}

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

export type SheetTriggerProps = DialogPrimitive.Trigger.Props;

export function SheetTrigger(props: SheetTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

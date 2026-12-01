import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { ModalBackdrop } from "../dialog/modal-backdrop";

export type SheetOverlayProps = DialogPrimitive.Backdrop.Props;

export function SheetOverlay({ className, ...props }: SheetOverlayProps) {
  return (
    <DialogPrimitive.Backdrop
      className={className}
      data-slot="sheet-overlay"
      render={<ModalBackdrop duration={200} />}
      {...props}
    />
  );
}

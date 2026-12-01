import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { ModalBackdrop } from "./modal-backdrop";

export type DialogOverlayProps = DialogPrimitive.Backdrop.Props;

export function DialogOverlay(props: DialogOverlayProps) {
  return (
    <DialogPrimitive.Backdrop data-slot="dialog-overlay" render={<ModalBackdrop />} {...props} />
  );
}

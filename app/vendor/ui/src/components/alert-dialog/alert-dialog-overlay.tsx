import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { ModalBackdrop } from "../dialog/modal-backdrop";

export type AlertDialogOverlayProps = AlertDialogPrimitive.Backdrop.Props;

export function AlertDialogOverlay(props: AlertDialogOverlayProps) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      render={<ModalBackdrop />}
      {...props}
    />
  );
}

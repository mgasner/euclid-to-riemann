import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { usePopupContainer } from "../../lib/popup-container";

export type AlertDialogPortalProps = AlertDialogPrimitive.Portal.Props;

export function AlertDialogPortal({ container, ...props }: AlertDialogPortalProps) {
  const popupContainer = usePopupContainer();
  return (
    <AlertDialogPrimitive.Portal
      data-slot="alert-dialog-portal"
      container={container ?? popupContainer}
      {...props}
    />
  );
}

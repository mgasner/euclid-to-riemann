import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { usePopupContainer } from "../../lib/popup-container";

export type DialogPortalProps = DialogPrimitive.Portal.Props;

export function DialogPortal({ container, ...props }: DialogPortalProps) {
  const popupContainer = usePopupContainer();
  return (
    <DialogPrimitive.Portal
      data-slot="dialog-portal"
      container={container ?? popupContainer}
      {...props}
    />
  );
}

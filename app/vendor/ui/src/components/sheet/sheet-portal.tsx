import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { usePopupContainer } from "../../lib/popup-container";

export type SheetPortalProps = DialogPrimitive.Portal.Props;

export function SheetPortal({ container, ...props }: SheetPortalProps) {
  const popupContainer = usePopupContainer();
  return (
    <DialogPrimitive.Portal
      data-slot="sheet-portal"
      container={container ?? popupContainer}
      {...props}
    />
  );
}

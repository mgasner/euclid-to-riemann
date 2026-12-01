import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { IconXmarkOutline18 } from "nucleo-ui-outline-18";

import { Button } from "../button/button";
import { DialogOverlay } from "./dialog-overlay";
import { DialogPortal } from "./dialog-portal";
import { ModalPanel } from "./modal-panel";

export type DialogContentProps = DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
};

export function DialogContent({ children, showCloseButton = true, ...props }: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup data-slot="dialog-content" render={<ModalPanel />} {...props}>
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                aria-label="Close"
                className="absolute top-4 right-4"
                leading={<IconXmarkOutline18 aria-hidden strokeWidth={1.7} />}
                size="sm"
                variant="ghost"
              />
            }
          />
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

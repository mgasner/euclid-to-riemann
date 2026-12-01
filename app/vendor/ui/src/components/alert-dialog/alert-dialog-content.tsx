import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { cn } from "../../lib/cn";
import { ModalPanel } from "../dialog/modal-panel";
import { AlertDialogOverlay } from "./alert-dialog-overlay";
import { AlertDialogPortal } from "./alert-dialog-portal";

export type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props & {
  layout?: "centered" | "default";
};

export function AlertDialogContent({
  className,
  layout = "default",
  ...props
}: AlertDialogContentProps) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        className={cn("group/alert-dialog data-[layout=centered]:max-w-sm", className)}
        data-layout={layout}
        data-slot="alert-dialog-content"
        render={<ModalPanel />}
        {...props}
      />
    </AlertDialogPortal>
  );
}

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

export type AlertDialogRootProps = AlertDialogPrimitive.Root.Props;

export function AlertDialogRoot(props: AlertDialogRootProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog-root" {...props} />;
}

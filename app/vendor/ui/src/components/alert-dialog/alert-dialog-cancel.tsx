import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { Button } from "../button/button";
import type { ButtonProps } from "../button/button";

export type AlertDialogCancelProps = AlertDialogPrimitive.Close.Props &
  Pick<ButtonProps, "size" | "tone" | "variant">;

export function AlertDialogCancel({
  size,
  tone,
  variant = "outline",
  ...props
}: AlertDialogCancelProps) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      render={<Button size={size} tone={tone} variant={variant} />}
      {...props}
    />
  );
}

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";

import { Button } from "../button/button";
import type { ButtonProps } from "../button/button";

export type AlertDialogActionProps = AlertDialogPrimitive.Close.Props &
  Pick<ButtonProps, "size" | "tone" | "variant">;

export function AlertDialogAction({
  size,
  tone,
  variant = "solid",
  ...props
}: AlertDialogActionProps) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-action"
      render={<Button size={size} tone={tone} variant={variant} />}
      {...props}
    />
  );
}

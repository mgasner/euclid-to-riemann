import type { ComponentProps } from "react";

import { IconTile } from "../icon-tile/icon-tile";

export type AlertDialogMediaProps = ComponentProps<"span"> & { tone?: "neutral" | "danger" };

export function AlertDialogMedia({ className, tone = "neutral", ...props }: AlertDialogMediaProps) {
  return (
    <IconTile
      {...props}
      className={className === undefined ? "mb-2" : `mb-2 ${className}`}
      data-slot="alert-dialog-media"
      size="xl"
      tone={tone}
    />
  );
}

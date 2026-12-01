import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";

export type AlertDialogFooterProps = ComponentProps<"div"> & {
  /**
   * Secondary content pinned to the start of the footer, such as a "Do not show me again" checkbox.
   * It sits left of the actions on wider screens and above them when they stack.
   */
  leading?: ReactNode;
};

export function AlertDialogFooter({
  children,
  className,
  leading,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 *:max-sm:w-full sm:flex-row sm:justify-end",
        "sm:group-data-[layout=centered]/alert-dialog:justify-center",
        className,
      )}
      data-slot="alert-dialog-footer"
      {...props}
    >
      {leading === undefined || leading === null ? null : (
        <div
          className="order-last flex min-w-0 items-center justify-center sm:order-none sm:me-auto sm:justify-start"
          data-slot="alert-dialog-footer-leading"
        >
          {leading}
        </div>
      )}
      {children}
    </div>
  );
}

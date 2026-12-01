import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type ModalPanelProps = ComponentProps<"div">;

/** Shared centered surface for dialogs that retain distinct Base UI behavior. */
export function ModalPanel({ className, ...props }: ModalPanelProps) {
  return (
    <div
      className={cn(
        "fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[30rem] -translate-x-1/2 -translate-y-1/2 gap-6 overflow-y-auto p-6 text-base text-neutral-strong outline-none material-modal",
        "transition-[opacity,scale] duration-150 ease-out-expo",
        "data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
        "data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 motion-reduce:transition-none",
        className,
      )}
      data-slot="modal-panel"
      {...props}
    />
  );
}

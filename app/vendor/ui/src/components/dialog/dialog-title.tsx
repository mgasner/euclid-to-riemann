import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "../../lib/cn";

export type DialogTitleProps = DialogPrimitive.Title.Props & {
  /** `display` is the larger heading of a dialog that announces something, such as an announcement. */
  size?: "default" | "display";
};

export function DialogTitle({ className, size = "default", ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      className={cn(
        "text-neutral-strong",
        size === "display" ? "font-display text-xl font-medium tracking-tight" : "text-lg",
        className,
      )}
      data-slot="dialog-title"
      {...props}
    />
  );
}

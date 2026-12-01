import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { IconXmarkOutline18 } from "nucleo-ui-outline-18";

import { cn } from "../../lib/cn";
import { Button } from "../button/button";
import { sheetAttached, sheetInsetStyle } from "./sheet-inset";
import type { SheetInset } from "./sheet-inset";
import { SheetOverlay } from "./sheet-overlay";
import { SheetPortal } from "./sheet-portal";
import type { SheetPortalProps } from "./sheet-portal";

export type SheetSide = "top" | "right" | "bottom" | "left";

export type SheetContentProps = DialogPrimitive.Popup.Props & {
  /** Panel spacing, uniform or per edge. Omitted edges default to zero; backdrop stays full-size. */
  inset?: SheetInset;
  portalContainer?: SheetPortalProps["container"];
  showCloseButton?: boolean;
  side?: SheetSide;
};

export function SheetContent({
  children,
  className,
  inset = 16,
  portalContainer,
  showCloseButton = true,
  side = "right",
  style,
  ...props
}: SheetContentProps) {
  const offsets = sheetInsetStyle(inset, side);
  const sheetStyle: DialogPrimitive.Popup.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...offsets, ...style(state) })
      : { ...offsets, ...style };

  return (
    <SheetPortal container={portalContainer}>
      <SheetOverlay />
      <DialogPrimitive.Popup
        className={cn(
          "fixed z-50 flex flex-col overflow-hidden text-base text-neutral-strong outline-none material-fullscreen",
          sheetAttached(inset, side) &&
            "data-[side=left]:!w-72 data-[side=right]:!w-72 data-[side=left]:max-w-[calc(100%-max(2rem,calc(var(--sheet-left)+var(--sheet-right))))] data-[side=right]:max-w-[calc(100%-max(2rem,calc(var(--sheet-left)+var(--sheet-right))))]",
          "transition-[opacity,translate] duration-200 ease-in-out motion-reduce:transition-none",
          "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
          "data-[side=left]:top-[var(--sheet-top)] data-[side=left]:bottom-[var(--sheet-bottom)] data-[side=left]:left-[var(--sheet-left)] data-[side=left]:w-[min(24rem,calc(100%-var(--sheet-left)-var(--sheet-right)))]",
          "data-[side=left]:data-[starting-style]:-translate-x-[calc(100%+var(--sheet-left))] data-[side=left]:data-[ending-style]:-translate-x-[calc(100%+var(--sheet-left))]",
          "data-[side=right]:top-[var(--sheet-top)] data-[side=right]:bottom-[var(--sheet-bottom)] data-[side=right]:right-[var(--sheet-right)] data-[side=right]:w-[min(24rem,calc(100%-var(--sheet-left)-var(--sheet-right)))]",
          "data-[side=right]:data-[starting-style]:translate-x-[calc(100%+var(--sheet-right))] data-[side=right]:data-[ending-style]:translate-x-[calc(100%+var(--sheet-right))]",
          "data-[side=top]:left-[var(--sheet-left)] data-[side=top]:right-[var(--sheet-right)] data-[side=top]:top-[var(--sheet-top)] data-[side=top]:max-h-[calc(100%-var(--sheet-top)-var(--sheet-bottom))]",
          "data-[side=top]:data-[starting-style]:-translate-y-[calc(100%+var(--sheet-top))] data-[side=top]:data-[ending-style]:-translate-y-[calc(100%+var(--sheet-top))]",
          "data-[side=bottom]:left-[var(--sheet-left)] data-[side=bottom]:right-[var(--sheet-right)] data-[side=bottom]:bottom-[var(--sheet-bottom)] data-[side=bottom]:max-h-[calc(100%-var(--sheet-top)-var(--sheet-bottom))]",
          "data-[side=bottom]:data-[starting-style]:translate-y-[calc(100%+var(--sheet-bottom))] data-[side=bottom]:data-[ending-style]:translate-y-[calc(100%+var(--sheet-bottom))]",
          className,
        )}
        data-side={side}
        data-slot="sheet-content"
        style={sheetStyle}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            data-slot="sheet-close"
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
    </SheetPortal>
  );
}

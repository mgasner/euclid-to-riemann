import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { cn } from "../../lib/cn";
import { usePopupContainer } from "../../lib/popup-container";

export type TooltipContentProps = TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">;

export function TooltipContent({
  align = "center",
  alignOffset = 0,
  className,
  side = "top",
  sideOffset = 4,
  ...props
}: TooltipContentProps) {
  const popupContainer = usePopupContainer();
  return (
    <TooltipPrimitive.Portal container={popupContainer}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="z-50"
        data-slot="tooltip-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <TooltipPrimitive.Popup
          className={cn(
            "max-w-xs origin-[var(--transform-origin)] material-medium rounded-md px-2 py-1 text-center text-sm text-pretty text-neutral-strong",
            "transition-[opacity,scale] duration-100 ease-out-expo motion-reduce:transition-none",
            "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
            className,
          )}
          data-slot="tooltip-content"
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { useState } from "react";

import { useHoverWarmth } from "../../lib/hover-warmth";

export type TooltipProps<Payload = unknown> = TooltipPrimitive.Root.Props<Payload>;

export function Tooltip<Payload = unknown>({
  disableHoverablePopup = true,
  onOpenChange,
  ...props
}: TooltipProps<Payload>) {
  // Only opens Base UI reports count for warmth; a caller that forces `open` owns its own.
  const [opened, setOpened] = useState(false);
  if (props.open === false && opened) setOpened(false);
  useHoverWarmth(opened && props.open !== false && props.disabled !== true);
  return (
    <TooltipPrimitive.Root
      disableHoverablePopup={disableHoverablePopup}
      onOpenChange={(next, details) => {
        onOpenChange?.(next, details);
        if (!details.isCanceled) setOpened(next);
      }}
      {...props}
    />
  );
}

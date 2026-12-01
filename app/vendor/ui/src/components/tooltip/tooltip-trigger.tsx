import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { useHoverTriggerDelay } from "../../lib/hover-warmth";

export type TooltipTriggerProps = TooltipPrimitive.Trigger.Props;

/** Opens at once, with no delay, while another tooltip or hover card shows or just hid. */
export function TooltipTrigger({ delay, onPointerEnter, ...props }: TooltipTriggerProps) {
  const warm = useHoverTriggerDelay(delay);
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      delay={warm.delay}
      onPointerEnter={(event) => {
        warm.onPointerEnter();
        onPointerEnter?.(event);
      }}
      {...props}
    />
  );
}

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { HOVER_OPEN_DELAY_MS, HOVER_WARM_WINDOW_MS } from "../../lib/hover-warmth";

export type TooltipProviderProps = TooltipPrimitive.Provider.Props;

/**
 * The first tooltip waits for a deliberate hover. While one shows, and for a short window after it
 * hides, moving to a neighbor opens that one at once, without its open animation.
 */
export function TooltipProvider({
  delay = HOVER_OPEN_DELAY_MS,
  timeout = HOVER_WARM_WINDOW_MS,
  ...props
}: TooltipProviderProps) {
  return <TooltipPrimitive.Provider delay={delay} timeout={timeout} {...props} />;
}

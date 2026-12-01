import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

import { cn } from "../../lib/cn";
import type { TabsListVariant } from "./tabs-list";

export type TabsIndicatorProps = TabsPrimitive.Indicator.Props & {
  variant: TabsListVariant;
};

const variantStyles = {
  line: "top-[calc(var(--active-tab-top)+var(--active-tab-height))] h-0.5 rounded-full bg-primary",
  // Solid rather than tinted: the trigger's hover tint sits on top of this, and two translucent
  // layers would compound into a darker chip whenever the active tab is also hovered.
  pill: "top-[var(--active-tab-top)] h-[var(--active-tab-height)] rounded-full bg-tint-solid",
  plain: "top-[var(--active-tab-top)] h-[var(--active-tab-height)] rounded-md bg-tint-solid",
  segmented:
    "top-[var(--active-tab-top)] h-[var(--active-tab-height)] rounded-md bg-layer-1 shadow-xs",
} as const;

export function TabsIndicator({ className, variant, ...props }: TabsIndicatorProps) {
  return (
    <TabsPrimitive.Indicator
      className={cn(
        "pointer-events-none absolute left-0 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]",
        "transition-[translate,width] duration-200 ease-out-expo motion-reduce:transition-none",
        variantStyles[variant],
        className,
      )}
      data-slot="tabs-indicator"
      renderBeforeHydration
      {...props}
    />
  );
}

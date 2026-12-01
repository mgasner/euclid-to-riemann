import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { useRef } from "react";
import type { ReactNode } from "react";

import { assignRef } from "../../lib/assign-ref";
import { cn } from "../../lib/cn";
import { useHiddenLabel } from "../../lib/use-hidden-label";
import { Tooltip } from "../tooltip/tooltip";
import { TooltipContent } from "../tooltip/tooltip-content";
import { TooltipTrigger } from "../tooltip/tooltip-trigger";

export type TabsTriggerProps = TabsPrimitive.Tab.Props & {
  tooltip?: ReactNode;
};

const triggerClassName = [
  // Sits above the indicator, which is an earlier absolutely positioned sibling.
  "relative inline-flex items-center justify-center gap-1.5 rounded-md text-base whitespace-nowrap text-neutral-subtle outline-none transition-colors select-none",
  "group-data-[label-mode=active]/tabs-list:gap-0 group-data-[label-mode=active]/tabs-list:px-[var(--tabs-compact-padding)]",
  "group-data-[label-mode=icon-only]/tabs-list:gap-0 group-data-[label-mode=icon-only]/tabs-list:px-[var(--tabs-compact-padding)]",
  "group-data-[label-mode=responsive]/tabs-list:gap-0 group-data-[label-mode=responsive]/tabs-list:px-[var(--tabs-compact-padding)]",
  "not-data-disabled:hover:text-neutral-strong data-[active]:text-neutral-strong",
  "focus-visible:ring-2 focus-visible:ring-neutral-strong focus-visible:ring-offset-2 focus-visible:ring-offset-layer-1",
  // Base UI marks the tab with `data-disabled` rather than the native attribute, so `:disabled`
  // never matches. Pointer events stay on so the cursor reads; the primitive blocks activation.
  "data-disabled:cursor-not-allowed data-disabled:opacity-40",
  "[&>svg]:size-4 [&>svg]:shrink-0",
  // Explicit sizes match buttons; compact label modes keep their own padding at every size.
  "h-6 px-2 group-data-[size=sm]/tabs-list:h-7 group-data-[size=md]/tabs-list:h-8",
  "group-data-[label-mode=all]/tabs-list:group-data-[explicit-size=sm]/tabs-list:px-2.5 group-data-[label-mode=all]/tabs-list:group-data-[explicit-size=md]/tabs-list:px-3",
  "group-data-[layout=hug]/tabs-list:flex-none group-data-[layout=fill]/tabs-list:flex-1",
  // Only hover is painted here. Selection belongs to the indicator so it can move between tabs.
  // Plain hover stays a step lighter than the selected chip, so pointing at one tab never looks
  // like a second selection beside the real one.
  "group-data-[variant=plain]/tabs-list:not-data-disabled:hover:bg-tint-subtle",
  "group-data-[variant=plain]/tabs-list:data-[active]:bg-tint-solid group-data-[variant=plain]/tabs-list:data-[active]:hover:bg-tint-solid",
  // Pills keep the sliding indicator for the selected tab; unselected ones keep a hairline so each
  // still reads as a pill.
  "group-data-[variant=pill]/tabs-list:rounded-full group-data-[variant=pill]/tabs-list:px-3",
  "group-data-[variant=pill]/tabs-list:not-data-active:ring-1 group-data-[variant=pill]/tabs-list:not-data-active:ring-neutral-subtle group-data-[variant=pill]/tabs-list:not-data-active:ring-inset",
  "group-data-[variant=pill]/tabs-list:not-data-disabled:hover:bg-tint",
].join(" ");

export function TabsTrigger({ children, className, ref, tooltip, ...props }: TabsTriggerProps) {
  const tabRef = useRef<HTMLButtonElement | null>(null);
  // A compact label mode leaves only the icon, so the tooltip stands in for the label it collapsed.
  const labelCollapsed = useHiddenLabel(tabRef, "[data-slot='tabs-label']", tooltip !== undefined);

  function setTabRef(node: HTMLButtonElement | null): void {
    tabRef.current = node;
    assignRef(ref, node);
  }

  return (
    <Tooltip disabled={tooltip === undefined || !labelCollapsed}>
      <TooltipTrigger
        render={
          <TabsPrimitive.Tab
            className={cn(triggerClassName, className)}
            ref={setTabRef}
            {...props}
            data-slot="tabs-trigger"
          />
        }
      >
        {children}
      </TooltipTrigger>
      {tooltip === undefined ? null : <TooltipContent>{tooltip}</TooltipContent>}
    </Tooltip>
  );
}

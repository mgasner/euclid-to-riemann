import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { useRef } from "react";

import { assignRef } from "../../lib/assign-ref";
import { cn } from "../../lib/cn";
import { TabsCompactIndicator } from "./tabs-compact-indicator";
import { TabsIndicator } from "./tabs-indicator";
import { useResponsiveTabLabels } from "./use-responsive-tab-labels";

export type TabsListVariant = "line" | "pill" | "plain" | "segmented";
export type TabsListLayout = "fill" | "hug";
export type TabsListLabelMode = "active" | "all" | "icon-only" | "responsive";
/** Matches `Button`'s sizes, so tabs and buttons line up side by side. */
export type TabsListSize = "inline" | "md" | "sm";
type TabsListClickEvent = Parameters<NonNullable<TabsPrimitive.List.Props["onClick"]>>[0];

/** A two-option list reads as one control, so a click anywhere in it moves to the other option. */
const BINARY_TAB_COUNT = 2;

export type TabsListProps = TabsPrimitive.List.Props & {
  labelMode?: TabsListLabelMode;
  layout?: TabsListLayout;
  variant?: TabsListVariant;
  size?: TabsListSize;
};

export function TabsList({
  children,
  className,
  labelMode = "all",
  layout = "hug",
  onClick,
  variant = "plain",
  size,
  ref,
  ...props
}: TabsListProps) {
  const togglingRef = useRef(false);
  const resolvedSize = size ?? (variant === "segmented" ? "inline" : "sm");
  const responsive = useResponsiveTabLabels(labelMode === "responsive");

  function toggleBinaryTabs(event: TabsListClickEvent): void {
    if (togglingRef.current) return;
    onClick?.(event);
    if (event.defaultPrevented || event.detail === 0) return;

    const tabs = [
      ...event.currentTarget.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]'),
    ];
    if (tabs.length !== BINARY_TAB_COUNT) return;
    if (tabs.some((tab) => Object.hasOwn(tab.dataset, "disabled"))) return;

    const active = tabs.find((tab) => Object.hasOwn(tab.dataset, "active"));
    const { target } = event;
    const clicked = target instanceof Element ? target.closest('[data-slot="tabs-trigger"]') : null;
    if (active === undefined || (clicked !== null && clicked !== active)) return;
    togglingRef.current = true;
    try {
      tabs.find((tab) => tab !== active)?.click();
    } finally {
      togglingRef.current = false;
    }
  }

  return (
    <TabsPrimitive.List
      ref={(node) => {
        responsive.ref.current = node;
        assignRef(ref, node);
      }}
      className={cn(
        "group/tabs-list relative inline-flex items-center justify-center gap-1 text-neutral-subtle [--tabs-compact-padding:0.25rem]",
        // Line indicators and segmented tracks need 4px beyond the trigger height; plain and pill
        // lists are exactly as tall as their triggers.
        (variant === "plain" || variant === "pill"
          ? { inline: "h-6", md: "h-8", sm: "h-7" }
          : { inline: "h-7", md: "h-9", sm: "h-8" })[resolvedSize],
        layout === "fill" ? "w-full" : "w-fit",
        labelMode === "responsive" && "w-full min-w-0 justify-start",
        variant === "segmented" && "rounded-lg bg-tint p-0.5",
        variant === "line" && "items-start",
        labelMode === "active" &&
          "[&_[data-slot=tabs-trigger]:not([data-active])_[data-slot=tabs-label]]:grid-cols-[0fr] [&_[data-slot=tabs-trigger]:not([data-active])_[data-slot=tabs-label]]:opacity-0",
        labelMode === "icon-only" &&
          "[&_[data-slot=tabs-label]]:grid-cols-[0fr] [&_[data-slot=tabs-label]]:opacity-0",
        labelMode === "responsive" &&
          "data-[resolved-label-mode=icon-only]:[&_[data-slot=tabs-label]]:grid-cols-[0fr] data-[resolved-label-mode=icon-only]:[&_[data-slot=tabs-label]]:opacity-0 data-[resolved-label-mode=active]:[&_[data-slot=tabs-trigger]:not([data-active])_[data-slot=tabs-label]]:grid-cols-[0fr] data-[resolved-label-mode=active]:[&_[data-slot=tabs-trigger]:not([data-active])_[data-slot=tabs-label]]:opacity-0",
        className,
      )}
      data-label-mode={labelMode}
      data-resolved-label-mode={labelMode === "responsive" ? responsive.mode : undefined}
      data-layout={layout}
      data-size={resolvedSize}
      data-explicit-size={size}
      data-slot="tabs-list"
      data-variant={variant}
      onClick={toggleBinaryTabs}
      {...props}
    >
      {/* Plain tabs mark the active tab on the tab itself; the other variants slide an indicator. */}
      {variant === "plain" ? null : <TabsListIndicator labelMode={labelMode} variant={variant} />}
      {children}
    </TabsPrimitive.List>
  );
}

function TabsListIndicator({
  labelMode,
  variant,
}: {
  labelMode: TabsListLabelMode;
  variant: TabsListVariant;
}) {
  return labelMode === "all" ? (
    <TabsIndicator variant={variant} />
  ) : (
    <TabsCompactIndicator variant={variant} />
  );
}

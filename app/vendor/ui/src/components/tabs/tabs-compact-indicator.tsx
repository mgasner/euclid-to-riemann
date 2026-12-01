import { useLayoutEffect, useRef } from "react";

import { cn } from "../../lib/cn";
import type { TabsListVariant } from "./tabs-list";

type IndicatorTarget = {
  left: number;
  width: number;
};

const INDICATOR_DURATION_MS = 200;
const INDICATOR_EASING = "cubic-bezier(0.19, 1, 0.22, 1)";

/**
 * Marks the selected tab in a compact label mode, where the tabs resize as their labels collapse.
 * Base UI's indicator reads the live geometry of the selected tab, so it would spend a selection
 * change chasing a target that is still moving. This one measures the settled layout up front and
 * animates once, to a position it already knows.
 */
export function TabsCompactIndicator({ variant }: { variant: TabsListVariant }) {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const list = indicator?.parentElement ?? null;
    const stop =
      indicator === null || list === null ? undefined : trackSelectedTab(indicator, list);
    return () => {
      stop?.();
    };
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-0",
        variant === "line" && "bottom-0 h-0.5 rounded-full bg-primary",
        // A pill list is as tall as its triggers at every size, so filling it tracks them.
        variant === "pill" && "inset-y-0 rounded-full bg-tint-solid",
        variant === "plain" && "top-0.5 h-6 rounded-md bg-tint-solid",
        variant === "segmented" && "top-0.5 h-6 rounded-md bg-layer-1 shadow-xs",
      )}
      data-slot="tabs-indicator"
      ref={indicatorRef}
    />
  );
}

/** Follows the selected tab until the returned teardown is called. */
function trackSelectedTab(indicator: HTMLElement, list: HTMLElement): () => void {
  let animation: Animation | null = null;
  let frame = 0;

  function moveToSelected(animate: boolean): void {
    const target = measureSettledTarget(list);
    if (target === undefined) return;
    const listRect = list.getBoundingClientRect();
    const indicatorRect = indicator.getBoundingClientRect();
    const from = {
      left: indicatorRect.left - listRect.left,
      width: indicatorRect.width,
    };

    animation?.cancel();
    indicator.style.width = `${target.width}px`;
    indicator.style.transform = `translateX(${target.left}px)`;
    if (!animate || globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    animation = indicator.animate(
      [
        { transform: `translateX(${from.left}px)`, width: `${from.width}px` },
        { transform: `translateX(${target.left}px)`, width: `${target.width}px` },
      ],
      { duration: INDICATOR_DURATION_MS, easing: INDICATOR_EASING },
    );
  }

  // Selection and container width both move the target, and a width change arrives as a stream of
  // callbacks while the labels resize. Collapsing them into one measurement per frame keeps the
  // clone below to a single layout per frame.
  function schedule(): void {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      moveToSelected(true);
    });
  }

  moveToSelected(false);

  const resize = new ResizeObserver(schedule);
  resize.observe(list);

  // The tab set is not fixed: a panel tab appears when its subject does, and a label can be
  // rewritten in place ("1 Agent" -> "2 Agents"). Either one moves the selected tab without
  // resizing it or the list, so the indicator re-measures on the mutation itself, and the size
  // observer follows the tabs that exist now rather than the ones that existed on mount.
  const observedTabs = new Set<Element>();

  function syncObservedTabs(): void {
    const tabs = new Set(list.querySelectorAll('[data-slot="tabs-trigger"]'));
    for (const tab of tabs) {
      if (observedTabs.has(tab)) continue;
      resize.observe(tab);
      observedTabs.add(tab);
    }
    for (const tab of observedTabs) {
      if (tabs.has(tab)) continue;
      resize.unobserve(tab);
      observedTabs.delete(tab);
    }
  }

  syncObservedTabs();

  const content = new MutationObserver(() => {
    syncObservedTabs();
    schedule();
  });
  content.observe(list, {
    attributeFilter: ["data-active"],
    characterData: true,
    childList: true,
    subtree: true,
  });

  return function stop(): void {
    cancelAnimationFrame(frame);
    animation?.cancel();
    content.disconnect();
    resize.disconnect();
  };
}

/**
 * Measures where the selected tab lands once every label transition has finished, by laying out a
 * transition-free copy of the list off screen.
 */
function measureSettledTarget(list: HTMLElement): IndicatorTarget | undefined {
  const clone = list.cloneNode(true);
  if (!(clone instanceof HTMLElement)) return undefined;

  for (const node of clone.querySelectorAll('[data-slot="tabs-indicator"]')) node.remove();
  clone.style.position = "fixed";
  clone.style.inset = "0 auto auto 0";
  clone.style.width = list.dataset["layout"] === "fill" ? `${list.clientWidth}px` : "max-content";
  clone.style.visibility = "hidden";
  clone.style.pointerEvents = "none";
  for (const node of clone.querySelectorAll<HTMLElement>("*")) node.style.transition = "none";
  // The copy stays inside the same container so any container query still resolves against it.
  list.parentElement?.append(clone);

  const selected = clone.querySelector('[data-slot="tabs-trigger"][data-active]');
  const cloneRect = clone.getBoundingClientRect();
  const selectedRect = selected?.getBoundingClientRect();
  clone.remove();
  if (selectedRect === undefined) return undefined;

  return {
    left: selectedRect.left - cloneRect.left,
    width: selectedRect.width,
  };
}

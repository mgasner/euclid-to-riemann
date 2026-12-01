import { useLayoutEffect, useRef, useState } from "react";

import { TEXT_BASE_FONT, useMeasure } from "../../lib/text-measure/text-measure";

const LABEL_SPACING = 8;

export function useResponsiveTabLabels(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"all" | "active" | "icon-only">("all");
  const measure = useMeasure(TEXT_BASE_FONT, 2);
  useLayoutEffect((): (() => void) | undefined => {
    const list = ref.current;
    if (!enabled || list === null) return undefined;
    let width = list.clientWidth;
    let all = 0;
    let active = 0;
    let frame: number | null = null;
    function apply() {
      frame = null;
      if (width <= 0) return;
      if (width >= all) setMode("all");
      else if (width >= active) setMode("active");
      else setMode("icon-only");
    }
    function schedule() {
      frame ??= requestAnimationFrame(apply);
    }
    function measureContent() {
      if (list === null) return;
      const tabs = [...list.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]')];
      const style = getComputedStyle(list);
      const gap = Number.parseFloat(style.columnGap) || 0;
      const padding =
        (Number.parseFloat(style.paddingLeft) || 0) + (Number.parseFloat(style.paddingRight) || 0);
      all = padding + Math.max(0, tabs.length - 1) * gap;
      active = all;
      for (const tab of tabs) {
        const label = tab.querySelector<HTMLElement>('[data-slot="tabs-label"]');
        const tabStyle = getComputedStyle(tab);
        const chrome =
          (Number.parseFloat(tabStyle.paddingLeft) || 0) +
          (Number.parseFloat(tabStyle.paddingRight) || 0);
        const icon = tab.querySelector("svg");
        const iconWidth = icon?.getBoundingClientRect().width ?? 0;
        // Labels carry their own icon gap and trailing breathing room in compact modes.
        const labelWidth =
          label === null ? measure(tab.textContent) : measure(label.textContent) + LABEL_SPACING;
        all += chrome + iconWidth + labelWidth;
        active += chrome + iconWidth;
        if (label === null || Object.hasOwn(tab.dataset, "active")) active += labelWidth;
      }
      schedule();
    }
    measureContent();
    const resize = new ResizeObserver(([entry]) => {
      if (entry === undefined) return;
      width = entry.contentRect.width;
      schedule();
    });
    resize.observe(list);
    const changes = new MutationObserver(measureContent);
    changes.observe(list, {
      attributeFilter: ["data-active"],
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    });
    return () => {
      resize.disconnect();
      changes.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [enabled, measure]);
  return { mode, ref };
}

import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

/** How much of a control's label is on screen. */
export type LabelFit = "fits" | "truncated" | "hidden";

/**
 * Reports whether a control's label is absent from the screen, which covers a control that was
 * given no label and one whose label a container query has collapsed.
 */
export function useHiddenLabel(
  containerRef: RefObject<HTMLElement | null>,
  labelSelector: string,
  enabled: boolean,
): boolean {
  return useLabelFit(containerRef, labelSelector, enabled) === "hidden";
}

/**
 * Reports whether a control's label is fully readable, cut off by an ellipsis, or not on screen at
 * all. The container is observed alongside the label, because a label that is displayed away stops
 * reporting resizes of its own, and its text is observed too, because a label that fills its
 * container can be ellipsized without anything resizing.
 */
export function useLabelFit(
  containerRef: RefObject<HTMLElement | null>,
  labelSelector: string,
  enabled: boolean,
): LabelFit {
  const [fit, setFit] = useState<LabelFit>("fits");

  useLayoutEffect(() => {
    const container = containerRef.current;
    let observer: ResizeObserver | null = null;
    let textObserver: MutationObserver | null = null;

    function measure(): void {
      setFit(measureLabelFit(container?.querySelector(labelSelector) ?? null));
    }

    if (container !== null && enabled) {
      measure();
      observer = new ResizeObserver(measure);
      observer.observe(container);
      const label = container.querySelector(labelSelector);
      if (label !== null) observer.observe(label);
      // A label stretched to its container keeps its size when its text changes.
      textObserver = new MutationObserver(measure);
      textObserver.observe(container, { characterData: true, childList: true, subtree: true });
    }
    return () => {
      observer?.disconnect();
      textObserver?.disconnect();
    };
  }, [containerRef, enabled, labelSelector]);

  return fit;
}

function measureLabelFit(label: Element | null): LabelFit {
  if (label === null || label.getBoundingClientRect().width < 1) return "hidden";
  // The ellipsis can sit on the label itself or on an element a caller nests inside it.
  const truncated = [label, ...label.querySelectorAll("*")].some(
    (element) =>
      element instanceof HTMLElement &&
      element.clientWidth > 0 &&
      element.scrollWidth > element.clientWidth,
  );
  return truncated ? "truncated" : "fits";
}

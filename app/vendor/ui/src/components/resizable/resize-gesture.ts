/** Capture may transfer to the container when a pane closes during a held drag. */
export function captureResizeGesture({
  container,
  handle,
  pointerId,
  orientation,
  onMove,
  onRelease,
  onCancel,
}: {
  container: HTMLElement;
  handle: HTMLElement;
  pointerId: number;
  orientation: "horizontal" | "vertical";
  onMove: (event: PointerEvent) => void;
  onRelease: (event: PointerEvent) => void;
  onCancel: () => void;
}): () => void {
  const document = container.ownerDocument;
  // A viewport overlay owns the cursor and keeps the pointer off page text for the whole drag.
  // Styling the root or the container instead would restyle every element below it, twice.
  const overlay = document.createElement("div");
  overlay.dataset["slot"] = "resize-gesture-overlay";
  overlay.style.cssText = `position:fixed;inset:0;z-index:2147483647;cursor:${
    orientation === "horizontal" ? "ns-resize" : "ew-resize"
  }`;
  document.body.append(overlay);
  document.getSelection()?.removeAllRanges();
  function move(event: PointerEvent): void {
    if (event.pointerId === pointerId) onMove(event);
  }
  function release(event: PointerEvent): void {
    if (event.pointerId === pointerId) onRelease(event);
  }
  function cancel(event: PointerEvent): void {
    if (event.pointerId === pointerId) onCancel();
  }
  function lostCapture(event: PointerEvent): void {
    if (event.pointerId === pointerId && !container.hasPointerCapture(pointerId)) onCancel();
  }
  handle.setPointerCapture(pointerId);
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", cancel);
  container.addEventListener("lostpointercapture", lostCapture);
  return () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", release);
    document.removeEventListener("pointercancel", cancel);
    container.removeEventListener("lostpointercapture", lostCapture);
    overlay.remove();
    if (container.hasPointerCapture(pointerId)) container.releasePointerCapture(pointerId);
    if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
  };
}

export function constrainResize(value: number, min: number, max: number): number {
  return Math.min(Math.max(min, max), Math.max(min, value));
}

export function resizeKeyValue({
  key,
  value,
  min,
  max,
  step,
  orientation = "vertical",
  direction = 1,
}: {
  key: string;
  value: number;
  min: number;
  max: number;
  step: number;
  orientation?: "horizontal" | "vertical";
  direction?: number;
}): number | undefined {
  if (key === "Home") return min;
  if (key === "End") return max;
  const decrease = orientation === "vertical" ? "ArrowLeft" : "ArrowUp";
  const increase = orientation === "vertical" ? "ArrowRight" : "ArrowDown";
  if (key !== decrease && key !== increase) return undefined;
  return constrainResize(value + (key === increase ? step : -step) * direction, min, max);
}

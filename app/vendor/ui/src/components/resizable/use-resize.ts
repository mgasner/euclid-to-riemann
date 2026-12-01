import { useEffect, useRef, useState } from "react";

import { elasticPaneSize, returnPaneToBound, unstretchedPaneSize } from "./pane-elasticity";
import type { ResizableHandleProps } from "./resizable-handle";
import { captureResizeGesture, constrainResize, resizeKeyValue } from "./resize-gesture";

const DRAG_THRESHOLD = 4;

/** A bounded value gesture. The adapter supplies units and owns persistence or adjacent tracks. */
export function useResize({
  value,
  min,
  max,
  step,
  elastic = false,
  measure,
  onChange,
  onCommit,
  onReset,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  elastic?: boolean;
  measure: (handle: HTMLElement) => { container: HTMLElement; unitsPerPixel: number } | null;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
  onReset: () => void;
}): { dragging: boolean; handleProps: ResizableHandleProps } {
  const [dragging, setDragging] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const moved = useRef(false);
  const draggedClick = useRef(false);
  useEffect(() => () => stop.current?.(), []);

  return {
    dragging,
    handleProps: {
      "aria-valuemax": max,
      "aria-valuemin": min,
      "aria-valuenow": value,
      onClick: (event) => {
        draggedClick.current =
          event.detail === 1 ? moved.current : draggedClick.current || moved.current;
      },
      onDoubleClick: () => {
        if (draggedClick.current) return;
        stop.current?.();
        onReset();
      },
      onKeyDown: (event) => {
        if (event.key === "Escape" && stop.current) {
          event.preventDefault();
          stop.current();
          return;
        }
        const next = resizeKeyValue({ key: event.key, max, min, step, value });
        if (next === undefined) return;
        event.preventDefault();
        stop.current?.();
        onChange(next);
        onCommit?.(next);
      },
      onPointerDown: (event) => {
        if (event.button !== 0) return;
        const measured = measure(event.currentTarget);
        if (!measured) return;
        event.preventDefault();
        stop.current?.();
        const start = event.clientX;
        let live = value;
        const origin = elastic
          ? unstretchedPaneSize(
              value / measured.unitsPerPixel,
              min / measured.unitsPerPixel,
              max / measured.unitsPerPixel,
            ) * measured.unitsPerPixel
          : value;
        moved.current = false;
        setDragging(true);
        const capture: { release?: () => void } = {};
        function settle(target: number): void {
          function complete(): void {
            stop.current = null;
            setDragging(false);
            onCommit?.(target);
          }
          if (
            target === live ||
            globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            onChange(target);
            complete();
            return;
          }
          const stopReturn = returnPaneToBound({
            complete,
            from: live,
            to: target,
            write: onChange,
          });
          stop.current = () => {
            stopReturn();
            stop.current = null;
            setDragging(false);
          };
        }
        function cancel(): void {
          capture.release?.();
          stop.current = null;
          settle(constrainResize(value, min, max));
        }
        function release(): void {
          capture.release?.();
          stop.current = null;
          settle(constrainResize(live, min, max));
        }
        capture.release = captureResizeGesture({
          container: measured.container,
          handle: event.currentTarget,
          // A pointercancel or lost capture comes from the browser, not the user; keep the size the
          // drag reached. Only Escape (stop.current) reverts.
          onCancel: release,
          onMove: (move) => {
            moved.current ||= Math.abs(move.clientX - start) > DRAG_THRESHOLD;
            const requested = origin + (move.clientX - start) * measured.unitsPerPixel;
            live = elastic
              ? elasticPaneSize(
                  requested / measured.unitsPerPixel,
                  min / measured.unitsPerPixel,
                  max / measured.unitsPerPixel,
                ) * measured.unitsPerPixel
              : constrainResize(requested, min, max);
            onChange(live);
          },
          onRelease: release,
          orientation: "vertical",
          pointerId: event.pointerId,
        });
        stop.current = cancel;
      },
      tabIndex: 0,
    },
  };
}

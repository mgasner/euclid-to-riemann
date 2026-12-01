import { useLayoutEffect } from "react";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

const DIALOG_DURATION = 150;
const SHEET_DURATION = 200;

export type ModalBackdropProps = ComponentProps<"div"> & {
  /** Match the duration of the modal surface entering with this backdrop. */
  duration?: typeof DIALOG_DURATION | typeof SHEET_DURATION;
};

let activeBackdrops = 0;
let restoreRootStyles: (() => void) | null = null;

function lockRootScroller() {
  activeBackdrops += 1;

  if (activeBackdrops > 1) return;

  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  const previousPaddingRight = root.style.paddingRight;
  const previousScrollbarGutter = root.style.scrollbarGutter;
  const gutterWidth = Math.max(0, window.innerWidth - root.getBoundingClientRect().width);
  const paddingRight = Number.parseFloat(getComputedStyle(root).paddingRight) || 0;

  root.style.overflow = "hidden";
  root.style.scrollbarGutter = "auto";

  if (gutterWidth > 0) root.style.paddingRight = `${paddingRight + gutterWidth}px`;

  restoreRootStyles = () => {
    root.style.overflow = previousOverflow;
    root.style.paddingRight = previousPaddingRight;
    root.style.scrollbarGutter = previousScrollbarGutter;
  };
}

function unlockRootScroller() {
  activeBackdrops -= 1;

  if (activeBackdrops > 0) return;

  activeBackdrops = 0;
  restoreRootStyles?.();
  restoreRootStyles = null;
}

/** Shared paint and motion for modal backdrops, composed into each Base UI primitive. */
export function ModalBackdrop({
  className,
  duration = DIALOG_DURATION,
  ...props
}: ModalBackdropProps) {
  useLayoutEffect(() => {
    lockRootScroller();
    return unlockRootScroller;
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 bg-overlay transition-opacity ease-out-expo",
        duration === SHEET_DURATION ? "duration-200" : "duration-150",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-none",
        className,
      )}
      data-modal-backdrop=""
      data-slot="modal-backdrop"
      {...props}
    />
  );
}

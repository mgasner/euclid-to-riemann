import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

/** How long a tooltip or hover card waits for a hover when none is showing. */
export const HOVER_OPEN_DELAY_MS = 200;
/** How long hovers stay warm after the last tooltip or card hides. */
export const HOVER_WARM_WINDOW_MS = 300;

let showing = 0;
let lastHiddenAt = Number.NEGATIVE_INFINITY;

/**
 * Hovers are warm while any tooltip or hover card shows, and for a short window after the last one
 * hides. Moving from one target to the next then swaps the popup at once instead of waiting again.
 */
export function isHoverWarm(): boolean {
  if (showing > 0) return true;
  const sinceHidden = Date.now() - lastHiddenAt;
  // A clock that moved back (a system time change, or fake timers in tests) counts as cold.
  return sinceHidden >= 0 && sinceHidden < HOVER_WARM_WINDOW_MS;
}

/** The wait before a hover opens a popup: `delay` when cold, none when warm. */
export function hoverOpenDelay(delay: number = HOVER_OPEN_DELAY_MS): number {
  return isHoverWarm() ? 0 : delay;
}

function holdHoverWarmth(): () => void {
  showing += 1;
  return () => {
    showing -= 1;
    lastHiddenAt = Date.now();
  };
}

/** Counts a tooltip or hover card as showing, for warmth, while `open` stays true. */
export function useHoverWarmth(open: boolean): void {
  useEffect(() => (open ? holdHoverWarmth() : undefined), [open]);
}

/**
 * A Base UI trigger's open delay, dropped to none while hovers are warm. Base UI reads the delay
 * prop on the `mouseenter` that starts the wait, so this checks warmth on the `pointerenter` just
 * before it. React schedules a `pointerenter` update for later, so it commits with `flushSync`.
 */
export function useHoverTriggerDelay(delay: number | undefined): {
  delay: number | undefined;
  onPointerEnter: () => void;
} {
  const [warm, setWarm] = useState(false);
  return {
    delay: warm ? 0 : delay,
    onPointerEnter: () => {
      const next = isHoverWarm();
      if (next === warm) return;
      flushSync(() => {
        setWarm(next);
      });
    },
  };
}

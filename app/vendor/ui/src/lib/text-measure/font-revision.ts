import { useSyncExternalStore } from "react";

/**
 * The font-revision store: one counter that says "text metrics changed, re-derive everything you
 * measured".
 *
 * Pretext measures against whichever font the canvas can resolve _right now_. Before a webfont
 * finishes loading that is the fallback face, whose glyph advances differ from the real one — so
 * every width computed at boot is wrong, and every layout derived from those widths is wrong with
 * it. The fix is not to block on fonts; it is to notice when they land and re-measure.
 *
 * `text-measure.ts` owns the noticing (it registers each font it is asked about and waits for the
 * browser to load it, then flushes the measurement caches and calls `bumpFontRevision`). This
 * module owns the broadcast: a module-level counter plus `useSyncExternalStore`, so any component
 * can subscribe without a provider in the tree.
 *
 * Most consumers never touch this directly: `useMeasure` (in `text-measure.ts`) subscribes here and
 * hands back a `Measure` whose identity changes on every load, so a plain dependency list is
 * enough:
 *
 * ```ts
 * const measure = useMeasure(HEADER_FONT, MEASURE_PAD);
 * const plan = useMemo(() => solve(width, measure), [measure, width]);
 * ```
 *
 * `useFontRevision` is for what that cannot cover: deriving from a `LineMeasurer`, or showing the
 * revision itself.
 *
 * Why a module store and not a context provider: fonts get registered lazily, by whichever
 * code-split route happens to measure first. A provider's one-shot mount effect can only see the
 * fonts registered before the app root mounted, which is none of them, so anything measured by a
 * lazily-loaded route stays stuck on fallback metrics forever. A module store has no mount order to
 * get wrong.
 */

let revision = 0;
const subscribers = new Set<() => void>();

/** Subscribe to font-load changes. Exported for `useMeasure`, which stores measure identities. */
export function subscribeToFontRevision(onStoreChange: () => void): () => void {
  subscribers.add(onStoreChange);

  return () => {
    subscribers.delete(onStoreChange);
  };
}

function getSnapshot(): number {
  return revision;
}

/**
 * Announce that measurements taken before now are stale. Called by `text-measure.ts` after a
 * registered font finishes loading and the measurement caches have been flushed — flush first, so
 * the first re-render after the bump measures against the real font.
 */
export function bumpFontRevision(): void {
  revision += 1;

  for (const notify of subscribers) {
    notify();
  }
}

/**
 * Current font revision. Starts at 0 and increments once per registered font that loads.
 *
 * Reach for `useMeasure` (in `text-measure.ts`) when all you need is a `Measure` that invalidates
 * itself; this is for the cases it cannot cover — deriving from a `LineMeasurer`, or showing the
 * revision itself.
 */
export function useFontRevision(): number {
  return useSyncExternalStore(subscribeToFontRevision, getSnapshot, getSnapshot);
}

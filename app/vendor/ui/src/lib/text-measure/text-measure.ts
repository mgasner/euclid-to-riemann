import {
  clearCache,
  measureLineStats,
  measureNaturalWidth,
  prepareWithSegments,
} from "@chenglou/pretext";
import type { PreparedTextWithSegments, PrepareOptions } from "@chenglou/pretext";
import { useCallback, useSyncExternalStore } from "react";

import { bumpFontRevision, subscribeToFontRevision } from "./font-revision";

/**
 * Text measurement without the DOM.
 *
 * Pretext computes text widths from the font's own metrics — no `getBoundingClientRect`, no hidden
 * measuring node, no reflow. This module wraps it behind a `Measure = (text) => number` interface
 * so a feature can do real layout math in JS: does this label fit, how much budget is left for the
 * title, how wide does this bubble need to be, how many lines will this wrap to.
 *
 * Two things live here:
 *
 * 1. Per-font measurers (`createTextMeasurer`, `createLineMeasurer`) with their own prepared-text
 *    caches. `prepareWithSegments` is the expensive part (segmentation + canvas measurement);
 *    measuring the same string again should not pay it twice.
 * 2. Font-load bookkeeping. Every measurer registers its font string, waits for the browser to load
 *    that font, then flushes every cache and bumps the font revision (see `font-revision.ts`) so
 *    consumers re-derive against real metrics instead of the fallback face's.
 *
 * The `font` argument is the canvas `font` shorthand, e.g. `500 12px "Inter Variable"`. It has to
 * mirror the CSS that actually renders the text or the math silently drifts — the shorthand is the
 * only thing pretext knows about the type.
 *
 * See `README.md` in this folder for when to reach for this and the gotchas that come with it.
 */

export type Measure = (text: string) => number;

export type TextMeasurer = {
  /** Canvas-shorthand font string this measurer is bound to. */
  readonly font: string;
  /** Measured natural width (px) of `text`, including this measurer's pad. */
  measure: Measure;
  /** Drop this measurer's prepared-text cache. */
  clearCache: () => void;
};

/**
 * Suggested padding for callers without a measured-in safety margin of their own. Pretext returns
 * the tight glyph-advance width; a couple of pixels of slack absorbs sub-pixel rounding and the CSS
 * the canvas shorthand cannot express (notably `font-variant-numeric: tabular-nums`, which changes
 * digit advances). Fit decisions then err on the safe side: we over-measure rather than clip.
 *
 * Pass the pad you want into `createTextMeasurer(font, pad)`; this is a convenient constant, not a
 * baked-in default.
 */
export const MEASURE_PAD = 2;

/** Canvas font for `text-base` labels. Keep in sync with `--text-base` in styles.css. */
export const TEXT_BASE_FONT = '400 13px "Inter Variable"';

/**
 * Per-character width estimate (px) for the no-canvas fallback. Only reached in test runtimes
 * (vitest's jsdom has a `document` but no Canvas 2D text engine); the browser always measures for
 * real. Deliberately crude — it exists so layout code under test produces _some_ consistent
 * numbers, not accurate ones.
 */
const FALLBACK_CHAR_PX = 7;

/**
 * Whether pretext can measure in this runtime. Starts unknown; flips to `false` the first time a
 * measure call throws. The capability is environment-global, so all measurers share the verdict.
 */
let pretextUsable: boolean | null = null;

const registeredFonts = new Set<string>();
const cacheFlushers = new Set<() => void>();
const textMeasurers = new Map<string, TextMeasurer>();
const lineMeasurers = new Map<string, LineMeasurer>();

/**
 * `Measure` identities handed to React by {@link useMeasure}, keyed by font and pad. Cleared
 * alongside the caches, which is what makes a fresh identity — and so a re-derivation — arrive with
 * every font load.
 */
const reactMeasures = new Map<string, Measure>();

/** {@link MeasureLines} identities handed to React by {@link useMeasureLines}. Same contract. */
const reactMeasureLines = new Map<string, MeasureLines>();

/** Drop every prepared-text cache, including pretext's own shared internal ones. */
export function clearAllMeasureCaches(): void {
  for (const flush of cacheFlushers) {
    flush();
  }

  reactMeasures.clear();
  reactMeasureLines.clear();
  clearCache();
}

/**
 * Wait for `font` to load, then invalidate everything measured against the fallback face.
 *
 * Deliberately no "already loaded, skip it" fast path on the first registration. `fonts.check()`
 * answers `true` both when the face is loaded and when no matching `@font-face` exists yet — and on
 * a cold load module evaluation can beat stylesheet parsing, so the optimistic answer is exactly
 * wrong at exactly the moment it matters. `fonts.ready` settles after the document's pending font
 * loads, which is the earliest honest answer; the second pass covers a face that only appeared (and
 * so was never requested) during the first.
 */
async function invalidateWhenFontLoads(font: string): Promise<void> {
  try {
    await waitForFont(font, 2);
  } catch {
    // `load`/`check` throw on a font shorthand they cannot parse. Nothing to invalidate then;
    // measurements keep whatever face the canvas resolved.
    return;
  }

  clearAllMeasureCaches();
  bumpFontRevision();
}

async function waitForFont(font: string, passesLeft: number): Promise<void> {
  await Promise.allSettled([document.fonts.load(font), document.fonts.ready]);
  const loaded = document.fonts.check(font);
  if (passesLeft > 1 && !loaded) {
    await waitForFont(font, passesLeft - 1);
  }
}

async function watchFontLoad(font: string): Promise<void> {
  try {
    await invalidateWhenFontLoads(font);
  } catch {
    // An invalid font must not reject a detached watcher.
  }
}

/**
 * Track `font` and `flushCache`, and start waiting for the font on first sight.
 *
 * Registration is lazy and per-font: whichever measurer is created first triggers the load, whether
 * that happens at boot or when a code-split route finally renders.
 */
function registerFont(font: string, flushCache: () => void): void {
  cacheFlushers.add(flushCache);

  if (registeredFonts.has(font)) {
    return;
  }

  registeredFonts.add(font);

  // The app is client-only (`ssr: false`), so this is normally the browser — but a measurer created
  // from a component's render body still gets evaluated when the document shell renders on the
  // server, where there is no `document` to read at all. Nothing to wait for and nothing measured
  // yet, so leaving the font registered-but-unwatched is the correct no-op: the client evaluates
  // this module afresh and registers for real.
  if (typeof document === "undefined") {
    return;
  }

  // jsdom has no FontFaceSet at all, so there is nothing to wait for under test.
  if (!("fonts" in document)) {
    return;
  }

  // oxlint-disable-next-line eslint/no-void -- The watcher catches font-load failures itself.
  void watchFontLoad(font);
}

/**
 * Create (or reuse) a measurer bound to `font`.
 *
 * `pad` (px) is added to every measured width as a safety margin — see {@link MEASURE_PAD}.
 * Defaults to 0 so callers opt in explicitly. Measurers are keyed by `font` alone, so the first
 * call's `pad` wins for a given font string.
 */
export function createTextMeasurer(font: string, pad = 0): TextMeasurer {
  const existing = textMeasurers.get(font);

  if (existing) {
    return existing;
  }

  const preparedCache = new Map<string, PreparedTextWithSegments>();

  function prepared(text: string): PreparedTextWithSegments {
    const cached = preparedCache.get(text);

    if (cached) {
      return cached;
    }

    const next = prepareWithSegments(text, font);
    preparedCache.set(text, next);

    return next;
  }

  function fallback(text: string): number {
    return text.length * FALLBACK_CHAR_PX + pad;
  }

  function measure(text: string): number {
    if (text.length === 0) {
      return 0;
    }

    if (pretextUsable === false) {
      return fallback(text);
    }

    try {
      const width = measureNaturalWidth(prepared(text)) + pad;
      pretextUsable = true;

      return width;
    } catch {
      pretextUsable = false;

      return fallback(text);
    }
  }

  const measurer: TextMeasurer = {
    clearCache: () => {
      preparedCache.clear();
    },
    font,
    measure,
  };

  textMeasurers.set(font, measurer);
  registerFont(font, measurer.clearCache);

  return measurer;
}

/** Wrapped-text stats for one run of text at a fixed width. */
export type WrappedLineStats = {
  /** Number of wrapped visual lines. */
  lineCount: number;
  /** Width (px) of the widest wrapped line (never more than the wrapping width). */
  maxLineWidth: number;
};

/**
 * Wrapped-line stats for `text` laid out at `width` px. The line-wrapping counterpart of
 * {@link Measure}: what a pure solver takes so it can ask "how does this text behave at width w"
 * without importing pretext or touching the DOM.
 */
export type MeasureLines = (text: string, width: number) => WrappedLineStats;

export type LineMeasurer = {
  /** Canvas-shorthand font string this measurer is bound to. */
  readonly font: string;
  /** Wrapped-line stats for `text` laid out at `width` px. */
  measureLines: MeasureLines;
  /** Drop this measurer's prepared-text cache. */
  clearCache: () => void;
};

/**
 * Prose wrapping: the options a line measurer gets when the caller does not pick. Hoisted to a
 * module constant rather than an inline default so `useMeasureLines` has a stable identity to put
 * in a dependency list — an object literal re-created per render would resubscribe every time.
 */
const DEFAULT_LINE_OPTIONS: PrepareOptions = { whiteSpace: "normal" };

/**
 * Create (or reuse) a wrapped-line measurer bound to `font`.
 *
 * Answers both "how many lines will this be" (predict height without rendering: virtualization,
 * scroll anchoring, reserving space) and "how wide is the widest resulting line" (shrink-wrap a box
 * around wrapped prose instead of letting it eat the full available width).
 *
 * Defaults to `whiteSpace: "normal"` — prose wrapping. Pass `{ whiteSpace: "pre-wrap" }` for
 * code/log text, where hard newlines and runs of spaces are load-bearing. Measurers are keyed by
 * font _and_ options, because those two prepare the same text differently.
 */
export function createLineMeasurer(
  font: string,
  options: PrepareOptions = DEFAULT_LINE_OPTIONS,
): LineMeasurer {
  const key = `${font} ${JSON.stringify(options)}`;
  const existing = lineMeasurers.get(key);

  if (existing) {
    return existing;
  }

  const preparedCache = new Map<string, PreparedTextWithSegments>();

  function prepared(text: string): PreparedTextWithSegments {
    const cached = preparedCache.get(text);

    if (cached) {
      return cached;
    }

    const next = prepareWithSegments(text, font, options);
    preparedCache.set(text, next);

    return next;
  }

  function fallback(text: string, width: number): WrappedLineStats {
    const natural = text.length * FALLBACK_CHAR_PX;

    if (width <= 0) {
      return { lineCount: 1, maxLineWidth: natural };
    }

    let lineCount = 0;

    for (const hardLine of text.split("\n")) {
      lineCount += Math.max(1, Math.ceil((hardLine.length * FALLBACK_CHAR_PX) / width));
    }

    return { lineCount: Math.max(1, lineCount), maxLineWidth: Math.min(natural, width) };
  }

  function measureLines(text: string, width: number): WrappedLineStats {
    if (text.length === 0) {
      return { lineCount: 0, maxLineWidth: 0 };
    }

    if (pretextUsable === false) {
      return fallback(text, width);
    }

    try {
      const stats = measureLineStats(prepared(text), width);
      pretextUsable = true;

      return { lineCount: stats.lineCount, maxLineWidth: stats.maxLineWidth };
    } catch {
      pretextUsable = false;

      return fallback(text, width);
    }
  }

  const measurer: LineMeasurer = {
    clearCache: () => {
      preparedCache.clear();
    },
    font,
    measureLines,
  };

  lineMeasurers.set(key, measurer);
  registerFont(font, measurer.clearCache);

  return measurer;
}

/**
 * The answer for a caller that has no font yet, e.g. one still waiting to read it off a node it has
 * not mounted. Every width is zero, which is wrong on purpose: such a caller must gate on the font
 * the way it gates on a container width, and a measurer that quietly returned plausible numbers for
 * the wrong face would hide that it had not. Handing out this constant instead of building a real
 * measurer for a stand-in font string also keeps that string out of the font registry, where
 * registering it would cost every other consumer a cache flush and a revision bump when it
 * "loads".
 */
function UNMEASURED(): number {
  return 0;
}

/** {@link UNMEASURED}, for wrapping: no width, and so no line to put it on. */
function UNMEASURED_LINES(): WrappedLineStats {
  return { lineCount: 0, maxLineWidth: 0 };
}

/**
 * A {@link Measure} for `font` that React can depend on: put it in the dependency list of whatever
 * `useMemo` derives from measured text, and the derivation re-runs when a webfont lands.
 *
 * ```ts
 * const measure = useMeasure(HEADER_FONT, MEASURE_PAD);
 * const plan = useMemo(() => solve(width, measure), [containerWidth, measure]);
 * ```
 *
 * `null` means the caller does not know its font yet and gets {@link UNMEASURED}.
 *
 * The identity is stable between font loads and fresh after each one, because the font store hands
 * it out and {@link clearAllMeasureCaches} drops it. That is deliberately not a `useMemo` over
 * `useFontRevision()`: an extra "revision" dependency nothing in the body reads is exactly the kind
 * of thing that gets tidied away by the next reader, and the measurements go quietly stale when it
 * does.
 */
export function useMeasure(font: string | null, pad = 0): Measure {
  const getSnapshot = useCallback(() => {
    if (font === null) {
      return UNMEASURED;
    }

    const key = `${font} ${pad}`;
    const existing = reactMeasures.get(key);

    if (existing) {
      return existing;
    }

    const { measure } = createTextMeasurer(font, pad);
    // Wrapped rather than handed out directly: the measurer is cached per font for the lifetime of
    // the page, so its own `measure` identity can never signal "the fonts changed".
    function next(text: string): number {
      return measure(text);
    }
    reactMeasures.set(key, next);

    return next;
  }, [font, pad]);

  return useSyncExternalStore(subscribeToFontRevision, getSnapshot, getSnapshot);
}

/**
 * {@link useMeasure}, for wrapping: a {@link MeasureLines} for `font` whose identity is fresh after
 * every font load, so a `useMemo` that solves over wrapped text re-solves against real metrics.
 *
 * ```ts
 * const measureLines = useMeasureLines(TOOLTIP_FONT);
 * const width = useMemo(
 *   () => fitShrinkWrapWidth(text, measureLines, MAX),
 *   [measureLines, text],
 * );
 * ```
 *
 * `null` means the caller does not know its font yet and gets {@link UNMEASURED_LINES}.
 *
 * `options` is part of the cache key, so pass a module-level constant rather than an object
 * literal; a fresh object each render costs a store resubscription (the value it resolves to is
 * unchanged).
 */
export function useMeasureLines(
  font: string | null,
  options: PrepareOptions = DEFAULT_LINE_OPTIONS,
): MeasureLines {
  const getSnapshot = useCallback(() => {
    if (font === null) {
      return UNMEASURED_LINES;
    }

    const key = `${font} ${JSON.stringify(options)}`;
    const existing = reactMeasureLines.get(key);

    if (existing) {
      return existing;
    }

    const { measureLines } = createLineMeasurer(font, options);
    // Wrapped for the same reason as in `useMeasure`: the underlying measurer outlives every font
    // load, so only a wrapper this module can drop is able to signal one.
    function next(text: string, width: number): WrappedLineStats {
      return measureLines(text, width);
    }
    reactMeasureLines.set(key, next);

    return next;
  }, [font, options]);

  return useSyncExternalStore(subscribeToFontRevision, getSnapshot, getSnapshot);
}

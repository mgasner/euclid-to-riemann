import type { CSSProperties } from "react";

type InsetValue = number | string;
export type SheetInset =
  | InsetValue
  | Partial<Record<"top" | "right" | "bottom" | "left", InsetValue>>;

function length(value: InsetValue): string {
  return typeof value === "number" ? `${value}px` : value;
}

export function sheetInsetStyle(inset: SheetInset, side: "top" | "right" | "bottom" | "left") {
  const edges =
    typeof inset === "object" ? inset : { bottom: inset, left: inset, right: inset, top: inset };
  const top = length(edges.top ?? 0);
  const right = length(edges.right ?? 0);
  const bottom = length(edges.bottom ?? 0);
  const left = length(edges.left ?? 0);
  // The edge opposite the attachment is free; other edges touch the frame when their inset is zero.
  const radius = "var(--radius-2xl)";
  const t = side === "bottom" ? radius : top;
  const r = side === "left" ? radius : right;
  const b = side === "top" ? radius : bottom;
  const l = side === "right" ? radius : left;
  return {
    "--sheet-bottom": bottom,
    "--sheet-left": left,
    "--sheet-right": right,
    "--sheet-top": top,
    borderBottomLeftRadius: `min(${radius}, ${b}, ${l})`,
    borderBottomRightRadius: `min(${radius}, ${b}, ${r})`,
    borderTopLeftRadius: `min(${radius}, ${t}, ${l})`,
    borderTopRightRadius: `min(${radius}, ${t}, ${r})`,
  } satisfies CSSProperties & Record<`--sheet-${string}`, string>;
}

export function sheetAttached(inset: SheetInset, side: "top" | "right" | "bottom" | "left") {
  const value = typeof inset === "object" ? (inset[side] ?? 0) : inset;
  return value === 0 || value === "0" || value === "0px";
}

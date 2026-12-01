import { cn } from "../../lib/cn";

export type InteractiveSurfaceVariant = "ghost" | "link" | "outline" | "soft" | "solid";
export type InteractiveSurfaceTone =
  | "danger"
  | "elicitation"
  | "info"
  | "neutral"
  | "purple"
  | "success"
  | "warning";

const tones = {
  danger: {
    solid: "bg-danger after:bg-danger-strong",
    subtle:
      "bg-danger-subtle group-hover/interactive:bg-danger-subtle-hover group-active/interactive:bg-danger-subtle-active",
  },
  elicitation: {
    solid: "bg-elicitation after:bg-elicitation-strong",
    subtle:
      "bg-elicitation-subtle group-hover/interactive:bg-elicitation-subtle-hover group-active/interactive:bg-elicitation-subtle-active",
  },
  info: {
    solid: "bg-info after:bg-info-strong",
    subtle:
      "bg-info-subtle group-hover/interactive:bg-info-subtle-hover group-active/interactive:bg-info-subtle-active",
  },
  neutral: {
    solid: "bg-primary after:bg-primary-strong",
    subtle:
      "bg-tint-subtle-solid group-hover/interactive:bg-tint-solid group-active/interactive:bg-tint-strong-solid",
  },
  purple: {
    solid: "bg-purple after:bg-purple-strong",
    subtle:
      "bg-purple-subtle group-hover/interactive:bg-purple-subtle-hover group-active/interactive:bg-purple-subtle-active",
  },
  success: {
    solid: "bg-success after:bg-success-strong",
    subtle:
      "bg-success-subtle group-hover/interactive:bg-success-subtle-hover group-active/interactive:bg-success-subtle-active",
  },
  warning: {
    solid: "bg-warn after:bg-warn-strong",
    subtle:
      "bg-warn-subtle group-hover/interactive:bg-warn-subtle-hover group-active/interactive:bg-warn-subtle-active",
  },
};

export type InteractiveSurfaceProps = {
  variant?: InteractiveSurfaceVariant;
  tone?: InteractiveSurfaceTone;
  active?: boolean;
  disabled?: boolean;
  nested?: boolean;
  /** Include hover, keyboard focus and explicit activation on a `group/surface` ancestor. */
  highlightWithin?: boolean;
  /** Quieter neutral feedback for broad surfaces such as list rows. */
  emphasis?: "default" | "subtle";
  /** Immediate feedback for frequently traversed rows. */
  instant?: boolean;
};

/** Decorative feedback for a `group/interactive` control; the owner supplies semantics and geometry. */
export function InteractiveSurface({
  variant = "ghost",
  tone = "neutral",
  active = false,
  disabled = false,
  nested = false,
  highlightWithin = false,
  emphasis = "default",
  instant = false,
}: InteractiveSurfaceProps) {
  if (variant === "link") return null;
  return (
    <span
      aria-hidden
      data-slot="interactive-surface"
      className={cn(
        "pointer-events-none absolute rounded-[inherit]",
        instant
          ? "transition-none after:transition-none"
          : "transition-[inset,opacity,background-color,box-shadow] duration-100 ease-out-expo motion-reduce:transition-none",
        emphasis === "subtle" && tone === "neutral"
          ? subtleSurfacePaint(variant)
          : surfacePaint(variant, tone, nested),
        activeSurfacePaint(variant, active),
        surfacePosition(variant, active),
        !disabled &&
          (variant === "outline"
            ? "group-active/interactive:inset-0.5"
            : "group-active/interactive:inset-px"),
        highlightWithin &&
          "group-hover/surface:inset-0 group-hover/surface:opacity-100 group-has-[:focus-visible]/surface:inset-0 group-has-[:focus-visible]/surface:opacity-100 group-data-[surface-active]/surface:inset-0 group-data-[surface-active]/surface:opacity-100 group-data-[popup-open]/surface:inset-0 group-data-[popup-open]/surface:opacity-100 group-has-[[data-popup-open]]/surface:inset-0 group-has-[[data-popup-open]]/surface:opacity-100",
        highlightWithin &&
          !active &&
          (emphasis === "subtle"
            ? "group-hover/surface:bg-tint-subtle group-has-[:focus-visible]/surface:bg-tint-subtle group-data-[surface-active]/surface:bg-tint-subtle"
            : "group-hover/surface:bg-tint group-has-[:focus-visible]/surface:bg-tint group-data-[surface-active]/surface:bg-tint"),
      )}
    />
  );
}

// The current item reads stronger than a hovered one, and stays that way under the pointer.
function activeSurfacePaint(variant: InteractiveSurfaceVariant, active: boolean): string {
  return active && variant === "ghost"
    ? "bg-tint-strong group-hover/interactive:bg-tint-strong"
    : "";
}

function surfacePosition(variant: InteractiveSurfaceVariant, active: boolean): string {
  if (variant === "ghost" && !active)
    return "inset-1 opacity-0 group-hover/interactive:inset-0 group-hover/interactive:opacity-100 group-[[data-popup-open][aria-haspopup]]/interactive:inset-0 group-[[data-popup-open][aria-haspopup]]/interactive:opacity-100";
  return variant === "outline" ? "inset-px" : "inset-0";
}

function surfacePaint(
  variant: InteractiveSurfaceVariant,
  tone: InteractiveSurfaceTone,
  nested: boolean,
): string {
  if (variant === "outline")
    // A translucent tint layered over the material's own background, so hover reads the same amount
    // darker on white in light mode and on the gray surface in dark mode.
    return "material-small [--outline-hover:linear-gradient(var(--background-color-tint-subtle),var(--background-color-tint-subtle))] group-hover/interactive:bg-(image:--outline-hover) group-[[data-popup-open][aria-haspopup]]/interactive:bg-(image:--outline-hover)";
  if (variant === "ghost") return ghostSurfacePaint(nested);
  if (variant === "solid")
    return cn(
      tones[tone].solid,
      "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:opacity-0 after:transition-opacity after:duration-100 after:content-[''] group-hover/interactive:after:opacity-100 group-active/interactive:after:opacity-100 motion-reduce:after:transition-none",
    );
  return tones[tone].subtle;
}

function ghostSurfacePaint(nested: boolean): string {
  if (nested)
    return "bg-tint-subtle group-hover/interactive:bg-tint-strong group-active/interactive:bg-tint-strong group-[[data-popup-open][aria-haspopup]]/interactive:bg-tint-strong";
  return "bg-tint-subtle group-hover/interactive:bg-tint group-active/interactive:bg-tint-strong";
}

function subtleSurfacePaint(variant: InteractiveSurfaceVariant): string {
  if (variant === "ghost")
    return "bg-tint-subtle group-hover/interactive:bg-tint-subtle group-active/interactive:bg-tint";
  return "bg-tint-subtle-solid group-hover/interactive:bg-tint-subtle-solid group-active/interactive:bg-tint-solid";
}

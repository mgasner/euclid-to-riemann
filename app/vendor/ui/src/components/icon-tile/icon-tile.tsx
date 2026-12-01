import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type IconTileTone = "danger" | "elicitation" | "info" | "neutral" | "success" | "warning";
export type IconTileVariant = "soft" | "solid";
export type IconTileSize = "lg" | "md" | "sm" | "xl";

export type IconTileProps = ComponentProps<"span"> & {
  tone?: IconTileTone;
  /** `soft` tints the tile and colors the icon; `solid` fills the tile in the tone. */
  variant?: IconTileVariant;
  size?: IconTileSize;
};

const toneStyles: Record<IconTileTone, Record<IconTileVariant, string>> = {
  danger: { soft: "bg-danger-subtle text-danger", solid: "bg-danger text-on-danger" },
  elicitation: {
    soft: "bg-elicitation-subtle text-elicitation",
    solid: "bg-elicitation text-on-elicitation",
  },
  info: { soft: "bg-info-subtle text-info", solid: "bg-info text-on-info" },
  neutral: { soft: "bg-tint-subtle text-neutral-strong", solid: "bg-primary text-on-primary" },
  success: { soft: "bg-success-subtle text-success", solid: "bg-success text-on-success" },
  warning: { soft: "bg-warn-subtle text-warn", solid: "bg-warn text-on-warn" },
};

const sizeStyles: Record<IconTileSize, string> = {
  lg: "size-10 rounded-lg [&>svg]:size-5",
  md: "size-8 rounded-lg [&>svg]:size-4",
  sm: "size-6 rounded-md [&>svg]:size-3.5",
  xl: "size-12 rounded-xl [&>svg]:size-6",
};

/**
 * An icon on a rounded tile, tinted or filled in a tone, to lead a card, an empty state or a
 * dialog.
 */
export function IconTile({
  className,
  size = "md",
  tone = "neutral",
  variant = "soft",
  ...props
}: IconTileProps) {
  return (
    <span
      data-slot="icon-tile"
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-colors duration-200 motion-reduce:transition-none",
        sizeStyles[size],
        toneStyles[tone][variant],
        className,
      )}
    />
  );
}

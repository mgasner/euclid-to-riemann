import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import type { AffixProps } from "../../lib/affix-props";
import { cn } from "../../lib/cn";

export type BadgeSize = "md" | "sm";
export type BadgeTone =
  | "attention"
  | "danger"
  | "elicitation"
  | "info"
  | "neutral"
  | "purple"
  | "success"
  | "warning";
export type BadgeVariant = "outline" | "soft" | "solid";

export type BadgeProps = useRender.ComponentProps<"span"> &
  AffixProps & {
    size?: BadgeSize;
    tone?: BadgeTone;
    variant?: BadgeVariant;
    interactive?: boolean;
  };

const sizeStyles = {
  md: { icon: "[&>svg]:size-3", iconOnly: "size-5", root: "h-5 px-2 text-sm" },
  sm: {
    icon: "[&>svg]:size-2.5",
    iconOnly: "size-4",
    root: "h-4 px-1.5 text-[0.625rem] leading-none",
  },
} as const;

const toneStyles = {
  attention: {
    border: "border-attention",
    foreground: "text-attention",
    soft: "bg-attention-subtle text-attention [a]:hover:bg-attention-subtle-hover",
    solid: "bg-attention text-on-attention [a]:hover:bg-attention-strong",
  },
  danger: {
    border: "border-danger",
    foreground: "text-danger",
    soft: "bg-danger-subtle text-danger [a]:hover:bg-danger-subtle-hover",
    solid: "bg-danger text-on-danger [a]:hover:bg-danger-strong",
  },
  elicitation: {
    border: "border-elicitation",
    foreground: "text-elicitation",
    soft: "bg-elicitation-subtle text-elicitation [a]:hover:bg-elicitation-subtle-hover",
    solid: "bg-elicitation text-on-elicitation [a]:hover:bg-elicitation-strong",
  },
  info: {
    border: "border-info",
    foreground: "text-info",
    soft: "bg-info-subtle text-info [a]:hover:bg-info-subtle-hover",
    solid: "bg-info text-on-info [a]:hover:bg-info-strong",
  },
  neutral: {
    border: "border-neutral",
    foreground: "text-neutral-strong",
    soft: "bg-tint-subtle-solid text-neutral-strong [a]:hover:bg-tint-solid",
    solid: "bg-primary text-on-primary [a]:hover:bg-primary-strong",
  },
  purple: {
    border: "border-purple",
    foreground: "text-purple",
    soft: "bg-purple-subtle text-purple [a]:hover:bg-purple-subtle-hover",
    solid: "bg-purple text-on-purple [a]:hover:bg-purple-strong",
  },
  success: {
    border: "border-success",
    foreground: "text-success",
    soft: "bg-success-subtle text-success [a]:hover:bg-success-subtle-hover",
    solid: "bg-success text-on-success [a]:hover:bg-success-strong",
  },
  warning: {
    border: "border-warn",
    foreground: "text-warn",
    soft: "bg-warn-subtle text-warn [a]:hover:bg-warn-subtle-hover",
    solid: "bg-warn text-on-warn [a]:hover:bg-warn-strong",
  },
} as const;

export function Badge({
  children,
  className,
  leading,
  render,
  size = "md",
  tone = "neutral",
  trailing,
  variant = "soft",
  interactive = false,
  ...props
}: BadgeProps) {
  const hasLabel = hasContent(children);
  const toneStyle = toneStyles[tone];
  const variantStyle = badgeVariantStyle(variant, toneStyle);

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        children: (
          <>
            {badgeAffix({
              content: leading,
              iconClassName: sizeStyles[size].icon,
              position: "leading",
            })}
            {hasLabel ? <span className="min-w-0">{children}</span> : null}
            {badgeAffix({
              content: trailing,
              iconClassName: sizeStyles[size].icon,
              position: "trailing",
            })}
          </>
        ),
        className: cn(
          "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-neutral-strong focus-visible:ring-offset-2 focus-visible:ring-offset-layer-1",
          sizeStyles[size][hasLabel ? "root" : "iconOnly"],
          variantStyle,
          interactive &&
            "cursor-default hover:bg-tint-subtle-solid active:bg-tint-solid data-[popup-open]:bg-tint-subtle-solid",
          className,
        ),
      },
      props,
    ),
    render,
    state: { size, slot: "badge", tone, variant },
  });
}

function badgeAffix({
  content,
  iconClassName,
  position,
}: {
  content: ReactNode;
  iconClassName: string;
  position: "leading" | "trailing";
}): ReactNode {
  if (!hasContent(content)) return null;
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center", iconClassName)}
      data-slot={`badge-${position}`}
    >
      {content}
    </span>
  );
}

function badgeVariantStyle(
  variant: BadgeVariant,
  toneStyle: (typeof toneStyles)[BadgeTone],
): string {
  if (variant === "solid") return toneStyle.solid;
  if (variant === "outline") return cn("border", toneStyle.border, toneStyle.foreground);
  return toneStyle.soft;
}

function hasContent(value: ReactNode): boolean {
  return value !== undefined && value !== null && value !== false;
}

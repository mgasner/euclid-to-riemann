import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useRef } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

import type { AffixProps } from "../../lib/affix-props";
import { assignRef } from "../../lib/assign-ref";
import { cn } from "../../lib/cn";
import { useLabelFit } from "../../lib/use-hidden-label";
import { InteractiveSurface } from "../interactive-surface/interactive-surface";
import { ButtonTooltip } from "./button-tooltip";
import { Loader } from "./loader";

export type ButtonVariant = "ghost" | "link" | "outline" | "soft" | "solid";
export type ButtonTone =
  | "danger"
  | "elicitation"
  | "info"
  | "neutral"
  | "purple"
  | "success"
  | "warning";
export type ButtonSize = "inline" | "md" | "sm";

export type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "className" | "disabled"> &
  AffixProps & {
    className?: string;
    /** Present while the menu or popover this button triggers is open; Base UI sets it via `render`. */
    "data-popup-open"?: string;
    disabled?: boolean;
    loading?: boolean;
    /** The parent chooses visibility; Button owns icon-only geometry and accessible naming. */
    labelVisibility?: "visible" | "hidden";
    /** Pixels inset on each side of the chosen size, reducing dimensions, padding and radius. */
    inset?: number;
    /** Compact children omit the extra horizontal inset used for text labels. */
    padding?: "default" | "compact";
    size?: ButtonSize;
    /**
     * Push the affixes to the edges and let the label take the space between them, for full-width
     * controls like a select trigger. Buttons centre their content by default.
     */
    spread?: boolean;
    /**
     * Let a content-sized button shrink to its container and ellipsize the label instead of
     * overflowing, for labels of arbitrary length such as a workspace name.
     */
    truncate?: boolean;
    tone?: ButtonTone;
    /**
     * Names the button and shows a tooltip while its label is not fully readable: an icon-only
     * button, one whose label a container query has collapsed, or one whose label is cut off by an
     * ellipsis. It stays hidden while the whole label is on screen.
     */
    tooltip?: string;
    /** Keys shown after the tooltip's label, for a button that also has a keyboard shortcut. */
    shortcut?: { keys: readonly string[]; sequence?: boolean };
    variant?: ButtonVariant;
  };

const toneStyles = {
  danger: {
    foreground: "text-danger",
    onSolid: "text-on-danger",
  },
  elicitation: {
    foreground: "text-elicitation",
    onSolid: "text-on-elicitation",
  },
  info: {
    foreground: "text-info",
    onSolid: "text-on-info",
  },
  neutral: {
    foreground: "text-neutral-strong",
    onSolid: "text-on-primary",
  },
  purple: {
    foreground: "text-purple-strong",
    onSolid: "text-on-purple",
  },
  success: {
    foreground: "text-success",
    onSolid: "text-on-success",
  },
  warning: {
    foreground: "text-warn",
    onSolid: "text-on-warn",
  },
} as const;

const sizeStyles = {
  inline: { iconOnly: "size-6", root: "h-6 px-1" },
  md: { iconOnly: "size-8", root: "h-8 px-2" },
  sm: { iconOnly: "size-7", root: "h-7 px-1.5" },
} as const;

export function Button({
  children,
  className,
  disabled = false,
  leading,
  loading = false,
  labelVisibility = "visible",
  inset,
  padding,
  ref,
  size = "md",
  spread = false,
  truncate,
  tone = "neutral",
  tooltip,
  shortcut,
  trailing,
  variant = "outline",
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const hasLabel = hasContent(children);
  const rootRef = useRef<HTMLButtonElement | null>(null);
  // The tooltip answers the same question the label would, so it follows what is painted rather
  // than what was passed: a label can be present in the markup yet absent on screen.
  const tooltipLabel = hiddenLabelTooltip(tooltip, labelVisibility, children);
  const measuredLabelFit = useLabelFit(
    rootRef,
    "[data-slot='button-label']",
    tooltipLabel !== undefined && hasLabel,
  );
  const labelFit = hasLabel ? measuredLabelFit : "hidden";
  const accessibleLabel = buttonAccessibleLabel({
    hasLabel,
    hidden: labelFit === "hidden",
    label: props["aria-label"],
    tooltip: tooltipLabel,
  });

  function setRootRef(node: HTMLButtonElement | null): void {
    rootRef.current = node;
    assignRef(ref, node);
  }

  const toneStyle = toneStyles[tone];
  const sizeClass = buttonSizeClass(size, hasLabel, inset);
  const foregroundClass = buttonForegroundClass(variant, toneStyle);
  const layout = buttonLayout(spread, padding, truncate);
  const radiusClass = buttonRadius(size, inset);

  const button = (
    <ButtonPrimitive
      {...props}
      style={buttonInsetStyle(inset, style)}
      aria-label={accessibleLabel}
      aria-busy={loading || undefined}
      data-leading={contentAttribute(leading)}
      data-trailing={contentAttribute(trailing)}
      data-label={hasLabel || undefined}
      data-label-visibility={labelVisibility}
      ref={setRootRef}
      className={cn(
        "group/button group/interactive relative inline-flex items-center justify-center gap-1 overflow-visible text-base text-nowrap outline-none select-none",
        radiusClass,
        layout.root,
        "focus-visible:ring-2 focus-visible:ring-neutral-strong focus-visible:ring-offset-2 focus-visible:ring-offset-layer-1",
        // Read from the prop rather than `:disabled`, because loading also sets that attribute and
        // a button that is working is not a button that is unavailable. Pointer events stay on so
        // the cursor reads; the native attribute already blocks activation.
        disabled ? "cursor-not-allowed opacity-40" : "cursor-default",
        sizeClass,
        "[--button-slot-size:min(1.5rem,calc(var(--button-height)-var(--button-inset,0px)*2-0.25rem))]",
        "data-[label]:data-leading:pl-[max(0px,calc((var(--button-height)-var(--button-inset,0px)*2-var(--button-slot-size))/2))] data-[label]:data-trailing:pr-[max(0px,calc((var(--button-height)-var(--button-inset,0px)*2-var(--button-slot-size))/2))]",
        foregroundClass,
        // Only a value-showing picker reads as a placeholder when empty; a button that merely opens a
        // combobox, such as "Add goal", always has no value and must not look disabled.
        spread && "data-placeholder:text-neutral-weak",
        "aria-invalid:[--material-edge:var(--ring-color-danger)] aria-invalid:[--material-halo-color:var(--ring-color-danger-subtle)] aria-invalid:[--material-halo-width:2px]",
        variant === "link" && "underline-offset-4 hover:underline",
        className,
      )}
      disabled={isDisabled}
    >
      <InteractiveSurface
        variant={variant}
        tone={tone}
        disabled={isDisabled}
        nested={inset !== undefined}
      />
      <span
        className={cn(
          "relative z-10 flex items-center justify-center gap-1 transition-opacity duration-100 motion-reduce:transition-none",
          layout.row,
          loading && "opacity-0",
        )}
      >
        {buttonAffix(leading, "leading")}
        {hasLabel ? (
          <span className={layout.label} data-slot="button-label">
            {children}
          </span>
        ) : null}
        {buttonAffix(trailing, "trailing")}
      </span>
      {loading && (
        <span aria-hidden className="absolute inset-0 z-20 grid place-items-center text-inherit">
          <Loader />
        </span>
      )}
    </ButtonPrimitive>
  );

  return (
    <ButtonTooltip
      label={tooltipLabel}
      shortcut={shortcut}
      labelFit={labelFit}
      popupOpen={props["data-popup-open"] !== undefined}
    >
      {button}
    </ButtonTooltip>
  );
}

function hiddenLabelTooltip(
  tooltip: string | undefined,
  visibility: ButtonProps["labelVisibility"],
  children: ReactNode,
) {
  return (
    tooltip ?? (visibility === "hidden" && typeof children === "string" ? children : undefined)
  );
}

function buttonAccessibleLabel({
  label,
  hasLabel,
  hidden,
  tooltip,
}: {
  label: string | undefined;
  hasLabel: boolean;
  hidden: boolean;
  tooltip: string | undefined;
}) {
  return label ?? (!hasLabel || hidden ? tooltip : undefined);
}

function buttonAffix(content: ReactNode, position: "leading" | "trailing"): ReactNode {
  if (!hasContent(content)) return null;
  return (
    <span
      className="flex min-h-(--button-slot-size) min-w-(--button-slot-size) shrink-0 items-center justify-center [&>svg]:size-4"
      data-slot={`button-${position}`}
    >
      {content}
    </span>
  );
}

function buttonRadius(size: ButtonSize, inset: number | undefined): string {
  if (inset !== undefined)
    return size === "inline"
      ? "rounded-[max(0px,calc(var(--radius-md)-var(--button-inset)))]"
      : "rounded-[max(0px,calc(var(--radius-lg)-var(--button-inset)))]";
  if (size === "inline") return "rounded-md";
  return "rounded-lg";
}

/** A button with nothing to read is square, so the size answers to the label rather than the icon. */
function buttonSizeClass(size: ButtonSize, hasLabel: boolean, inset: number | undefined): string {
  const height = {
    inline: "[--button-height:calc(var(--spacing)*6)]",
    md: "[--button-height:calc(var(--spacing)*8)]",
    sm: "[--button-height:calc(var(--spacing)*7)]",
  }[size];
  if (inset !== undefined) {
    return cn(
      {
        inline: "[--button-height:calc(var(--spacing)*6)] [--button-padding:var(--spacing)]",
        md: "[--button-height:calc(var(--spacing)*8)] [--button-padding:calc(var(--spacing)*2)]",
        sm: "[--button-height:calc(var(--spacing)*7)] [--button-padding:calc(var(--spacing)*1.5)]",
      }[size],
      "h-[max(0px,calc(var(--button-height)-var(--button-inset)*2))]",
      hasLabel
        ? "px-[max(0px,calc(var(--button-padding)-var(--button-inset)))]"
        : "w-[max(0px,calc(var(--button-height)-var(--button-inset)*2))]",
    );
  }
  if (hasLabel) return cn(height, sizeStyles[size].root);
  return cn(height, sizeStyles[size].iconOnly);
}

function buttonForegroundClass(
  variant: ButtonVariant,
  toneStyle: (typeof toneStyles)[ButtonTone],
): string {
  if (variant === "solid") return toneStyle.onSolid;
  if (variant === "ghost" && toneStyle === toneStyles.neutral) {
    return "text-neutral-subtle not-data-disabled:hover:text-neutral-strong not-data-disabled:focus-visible:text-neutral-strong [&[data-popup-open][aria-haspopup]]:text-neutral-strong";
  }
  return toneStyle.foreground;
}

/** The layout half of `spread`, kept out of the component so its branching does not live there. */
function buttonLayout(
  spread: boolean,
  padding: ButtonProps["padding"],
  truncate: boolean | undefined,
): { label: string; root: string; row: string } {
  const labelPadding =
    padding === "compact"
      ? ""
      : "px-0.5 group-data-leading/button:pl-0 group-data-trailing/button:pr-0";
  if (spread)
    return {
      label: cn(labelPadding, "flex-1 truncate text-left"),
      root: "w-full",
      row: "w-full",
    };
  if (truncate === true)
    return {
      label: cn(labelPadding, "min-w-0 truncate"),
      root: "w-fit max-w-full min-w-0",
      row: "min-w-0",
    };
  return { label: labelPadding, root: "w-fit min-w-fit", row: "" };
}

function hasContent(value: ReactNode): boolean {
  return value !== undefined && value !== null && value !== false;
}

function contentAttribute(value: ReactNode): true | undefined {
  return hasContent(value) ? true : undefined;
}

function buttonInsetStyle(
  inset: number | undefined,
  style: ButtonProps["style"],
): ButtonProps["style"] {
  if (inset === undefined) return style;
  const variables: CSSProperties & { "--button-inset": string } = {
    "--button-inset": `${Math.max(0, inset)}px`,
  };
  if (typeof style === "function") return (state) => ({ ...variables, ...style(state) });
  return { ...variables, ...style };
}

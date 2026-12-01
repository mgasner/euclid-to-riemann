import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ReactNode } from "react";

import type { AffixProps } from "../../lib/affix-props";
import { cn } from "../../lib/cn";

export type InputSize = "md" | "sm";

/** `size` is omitted because the HTML attribute of that name takes a character count. */
export type InputProps = Omit<InputPrimitive.Props, "size"> &
  AffixProps & {
    size?: InputSize;
    /**
     * `inline` reads as plain text until it's hovered, focused or invalid, for values edited in
     * place inside a list.
     */
    variant?: "default" | "inline";
  };

/**
 * The field surface, shared with Textarea and the Combobox anchor so the three line up. Focus and
 * validation are left to each component, because only Input puts them on a wrapper.
 */
export const fieldSurfaceClassName = [
  "w-full min-w-0 text-base text-neutral-strong transition-[background-color,box-shadow] outline-none material-small",
  "placeholder:text-neutral-weak",
  // The material paints its edge and its halo from variables, so each state sets those rather than
  // restating the box-shadow, which would drop the material's own drop shadow. Keeping the two
  // separate is what lets the halo grow outwards while the edge only changes colour.
  "not-has-disabled:hover:[--material-edge:var(--shadow-ring-strong-color)]",
].join(" ");

/**
 * Focus and validation for a field that carries the state itself, like Textarea and the Combobox
 * input. Focus is scoped to the valid case so the two states cannot fight over the same variables.
 */
export const fieldStateClassName = [
  "not-aria-invalid:focus-visible:[--material-edge:var(--ring-color-neutral-strong)]",
  "not-aria-invalid:focus-visible:[--material-halo-color:var(--ring-color-neutral-subtle)]",
  "not-aria-invalid:focus-visible:[--material-halo-width:2px]",
  "aria-invalid:[--material-edge:var(--ring-color-danger)]",
  "aria-invalid:[--material-halo-color:var(--ring-color-danger-subtle)]",
  "aria-invalid:[--material-halo-width:2px]",
].join(" ");

/** The same states for a wrapper that reads them from the field it contains, like Input. */
export const fieldWrapperStateClassName = [
  "not-has-aria-invalid:focus-within:[--material-edge:var(--ring-color-neutral-strong)]",
  "not-has-aria-invalid:focus-within:[--material-halo-color:var(--ring-color-neutral-subtle)]",
  "not-has-aria-invalid:focus-within:[--material-halo-width:2px]",
  "has-aria-invalid:[--material-edge:var(--ring-color-danger)]",
  "has-aria-invalid:[--material-halo-color:var(--ring-color-danger-subtle)]",
  "has-aria-invalid:[--material-halo-width:2px]",
].join(" ");

const sizeStyles = {
  md: { icon: "[&>svg]:size-4", root: "h-8 gap-2 px-2.5" },
  sm: { icon: "[&>svg]:size-3.5", root: "h-7 gap-1.5 px-2" },
} as const;

export function Input({
  className,
  leading,
  size = "md",
  trailing,
  variant = "default",
  ...props
}: InputProps) {
  const style = sizeStyles[size];

  return (
    <span
      className={cn(
        fieldSurfaceClassName,
        "flex items-center",
        style.root,
        // The surface belongs to the wrapper, so focus and validation are read from the field it
        // contains rather than from the wrapper itself.
        fieldWrapperStateClassName,
        "has-disabled:cursor-not-allowed has-disabled:opacity-40",
        variant === "inline" &&
          "not-hover:not-focus-within:not-has-aria-invalid:bg-transparent not-hover:not-focus-within:not-has-aria-invalid:shadow-none",
        className,
      )}
      data-slot="input-wrapper"
      onMouseDown={(event) => {
        if (event.button !== 0 || event.target !== event.currentTarget) return;
        // Keep the browser's default mousedown from moving focus back to the wrapper.
        event.preventDefault();
        event.currentTarget
          .querySelector<HTMLInputElement>(":scope > [data-slot='input']")
          ?.focus();
      }}
    >
      {inputAffix({
        content: leading,
        iconClassName: style.icon,
        position: "leading",
      })}
      <InputPrimitive
        className="w-full min-w-0 bg-transparent text-base text-neutral-strong outline-none placeholder:text-neutral-weak"
        data-slot="input"
        {...props}
      />
      {inputAffix({
        content: trailing,
        iconClassName: style.icon,
        position: "trailing",
      })}
    </span>
  );
}

function inputAffix({
  content,
  iconClassName,
  position,
}: {
  content: ReactNode;
  iconClassName: string;
  position: "leading" | "trailing";
}): ReactNode {
  if (content === undefined) return null;
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center [&>svg]:text-neutral-weak",
        iconClassName,
      )}
      data-slot={`input-${position}`}
    >
      {content}
    </span>
  );
}

import { Field as FieldPrimitive } from "@base-ui/react/field";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";
import { fieldStateClassName, fieldSurfaceClassName } from "../input/input";

export type TextareaProps = ComponentProps<"textarea"> & {
  /**
   * Grow with the content instead of keeping a fixed height. Pair it with a `max-h-*` class to stop
   * the field from taking the whole surface.
   */
  autoGrow?: boolean;
  /** Fill the container's height without a resize handle, for an editor pane. */
  fill?: boolean;
  /** `lg` matches a settings card's inset and corners, for a field that stands in for one. */
  size?: "md" | "lg";
};

export function Textarea({
  autoGrow = false,
  className,
  fill = false,
  size = "md",
  value,
  defaultValue,
  disabled,
  id,
  name,
  autoFocus,
  ...props
}: TextareaProps) {
  return (
    <FieldPrimitive.Control
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      id={id}
      name={name}
      autoFocus={autoFocus}
      render={<textarea {...props} />}
      className={cn(
        fieldSurfaceClassName,
        size === "lg" ? "min-h-16 rounded-xl px-4 py-3" : "min-h-16 px-2.5 py-2",
        "disabled:cursor-not-allowed disabled:opacity-40",
        fieldStateClassName,
        autoGrow ? "field-sizing-content" : "field-sizing-fixed",
        fill && "h-full min-h-0 resize-none px-3",
        className,
      )}
      data-slot="textarea"
    />
  );
}

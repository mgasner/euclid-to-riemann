import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import type { CSSProperties } from "react";

import { cn } from "../../lib/cn";
import type { AvatarShape, AvatarSize } from "./avatar-types";

const SQUARE_RADIUS_RATIO = 0.25;
const FALLBACK_TEXT_RATIO = 0.35;
const STACK_BASE_SIZE = 32;

export type AvatarProps = AvatarPrimitive.Root.Props & {
  shape?: AvatarShape;
  size?: AvatarSize | number;
  /** Explicit corner radius when fitting a square avatar inside another control. */
  radius?: "sm" | "md" | "lg" | "xl";
};

export function Avatar({
  className,
  shape = "circle",
  size = "md",
  radius,
  style,
  ...props
}: AvatarProps) {
  const custom = typeof size === "number";
  const dimensions: CSSProperties & { "--avatar-group-size-scale"?: number } = custom
    ? {
        "--avatar-group-size-scale": size / STACK_BASE_SIZE,
        borderRadius:
          shape === "square" && radius === undefined ? size * SQUARE_RADIUS_RATIO : undefined,
        fontSize: size * FALLBACK_TEXT_RATIO,
        height: size,
        width: size,
      }
    : {};
  return (
    <AvatarPrimitive.Root
      className={cn(
        "group/avatar relative flex shrink-0 overflow-hidden rounded-full select-none",
        radius === undefined
          ? "data-[shape=square]:rounded-sm data-[shape=square]:data-[size=sm]:rounded-lg data-[shape=square]:data-[size=md]:rounded-lg data-[shape=square]:data-[size=lg]:rounded-xl"
          : { lg: "rounded-lg", md: "rounded-md", sm: "rounded-sm", xl: "rounded-xl" }[radius],
        "data-[size=xxs]:size-4 data-[size=xs]:size-5 data-[size=sm]:size-6 data-[size=md]:size-8 data-[size=lg]:size-10",
        className,
      )}
      data-shape={shape}
      data-size={custom ? "custom" : size}
      style={
        typeof style === "function"
          ? (state) => ({ ...dimensions, ...style(state) })
          : { ...dimensions, ...style }
      }
      data-slot="avatar"
      {...props}
    />
  );
}

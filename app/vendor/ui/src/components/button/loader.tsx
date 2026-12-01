import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

const loaderDotDelayMilliseconds = 60;

export type LoaderVariant = "mark" | "pixel" | "ring";

export type LoaderProps = ComponentProps<"span"> &
  ({ variant: "ring"; size?: "sm" | "md" } | { variant?: "mark" | "pixel"; size?: never });

export function Loader({ className, variant = "pixel", size = "md", ...props }: LoaderProps) {
  if (variant === "mark") {
    return (
      <span
        {...props}
        aria-hidden
        className={cn("loader-mark relative inline-block size-4 shrink-0", className)}
        data-slot="loader"
        data-variant={variant}
      >
        {Array.from({ length: 4 }, (_, index) => (
          <span className="loader-mark-petal" key={index} />
        ))}
      </span>
    );
  }

  if (variant === "ring") {
    return (
      <span
        {...props}
        aria-hidden
        className={cn(
          "inline-block animate-loader-ring rounded-full border-current border-r-transparent motion-reduce:animate-none",
          size === "sm" ? "size-3 border-[1.5px]" : "size-4 border-2",
          className,
        )}
        data-slot="loader"
        data-variant={variant}
      />
    );
  }

  return (
    <span
      {...props}
      aria-hidden
      className={cn("grid size-[10px] grid-cols-3 gap-px text-inherit", className)}
      data-slot="loader"
      data-variant={variant}
    >
      {Array.from({ length: 9 }, (_, index) => (
        <span
          className="size-[2px] animate-grid-dot-fast rounded-[0.5px] bg-current motion-reduce:animate-none"
          key={index}
          style={{ animationDelay: `${index * loaderDotDelayMilliseconds}ms` }}
        />
      ))}
    </span>
  );
}

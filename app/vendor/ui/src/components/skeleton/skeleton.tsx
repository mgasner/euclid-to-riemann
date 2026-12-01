import { useRender } from "@base-ui/react/use-render";

import { cn } from "../../lib/cn";

export type SkeletonProps = useRender.ComponentProps<"div"> & {
  rounded?: "default" | "full";
};

export function Skeleton({ className, rounded = "default", render, ref, ...props }: SkeletonProps) {
  return useRender({
    defaultTagName: "div",
    props: {
      "data-slot": "skeleton",
      ...props,
      className: cn(
        "animate-pulse bg-tint motion-reduce:animate-none",
        rounded === "full" ? "rounded-full" : "rounded-md",
        className,
      ),
    },
    ref,
    render,
  });
}

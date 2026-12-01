import { useRender } from "@base-ui/react/use-render";

import { cn } from "../../lib/cn";
import { ScrollAreaOverlay } from "./scroll-area-overlay";

function ScrollAreaRoot({ className, render, ref, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: {
      "data-slot": "scroll-area",
      ...props,
      className: cn("flex min-h-0 min-w-0 flex-col [container-type:inline-size]", className),
    },
    ref,
    render,
  });
}

function ScrollAreaViewport({ className, render, ref, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: {
      "data-slot": "scroll-area-viewport",
      ...props,
      className: cn("min-h-0 min-w-0 flex-1 overflow-y-auto scroll-gutter", className),
    },
    ref,
    render,
  });
}

type ScrollAreaContentProps = useRender.ComponentProps<"div"> & {
  /** Minimum total inset, including the native scrollbar gutter. */
  inset?: "none" | "sm" | "md" | "lg";
};

const insetClassNames = {
  lg: "[--scroll-inset:--spacing(4)]",
  md: "[--scroll-inset:--spacing(3)]",
  none: "[--scroll-inset:0px]",
  sm: "[--scroll-inset:--spacing(2)]",
};

function ScrollAreaContent({
  className,
  inset = "sm",
  render,
  ref,
  ...props
}: ScrollAreaContentProps) {
  return useRender({
    defaultTagName: "div",
    props: {
      "data-slot": "scroll-area-content",
      ...props,
      className: cn("min-w-0 scroll-inset", insetClassNames[inset], className),
    },
    ref,
    render,
  });
}

export const ScrollArea = {
  Content: ScrollAreaContent,
  Overlay: ScrollAreaOverlay,
  Root: ScrollAreaRoot,
  Viewport: ScrollAreaViewport,
};

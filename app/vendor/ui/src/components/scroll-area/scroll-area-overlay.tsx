import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

import { cn } from "../../lib/cn";

type ScrollAreaOverlayProps = Omit<ScrollAreaPrimitive.Viewport.Props, "className"> & {
  /** Sizes the frame; refs, events and remaining props belong to the viewport. */
  className?: string;
  /**
   * Also scrolls sideways, with an overlay scrollbar that takes no room from the content. Disables
   * elastic overscroll, which makes sticky children jitter.
   */
  horizontal?: boolean;
  /**
   * Stretches the content to the viewport's height, so a child can fill it when the content is
   * short.
   */
  fill?: boolean;
};

export function ScrollAreaOverlay({
  children,
  className,
  fill = false,
  horizontal = false,
  ...props
}: ScrollAreaOverlayProps) {
  return (
    <ScrollAreaPrimitive.Root
      className={cn("relative flex min-h-0 min-w-0 flex-col overflow-hidden", className)}
      data-slot="scroll-area-overlay"
    >
      <ScrollAreaPrimitive.Viewport
        className={cn("min-h-0 min-w-0 flex-1", horizontal && "overscroll-none")}
        data-slot="scroll-area-overlay-viewport"
        {...props}
      >
        <ScrollAreaPrimitive.Content
          className={fill ? "flex min-h-full flex-col" : undefined}
          data-slot="scroll-area-overlay-content"
          style={{ minWidth: 0 }}
        >
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollAreaPrimitive.Scrollbar
        aria-hidden
        className="z-10 w-2.5 p-0.5"
        data-slot="scroll-area-overlay-scrollbar"
      >
        <ScrollAreaPrimitive.Thumb
          className="w-full rounded-full bg-(--border-color-neutral-strong)"
          data-slot="scroll-area-overlay-thumb"
        />
      </ScrollAreaPrimitive.Scrollbar>
      {horizontal ? (
        <ScrollAreaPrimitive.Scrollbar
          aria-hidden
          className="z-10 h-2.5 p-0.5"
          data-slot="scroll-area-overlay-scrollbar"
          orientation="horizontal"
        >
          <ScrollAreaPrimitive.Thumb
            className="h-full rounded-full bg-(--border-color-neutral-strong)"
            data-slot="scroll-area-overlay-thumb"
          />
        </ScrollAreaPrimitive.Scrollbar>
      ) : null}
    </ScrollAreaPrimitive.Root>
  );
}

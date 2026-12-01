import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { ScrollArea } from "../scroll-area/scroll-area";

/** Insets belong inside the scrollport so sticky sections cover the entire gap above them. */
export function ListViewport({
  children,
  className,
  fade = false,
  footer,
  style,
  ...props
}: ComponentProps<"div"> & {
  /**
   * Fade whichever edge has more to scroll, as the transcript does, for a list with no sticky
   * section headers to mask under.
   */
  fade?: boolean;
  footer?: ReactNode;
}) {
  return (
    <ScrollArea.Root className={cn("flex-1", className)} style={style}>
      <ScrollArea.Viewport
        {...props}
        className="flex flex-col"
        render={
          <div
            className={
              fade
                ? "transcript-scroll-fade-y"
                : // Hide rows scrolling through the inset above a sticky section header.
                  "mask-[linear-gradient(to_bottom,transparent_--spacing(2),black_--spacing(2))]"
            }
          />
        }
        data-slot="list-viewport"
      >
        <ScrollArea.Content
          className="flex w-full shrink-0 flex-col"
          render={<div className="py-2" />}
          data-slot="list-viewport-content"
        >
          {children}
        </ScrollArea.Content>
        {footer}
      </ScrollArea.Viewport>
    </ScrollArea.Root>
  );
}

export type ListRootProps = ComponentProps<"div"> & { keyboardNavigation?: boolean };

export function ListRoot({
  className,
  keyboardNavigation = false,
  onKeyDown,
  ...props
}: ListRootProps) {
  return (
    <div
      {...props}
      className={cn("@container/list flex w-full min-w-0 flex-col", className)}
      data-slot="list"
      role={props.role ?? "group"}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          !keyboardNavigation ||
          event.defaultPrevented ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          (event.shiftKey && event.key !== "G")
        )
          return;
        if (
          !(event.target instanceof HTMLElement) ||
          event.target.dataset["slot"] !== "list-primary-action"
        )
          return;
        const actions = [
          ...event.currentTarget.querySelectorAll<HTMLElement>('[data-slot="list-primary-action"]'),
        ].filter((element) => !element.closest("[hidden]") && !element.hasAttribute("disabled"));
        const index = actions.indexOf(event.target);
        if (index === -1) return;
        const destinations: Record<string, number> = {
          ArrowDown: Math.min(actions.length - 1, index + 1),
          ArrowUp: Math.max(0, index - 1),
          End: actions.length - 1,
          G: actions.length - 1,
          Home: 0,
          g: 0,
          j: Math.min(actions.length - 1, index + 1),
          k: Math.max(0, index - 1),
        };
        const next = destinations[event.key];
        if (next === undefined) return;
        event.preventDefault();
        actions[next]?.focus();
      }}
    />
  );
}

export function ListToolbar({
  className,
  density = "comfortable",
  mergeEdges = false,
  ...props
}: ComponentProps<"div"> & {
  /** `compact` is the bar above a full-page table, holding small controls. */
  density?: "comfortable" | "compact";
  /** Drops the bottom divider when no rows follow, so the list's own edge closes it. */
  mergeEdges?: boolean;
}) {
  return (
    <div
      {...props}
      className={cn(
        // Even padding instead of a fixed height: a line of text and a small control both get the same
        // space on every side.
        "flex min-w-0 flex-wrap items-center gap-2 border-b border-neutral-subtle text-base text-neutral-subtle",
        mergeEdges && "[[data-slot=list]>&:last-child]:border-b-0",
        density === "compact" ? "min-h-11 shrink-0 p-1.5" : "p-3",
        className,
      )}
      data-density={density}
      data-slot="list-toolbar"
    />
  );
}

/**
 * A toolbar's text. Controls sit on the toolbar's padding; text gets a little more so it starts
 * where the rows' text does.
 */
export function ListToolbarTitle({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      {...props}
      className={cn("flex min-w-0 flex-1 items-center gap-1 ps-1 text-neutral-strong", className)}
      data-slot="list-toolbar-title"
    />
  );
}

export function ListFooter({
  className,
  mergeEdges = false,
  render,
  ref,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Drops the top divider right below a toolbar, which already draws one. */
  mergeEdges?: boolean;
}) {
  return useRender({
    defaultTagName: "div",
    props: {
      ...props,
      className: cn(
        "flex min-w-0 items-center gap-3 border-t border-neutral-subtle px-4 py-3",
        mergeEdges && "[[data-slot=list-toolbar]+&]:border-t-0",
        className,
      ),
      "data-slot": "list-footer",
    },
    ref,
    render,
  });
}

export function ListStatus({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("px-4 py-6 text-center text-base text-neutral-subtle", className)}
      data-slot="list-status"
      role="status"
    />
  );
}

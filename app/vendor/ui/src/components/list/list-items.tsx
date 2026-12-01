import { createContext, useContext, useLayoutEffect, useRef } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { assignRef } from "../../lib/assign-ref";
import { cn } from "../../lib/cn";
import { useListGroupTitleId } from "./list-section";

type ListItemsProps = ComponentProps<"div"> & {
  columns?: string;
  density?: "comfortable" | "compact" | "card" | "menu";
  separator?: "inset" | "full" | "none";
};

const ListColumnsContext = createContext(false);
export const ListHeaderContext = createContext(false);

export function useListColumns() {
  return useContext(ListColumnsContext);
}

export function ListItems({
  className,
  density = "comfortable",
  separator = "inset",
  columns,
  style,
  ...props
}: ListItemsProps) {
  const groupTitleId = useListGroupTitleId();
  return (
    <ListColumnsContext.Provider value={columns !== undefined}>
      <div
        {...props}
        className={cn(
          "group/list-items flex min-w-0 flex-col gap-(--list-row-gap) rounded-xl [--list-row-gap:--spacing(0.5)] [--list-row-inset:--spacing(1)] in-data-[slot=card]:py-1 in-data-[slot=list-viewport]:[--list-row-inset:0px]",
          // The line starts where the row's text does: the row's own padding, not the card's.
          separator === "inset"
            ? "[--list-separator-inset:--spacing(3)]"
            : "[--list-separator-inset:0px]",
          // Menu rows sit flush and contiguous, like menu items under a group heading; a card
          // keeps a menu popup's inset.
          density === "menu" &&
            "[--list-row-gap:0px] [--list-row-inset:0px] in-data-[slot=card]:[--list-row-inset:--spacing(1)]",
          className,
        )}
        aria-labelledby={
          props["aria-labelledby"] ?? (props["aria-label"] === undefined ? groupTitleId : undefined)
        }
        data-slot="list-items"
        data-density={density}
        data-separator={separator}
        style={{ ...style, "--list-columns": columns } as CSSProperties}
        role={props.role ?? (columns === undefined ? "list" : "table")}
      />
    </ListColumnsContext.Provider>
  );
}

export function ListHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <ListHeaderContext.Provider value>
      <div
        {...props}
        role="row"
        data-slot="list-header"
        className={cn(
          "grid min-h-8 grid-cols-[var(--list-columns)] items-center border-b border-neutral-subtle px-[var(--list-row-inset,0px)] text-base text-neutral-subtle select-none",
          "relative group-data-fixed-header/list-table:border-b-0",
          // Inside a card the list is padded; the header stays flush with the card top instead.
          "in-data-[slot=card]:-mt-1 in-data-[slot=card]:mb-1",
          className,
        )}
      />
    </ListHeaderContext.Provider>
  );
}

/** A fixed column header and an independently scrolling body share the same column geometry. */
export function ListTable({
  children,
  className,
  columns,
  header,
  minWidth,
  scrollRef,
  onBodyScroll,
  density = "compact",
  separator = "none",
  style,
  ...props
}: Omit<ListItemsProps, "children"> & {
  children: ReactNode;
  columns: string;
  header: ReactNode;
  minWidth?: CSSProperties["minWidth"];
  scrollRef?: ComponentProps<"div">["ref"];
  onBodyScroll?: ComponentProps<"div">["onScroll"];
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerContentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect((): (() => void) | undefined => {
    const body = bodyRef.current;
    const content = contentRef.current;
    const heading = headerRef.current;
    const headingContent = headerContentRef.current;
    if (body === null || content === null || heading === null || headingContent === null)
      return undefined;
    function align() {
      if (body === null || content === null || heading === null || headingContent === null) return;
      heading.style.width = `${body.clientWidth}px`;
      headingContent.style.width = `${content.getBoundingClientRect().width}px`;
      heading.scrollLeft = body.scrollLeft;
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(body);
    observer.observe(content);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <ListColumnsContext.Provider value>
      <div
        {...props}
        className={cn(
          "group/list-table group/list-items flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-layer-1 [--list-row-gap:--spacing(0.5)] [--list-row-inset:--spacing(3)]",
          separator === "inset" ? "[--list-separator-inset:1rem]" : "[--list-separator-inset:0px]",
          className,
        )}
        data-slot="list-table"
        data-fixed-header=""
        data-density={density}
        data-separator={separator}
        role="table"
        style={{ ...style, "--list-columns": columns } as CSSProperties}
      >
        <div className="shrink-0 border-b border-neutral-subtle bg-layer-1" role="rowgroup">
          <div
            className="overflow-hidden"
            ref={headerRef}
            onScroll={(event) => {
              // Column-resize handles can scroll the header into view via keyboard focus.
              if (bodyRef.current !== null)
                bodyRef.current.scrollLeft = event.currentTarget.scrollLeft;
            }}
          >
            <div ref={headerContentRef} style={{ minWidth }}>
              <ListHeader>{header}</ListHeader>
            </div>
          </div>
        </div>
        <div
          className="min-h-0 flex-1 overflow-auto"
          data-slot="list-table-scroll"
          ref={(node) => {
            bodyRef.current = node;
            assignRef(scrollRef, node);
          }}
          role="rowgroup"
          onScroll={(event) => {
            if (headerRef.current !== null)
              headerRef.current.scrollLeft = event.currentTarget.scrollLeft;
            onBodyScroll?.(event);
          }}
        >
          <div
            className="flex min-w-full flex-col gap-(--list-row-gap) py-(--list-row-inset)"
            data-slot="list-table-body"
            ref={contentRef}
            style={{ minWidth }}
          >
            {children}
          </div>
        </div>
      </div>
    </ListColumnsContext.Provider>
  );
}

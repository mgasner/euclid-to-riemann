import { useRender } from "@base-ui/react/use-render";

import { cn } from "../../lib/cn";
import { InteractiveSurface } from "../interactive-surface/interactive-surface";
import { useListColumns } from "./list-items";

export type ListRowProps = useRender.ComponentProps<"div"> & {
  selected?: boolean;
  flash?: boolean;
};

/** A record stays a list item; primary actions and secondary controls are siblings inside it. */
export function ListRow({
  children,
  className,
  flash = false,
  selected = false,
  render,
  ref,
  ...props
}: ListRowProps) {
  const columns = useListColumns();
  return useRender({
    defaultTagName: "div",
    props: {
      ...props,
      children: (
        <>
          {children}
          {/* Hover, focus, press and selection share one surface under the content. It shows for
              rows with an enabled primary action, and for selected rows. Last, so child selectors
              such as :first-child keep matching the row's own content. */}
          <span
            aria-hidden
            data-slot="list-row-feedback"
            className="pointer-events-none absolute inset-0 -z-1 hidden rounded-lg group-data-[selected]/list-row:block group-has-[[data-slot=list-primary-action]:not(:disabled,[data-disabled])]/list-row:block group-has-[[data-slot=list-primary-action]:focus-visible]/list-row:ring-2 group-has-[[data-slot=list-primary-action]:focus-visible]/list-row:ring-neutral-strong group-has-[[data-slot=list-primary-action]:focus-visible]/list-row:ring-inset group-has-[[data-slot=list-primary-action]:active]/list-row:*:inset-px group-has-[[data-slot=list-primary-action]:active]/list-row:*:bg-tint"
          >
            <InteractiveSurface emphasis="subtle" highlightWithin instant />
          </span>
        </>
      ),
      className: cn(
        "group/list-row group/surface relative isolate mx-[var(--list-row-inset,0px)] w-[calc(100%-var(--list-row-inset,0px)*2)] min-w-0 items-center gap-3 text-left text-base text-neutral-strong",
        columns ? "grid grid-cols-[var(--list-columns)]" : "flex",
        // Controls and tooltip triggers lift above the full-row primary action; everything else is
        // under it, so badges, icons and gaps open the row.
        "[&_:is(a,button,input,select,textarea,[role=button],[role=link],[role=checkbox],[role=switch],[role=radio],[role=combobox],[role=slider],[data-slot=tooltip-trigger]):not([data-slot=list-primary-action])]:z-20",
        "[&_[data-slot=tooltip-trigger]:not([data-slot=list-primary-action])]:relative",
        "rounded-lg px-3 py-3 data-flash:animate-row-flash",
        // The separator sits in the middle of the gap below the row.
        "after:pointer-events-none after:absolute after:inset-x-[var(--list-separator-inset)] after:bottom-[calc(-0.5px-var(--list-row-gap,0px)/2)] after:border-b after:border-neutral-subtle last:after:hidden",
        "@container/list-row group-data-[density=compact]/list-items:min-h-10 group-data-[density=compact]/list-items:px-3 group-data-[density=compact]/list-items:py-1",
        "group-data-[separator=none]/list-items:after:hidden",
        "group-data-[density=card]/list-items:min-h-14 group-data-[density=card]/list-items:px-3 group-data-[density=card]/list-items:py-2",
        // Menu rows match Menu.Item: 32px, a tight icon gap.
        "group-data-[density=menu]/list-items:min-h-8 group-data-[density=menu]/list-items:gap-2.5 group-data-[density=menu]/list-items:px-2 group-data-[density=menu]/list-items:py-1",
        "has-[[data-slot=list-cell]]:gap-0 has-[[data-slot=list-cell]]:p-0 group-data-[density=compact]/list-items:has-[[data-slot=list-cell]]:p-0",
        "group-data-[density=card]/list-items:has-[[data-slot=list-cell]]:p-0",
        "group-data-[density=menu]/list-items:has-[[data-slot=list-cell]]:p-0",
        className,
      ),
      "data-flash": flash || undefined,
      "data-selected": selected || undefined,
      "data-slot": "list-row",
      "data-surface-active": selected || undefined,
      role: props.role ?? (columns ? "row" : "listitem"),
    },
    ref,
    render,
  });
}

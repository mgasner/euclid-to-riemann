import { createContext, useContext, useId } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { Caret } from "../caret/caret";
import { Collapsible } from "../collapsible/collapsible";

type ListSectionProps = Omit<
  ComponentProps<typeof Collapsible.Root>,
  "title" | "className" | "render"
> & {
  title: ReactNode;
  /**
   * A number, or a label such as "4 accounts". Leave out for a section that isn't a list, such as a
   * block of text.
   */
  count?: ReactNode;
  /** Shown at the right edge, before the count; for a status that reads while the section is closed. */
  trailing?: ReactNode;
  tone?: "neutral" | "attention";
  className?: string;
  sticky?: boolean;
};

type ListSectionHeaderProps = Omit<ComponentProps<"button">, "title" | "children"> & {
  title: ReactNode;
  count?: ReactNode;
  trailing?: ReactNode;
  tone?: "neutral" | "attention";
};

export function ListSectionHeader({
  title,
  count,
  trailing,
  tone = "neutral",
  className,
  ...props
}: ListSectionHeaderProps) {
  return (
    <button
      type="button"
      {...props}
      data-slot="list-section-header"
      className={cn(
        "group/list-section-header flex h-8 w-full items-center gap-3 rounded-lg px-3 text-left text-base outline-none focus-visible:ring-2 focus-visible:ring-neutral-strong focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-40",
        tone === "attention"
          ? "bg-attention-subtle text-attention-strong"
          : "bg-tint-subtle text-neutral-subtle",
        className,
      )}
    >
      {/* Same box and gap as a compact row's leading status icon, so the caret centers on the
          row icons and the title starts where row titles start. */}
      <span className="flex size-3.5 shrink-0 items-center justify-center">
        <Caret className="hidden size-3.5 group-aria-expanded/list-section-header:flex group-hover/list-section-header:opacity-100 group-focus-visible/list-section-header:opacity-100" />
        <Caret
          className="size-3.5 group-aria-expanded/list-section-header:hidden group-hover/list-section-header:opacity-100 group-focus-visible/list-section-header:opacity-100"
          direction="right"
        />
      </span>
      <span>{title}</span>{" "}
      <span className="ml-auto flex items-center gap-3 tabular-nums">
        {trailing}
        {count === null || count === undefined ? null : <span>{count}</span>}
      </span>
    </button>
  );
}

export function ListSection({
  title,
  count,
  trailing,
  tone = "neutral",
  defaultOpen = true,
  sticky = false,
  children,
  className,
  ...props
}: ListSectionProps) {
  return (
    <Collapsible.Root
      {...props}
      defaultOpen={defaultOpen}
      render={<section className={cn("min-w-0", className)} />}
      data-slot="list-section"
    >
      <div
        className={cn(
          // Same side inset as the rows in List.Items, so header and row highlights line up.
          "relative z-10 mx-1 rounded-lg in-data-[slot=list-viewport]:mx-0",
          // The header's tint is translucent, so a sticky header needs an opaque page-colored
          // backdrop to hide the rows scrolling under it. A static header lets its surface show.
          sticky && "sticky top-2 bg-layer-1",
        )}
      >
        <Collapsible.Trigger
          render={<ListSectionHeader title={title} count={count} trailing={trailing} tone={tone} />}
        />
      </div>
      <Collapsible.Content keepMounted className="relative z-0">
        <div className="flex flex-col gap-(--list-row-gap) pt-1">{children}</div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

const ListGroupTitleContext = createContext<string | undefined>(undefined);

export function useListGroupTitleId() {
  return useContext(ListGroupTitleContext);
}

export type ListGroupProps = Omit<ComponentProps<"section">, "title"> & { title: ReactNode };

/** A plain titled group. Unlike `List.Section` it never collapses; its heading names the items. */
export function ListGroup({ title, className, children, ...props }: ListGroupProps) {
  const titleId = useId();
  return (
    <section
      {...props}
      className={cn(
        "flex min-w-0 flex-col gap-1",
        // Consecutive groups keep apart; the group's parent spaces it from anything else.
        "[[data-slot=list-group]+&]:mt-5",
        className,
      )}
      data-slot="list-group"
    >
      {/* Same inset as a menu-density row, so the heading starts above the row icons. */}
      <h3 id={titleId} className="px-2 text-sm font-medium text-neutral-subtle">
        {title}
      </h3>
      <ListGroupTitleContext.Provider value={titleId}>{children}</ListGroupTitleContext.Provider>
    </section>
  );
}

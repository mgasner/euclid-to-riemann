import { useContext } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { ListHeaderContext, useListColumns } from "./list-items";
import { ListTruncatedText } from "./list-truncated-text";

export type ListMediaProps = ComponentProps<"div"> & { size?: "sm" | "md" };

export function ListMedia({ className, size = "md", ...props }: ListMediaProps) {
  return (
    <div
      {...props}
      className={cn(
        "relative flex shrink-0 items-center justify-center text-neutral-subtle [&>svg]:size-4",
        size === "sm" ? "size-6 rounded-md" : "size-9 rounded-lg bg-tint",
        // A menu row's icon stands bare, as in Menu.Item.
        "group-data-[density=menu]/list-items:size-4 group-data-[density=menu]/list-items:bg-transparent",
        className,
      )}
      data-slot="list-media"
    />
  );
}

export function ListCell({
  align = "left",
  grow = false,
  action,
  resize,
  children,
  className,
  ...props
}: ComponentProps<"div"> & {
  align?: "left" | "right";
  grow?: boolean;
  action?: ReactNode;
  resize?: ReactNode;
}) {
  const columns = useListColumns();
  const header = useContext(ListHeaderContext);
  let role = props.role;
  if (columns) role ??= header ? "columnheader" : "cell";
  return (
    <div
      {...props}
      role={role}
      data-slot="list-cell"
      className={cn(
        "flex min-w-0 items-center rounded-[inherit] text-base text-neutral-subtle",
        "px-3 py-3 group-data-[density=compact]/list-items:px-3 group-data-[density=compact]/list-items:py-1",
        "group-data-[density=card]/list-items:px-3 group-data-[density=card]/list-items:py-2",
        "group-data-[density=card]/list-items:group-data-compact/list-row:py-1",
        "group-data-[density=menu]/list-items:px-2 group-data-[density=menu]/list-items:py-1",
        grow && "flex-1",
        header && "relative self-stretch",
        className,
      )}
    >
      {action}
      <div
        data-slot="list-cell-content"
        className={cn(
          "flex min-w-0 flex-1 items-center gap-3",
          align === "right" && "justify-end text-right",
          columns && "overflow-hidden text-ellipsis whitespace-nowrap",
        )}
      >
        {typeof children === "string" ? (
          <ListTruncatedText>{children}</ListTruncatedText>
        ) : (
          children
        )}
      </div>
      {resize}
    </div>
  );
}

export type ListContentProps = ComponentProps<"div">;

export function ListContent({ className, ...props }: ListContentProps) {
  return (
    <div
      {...props}
      className={cn(
        "relative flex min-w-0 flex-1 items-center gap-3 group-data-[density=menu]/list-items:gap-2.5",
        className,
      )}
      data-slot="list-content"
    />
  );
}

export function ListControl({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("relative flex shrink-0 items-center justify-center", className)}
      data-slot="list-control"
    />
  );
}

export type ListTrailingProps = ComponentProps<"div"> & { reveal?: boolean };

export function ListTrailing({ className, reveal = false, ...props }: ListTrailingProps) {
  return (
    <div
      {...props}
      className={cn(
        "relative flex shrink-0 items-center justify-end gap-2",
        reveal &&
          "opacity-0 group-hover/list-row:opacity-100 group-has-[:focus-visible]/list-row:opacity-100 has-[[aria-expanded=true],[data-popup-open]]:opacity-100 [@media(hover:none)]:opacity-100",
        className,
      )}
      data-slot="list-trailing"
    />
  );
}

export function ListMetadata({
  children,
  visibility = "always",
}: {
  children: ReactNode;
  visibility?: "always" | "wide" | "medium";
}) {
  return (
    <span
      className={cn(
        "items-center gap-2 text-base text-neutral-subtle",
        { always: "flex", medium: "hidden @md/list-row:flex", wide: "hidden @xl/list-row:flex" }[
          visibility
        ],
      )}
      data-slot="list-metadata"
    >
      {children}
    </span>
  );
}

/** Room for each 28px action and the 4px gaps between them, up to five actions. */
const rowActionWidths = ["w-8", "w-15", "w-23", "w-31", "w-39"] as const;

export function ListRowActions({
  children,
  fallback,
  actionCount = 1,
}: {
  children: ReactNode;
  fallback: ReactNode;
  actionCount?: number;
}) {
  return (
    <span
      className={cn(
        "group/row-actions relative flex h-7 shrink-0 items-center justify-end",
        rowActionWidths[Math.min(Math.max(actionCount, 1), rowActionWidths.length) - 1],
        // Touch shows actions always, so it keeps room for at least two.
        actionCount <= 2 && "[@media(hover:none)]:w-15 [@media(pointer:coarse)]:w-15",
      )}
      data-slot="list-row-actions"
    >
      {/* Keyboard focus reveals the actions, not any focus: clicking a row focuses it, and a page
          that hands focus back to the row it opened would otherwise leave its actions showing
          after the pointer has gone. */}
      <span className="pointer-events-none hidden text-base text-neutral-subtle @md/list-row:block @md/list-row:group-hover/list-row:invisible @md/list-row:group-has-[:focus-visible]/list-row:invisible @md/list-row:group-has-[[aria-expanded=true],[data-popup-open]]/row-actions:invisible">
        {fallback}
      </span>
      {/* Hidden, the actions still take clicks: a row that slides under a still pointer (the one
          below a row just archived) isn't hovered until the pointer moves, and a second click on
          the same spot should act on it rather than open it. Opacity makes this its own stacking
          context, so it needs a z-index to stay above the row's primary action; the gaps between
          buttons stay click-through to open the row. */}
      <span className="pointer-events-none absolute inset-0 z-20 flex items-center justify-end gap-1 *:pointer-events-auto @md/list-row:opacity-0 @md/list-row:group-hover/list-row:opacity-100 @md/list-row:group-has-[:focus-visible]/list-row:opacity-100 @md/list-row:has-[[aria-expanded=true],[data-popup-open]]:opacity-100 [@media(hover:none)]:opacity-100 [@media(pointer:coarse)]:opacity-100">
        {children}
      </span>
    </span>
  );
}

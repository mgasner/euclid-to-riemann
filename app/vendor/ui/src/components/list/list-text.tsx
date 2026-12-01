import type { ReactNode } from "react";

import { cn } from "../../lib/cn";
import { ListTruncatedText } from "./list-truncated-text";

export type ListTextProps = {
  title: ReactNode;
  description?: ReactNode;
  wrap?: boolean;
  compact?: boolean;
};

export function ListText({ title, description, wrap = false, compact = false }: ListTextProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col",
        !compact && "gap-0.5",
        // A menu row keeps title and description on one line; the description gives way first.
        "group-data-[density=menu]/list-items:flex-row group-data-[density=menu]/list-items:items-baseline group-data-[density=menu]/list-items:gap-2",
      )}
      data-slot="list-text"
    >
      <div
        className={cn(
          "text-base text-neutral-strong",
          !wrap && "truncate",
          "group-data-[density=menu]/list-items:max-w-full group-data-[density=menu]/list-items:shrink-0 group-data-[density=menu]/list-items:font-medium",
        )}
      >
        {title}
      </div>
      {description === undefined ? null : (
        <div
          className={cn(
            "text-base text-neutral-subtle",
            !wrap && "truncate",
            "group-data-[density=menu]/list-items:min-w-0",
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}

export function ListTitle({
  children,
  emphasis = false,
  grow = true,
  unread = false,
  unreadDot = true,
}: {
  children: ReactNode;
  emphasis?: boolean;
  /** Fill the cell (the default), or hug the text so details can follow right after it. */
  grow?: boolean;
  unread?: boolean;
  /** Set false where `emphasis` alone marks unread, so the dot stays for screen readers only. */
  unreadDot?: boolean;
}) {
  return (
    <span
      className={cn("flex min-w-0 items-center gap-1.5", grow && "flex-1")}
      data-slot="list-title"
    >
      <span
        className={cn(
          "truncate text-base",
          emphasis ? "font-semibold text-neutral-strong" : "text-neutral-subtle",
        )}
      >
        <ListTruncatedText>{children}</ListTruncatedText>
      </span>
      {unread && unreadDot ? (
        <span aria-label="Unread" role="img" className="size-1.5 shrink-0 rounded-full bg-accent" />
      ) : null}
      {unread && !unreadDot ? <span className="sr-only">Unread</span> : null}
    </span>
  );
}

import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";

export type TabsLabelProps = ComponentProps<"span">;

export function TabsLabel({ children, className, ...props }: TabsLabelProps) {
  return (
    <span
      className={cn(
        "inline-grid min-w-0 grid-cols-[1fr] opacity-100 transition-[grid-template-columns,opacity] duration-200 ease-out-expo motion-reduce:transition-none",
        className,
      )}
      data-slot="tabs-label"
      {...props}
    >
      <span className="min-w-0 overflow-hidden whitespace-nowrap">
        <span
          aria-hidden
          className="inline-block w-0 group-data-[label-mode=active]/tabs-list:w-1.5 group-data-[label-mode=responsive]/tabs-list:w-1.5"
        />
        {children}
        <span
          aria-hidden
          className="inline-block w-0 group-data-[label-mode=active]/tabs-list:w-0.5 group-data-[label-mode=responsive]/tabs-list:w-0.5"
        />
      </span>
    </span>
  );
}

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

import { cn } from "../../lib/cn";

export type TabsRootProps = Omit<TabsPrimitive.Root.Props, "orientation"> & {
  /** Page headers already separate the tabs from their content; no extra gap is needed. */
  layout?: "content" | "page";
};

export function TabsRoot({ className, layout = "content", ...props }: TabsRootProps) {
  return (
    <TabsPrimitive.Root
      className={cn(
        "group/tabs flex flex-col has-[[data-label-mode=responsive]]:min-w-0 has-[[data-label-mode=responsive]]:flex-1",
        layout === "content" && "gap-2",
        className,
      )}
      data-slot="tabs"
      {...props}
    />
  );
}

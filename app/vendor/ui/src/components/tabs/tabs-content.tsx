import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

import { cn } from "../../lib/cn";

export type TabsContentProps = TabsPrimitive.Panel.Props;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Panel
      className={cn(
        // The ring is for a panel you can Tab to; one taken out of the order may still take focus from
        // code, and shouldn't light up when it does.
        "flex-1 outline-none not-[[tabindex='-1']]:focus-visible:ring-2 not-[[tabindex='-1']]:focus-visible:ring-neutral-strong not-[[tabindex='-1']]:focus-visible:ring-offset-2 not-[[tabindex='-1']]:focus-visible:ring-offset-layer-1",
        className,
      )}
      data-slot="tabs-content"
      {...props}
    />
  );
}

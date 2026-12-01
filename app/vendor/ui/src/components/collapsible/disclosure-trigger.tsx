import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

import { Button } from "../button/button";
import { Chevron } from "../chevron/chevron";

/** Standard text-and-chevron control for optional form sections. */
export function DisclosureTrigger(props: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      {...props}
      render={
        <Button
          size="sm"
          variant="ghost"
          leading={
            <Chevron className="group-data-[panel-open]/button:rotate-90" direction="right" />
          }
        />
      }
    />
  );
}

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useCallback, useState } from "react";

import { assignRef } from "../../lib/assign-ref";
import { cn } from "../../lib/cn";

export type ListPrimaryActionProps = ButtonPrimitive.Props;

/** The hit target fills the row; its feedback is always inset and rounded, independent of density. */
export function ListPrimaryAction({
  className,
  children,
  disabled,
  ref,
  role,
  onKeyUp,
  ...props
}: ListPrimaryActionProps) {
  const [link, setLink] = useState(false);
  const setRef = useCallback(
    (node: HTMLElement | null) => {
      setLink(node?.tagName === "A" && node.hasAttribute("href"));
      assignRef(ref, node);
    },
    [ref],
  );
  // The hit target sits above the row's content so stray clicks open the row; controls lift above
  // it, and the row paints its feedback underneath (see ListRow).
  return (
    <ButtonPrimitive
      {...props}
      disabled={disabled}
      ref={setRef}
      role={link ? "link" : role}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        // A link follows on Enter, while Space scrolls. Base UI's non-native button
        // fallback otherwise invokes onClick for Space, even on an anchor.
        if (link && event.key === " ") event.preventBaseUIHandler();
      }}
      className={cn(
        "group/interactive absolute -inset-x-[var(--list-row-inset,0px)] -inset-y-[calc(var(--list-row-gap,0px)/2)] z-10 group-first/list-row:top-0 group-last/list-row:bottom-0 cursor-default rounded-lg outline-none disabled:cursor-not-allowed",
        className,
      )}
      data-slot="list-primary-action"
    >
      {children}
    </ButtonPrimitive>
  );
}

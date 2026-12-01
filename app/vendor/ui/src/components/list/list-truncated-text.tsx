import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";

import { Tooltip } from "../tooltip/tooltip";
import { TooltipContent } from "../tooltip/tooltip-content";
import { TooltipTrigger } from "../tooltip/tooltip-trigger";

/**
 * Row text that shows its full value in a tooltip once it is clipped, and opens the row when
 * clicked. Pass `tooltip` to always show other content instead, like a relative time.
 */
export function ListTruncatedText({
  children,
  tooltip,
}: {
  children: ReactNode;
  tooltip?: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(false);
  // A list mounts many rows whose titles fit, so the tooltip only mounts once one turns out clipped.
  const [clipped, setClipped] = useState(false);
  const [label, setLabel] = useState("");
  // Checked when someone reaches for the text, not on every resize: a list resizes with the page
  // (a sidebar opening), and measuring every row on every frame of that is wasted work.
  function measure(): void {
    const element = ref.current;
    if (!element) return;
    const next = element.scrollWidth > element.clientWidth;
    setOverflow(next);
    if (next) setClipped(true);
    setLabel(element.textContent);
  }
  const triggerProps = {
    onAuxClick: (event: ReactMouseEvent<HTMLSpanElement>) => {
      if (event.button === 1) openRow(event);
    },
    onClick: openRow,
    onFocus: measure,
    onMouseDown: (event: ReactMouseEvent<HTMLSpanElement>) => {
      // A middle press would start autoscroll instead of reaching the row's link.
      if (event.button === 1 && rowLink(event.currentTarget) !== undefined) event.preventDefault();
    },
    onPointerEnter: measure,
  };
  if (!clipped && tooltip === undefined) {
    return (
      // The tooltip trigger's slot keeps the text lifted above the row's action, as ListRow lifts
      // tooltip triggers, so the pointer reaches it.
      <span
        {...triggerProps}
        className="block min-w-0 truncate"
        data-slot="tooltip-trigger"
        ref={ref}
      >
        {children}
      </span>
    );
  }
  return (
    <Tooltip disabled={tooltip === undefined && !overflow}>
      <TooltipTrigger
        render={<span ref={ref} className="block min-w-0 truncate" />}
        {...triggerProps}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{tooltip ?? label}</TooltipContent>
    </Tooltip>
  );
}

function rowAction(element: Element): HTMLElement | undefined {
  return (
    element
      .closest('[data-slot="list-row"]')
      ?.querySelector<HTMLElement>('[data-slot="list-primary-action"]') ?? undefined
  );
}

function rowLink(element: Element): HTMLAnchorElement | undefined {
  const action = rowAction(element);
  return action instanceof HTMLAnchorElement && action.href !== "" ? action : undefined;
}

// The title sits over the row's primary action, so a click on it is passed on as if it had landed
// there. A middle or modified click on a row that links somewhere opens the link in a new tab when
// nothing handled the passed-on click: a script's click can't open one by itself.
function openRow(event: ReactMouseEvent<HTMLSpanElement>): void {
  const target = event.target;
  if (!(target instanceof Element) || target.closest("a,button,input")) return;
  if (event.defaultPrevented) return;
  const action = rowAction(event.currentTarget);
  if (action === undefined) return;
  // Focus moves to the row as a click on it would, so the arrow keys carry on from here. A
  // script's focus reads as keyboard focus unless told otherwise, which would ring the row
  // and keep its actions showing after the pointer leaves.
  action.focus({ focusVisible: false, preventScroll: true });
  const forwarded = new MouseEvent(event.type, {
    altKey: event.altKey,
    bubbles: true,
    button: event.button,
    cancelable: true,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    shiftKey: event.shiftKey,
  });
  const link = event.button === 1 || event.metaKey || event.ctrlKey ? rowLink(action) : undefined;
  const unhandled = { open: false };
  // Runs after the page's own capture listeners, so a page that opens new tabs itself (the desktop
  // app's tab strip) still gets the click first.
  function openUnhandled(passed: Event): void {
    if (passed.defaultPrevented) return;
    passed.preventDefault();
    unhandled.open = true;
  }
  // Removed rather than `once`: a page that stops the click before it reaches the link leaves it
  // unfired, and it would then cancel the next real click.
  link?.addEventListener(event.type, openUnhandled);
  try {
    action.dispatchEvent(forwarded);
  } finally {
    link?.removeEventListener(event.type, openUnhandled);
  }
  if (link !== undefined && unhandled.open) {
    event.preventDefault();
    globalThis.open(link.href, "_blank", "noopener");
  }
}

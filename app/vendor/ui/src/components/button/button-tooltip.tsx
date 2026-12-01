import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { createContext, use, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { PopupContainer, usePopupContainer } from "../../lib/popup-container";
import type { LabelFit } from "../../lib/use-hidden-label";
import { Tooltip } from "../tooltip/tooltip";
import { TooltipContent } from "../tooltip/tooltip-content";
import { TooltipShortcut } from "../tooltip/tooltip-shortcut";
import type { TooltipShortcutProps } from "../tooltip/tooltip-shortcut";
import { TooltipTrigger } from "../tooltip/tooltip-trigger";

/** Most of a truncated label is still readable, so its tooltip waits for a deliberate hover. */
const TRUNCATED_LABEL_DELAY = 700;

type Payload = {
  container: HTMLElement | undefined;
  label: string;
  shortcut: Pick<TooltipShortcutProps, "keys" | "sequence"> | undefined;
};

const ButtonTooltipHostContext = createContext<TooltipPrimitive.Handle<Payload> | null>(null);

export function ButtonTooltip({
  children,
  label,
  labelFit = "hidden",
  popupOpen = false,
  shortcut,
}: {
  children: ReactElement;
  label: string | undefined;
  /** The tooltip stays off while the label is fully readable; the default always shows it. */
  labelFit?: LabelFit;
  popupOpen?: boolean;
  shortcut?: Pick<TooltipShortcutProps, "keys" | "sequence">;
}) {
  const handle = use(ButtonTooltipHostContext);
  const container = usePopupContainer();
  if (label === undefined) return children;
  const delay = labelFit === "truncated" ? TRUNCATED_LABEL_DELAY : undefined;
  // Otherwise the tooltip covers the menu or popover this button has open.
  const disabled = labelFit === "fits" || popupOpen;
  const content =
    shortcut === undefined ? (
      label
    ) : (
      <TooltipShortcut keys={shortcut.keys} label={label} sequence={shortcut.sequence} />
    );
  if (handle === null) {
    return (
      <Tooltip disabled={disabled}>
        <TooltipTrigger delay={delay} render={children} />
        <TooltipContent>{content}</TooltipContent>
      </Tooltip>
    );
  }
  return (
    <TooltipTrigger
      delay={delay}
      disabled={disabled}
      handle={handle}
      payload={{ container, label, shortcut }}
      render={children}
    />
  );
}

/**
 * Mounts the one tooltip root that every `ButtonTooltip` below shares. Without it, each button
 * keeps its own root. Inside an outer provider it reuses the outer root.
 */
export function ButtonTooltipHostProvider({ children }: { children: ReactNode }) {
  const outer = use(ButtonTooltipHostContext);
  const [handle] = useState(() => TooltipPrimitive.createHandle<Payload>());
  if (outer !== null) return <>{children}</>;
  return (
    <ButtonTooltipHostContext value={handle}>
      {children}
      <ButtonTooltipHost handle={handle} />
    </ButtonTooltipHostContext>
  );
}

function ButtonTooltipHost({ handle }: { handle: TooltipPrimitive.Handle<Payload> }) {
  return (
    <Tooltip handle={handle}>
      {({ payload }) =>
        payload === undefined ? null : (
          <PopupContainer value={payload.container ?? null}>
            <TooltipContent>
              {payload.shortcut === undefined ? (
                payload.label
              ) : (
                <TooltipShortcut
                  keys={payload.shortcut.keys}
                  label={payload.label}
                  sequence={payload.shortcut.sequence}
                />
              )}
            </TooltipContent>
          </PopupContainer>
        )
      }
    </Tooltip>
  );
}

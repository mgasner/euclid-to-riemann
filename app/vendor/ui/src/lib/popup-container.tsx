import { createContext, use } from "react";

const PopupContainerContext = createContext<HTMLElement | null>(null);

/**
 * Renders the subtree's popups (menus, popovers, tooltips, dialogs) into `value` instead of the
 * document body, so a scaled preview keeps an open popup inside its own frame and scale.
 */
export const PopupContainer = PopupContainerContext;

/** The element popups portal into; undefined means the document body. */
export function usePopupContainer(): HTMLElement | undefined {
  return use(PopupContainerContext) ?? undefined;
}

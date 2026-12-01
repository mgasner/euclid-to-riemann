import type { ReactNode } from "react";

/**
 * Affixes share geometry whether they contain an icon, avatar, or text. Mark decorative content
 * aria-hidden.
 */
export type AffixProps = {
  leading?: ReactNode;
  trailing?: ReactNode;
};

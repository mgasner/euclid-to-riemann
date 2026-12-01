import { Fragment } from "react";

import { Kbd } from "../kbd/kbd";

export type TooltipShortcutProps = {
  label: string;
  keys: readonly string[];
  /** Keys pressed one after another, like G then H, rather than together. */
  sequence?: boolean;
};

/** A tooltip's label followed by the keyboard shortcut that does the same thing. */
export function TooltipShortcut({ keys, label, sequence = false }: TooltipShortcutProps) {
  return (
    <span className="flex items-center gap-2">
      {label}
      <span className="flex items-center gap-1">
        {keys.map((key, index) => (
          <Fragment key={`${index}-${key}`}>
            {index > 0 && sequence ? <span className="text-neutral-subtle">then</span> : null}
            <Kbd>{key.length === 1 ? key.toUpperCase() : key}</Kbd>
          </Fragment>
        ))}
      </span>
    </span>
  );
}

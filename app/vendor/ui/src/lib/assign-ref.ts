import type { Ref } from "react";

/** Forwards a node to a caller's ref while a component keeps its own handle on the same element. */
export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

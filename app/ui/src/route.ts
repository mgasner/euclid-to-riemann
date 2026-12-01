import { useSyncExternalStore } from "react";

export type Route =
  | { kind: "home" }
  | { kind: "notes" }
  | { kind: "chapter"; file: string; anchor: string | null; seq: number };

let seq = 0;
let current = parse();

function parse(): Route {
  const [, file, anchor] = location.hash.split("/");
  if (!file) return { kind: "home" };
  if (file === "notes") return { kind: "notes" };
  return { kind: "chapter", file, anchor: anchor ? decodeURIComponent(anchor) : null, seq: ++seq };
}

const listeners = new Set<() => void>();
window.addEventListener("hashchange", () => {
  current = parse();
  for (const l of listeners) l();
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useRoute = () => useSyncExternalStore(subscribe, () => current);

export const href = (file: string, anchor?: string | null) => `#/${file}${anchor ? `/${anchor}` : ""}`;

export function go(file: string, anchor?: string | null) {
  const next = href(file, anchor);
  if (location.hash === next) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = next;
}

/** Records where the reader is without adding a history entry or scrolling. */
export function mark(file: string, anchor: string | null) {
  history.replaceState(history.state, "", href(file, anchor));
}

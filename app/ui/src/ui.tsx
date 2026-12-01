import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Banner,
} from "@indent/ui";
import type { ToolError } from "@indent-com/nexus-sdk/client";
import { useSyncExternalStore } from "react";
import type { Verdict } from "../../server/answers";

export type Shown = Verdict | "feedback";

/** Buttons are 44 px tall where the pointer is a finger. */
export const TAP = "pointer-coarse:min-h-11 pointer-coarse:min-w-11";

const VERDICTS = {
  correct: { tone: "success", label: "Correct" },
  partial: { tone: "warning", label: "Partly correct" },
  incorrect: { tone: "danger", label: "Incorrect" },
  feedback: { tone: "info", label: "Feedback" },
} as const;

export function VerdictBadge({ verdict }: { verdict: Shown }) {
  const v = VERDICTS[verdict];
  return (
    <Badge tone={v.tone} variant="soft" size="sm">
      {v.label}
    </Badge>
  );
}

export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (listener) => {
      const m = matchMedia(query);
      m.addEventListener("change", listener);
      return () => m.removeEventListener("change", listener);
    },
    () => matchMedia(query).matches,
  );
}

export function Failed({ error }: { error: ToolError | Error | string }) {
  return (
    <Banner tone="danger" className="my-2">
      {typeof error === "string" ? error : error.message}
    </Banner>
  );
}

export const when = (at: string) =>
  new Date(at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

export function Confirm({
  open,
  onOpenChange,
  title,
  description,
  action,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  action: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className={TAP}>Cancel</AlertDialogCancel>
          <AlertDialogAction className={TAP} tone="danger" onClick={onConfirm}>
            {action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

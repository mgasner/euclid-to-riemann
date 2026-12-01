import { useCall } from "@indent-com/nexus-sdk/react";
import { Button, Empty, Loader, Skeleton, Tabs } from "@indent/ui";
import { IconPaperPlaneOutline18, IconXmarkOutline18 } from "nucleo-ui-outline-18";
import { useEffect, useState, type ReactNode } from "react";
import { attempts, submit, type Attempt } from "../../server/answers";
import { ask, clearThread, thread } from "../../server/discuss";
import { deleteNote, notes, saveNote, type Note } from "../../server/notes";
import type { Open } from "./Chapter";
import { anchorLabel, feedbackOnly, fileById, gradable, inlineTex } from "./content";
import { Markdown, MarkdownEditor } from "./markdown";
import { go } from "./route";
import { Confirm, Failed, TAP, VerdictBadge, when, type Shown } from "./ui";

type Tab = NonNullable<Open["tab"]>;

/** Notes, discussion and answers for one block or section. */
export function AnchorPanel({
  open,
  verdict,
  onTab,
  onClose,
}: {
  open: Open;
  verdict: Shown | undefined;
  onTab: (tab: Tab) => void;
  onClose: () => void;
}) {
  const { file, anchor } = open;
  const tab = open.tab ?? (gradable(anchor) ? "answer" : "notes");
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center gap-2 border-b border-neutral-subtle py-2 pr-2 pl-4">
        <button
          type="button"
          className="min-w-0 flex-1 truncate text-left text-md text-neutral-strong"
          onClick={() => go(file, anchor)}
          dangerouslySetInnerHTML={{ __html: inlineTex(anchorLabel(anchor)) }}
        />
        {verdict && <VerdictBadge verdict={verdict} />}
        <Button
          className={TAP}
          variant="ghost"
          size="sm"
          aria-label="Close"
          leading={<IconXmarkOutline18 aria-hidden />}
          onClick={onClose}
        />
      </header>
      <Tabs.Root
        className="flex min-h-0 flex-1 flex-col"
        value={tab}
        onValueChange={(v) => onTab(v as Tab)}
      >
        <Tabs.List aria-label="Panel" variant="line" layout="fill" className="shrink-0 px-2">
          {gradable(anchor) && (
            <Tabs.Trigger value="answer" className={TAP}>
              <Tabs.Label>Answer</Tabs.Label>
            </Tabs.Trigger>
          )}
          <Tabs.Trigger value="notes" className={TAP}>
            <Tabs.Label>Notes</Tabs.Label>
          </Tabs.Trigger>
          <Tabs.Trigger value="discuss" className={TAP}>
            <Tabs.Label>Discuss</Tabs.Label>
          </Tabs.Trigger>
        </Tabs.List>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
          <Tabs.Content value="answer">
            {gradable(anchor) && <Answer key={anchor} exercise={anchor} />}
          </Tabs.Content>
          <Tabs.Content value="notes">
            <Notes key={anchor} file={file} anchor={anchor} quote={tab === "notes" ? open.quote : undefined} />
          </Tabs.Content>
          <Tabs.Content value="discuss">
            <Discuss key={anchor} anchor={anchor} quote={tab === "discuss" ? open.quote : undefined} />
          </Tabs.Content>
        </div>
      </Tabs.Root>
    </div>
  );
}

function Loading() {
  return (
    <div className="space-y-2 py-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  async function run(fn: () => Promise<unknown>): Promise<boolean> {
    setBusy(true);
    setError(undefined);
    try {
      await fn();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, run };
}

const quoted = (quote: string) => `> ${quote.replace(/\n/g, "\n> ")}`;

function Notes({ file, anchor, quote }: { file: string; anchor: string; quote: string | undefined }) {
  const reading = useCall(notes, { file });
  const mine = reading.data?.filter((n) => n.anchor === anchor);
  const [body, setBody] = useState("");
  const [pendingQuote, setPendingQuote] = useState(quote ?? null);
  const save = useAction();
  useEffect(() => {
    if (quote) setPendingQuote(quote);
  }, [quote]);

  return (
    <div className="space-y-4">
      {reading.error && <Failed error={reading.error} />}
      {mine === undefined ? (
        !reading.error && <Loading />
      ) : mine.length === 0 ? (
        <p className="text-neutral-subtle">No notes here yet.</p>
      ) : (
        <ul className="space-y-3">
          {mine.map((n) => (
            <NoteItem key={n.id} note={n} />
          ))}
        </ul>
      )}
      <form
        className="space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const ok = await save.run(() => saveNote({ id: null, anchor, quote: pendingQuote, body }));
          if (ok) {
            setBody("");
            setPendingQuote(null);
          }
        }}
      >
        <h3 className="text-md text-neutral-strong">New note</h3>
        {pendingQuote && (
          <div className="flex items-start gap-1">
            <Markdown text={quoted(pendingQuote)} className="min-w-0 flex-1" />
            <Button
              className={TAP}
              variant="ghost"
              size="sm"
              aria-label="Remove the quote"
              leading={<IconXmarkOutline18 aria-hidden />}
              onClick={() => setPendingQuote(null)}
            />
          </div>
        )}
        <MarkdownEditor value={body} onChange={setBody} placeholder="Write a note" autoFocus={!!quote} />
        {save.error && <Failed error={save.error} />}
        <Button type="submit" variant="solid" className={TAP} loading={save.busy} disabled={body.trim() === ""}>
          Save note
        </Button>
      </form>
    </div>
  );
}

function NoteItem({ note }: { note: Note }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const action = useAction();
  return (
    <li className="rounded-lg border border-neutral-subtle bg-layer-2 px-3 py-2">
      {note.quote && <Markdown text={quoted(note.quote)} />}
      {editing === null ? (
        <Markdown text={note.body} />
      ) : (
        <MarkdownEditor value={editing} onChange={setEditing} placeholder="Write a note" autoFocus />
      )}
      {action.error && <Failed error={action.error} />}
      <div className="mt-1 flex items-center gap-1">
        <span className="flex-1 text-sm text-neutral-subtle">{when(note.updated_at)}</span>
        {editing === null ? (
          <>
            <Button className={TAP} variant="ghost" size="sm" onClick={() => setEditing(note.body)}>
              Edit
            </Button>
            <Button className={TAP} variant="ghost" size="sm" tone="danger" onClick={() => setConfirming(true)}>
              Delete
            </Button>
          </>
        ) : (
          <>
            <Button className={TAP} variant="ghost" size="sm" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button
              className={TAP}
              variant="solid"
              size="sm"
              loading={action.busy}
              disabled={editing.trim() === ""}
              onClick={async () => {
                const body = editing;
                if (await action.run(() => saveNote({ id: note.id, anchor: note.anchor, quote: null, body })))
                  setEditing(null);
              }}
            >
              Save
            </Button>
          </>
        )}
      </div>
      <Confirm
        open={confirming}
        onOpenChange={setConfirming}
        title="Delete this note?"
        description="It can't be recovered."
        action="Delete"
        onConfirm={() => void action.run(() => deleteNote({ id: note.id }))}
      />
    </li>
  );
}

function Discuss({ anchor, quote }: { anchor: string; quote: string | undefined }) {
  const reading = useCall(thread, { anchor });
  const [text, setText] = useState(quote ? `${quoted(quote)}\n\n` : "");
  const [pending, setPending] = useState<{ text: string; after: number } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const send = useAction();
  const turns = reading.data;
  const waiting = pending !== null && (turns === undefined || turns.length <= pending.after);
  useEffect(() => {
    if (quote) setText(`${quoted(quote)}\n\n`);
  }, [quote]);

  return (
    <div className="space-y-4">
      {reading.error && <Failed error={reading.error} />}
      {turns === undefined ? (
        !reading.error && <Loading />
      ) : turns.length === 0 && !waiting ? (
        <p className="text-neutral-subtle">
          Ask anything about {anchorLabel(anchor)}. The model sees it, its section and your notes on it.
          {gradable(anchor) && " On an exercise it gives hints, and the solution only when you ask for it."}
        </p>
      ) : (
        <ol className="space-y-3">
          {turns.map((t) => (
            <Bubble key={t.id} mine={t.role === "user"}>
              <Markdown text={t.body} />
            </Bubble>
          ))}
          {waiting && (
            <>
              <Bubble mine>
                <Markdown text={pending.text} />
              </Bubble>
              <li className="flex items-center gap-2 text-neutral-subtle">
                <Loader /> Thinking…
              </li>
            </>
          )}
        </ol>
      )}
      <form
        className="space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const question = text;
          setPending({ text: question, after: turns?.length ?? 0 });
          setText("");
          if (!(await send.run(() => ask({ anchor, text: question })))) {
            setPending(null);
            setText(question);
          }
        }}
      >
        <MarkdownEditor value={text} onChange={setText} placeholder="Ask a question" disabled={send.busy} />
        {send.error && <Failed error={send.error} />}
        <div className="flex gap-2">
          <Button
            type="submit"
            variant="solid"
            className={TAP}
            loading={send.busy}
            disabled={text.trim() === ""}
            leading={<IconPaperPlaneOutline18 aria-hidden />}
          >
            Ask
          </Button>
          {!!turns?.length && (
            <Button variant="ghost" tone="danger" className={TAP} onClick={() => setConfirming(true)}>
              Clear discussion
            </Button>
          )}
        </div>
      </form>
      <Confirm
        open={confirming}
        onOpenChange={setConfirming}
        title="Clear this discussion?"
        description={`Every message about ${anchorLabel(anchor)} is deleted.`}
        action="Clear"
        onConfirm={() => void send.run(() => clearThread({ anchor }))}
      />
    </div>
  );
}

function Bubble({ mine, children }: { mine: boolean; children: ReactNode }) {
  return (
    <li className={mine ? "ml-8 rounded-xl bg-tint px-3 py-2" : "py-1"}>
      {children}
    </li>
  );
}

function Answer({ exercise }: { exercise: string }) {
  const reading = useCall(attempts, { exercise });
  const [answer, setAnswer] = useState<string | null>(null);
  const grade = useAction();
  const latest = reading.data?.[0];
  const value = answer ?? latest?.answer ?? "";
  const explore = feedbackOnly(exercise);

  return (
    <div className="space-y-4">
      {reading.error && <Failed error={reading.error} />}
      <form
        className="space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await grade.run(() => submit({ exercise, answer: value }))) setAnswer(null);
        }}
      >
        <MarkdownEditor value={value} onChange={setAnswer} placeholder="Write your answer" disabled={grade.busy} />
        {grade.error && <Failed error={grade.error} />}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" variant="solid" className={TAP} loading={grade.busy} disabled={value.trim() === ""}>
            {explore ? "Get feedback" : "Submit"}
          </Button>
          {grade.busy && <span className="text-neutral-subtle">Grading takes up to 30 seconds.</span>}
          {explore && !grade.busy && (
            <span className="text-neutral-subtle">Open-ended: feedback only, no verdict.</span>
          )}
        </div>
      </form>
      {reading.data === undefined ? (
        !reading.error && <Loading />
      ) : reading.data.length === 0 ? (
        <Empty title="No attempts yet" description="Your answers and their feedback are kept here." />
      ) : (
        <ol className="space-y-3">
          {reading.data.map((a, i) => (
            <AttemptItem key={a.id} attempt={a} latest={i === 0} />
          ))}
        </ol>
      )}
    </div>
  );
}

function AttemptItem({ attempt, latest }: { attempt: Attempt; latest: boolean }) {
  const result = (
    <>
      <Markdown text={attempt.feedback} />
      {attempt.missing.trim() && (
        <>
          <h4 className="mt-2 text-neutral-strong">What's missing</h4>
          <Markdown text={attempt.missing} />
        </>
      )}
    </>
  );
  const head = (
    <span className="flex items-center gap-2">
      <VerdictBadge verdict={attempt.verdict ?? "feedback"} />
      <span className="text-sm text-neutral-subtle">
        {when(attempt.created_at)}
        {attempt.reference ? "" : " · graded without a reference solution"}
      </span>
    </span>
  );
  if (latest)
    return (
      <li className="space-y-2 rounded-lg border border-neutral-subtle bg-layer-2 px-3 py-2">
        {head}
        {result}
      </li>
    );
  return (
    <li className="rounded-lg border border-neutral-subtle px-3 py-2">
      <details>
        <summary className="flex min-h-11 cursor-default items-center sm:min-h-8">{head}</summary>
        <h4 className="mt-2 text-neutral-strong">Your answer</h4>
        <Markdown text={attempt.answer} />
        <h4 className="mt-2 text-neutral-strong">Feedback</h4>
        {result}
      </details>
    </li>
  );
}

/** The chapter at a glance: exercise progress and the viewer's notes in it. */
export function ChapterOverview({
  file,
  correct,
  total,
  onOpen,
}: {
  file: string;
  correct: number;
  total: number;
  onOpen: (open: Open) => void;
}) {
  const f = fileById.get(file)!;
  const reading = useCall(notes, { file });
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
      <h2
        className="text-md text-neutral-strong"
        dangerouslySetInnerHTML={{ __html: inlineTex(f.label ? `${f.label}. ${f.title}` : f.title) }}
      />
      {total > 0 && (
        <p className="mt-1 text-neutral-subtle">
          {correct} of {total} exercises correct
        </p>
      )}
      <h3 className="mt-5 mb-2 text-neutral-strong">Your notes in this chapter</h3>
      {reading.error && <Failed error={reading.error} />}
      {reading.data === undefined ? (
        !reading.error && <Loading />
      ) : reading.data.length === 0 ? (
        <p className="text-neutral-subtle">
          None yet. Tap the button beside a theorem, exercise or section, or select text, to add one.
        </p>
      ) : (
        <NoteList notes={reading.data} onOpen={onOpen} />
      )}
    </div>
  );
}

export function NoteList({ notes, onOpen }: { notes: Note[]; onOpen: (open: Open) => void }) {
  return (
    <ul className="space-y-2">
      {notes.map((n) => (
        <li key={n.id}>
          <button
            type="button"
            className="w-full rounded-lg border border-neutral-subtle bg-layer-2 px-3 py-2 text-left hover:bg-tint-subtle"
            onClick={() => {
              go(n.file, n.anchor);
              onOpen({ file: n.file, anchor: n.anchor, tab: "notes" });
            }}
          >
            <span
              className="text-sm text-neutral-subtle"
              dangerouslySetInnerHTML={{ __html: inlineTex(anchorLabel(n.anchor)) }}
            />
            {n.quote && <Markdown text={quoted(n.quote)} className="line-clamp-3" />}
            <Markdown text={n.body} className="line-clamp-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}

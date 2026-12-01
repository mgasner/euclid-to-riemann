import { useCall } from "@indent-com/nexus-sdk/react";
import { Button, Sheet, SheetContent, SheetTitle, Skeleton, cn } from "@indent/ui";
import {
  IconBookOpenOutline18,
  IconChevronDownOutline18,
  IconNotesOutline18,
  IconSidebarLeftOutline18,
} from "nucleo-ui-outline-18";
import { useEffect, useMemo, useRef, useState } from "react";
import { progress } from "../../server/answers";
import { notes } from "../../server/notes";
import { position } from "../../server/position";
import { Chapter, type Open } from "./Chapter";
import { anchorLabel, fileById, inlineTex, toc, type TocFile } from "./content";
import { AnchorPanel, ChapterOverview, NoteList } from "./Panel";
import { href, useRoute } from "./route";
import { Failed, TAP, useMedia, type Shown } from "./ui";

export function App() {
  const route = useRoute();
  const wide = useMedia("(min-width: 1024px)");
  const wider = useMedia("(min-width: 1280px)");
  const [tocOpen, setTocOpen] = useState(false);
  const [tocHidden, setTocHidden] = useStored("toc-hidden", false);
  const [panelState, setPanel] = useState<Open | "overview" | null>(null);
  const file = route.kind === "chapter" ? route.file : null;
  // A panel opened in another chapter doesn't follow the reader into this one.
  const panel = panelState !== null && panelState !== "overview" && panelState.file !== file ? null : panelState;

  const prog = useCall(progress, {});
  const chapterNotes = useCall(notes, { file });
  const verdicts = useMemo(
    () => new Map<string, Shown>(prog.data?.latest.map((l) => [l.exercise, l.verdict])),
    [prog.data],
  );
  const counts = useMemo(() => {
    const m = new Map<string, { correct: number; total: number }>();
    for (const [f, total] of Object.entries(prog.data?.totals ?? {})) m.set(f, { correct: 0, total });
    for (const l of prog.data?.latest ?? []) if (l.verdict === "correct") m.get(l.file)!.correct++;
    return m;
  }, [prog.data]);
  const noteCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const n of chapterNotes.data ?? []) m.set(n.anchor, (m.get(n.anchor) ?? 0) + 1);
    return m;
  }, [chapterNotes.data]);

  const open = (o: Open) => setPanel(o);
  const current = file ? fileById.get(file) : undefined;
  const tocView = (
    <Contents
      current={file}
      counts={counts}
      onPick={() => setTocOpen(false)}
    />
  );
  const panelView =
    file === null ? null : panel !== null && panel !== "overview" ? (
      <AnchorPanel
        open={panel}
        verdict={verdicts.get(panel.anchor)}
        onTab={(tab) => setPanel({ file: panel.file, anchor: panel.anchor, tab })}
        onClose={() => setPanel(null)}
      />
    ) : (
      <ChapterOverview
        file={file}
        correct={counts.get(file)?.correct ?? 0}
        total={counts.get(file)?.total ?? 0}
        onOpen={open}
      />
    );

  return (
    <div className="min-h-dvh bg-layer-1 text-neutral-strong">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-1 border-b border-neutral-subtle bg-layer-1/95 px-2 pt-[env(safe-area-inset-top)] backdrop-blur lg:px-4">
        <Button
          className={TAP}
          variant="ghost"
          aria-label={wide ? (tocHidden ? "Show contents" : "Hide contents") : "Contents"}
          aria-expanded={wide ? !tocHidden : tocOpen}
          leading={<IconSidebarLeftOutline18 aria-hidden />}
          onClick={() => (wide ? setTocHidden(!tocHidden) : setTocOpen(true))}
        />
        <a href="#/" className="flex min-h-11 min-w-0 flex-1 items-center gap-2 truncate px-1 text-md">
          {current && !wide ? (
            <span
              className="truncate"
              dangerouslySetInnerHTML={{ __html: inlineTex(current.label ? `${current.label}. ${current.title}` : current.title) }}
            />
          ) : (
            <>
              <IconBookOpenOutline18 aria-hidden className="shrink-0" />
              <span className="truncate">{toc.title}</span>
            </>
          )}
        </a>
        <a href="#/notes" className={cn("min-h-11 items-center px-2 text-neutral-subtle", wide ? "flex" : "hidden")}>
          All notes
        </a>
        {file && !wider && (
          <Button
            className={TAP}
            variant="ghost"
            aria-label="This chapter: notes and progress"
            leading={<IconNotesOutline18 aria-hidden />}
            onClick={() => setPanel("overview")}
          />
        )}
      </header>
      <div className="flex">
        {wide && !tocHidden && (
          <aside className="sticky top-14 h-[calc(100dvh-3.5rem)] w-72 shrink-0 overflow-y-auto border-r border-neutral-subtle">
            {tocView}
          </aside>
        )}
        <main className="min-w-0 flex-1 px-4 sm:px-8">
          {route.kind === "chapter" ? (
            <Chapter
              file={route.file}
              anchor={route.anchor}
              seq={route.seq}
              verdicts={verdicts}
              noteCounts={noteCounts}
              active={panel !== null && panel !== "overview" ? panel.anchor : null}
              onOpen={open}
            />
          ) : route.kind === "notes" ? (
            <AllNotes onOpen={open} />
          ) : (
            <Home counts={counts} wide={wide} />
          )}
        </main>
        {wider && panelView && (
          <aside className="sticky top-14 flex h-[calc(100dvh-3.5rem)] w-[26rem] shrink-0 flex-col border-l border-neutral-subtle">
            {panelView}
          </aside>
        )}
      </div>
      {!wide && (
        <Sheet open={tocOpen} onOpenChange={setTocOpen}>
          <SheetContent side="left" inset={0} className="w-[min(22rem,88vw)] bg-layer-1">
            <SheetTitle className="px-5 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-1">{toc.title}</SheetTitle>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {tocView}
            </div>
          </SheetContent>
        </Sheet>
      )}
      {!wider && (
        <Sheet open={panel !== null && file !== null} onOpenChange={(o) => !o && setPanel(null)}>
          <SheetContent
            side="bottom"
            inset={0}
            showCloseButton={false}
            className="h-[85dvh] rounded-t-2xl bg-layer-1 sm:left-auto sm:w-[30rem] sm:rounded-tr-none"
          >
            <SheetTitle className="sr-only">
              {panel !== null && panel !== "overview" ? anchorLabel(panel.anchor) : "This chapter"}
            </SheetTitle>
            {panelView}
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

function Disclosure({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={label}
      onClick={onClick}
      className="flex min-w-11 shrink-0 items-center justify-center rounded-lg text-neutral-subtle hover:bg-tint-subtle hover:text-neutral-strong lg:min-w-8"
    >
      <IconChevronDownOutline18 aria-hidden className={cn(!open && "-rotate-90")} />
    </button>
  );
}

function useStored<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw === null ? initial : (JSON.parse(raw) as T);
  });
  const set = (v: T) => {
    localStorage.setItem(key, JSON.stringify(v));
    setValue(v);
  };
  return [value, set];
}

function Contents({
  current,
  counts,
  onPick,
}: {
  current: string | null;
  counts: Map<string, { correct: number; total: number }>;
  onPick: () => void;
}) {
  const [expanded, setExpanded] = useStored<Record<string, boolean>>("toc-expanded", {});
  const toggle = (key: string, now: boolean) => setExpanded({ ...expanded, [key]: !now });
  const entry = (f: TocFile) => {
    const c = counts.get(f.id);
    const here = f.id === current;
    const showSections = f.sections.length > 0 && (expanded[f.id] ?? here);
    return (
      <li key={f.id}>
        <div className="flex">
          <a
            href={href(f.id)}
            onClick={onPick}
            aria-current={here ? "page" : undefined}
            className={cn(
              "flex min-h-11 min-w-0 flex-1 items-baseline gap-2 rounded-lg px-3 py-2 hover:bg-tint-subtle lg:min-h-8 lg:py-1.5",
              here && "bg-tint",
            )}
          >
            <span className="min-w-0 flex-1">
              {f.number && <span className="text-neutral-subtle">{f.number}. </span>}
              <span dangerouslySetInnerHTML={{ __html: inlineTex(f.title) }} />
            </span>
            {c && c.correct > 0 && (
              <span className="shrink-0 text-sm text-success tabular-nums">
                {c.correct}/{c.total}
              </span>
            )}
          </a>
          {f.sections.length > 0 && (
            <Disclosure
              open={showSections}
              label={`${showSections ? "Hide" : "Show"} sections`}
              onClick={() => toggle(f.id, showSections)}
            />
          )}
        </div>
        {showSections && (
          <ul className="mb-1 ml-3 border-l border-neutral-subtle pl-2">
            {f.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={href(f.id, s.id)}
                  onClick={onPick}
                  className="flex min-h-11 items-center rounded-lg px-2 py-1 text-neutral-subtle hover:bg-tint-subtle hover:text-neutral-strong lg:min-h-7"
                >
                  <span
                    dangerouslySetInnerHTML={{
                      __html: inlineTex(s.id.startsWith("sec-") ? `${s.label.slice(1)} ${s.title}` : s.title),
                    }}
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = ref.current?.parentElement;
    const el = ref.current?.querySelector('[aria-current="page"]');
    // Scrolls only the list's own box: scrollIntoView would move the page too.
    if (box && el)
      box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3;
  }, [current]);
  return (
    <nav ref={ref} aria-label="Contents" className="px-2 py-3">
      <ul>{toc.front.map(entry)}</ul>
      {toc.parts.map((p, i) => {
        const key = `part:${p.title}`;
        const isOpen = expanded[key] ?? (current === null || p.files.some((f) => f.id === current));
        return (
          <section key={p.title} className="mt-2">
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(key, isOpen)}
                className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-1 text-left text-sm tracking-wide text-neutral-subtle uppercase hover:bg-tint-subtle hover:text-neutral-strong lg:min-h-8"
              >
                <span className="min-w-0 flex-1">
                  {p.files[0]?.id.startsWith("app") ? p.title : `Part ${["I", "II", "III", "IV", "V", "VI"][i]}. ${p.title}`}
                </span>
                <IconChevronDownOutline18 aria-hidden className={cn("shrink-0", !isOpen && "-rotate-90")} />
              </button>
            </h2>
            {isOpen && <ul>{p.files.map(entry)}</ul>}
          </section>
        );
      })}
    </nav>
  );
}

function Home({ counts, wide }: { counts: Map<string, { correct: number; total: number }>; wide: boolean }) {
  const pos = useCall(position, {});
  const p = pos.data;
  const f = p ? fileById.get(p.file) : undefined;
  return (
    <div className="book py-10">
      <h1 className="text-3xl leading-tight">{toc.title}</h1>
      <p className="mt-2 text-lg text-neutral-subtle">{toc.subtitle}</p>
      <div className="mt-8">
        {pos.error && <Failed error={pos.error} />}
        {p === undefined ? (
          !pos.error && <Skeleton className="h-11 w-64" />
        ) : f ? (
          <a href={href(f.id, p!.anchor)} className="continue">
            Continue reading:{" "}
            <span
              dangerouslySetInnerHTML={{
                __html: inlineTex(`${f.label ?? f.title}${p!.anchor && p!.anchor !== f.id ? `, ${anchorLabel(p!.anchor)}` : ""}`),
              }}
            />
          </a>
        ) : (
          <a href={href(toc.front[0]!.id)} className="continue">
            Start reading
          </a>
        )}
      </div>
      {!wide && (
        <div className="-mx-2 mt-8 font-sans text-base">
          <Contents current={null} counts={counts} onPick={() => {}} />
        </div>
      )}
    </div>
  );
}

function AllNotes({ onOpen }: { onOpen: (open: Open) => void }) {
  const reading = useCall(notes, { file: null });
  const groups = useMemo(() => {
    const m = new Map<string, NonNullable<typeof reading.data>>();
    for (const n of reading.data ?? []) m.set(n.file, [...(m.get(n.file) ?? []), n]);
    return [...m];
  }, [reading.data]);
  return (
    <div className="mx-auto max-w-2xl py-8">
      <h1 className="text-xl">All notes</h1>
      {reading.error && <Failed error={reading.error} />}
      {reading.data === undefined ? (
        !reading.error && <Skeleton className="mt-4 h-20 w-full" />
      ) : groups.length === 0 ? (
        <p className="mt-4 text-neutral-subtle">No notes yet.</p>
      ) : (
        groups.map(([file, list]) => {
          const f = fileById.get(file)!;
          return (
            <section key={file} className="mt-6">
              <h2
                className="mb-2 text-md text-neutral-strong"
                dangerouslySetInnerHTML={{ __html: inlineTex(f.label ? `${f.label}. ${f.title}` : f.title) }}
              />
              <NoteList notes={list} onOpen={onOpen} />
            </section>
          );
        })
      )}
    </div>
  );
}

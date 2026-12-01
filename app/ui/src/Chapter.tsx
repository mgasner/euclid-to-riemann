import { savePosition } from "../../server/position";
import { Banner, Button, Skeleton } from "@indent/ui";
import { IconChatBubbleOutline18, IconChevronLeftOutline18, IconChevronRightOutline18, IconNoteOutline18 } from "nucleo-ui-outline-18";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { anchorLabel, files, inlineTex, loadChapter } from "./content";
import { go, href, mark } from "./route";
import { TAP, VerdictBadge, type Shown } from "./ui";

const BLOCKS = ["theorem", "lemma", "corollary", "proposition", "definition", "axiom", "exercise", "project"]
  .map((c) => `div.${c}[id]`)
  .join(",");
const ANCHORS = `h1[id],h2[id],${BLOCKS}`;
const SAVE_AFTER_MS = 4000;

export interface Open {
  file: string;
  anchor: string;
  tab?: "notes" | "discuss" | "answer";
  quote?: string;
}

export function Chapter({
  file,
  anchor,
  seq,
  verdicts,
  noteCounts,
  active,
  onOpen,
}: {
  file: string;
  anchor: string | null;
  seq: number;
  verdicts: Map<string, Shown>;
  noteCounts: Map<string, number>;
  active: string | null;
  onOpen: (open: Open) => void;
}) {
  const [loaded, setLoaded] = useState<{ file: string; html: string } | { file: string; error: string }>();
  const [hosts, setHosts] = useState<{ id: string; host: HTMLElement }[]>([]);
  const [pick, setPick] = useState<{ anchor: string; quote: string } | null>(null);
  const ref = useRef<HTMLElement>(null);
  const html = loaded?.file === file && "html" in loaded ? loaded.html : null;

  useEffect(() => {
    let live = true;
    loadChapter(file).then(
      (h) => live && setLoaded({ file, html: h }),
      (e: unknown) => live && setLoaded({ file, error: String(e) }),
    );
    return () => {
      live = false;
    };
  }, [file]);

  // The chapter HTML is static, so its anchors get their tools through portals into hosts
  // added here, rather than by parsing the HTML into React elements.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || html === null) return;
    // Keeps punctuation on the line of the formula before it.
    for (const k of root.querySelectorAll(":not(.katex-display) > .katex")) {
      const next = k.nextSibling;
      const punct = next?.nodeType === Node.TEXT_NODE ? next.textContent!.match(/^[.,;:!?)’”]+/)?.[0] : null;
      if (!next || !punct) continue;
      const wrap = document.createElement("span");
      wrap.style.whiteSpace = "nowrap";
      k.replaceWith(wrap);
      next.textContent = next.textContent!.slice(punct.length);
      wrap.append(k, punct);
    }
    setHosts(
      [...root.querySelectorAll<HTMLElement>(ANCHORS)].map((el) => {
        const host = document.createElement("span");
        host.className = "anchor-tools";
        el.prepend(host);
        return { id: el.id, host };
      }),
    );
  }, [html]);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || html === null) return;
    const target = anchor ?? localStorage.getItem(`pos:${file}`);
    const el = target ? document.getElementById(target) : null;
    if (!el) {
      window.scrollTo(0, 0);
      return;
    }
    el.scrollIntoView({ block: "start" });
    if (anchor) {
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    }
  }, [html, file, anchor, seq]);

  useEffect(() => {
    const root = ref.current;
    if (!root || html === null) return;
    const anchors = [...root.querySelectorAll<HTMLElement>(ANCHORS)];
    let last: string | null | undefined;
    let frame = 0;
    let timer = 0;
    const save = () => {
      window.clearTimeout(timer);
      timer = 0;
      void savePosition({ file, anchor: last ?? null }).catch(() => {});
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current: string | null = null;
        for (const el of anchors) {
          if (el.getBoundingClientRect().top > 96) break;
          current = el.id;
        }
        if (current === last) return;
        last = current;
        mark(file, current);
        localStorage.setItem(`pos:${file}`, current ?? "");
        window.clearTimeout(timer);
        timer = window.setTimeout(save, SAVE_AFTER_MS);
      });
    };
    const onHide = () => document.visibilityState === "hidden" && timer && save();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onHide);
      cancelAnimationFrame(frame);
      if (timer) save();
    };
  }, [html, file]);

  useEffect(() => {
    let clear = 0;
    const onSelect = () => {
      const root = ref.current;
      const sel = document.getSelection();
      window.clearTimeout(clear);
      if (!root || !sel || sel.isCollapsed || !root.contains(sel.anchorNode)) {
        // Late, so a tap on the selection's buttons lands before they go away.
        clear = window.setTimeout(() => setPick(null), 400);
        return;
      }
      const range = sel.getRangeAt(0);
      const quote = quoteOf(range);
      const id = anchorAt(root, range.startContainer);
      setPick(quote && id ? { anchor: id, quote } : null);
    };
    document.addEventListener("selectionchange", onSelect);
    return () => document.removeEventListener("selectionchange", onSelect);
  }, []);

  if (loaded?.file === file && "error" in loaded)
    return (
      <Banner tone="danger" className="m-4">
        {loaded.error}
      </Banner>
    );

  const at = files.findIndex((f) => f.id === file);
  const prev = files[at - 1];
  const next = files[at + 1];

  return (
    <>
      {html === null ? (
        <div className="book space-y-4 pt-10">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      ) : (
        <article
          ref={ref}
          className="book"
          dangerouslySetInnerHTML={{ __html: html }}
          onClick={(e) => {
            const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-ref]");
            if (!a) return;
            e.preventDefault();
            go(a.dataset.file!, a.dataset.ref!);
          }}
        />
      )}
      {hosts.map(({ id, host }) =>
        createPortal(
          <Tools
            id={id}
            verdict={verdicts.get(id)}
            notes={noteCounts.get(id) ?? 0}
            active={active === id}
            onOpen={() => onOpen({ file, anchor: id })}
          />,
          host,
          id,
        ),
      )}
      <nav className="book mt-12 mb-16 flex justify-between gap-3 border-t border-neutral-subtle pt-6">
        {prev ? (
          <a href={href(prev.id)} className="chapter-link">
            <IconChevronLeftOutline18 aria-hidden />
            <span dangerouslySetInnerHTML={{ __html: inlineTex(prev.label ?? prev.title) }} />
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={href(next.id)} className="chapter-link text-right">
            <span dangerouslySetInnerHTML={{ __html: inlineTex(next.label ?? next.title) }} />
            <IconChevronRightOutline18 aria-hidden />
          </a>
        )}
      </nav>
      {pick && (
        <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-40 flex justify-center gap-2">
          <div className="material-medium flex gap-1 rounded-xl bg-layer-2 p-1">
            <Button
              className={TAP}
              variant="ghost"
              leading={<IconNoteOutline18 aria-hidden />}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onOpen({ file, anchor: pick.anchor, tab: "notes", quote: pick.quote })}
            >
              Note
            </Button>
            <Button
              className={TAP}
              variant="ghost"
              leading={<IconChatBubbleOutline18 aria-hidden />}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onOpen({ file, anchor: pick.anchor, tab: "discuss", quote: pick.quote })}
            >
              Ask
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function Tools({
  id,
  verdict,
  notes,
  active,
  onOpen,
}: {
  id: string;
  verdict: Shown | undefined;
  notes: number;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <>
      {verdict && <VerdictBadge verdict={verdict} />}
      <Button
        className={TAP}
        variant={active ? "soft" : "ghost"}
        size="sm"
        aria-label={`Notes, discussion${id.startsWith("ex-") || id.startsWith("proj-") ? " and answers" : ""} for ${anchorLabel(id)}`}
        leading={notes ? <IconNoteOutline18 aria-hidden /> : <IconChatBubbleOutline18 aria-hidden />}
        onClick={onOpen}
      >
        {notes ? String(notes) : undefined}
      </Button>
    </>
  );
}

/** The selected text, with each formula as its TeX source rather than KaTeX's two renderings. */
function quoteOf(range: Range): string {
  const fragment = range.cloneContents();
  fragment.querySelectorAll(".anchor-tools").forEach((n) => n.remove());
  fragment.querySelectorAll(".katex").forEach((k) => {
    const tex = k.querySelector("annotation")?.textContent;
    const display = k.parentElement?.classList.contains("katex-display");
    k.replaceWith(tex ? (display ? `$$${tex}$$` : `$${tex}$`) : (k.textContent ?? ""));
  });
  return (fragment.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** The numbered block a node is in, or else the section it falls under. */
function anchorAt(root: HTMLElement, node: Node): string | null {
  const el = node instanceof Element ? node : node.parentElement;
  const block = el?.closest<HTMLElement>(BLOCKS);
  if (block) return block.id;
  let found: string | null = null;
  for (const h of root.querySelectorAll<HTMLElement>("h1[id],h2[id]")) {
    if (h === el || h.contains(node) || h.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)
      found = h.id;
    else break;
  }
  return found;
}

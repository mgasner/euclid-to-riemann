import { Tabs, Textarea, cn } from "@indent/ui";
import katex from "katex";
import { Marked } from "marked";
import { useMemo, useState } from "react";

const escape = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

// Raw HTML is shown as text: replies come from a model and notes may be pasted from anywhere.
const marked = new Marked({ gfm: true, renderer: { html: ({ text }) => escape(text) } });

const tex = (src: string, displayMode: boolean) =>
  katex.renderToString(src, { displayMode, throwOnError: false, strict: "ignore" });

/** Markdown with TeX in `$…$`, `$$…$$`, `\(…\)` and `\[…\]`, as HTML. */
export function renderMarkdown(src: string): string {
  const math: string[] = [];
  // Math is rendered first and swapped for placeholders that Markdown leaves alone, so
  // underscores and asterisks in TeX aren't read as emphasis.
  const stash = (html: string) => `\u0000${math.push(html) - 1}\u0000`;
  const text = src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t: string) => stash(tex(t, true)))
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, t: string) => stash(tex(t, true)))
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, t: string) => stash(tex(t, false)))
    .replace(/(?<![\\$])\$(?=\S)((?:\\.|[^$\\\n])+?)\$/g, (_, t: string) => stash(tex(t, false)));
  const html = marked.parse(text, { async: false });
  return html.replace(/\u0000(\d+)\u0000/g, (_, i: string) => math[Number(i)]!);
}

export function Markdown({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => renderMarkdown(text), [text]);
  return <div className={cn("prose-md", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A Markdown + TeX field with a preview tab. */
export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  autoFocus,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoFocus?: boolean;
  disabled?: boolean;
}) {
  const [tab, setTab] = useState("write");
  return (
    <Tabs.Root value={value.trim() === "" ? "write" : tab} onValueChange={(v) => setTab(String(v))}>
      <Tabs.List aria-label="Editor" variant="segmented" size="sm" className="mb-2 w-fit">
        <Tabs.Trigger value="write">
          <Tabs.Label>Write</Tabs.Label>
        </Tabs.Trigger>
        <Tabs.Trigger value="preview" disabled={value.trim() === ""}>
          <Tabs.Label>Preview</Tabs.Label>
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="write">
        <Textarea
          autoGrow
          autoFocus={autoFocus}
          disabled={disabled}
          className="max-h-[50dvh] min-h-28 w-full text-[16px] leading-6 sm:text-base"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <p className="mt-1 text-sm text-neutral-subtle">Markdown, with TeX in $…$ and $$…$$.</p>
      </Tabs.Content>
      <Tabs.Content value="preview">
        <Markdown
          text={value}
          className="min-h-28 rounded-lg border border-neutral-subtle bg-layer-2 px-3 py-2"
        />
      </Tabs.Content>
    </Tabs.Root>
  );
}

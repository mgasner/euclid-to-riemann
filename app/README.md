# Reader

A mobile-first reader for the book, as an Indent app (Nexus SDK). Each signed-in reader gets:

- **Reading**: the table of contents (parts, chapters, sections) in a drawer on phones and a
  side panel from 1024 px, chapters rendered from the web build, cross-references that move
  between chapters, figures, and the reading position, kept per device and on the server.
- **Notes** on any numbered block or section, in Markdown with TeX and a preview, optionally
  quoting selected text. Listed per chapter (the chapter panel) and for the whole book (All
  notes).
- **Discussion** with Claude (`claude-sonnet-5-5`) per block or section. The prompt has the
  block's source, its section's text, the reader's notes on it and the thread. On exercises it
  gives hints and gives the solution only when asked for it.
- **Answers** to exercises and projects, graded by `claude-opus-5-5` against the reference
  solution and rubric when `solutions.json` has one, otherwise from the exercise alone: correct,
  partly correct or incorrect, with feedback and what is missing. ★ exercises and projects get
  feedback only. Every attempt is kept; the latest verdict shows on the exercise, and correct
  counts per chapter show in the contents.

## Run

Needs pandoc 3, poppler-utils (`pdftocairo`), Node 24+, pnpm, and the `indent` CLI. Put an
Anthropic key in `app/.env`:

```sh
echo "ANTHROPIC_API_KEY=sk-ant-…" > app/.env
cd app && pnpm install
pnpm dev       # builds the book's content, then indent app dev at http://localhost:5173
pnpm build     # builds the content, then indent app build into dist/
```

`pnpm content` (`scripts/content.mjs`) runs the root `pnpm web` build and splits its output:

- `content/web/`: what the browser loads (contents with sections, chapters, figures).
- `content/server.json`: what only server code reads (block and section sources for prompts,
  and `solutions.json`, which never reaches the browser). A missing `solutions.json` means no
  references.

After editing `book/` or the solutions, run `pnpm content` and restart `indent app dev`: it
doesn't rebuild the server when only `content/` changes.

## Layout

- `server/book.ts`: the content, anchors, the viewer's key, and the Anthropic call.
- `server/notes.ts`, `server/discuss.ts`, `server/answers.ts`, `server/position.ts`: the queries
  and mutations, each keyed on the viewer (`context.auth`).
- `migrations/`: notes, messages, attempts and positions.
- `ui/src/`: `App.tsx` (layout, contents, home, all notes), `Chapter.tsx` (the chapter, its
  anchor tools, selection quoting, reading position), `Panel.tsx` (notes, discussion, answers).
- `vendor/ui`: `@indent/ui`, vendored; see its README.

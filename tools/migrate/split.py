"""Split original/markdown/book-assembled.md into one raw file per chapter and the part intros."""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
src = (root / "original/markdown/book-assembled.md").read_text(encoding="utf8")
out = Path(sys.argv[1])
(out / "raw").mkdir(parents=True, exist_ok=True)

parts = []
part_re = re.compile(r"```\{=latex\}\n\\part(?:\*)?(?:\[([^\]]*)\])?\{(.*?)\n```", re.S)
for m in part_re.finditer(src):
    body = m.group(2)
    title = m.group(1) or re.match(r"([^\\}]*)", body).group(1)
    intro = re.search(r"\\raggedright (.*)\}\}\s*$", body, re.S)
    parts.append({"title": title.strip(), "intro": intro.group(1).strip() if intro else None, "at": m.start()})
src_no_parts = part_re.sub("", src)

units = re.split(r"^(?=# )", src_no_parts, flags=re.M)
order = []
for u in units:
    if not u.strip():
        continue
    head = u.splitlines()[0]
    if head.startswith("# Preface"):
        uid, num, title = "preface", None, "Preface"
    elif m := re.match(r"# Chapter (\d+)\. (.*)", head):
        uid, num, title = f"ch{int(m.group(1)):02d}", m.group(1), m.group(2)
    elif m := re.match(r"# Appendix ([A-L])\. (.*)", head):
        uid, num, title = f"app{m.group(1)}", m.group(1), m.group(2)
    else:
        raise SystemExit(f"unknown unit {head!r}")
    body = u.split("\n", 1)[1].strip() + "\n"
    (out / "raw" / f"{uid}.md").write_text(body, encoding="utf8")
    order.append({"id": uid, "number": num, "title": title, "at": src.index(head)})

for p in parts:
    p["files"] = []
for i, p in enumerate(parts):
    end = parts[i + 1]["at"] if i + 1 < len(parts) else len(src)
    p["files"] = [o["id"] for o in order if p["at"] < o["at"] < end]
    del p["at"]
for o in order:
    del o["at"]
(out / "structure.json").write_text(json.dumps({"files": order, "parts": parts}, ensure_ascii=False, indent=1))
print(len(order), "files;", [(p["title"], len(p["files"])) for p in parts])

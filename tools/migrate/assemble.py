"""Assemble converted sections into book/*.md and book/book.yaml, then link cross-references.

Usage: python3 tools/migrate/assemble.py <scratch>
"""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
scratch = Path(sys.argv[1])
st = json.loads((scratch / "structure.json").read_text())
book = root / "book"
book.mkdir(exist_ok=True)


def yq(s):
    return json.dumps(s, ensure_ascii=False)


texts = {}
for f in st["files"]:
    chunks = sorted((scratch / "conv" / f["id"]).glob("*.md"))
    body = "\n\n".join(c.read_text(encoding="utf8").strip() for c in chunks) + "\n"
    texts[f["id"]] = body

# Every id the source defines.
ids = set()
for t in texts.values():
    ids |= set(re.findall(r"#((?:thm|lem|cor|prop|def|ax|ex|proj|sec|fig)-[0-9A-L]+(?:\.[0-9]+)?[a-z]?)\b", t))
for f in st["files"]:
    if f["number"]:
        ids.add(("app-" if f["id"].startswith("app") else "ch-") + f["number"])

KINDS = {"Theorem": "thm", "Lemma": "lem", "Corollary": "cor", "Proposition": "prop",
         "Definition": "def", "Axiom": "ax", "Exercise": "ex"}
ref_re = re.compile(
    r"(?P<kind>Theorem|Lemma|Corollary|Proposition|Definition|Axiom|Exercise) (?P<n>[0-9A-L]+\.[0-9]+)\b(?!\.[0-9])"
    r"|§(?P<sec>[0-9A-L]+\.[0-9]+)\b(?!\.[0-9])"
    r"|Chapter (?P<ch>[0-9]+)\b(?![.,][0-9])"
    r"|Appendix (?P<app>[A-L])\b")
missing = []


def link(m):
    if m.group("kind"):
        target = f"{KINDS[m.group('kind')]}-{m.group('n')}"
    elif m.group("sec"):
        target = f"sec-{m.group('sec')}"
    elif m.group("ch"):
        target = f"ch-{m.group('ch')}"
    else:
        target = f"app-{m.group('app')}"
    if target not in ids:
        missing.append(m.group(0))
        return m.group(0)
    return f"@{target}"


def link_prose(line):
    # Leave math, inline code and attribute blocks alone.
    parts = re.split(r"(\$\$.*?\$\$|\$[^$]+\$|`[^`]*`|\{[#.][^}]*\})", line)
    return "".join(p if i % 2 else ref_re.sub(link, p) for i, p in enumerate(parts))


counts = 0
for f in st["files"]:
    out, in_display, in_code = [], False, False
    for line in texts[f["id"]].split("\n"):
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
        elif not in_code and s == "$$":
            in_display = not in_display
        if in_code or in_display or s.startswith(":::") or s.startswith("$$"):
            out.append(line)
            continue
        new = link_prose(line)
        counts += new != line
        out.append(new)
    fm = ["---", f"id: {f['id']}"]
    if f["number"]:
        fm.append(f"number: {yq(f['number'])}")
    fm += [f"title: {yq(f['title'])}", "---", ""]
    (book / f"{f['id']}.md").write_text("\n".join(fm) + "\n".join(out), encoding="utf8")

lines = ["title: From Euclid to Riemann",
         "subtitle: The Prime Numbers, the Zeta Function, and the Riemann Hypothesis",
         "date: November 2026", "front: [preface]", "parts:"]
for i, p in enumerate(st["parts"]):
    lines.append(f"  - title: {yq(p['title'])}")
    if p["intro"]:
        intro = p["intro"].replace("--", "–")
        lines.append(f"    intro: {yq(intro)}")
    else:
        lines.append("    unnumbered: true")
    lines.append(f"    files: [{', '.join(p['files'])}]")
(book / "book.yaml").write_text("\n".join(lines) + "\n", encoding="utf8")
print("lines with links:", counts, "unresolved:", sorted(set(missing)))

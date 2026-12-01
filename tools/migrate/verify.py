"""Check that conversion changed markup only: compare the letters and digits of each
raw section with its converted section, after rendering labels and TeX back to text.

Usage: python3 tools/migrate/verify.py <scratch> [fileId...]
"""
import difflib, json, re, sys, unicodedata
from pathlib import Path

scratch = Path(sys.argv[1])
only = set(sys.argv[2:])
st = json.loads((scratch / "structure.json").read_text())

GREEK = dict(alpha="α", beta="β", gamma="γ", delta="δ", epsilon="ε", varepsilon="ε", zeta="ζ", eta="η",
             theta="θ", vartheta="ϑ", iota="ι", kappa="κ", lambda_="λ", mu="μ", nu="ν", xi="ξ", pi="π",
             rho="ρ", sigma="σ", tau="τ", upsilon="υ", phi="ϕ", varphi="φ", chi="χ", psi="ψ", omega="ω",
             Gamma="Γ", Delta="Δ", Theta="Θ", Lambda="Λ", Xi="Ξ", Pi="Π", Sigma="Σ", Phi="Φ", Psi="Ψ", Omega="Ω",
             varpi="π", varrho="ρ", ell="ℓ")
GREEK["lambda"] = "λ"
KEEP = set("log exp sin cos tan cot coth sec csc sinh cosh tanh arctan liminf limsup arg gcd lim max min sup inf det deg ker Pr mod".split())
SYM = {"pmod": "mod", "bmod": "mod", "sum": "Σ", "prod": "∏", "int": "∫"}
KINDS = dict(theorem="Theorem", lemma="Lemma", corollary="Corollary", proposition="Proposition",
             definition="Definition", axiom="Axiom")


def tex(s):
    s = s.replace("{,}", ",")
    def cmd(m):
        n = m.group(1)
        if n in GREEK:
            return GREEK[n]
        if n in KEEP:
            return n
        return SYM.get(n, " ")
    s = re.sub(r"\\text\{([^}]*)\}", r" \1 ", s)
    s = re.sub(r"\\(?:mathrm|mathbb|mathfrak|mathcal|mathbf|operatorname)\{([^}]*)\}", r"\1", s)
    s = re.sub(r"\\([A-Za-z]+)", cmd, s)
    return s


def skeleton(s, converted):
    if converted:
        def opener(m):
            cls, ident, rest = m.group(1), m.group(2), m.group(3) or ""
            num = ident.split("-", 1)[1]
            title = re.search(r'title="((?:[^"\\]|\\.)*)"', rest)
            title = title.group(1).replace('\\"', '"') if title else ""
            if cls in KINDS:
                return f"{KINDS[cls]} {num} {title}"
            if cls == "exercise":
                return num
            if cls == "project":
                return f"P{num} {title}"
            return ""
        s = re.sub(r"^::: \{\.(\w+) #([^\s}]+)([^}]*)\}$", opener, s, flags=re.M)
        s = re.sub(r'^::: \{\.proof title="([^"]*)"\}$', r"\1", s, flags=re.M)
        s = re.sub(r"^::: proof$", "Proof", s, flags=re.M)
        s = re.sub(r"^(#+) (.*?) \{#sec-([^}]+)\}$", r"\1 \3 \2", s, flags=re.M)
        s = re.sub(r"\{#[^}]*\}", "", s)
        s = s.replace("figures/fig", "fig")
    else:
        s = re.sub(r"\\ensuremath\{\\blacksquare\}|∎", "", s)
        s = re.sub(r"\{width=95%\}", "", s)
        s = s.replace("\\symstar{}", "★")
    s = tex(s)
    s = unicodedata.normalize("NFKC", s)
    s = re.sub(r"(raised )?to the powers?( of)?", "", s)
    return "".join(c for c in s if c.isalnum())


def snip(s, i, j):
    return s[max(0, i - 25):i] + "[" + s[i:j] + "]" + s[j:j + 25]


total = 0
for f in st["files"]:
    if only and f["id"] not in only:
        continue
    raw = (scratch / "raw" / f"{f['id']}.md").read_text(encoding="utf8")
    chunks = [c for c in re.split(r"^(?=## )", raw, flags=re.M) if c.strip()]
    for i, c in enumerate(chunks):
        p = scratch / "conv" / f["id"] / f"{i:02d}.md"
        if not p.exists():
            print(f"{f['id']}/{i:02d}: MISSING")
            continue
        conv = p.read_text(encoding="utf8")
        prose = re.sub(r"```.*?```|\$\$.*?\$\$|\$[^$\n]+\$|`[^`\n]*`", " ", conv, flags=re.S)
        for m in re.finditer(r"\\ensuremath|\\~|[≤≥≠≈∼→∞√⌊⌋∑∏∫∈⊆∣≡⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ₀₁₂₃₄₅₆₇₈₉ₙₖᵢα-ωΓΔΘΛΞΠΣΦΨΩϑϕ]|\$", prose):
            total += 1
            print(f"{f['id']}/{i:02d} unconverted: {prose[max(0, m.start() - 30):m.end() + 30]!r}")
        a, b = skeleton(c, False), skeleton(conv, True)
        sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op == "equal":
                continue
            total += 1
            print(f"{f['id']}/{i:02d} {op}: raw {snip(a, i1, i2)!r}\n{' ' * (len(f['id']) + 4 + len(op))}  new {snip(b, j1, j2)!r}")
print("differences:", total)

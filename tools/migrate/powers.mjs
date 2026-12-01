// Second pass: turns exponents the export spelled out ("x to the power y") into superscripts. Run in the scratch directory after convert.mjs.
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import { execSync } from "node:child_process";

const client = new Anthropic();
const files = execSync("grep -l 'to the power' conv/*/*.md").toString().trim().split("\n");
const system = `You edit lines of Pandoc Markdown from a math book. The original export could not typeset complicated exponents, so it wrote them in words: "$x$ to the power $\\rho$", "$O(x \\text{ to the power } 1/2 + \\varepsilon)$", "$z$ raised to the powers $1!, 2!, 3!, \\ldots$".

Rewrite every such phrase as a TeX superscript, merging the surrounding math into one $…$ span: "$x$ to the power $\\rho$" → "$x^{\\rho}$", "$O(x \\text{ to the power } 1/2 + \\varepsilon)$" → "$O(x^{1/2 + \\varepsilon})$", "$\\pi$ to the power $-s/2$ $\\Gamma(s/2)$" → "$\\pi^{-s/2}\\Gamma(s/2)$", "2 to the power $\\pi(z)$ of them" → "$2^{\\pi(z)}$ of them", "$(\\log |t|)$ to the power $-7$" → "$(\\log |t|)^{-7}$", "2790 to the power 2753 mod 3233" → "$2790^{2753} \\bmod 3233$", "$1/(k p$ to the power $k\\sigma)$" → "$1/(k p^{k\\sigma})$". Exponents containing a base with its own superscript need braces. Keep phrases such as "equal to $q$ to the power of its degree" or "the sum of $z$ raised to the powers $1!, 2!, 3!, \\ldots$" in words when a superscript would not read as well; use your judgment as a careful mathematical typesetter.

Change nothing else: every other character of each line stays the same. Return exactly the same number of lines, in order, with no commentary.`;

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const idx = lines.map((l, i) => (l.includes("to the power") ? i : -1)).filter((i) => i >= 0);
  const msg = await client.messages
    .stream({
      model: "claude-opus-5-5",
      max_tokens: 32000,
      system,
      messages: [{ role: "user", content: idx.map((i) => lines[i]).join("\n") }],
    })
    .finalMessage();
  const out = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim().split("\n").filter((l) => l.trim());
  if (out.length !== idx.length) {
    console.error("line count mismatch", file, idx.length, out.length);
    continue;
  }
  idx.forEach((i, k) => (lines[i] = out[k]));
  fs.writeFileSync(file, lines.join("\n"));
  console.log("ok", file);
}

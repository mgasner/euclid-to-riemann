import { ToolError, type Auth } from "@indent-com/nexus-sdk";
import content from "../content/server.json";

declare const process: { env: { ANTHROPIC_API_KEY?: string } };

export interface Block {
  kind: string;
  label: string;
  file: string;
  section: string;
  level?: string;
  title?: string;
  source: string;
}

export interface Section {
  file: string;
  label: string;
  title: string;
  text: string;
}

export interface Solution {
  solution: string;
  rubric: string;
  status: "draft" | "reviewed";
}

export interface Content {
  title: string;
  subtitle: string;
  blocks: Record<string, Block>;
  sections: Record<string, Section>;
  solutions: Record<string, Solution | undefined>;
}

export const book = content;

export function viewer(auth: Auth): string {
  if (auth.actor.kind !== "user") throw new ToolError("not_allowed", "Sign in as a person");
  return auth.actor.id;
}

/** A block or a section (including a file's opening), with the section it sits in. */
export function anchor(id: string) {
  const block = book.blocks[id];
  if (block) return { id, file: block.file, label: block.label, block, section: book.sections[block.section]! };
  const section = book.sections[id];
  if (section) return { id, file: section.file, label: section.label, block: null, section };
  throw new ToolError("invalid_arguments", `No block or section ${id}`);
}

export const gradable = (b: Block | null) => b?.kind === "exercise" || b?.kind === "project";
export const feedbackOnly = (b: Block) => b.kind === "project" || b.level === "explore";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

/** One Anthropic Messages API call; returns the reply's text. */
export async function claude(request: {
  model: string;
  system: string;
  messages: Message[];
  maxTokens: number;
  effort: "low" | "medium" | "high";
}): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new ToolError("not_configured", "Set ANTHROPIC_API_KEY in the app's .env");
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
      "x-api-key": key,
    },
    body: JSON.stringify({
      model: request.model,
      max_tokens: request.maxTokens,
      system: request.system,
      messages: request.messages,
      thinking: { type: "adaptive" },
      output_config: { effort: request.effort },
    }),
  });
  const data = (await response.json()) as {
    content?: { type: string; text?: string }[];
    error?: { type: string; message: string };
  };
  if (!response.ok || data.error) {
    console.log(`anthropic ${response.status} ${data.error?.type}: ${data.error?.message}`);
    throw new ToolError("model_failed", data.error?.message ?? `Anthropic returned ${response.status}`, {
      retryable: response.status === 429 || response.status >= 500,
    });
  }
  return (data.content ?? [])
    .filter((c) => c.type === "text")
    .map((c) => c.text)
    .join("")
    .trim();
}

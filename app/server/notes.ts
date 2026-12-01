import { db, mutation, query, sql, ToolError } from "@indent-com/nexus-sdk";
import { anchor, viewer } from "./book";

export interface Note {
  id: number;
  file: string;
  anchor: string;
  quote: string | null;
  body: string;
  created_at: string;
  updated_at: string;
}

/** The viewer's notes in one file, or in the whole book when `file` is null, oldest first. */
export const notes = query(async (input: { file: string | null }, { auth }): Promise<Note[]> => {
  const me = viewer(auth);
  const [{ rows }] = await db.execute(
    input.file === null
      ? sql<Note>`SELECT id, file, anchor, quote, body, created_at, updated_at FROM notes
          WHERE viewer = ${me} ORDER BY id`
      : sql<Note>`SELECT id, file, anchor, quote, body, created_at, updated_at FROM notes
          WHERE viewer = ${me} AND file = ${input.file} ORDER BY id`,
  );
  return rows;
});

/** Adds a note when `id` is null, otherwise edits that note. */
export const saveNote = mutation(
  async (
    input: { id: number | null; anchor: string; quote: string | null; body: string },
    { auth },
  ): Promise<{ id: number }> => {
    const me = viewer(auth);
    const body = input.body.trim();
    if (body === "") throw new ToolError("invalid_arguments", "Write something first");
    const at = new Date().toISOString();
    if (input.id !== null) {
      const [{ changes }] = await db.execute(
        sql`UPDATE notes SET body = ${body}, updated_at = ${at} WHERE id = ${input.id} AND viewer = ${me}`,
      );
      if (changes === 0) throw new ToolError("not_found", "That note no longer exists");
      return { id: input.id };
    }
    const a = anchor(input.anchor);
    const quote = input.quote?.trim() || null;
    const [{ rows }] = await db.execute(sql<{ id: number }>`
      INSERT INTO notes (viewer, file, anchor, quote, body, created_at, updated_at)
      VALUES (${me}, ${a.file}, ${a.id}, ${quote}, ${body}, ${at}, ${at}) RETURNING id`);
    return rows[0]!;
  },
);

export const deleteNote = mutation(async (input: { id: number }, { auth }): Promise<{ deleted: number }> => {
  const [{ changes }] = await db.execute(
    sql`DELETE FROM notes WHERE id = ${input.id} AND viewer = ${viewer(auth)}`,
  );
  return { deleted: changes };
});

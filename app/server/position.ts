import { db, mutation, query, sql } from "@indent-com/nexus-sdk";
import { viewer } from "./book";

export interface Position {
  file: string;
  anchor: string | null;
  updated_at: string;
}

/** Where the viewer last was in the book, on any device. */
export const position = query(async (_: {}, { auth }): Promise<Position | null> => {
  const [{ rows }] = await db.execute(
    sql<Position>`SELECT file, anchor, updated_at FROM positions WHERE viewer = ${viewer(auth)}`,
  );
  return rows[0] ?? null;
});

export const savePosition = mutation(
  async (input: { file: string; anchor: string | null }, { auth }): Promise<Position> => {
    const at = new Date().toISOString();
    await db.execute(sql`
      INSERT INTO positions (viewer, file, anchor, updated_at)
      VALUES (${viewer(auth)}, ${input.file}, ${input.anchor}, ${at})
      ON CONFLICT (viewer) DO UPDATE SET file = excluded.file, anchor = excluded.anchor,
        updated_at = excluded.updated_at`);
    return { file: input.file, anchor: input.anchor, updated_at: at };
  },
);

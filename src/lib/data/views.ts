import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Recorded article reads, kept in a small JSON file until the database is connected (then this
 * becomes an `UPDATE articles SET views = views + 1`). Works for a single server process with a
 * writable disk; if the disk is read-only the counts only live as long as the process.
 */
const file = process.env.VIEWS_FILE ?? path.join(process.cwd(), "data", "views.json");

let counts: Promise<Record<string, number>> | undefined;
let writing: Promise<void> = Promise.resolve();

const load = () =>
  (counts ??= readFile(/* turbopackIgnore: true */ file, "utf8").then(
    (text) => JSON.parse(text) as Record<string, number>,
    (error: NodeJS.ErrnoException) => {
      // No file yet. Any other problem is thrown, so a damaged file is never overwritten with zeros.
      if (error.code === "ENOENT") return {} as Record<string, number>;
      counts = undefined;
      throw error;
    },
  ));

export async function getRecordedViews(key: string): Promise<number> {
  return (await load())[key] ?? 0;
}

export async function addView(key: string): Promise<number> {
  const all = await load();
  const total = (all[key] ?? 0) + 1;
  all[key] = total;
  writing = writing.then(async () => {
    try {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(/* turbopackIgnore: true */ `${file}.tmp`, JSON.stringify(all));
      await rename(/* turbopackIgnore: true */ `${file}.tmp`, file);
    } catch (error) {
      console.error("Could not save view counts", error);
    }
  });
  await writing;
  return total;
}

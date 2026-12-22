import "server-only";
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Docs } from "./content";
import type { Store } from "./store";

/* The folder is not in git: what is tried out on one computer stays there. (SITE_FOLDER: see next.config.ts.) */
const folder = () => process.env.CONTENT_DIR || join(process.env.SITE_FOLDER ?? process.cwd(), ".content");
const file = () => join(folder(), "content.json");
const photos = () => join(folder(), "photos");

/* One at a time, also between parts of the site that were built separately. */
const line = globalThis as { contentLine?: Promise<unknown> };

const missing = (error: unknown) => (error as NodeJS.ErrnoException).code === "ENOENT";

async function read(): Promise<Docs> {
  try {
    return JSON.parse(await readFile(file(), "utf8"));
  } catch (error) {
    if (missing(error)) return {};
    throw error;
  }
}

/** Written beside the old one and then put in its place, so that there is never half a file. */
async function replace(docs: Docs) {
  await mkdir(folder(), { recursive: true });
  const next = `${file()}.next`;
  await writeFile(next, JSON.stringify(docs, null, 2));
  for (let tries = 5; ; tries--) {
    try {
      return await rename(next, file());
    } catch (error) {
      /* Windows refuses for a moment while something else, an antivirus say, is reading it. */
      if (tries === 0) throw error;
      await new Promise((done) => setTimeout(done, 60));
    }
  }
}

export function fileStore(): Store {
  return {
    read,
    write(decide) {
      const turn = (line.contentLine ?? Promise.resolve()).then(async () => {
        const docs = await read();
        for (const [id, doc] of Object.entries(decide(docs))) {
          if (doc) docs[id] = doc;
          else delete docs[id];
        }
        await replace(docs);
      });
      line.contentLine = turn.catch(() => {});
      return turn;
    },
    async savePhoto(jpeg) {
      const name = `${createHash("sha256").update(jpeg).digest("hex").slice(0, 40)}.jpg`;
      await mkdir(photos(), { recursive: true });
      await writeFile(join(photos(), name), jpeg);
      return `/photos/${name}`;
    },
  };
}

/** A photo that was kept in the folder, or null. Only names that savePhoto gives are looked for. */
export async function keptPhoto(name: string) {
  if (!/^[0-9a-f]{40}\.jpg$/.test(name)) return null;
  try {
    return new Uint8Array(await readFile(join(photos(), name)));
  } catch (error) {
    if (missing(error)) return null;
    throw error;
  }
}

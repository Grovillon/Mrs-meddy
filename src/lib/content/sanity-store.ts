import "server-only";
import type { Docs, LastChange } from "./content";
import type { Store } from "./store";

/*
 * Sanity over its HTTP API (https://www.sanity.io/docs/http-reference). Every document of ours
 * is called meddy.<id>: names with a dot in them can only be read with the key, so that a dish
 * that is still hidden stays hidden even though the free plan's datasets are public.
 */
const VERSION = "v2025-02-19";
const OURS = "meddy.";

type Stored = { _id: string; _rev: string } & Record<string, unknown>;

export function sanityStore(): Store | null {
  const project = process.env.SANITY_PROJECT_ID;
  const token = process.env.SANITY_TOKEN;
  if (!project || !token) return null;
  const dataset = process.env.SANITY_DATASET || "production";
  const api = `https://${project}.api.sanity.io/${VERSION}`;

  async function ask<T>(path: string, init: RequestInit = {}): Promise<T> {
    const answer = await fetch(`${api}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, ...init.headers } });
    if (!answer.ok) throw new SanityError(answer.status, (await answer.text()).slice(0, 300));
    return answer.json();
  }

  const change = (mutations: object[]) =>
    ask(`/data/mutate/${dataset}`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mutations, autoGenerateArrayKeys: true }),
    });

  async function stored(fresh: boolean) {
    const query = encodeURIComponent(`*[_id in path("${OURS}**")]`);
    const { result } = await ask<{ result: Stored[] }>(
      `/data/query/${dataset}?query=${query}&perspective=raw&returnQuery=false`,
      fresh ? { cache: "no-store" } : { next: { revalidate: 3600, tags: ["content"] } },
    );
    return result;
  }

  return {
    async read(fresh = false) {
      return Object.fromEntries((await stored(fresh)).map((doc) => [doc._id.slice(OURS.length), fromSanity(doc)]));
    },

    async write(decide) {
      for (let tries = 4; ; tries--) {
        const all = await stored(true);
        const last = all.find((doc) => doc._id === `${OURS}last`);
        const next = decide(Object.fromEntries(all.map((doc) => [doc._id.slice(OURS.length), fromSanity(doc)])));
        /*
         * Every change writes "last" too, and only over the very version that was read here. If
         * somebody else published in the meantime Sanity refuses all of it, and it is decided again.
         */
        const mutations = Object.entries(next).map(([id, doc]) => {
          if (id === "last" && last && doc) return { patch: { id: last._id, ifRevisionID: last._rev, set: toSanity(id, doc) } };
          if (id === "last" && doc) return { create: { _id: OURS + id, _type: OURS + id, ...toSanity(id, doc) } };
          return doc ? { createOrReplace: { _id: OURS + id, _type: OURS + id.split(".")[0], ...toSanity(id, doc) } } : { delete: { id: OURS + id } };
        });
        try {
          await change(mutations);
          return;
        } catch (error) {
          if (!(error instanceof SanityError && error.status === 409) || tries === 0) throw error;
        }
      }
    },

    async savePhoto(jpeg) {
      const { document } = await ask<{ document: { url: string } }>(`/assets/images/${dataset}`, {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "image/jpeg" },
        body: jpeg,
      });
      return document.url;
    },
  };
}

export class SanityError extends Error {
  constructor(readonly status: number, answer: string) {
    super(`Sanity answered ${status}: ${answer}`);
  }
}

/* What a change was before and after can be anything, so it goes in as one piece of text. */
const toSanity = (id: string, doc: object) => {
  if (id !== "last") return doc;
  const { before, after, ...rest } = doc as LastChange;
  return { ...rest, before: JSON.stringify(before), after: JSON.stringify(after) };
};

function fromSanity(doc: Stored): object {
  const ours = bare(doc) as Record<string, unknown>;
  if (doc._id !== `${OURS}last`) return ours;
  return { ...ours, before: JSON.parse(String(ours.before)), after: JSON.parse(String(ours.after)) };
}

/** Without the fields Sanity adds for itself: they all begin with an underscore. */
function bare(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(bare);
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => !key.startsWith("_")).map(([key, inside]) => [key, bare(inside)]));
}

export type { Docs };

import "server-only";
import type { Docs } from "./content";
import { fileStore } from "./file-store";
import { sanityStore } from "./sanity-store";

/**
 * Where what the admin changes is kept. There are two such places, and the rest of the
 * site cannot tell them apart:
 *
 *   Sanity, as soon as its project and key are in the settings (.env.example says how);
 *   until then a folder next to the site, which is enough to try everything on one computer.
 */
export interface Store {
  /** `fresh` asks the store itself. Without it the answer may be up to an hour old, unless something was published since. */
  read(fresh?: boolean): Promise<Docs>;
  /**
   * `decide` is given what is stored right now and says what to put in its place: null takes a
   * document away. All of it is written or none, and nobody else's change can slip in between.
   */
  write(decide: (now: Docs) => Record<string, object | null>): Promise<void>;
  /** Keeps a JPEG and says where it can be seen. */
  savePhoto(jpeg: Uint8Array<ArrayBuffer>): Promise<string>;
}

export const store: Store = sanityStore() ?? fileStore();

import "server-only";
import { cache } from "react";
import { kitchenDate } from "@/lib/days";
import { contentFrom } from "./content";
import { siteContent } from "./site";
import { store } from "./store";

/* One for each page that is drawn. */
const page = cache(() => ({ fresh: false }));

/** For the admin: from here on this page is made of what is in the store right now, not of what is remembered from last time. */
export const readFresh = () => { page().fresh = true; };

/*
 * Read once for every page that is drawn. If the store does not answer this fails, and that is
 * on purpose: visitors then keep getting the last page that was drawn, not the site as it once was.
 */
export const getContent = () => contentOf(page().fresh);
const contentOf = cache(async (fresh: boolean) => contentFrom(await store.read(fresh)));

/** The part of it that visitors may see. */
export const getSite = () => siteOf(page().fresh);
const siteOf = cache(async (fresh: boolean) => siteContent(await contentOf(fresh), kitchenDate()));

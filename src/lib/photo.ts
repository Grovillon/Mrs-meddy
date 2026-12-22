/** How large the round photo is kept, and the longest side of the whole one it is cut from. */
export const PLATE_PX = 900;
export const WHOLE_PX = 2000;

/** The address of a photo at about that width. Those kept in the folder next to the site have one size only. */
export const photoAt = (src: string, width: number) =>
  src.startsWith("https://cdn.sanity.io/") ? `${src}?w=${width}&fit=max&auto=format&q=80` : src;

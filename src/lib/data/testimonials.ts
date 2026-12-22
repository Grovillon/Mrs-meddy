import type { TextId } from "@/lib/data/texts";

/** What was said, by whom, and who they are. The words themselves are with the rest of the phrases. */
export const testimonials = [
  ["said.1", "said.1.name", "said.1.who"],
  ["said.2", "said.2.name", "said.2.who"],
  ["said.3", "said.3.name", "said.3.who"],
  ["said.4", "said.4.name", "said.4.who"],
  ["said.5", "said.5.name", "said.5.who"],
  ["said.6", "said.6.name", "said.6.who"],
] as const satisfies readonly (readonly [TextId, TextId, TextId])[];

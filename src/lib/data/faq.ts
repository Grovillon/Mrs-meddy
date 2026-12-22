import type { TextId } from "@/lib/data/texts";

/** The questions, in order. The words themselves are with the rest of the phrases. */
export const faqItems = [
  ["faq.1", "faq.1.answer"],
  ["faq.2", "faq.2.answer"],
  ["faq.3", "faq.3.answer"],
  ["faq.4", "faq.4.answer"],
  ["faq.5", "faq.5.answer"],
  ["faq.6", "faq.6.answer"],
] as const satisfies readonly (readonly [TextId, TextId])[];

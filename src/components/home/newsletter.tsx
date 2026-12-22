"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { MorningNote } from "./morning-note";
import "./newsletter.css";

export function Newsletter() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");
  const field = useRef<HTMLInputElement>(null);
  const answer = useRef<HTMLDivElement>(null);

  /*
   * Not connected to a mailing list yet: nothing is sent or stored. When it is, give it a list
   * of its own (the neighbour's form promises one email only), and say "Subscribed" once the
   * list has taken the address. Until then method="dialog" keeps the browser from sending the
   * form by itself, before the scripts arrive: that loads the page again and loses the address.
   */
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("submitted");
    /* On a phone, put the keyboard away: the thank-you and her smile may be behind it. */
    if (matchMedia("(hover: none)").matches) field.current?.blur();
  }

  /* With the form low in the window the answer would come up behind the Order Now bar. */
  useEffect(() => {
    if (status === "submitted") answer.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  return (
    <section className="news" aria-labelledby="news-title">
      <Container>
        <div className="news-panel rounded-4xl bg-pastel-pink px-6 py-14 sm:px-14 sm:py-16">
          <div className="news-says max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] news-line">
              Never miss a moussaka
            </span>
            <h2 id="news-title" className="mt-3 font-display text-balance text-3xl leading-[1.1] text-ink sm:text-4xl">
              Get today&rsquo;s menu in your inbox
            </h2>
            <p className="mt-4 text-balance leading-relaxed text-ink-soft">
              Every morning, a short note with what&rsquo;s cooking that
              day. No&nbsp;spam, just the menu and the occasional story from
              the kitchen.
            </p>

            <form
              method="dialog"
              onSubmit={handleSubmit}
              className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                ref={field}
                id="newsletter-email"
                type="email"
                autoComplete="email"
                pattern="\S+@\S+\.\S{2,}"
                required
                onChange={() => setStatus("idle")}
                placeholder="you@example.com"
                className="focus-ring h-13 flex-1 sm:min-w-44 rounded-full border-none bg-white px-5 py-3.5 text-ink placeholder:text-[#7d7266]"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="focus-ring inline-flex h-[3.25rem] cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-cream transition-colors hover:bg-ink/90"
              >
                {/* The two words are in elements of their own: a browser that translates the page
                    replaces bare text, and React would then fail to swap it and lose the whole page. */}
                {status === "submitted" ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Subscribe</span>
                  </>
                )}
              </motion.button>
            </form>
            <div ref={answer} role="status">
              {status === "submitted" && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-balance text-sm text-ink-soft"
                >
                  Thank you. Mrs Meddy will see you in the morning. 🍋
                </motion.p>
              )}
            </div>
          </div>

          <MorningNote field={field} subscribed={status === "submitted"} />
        </div>
      </Container>
    </section>
  );
}

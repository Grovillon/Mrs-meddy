"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { login } from "@/lib/admin/door";

const says = {
  in: "",
  wrong: "Δεν είναι αυτός ο κωδικός. Δοκίμασε ξανά.",
  wait: "Πολλές λάθος προσπάθειες. Δοκίμασε ξανά σε ένα τέταρτο.",
  closed: "Δεν έχει μπει κωδικός στις ρυθμίσεις του site.",
};

export function LoginForm({ to }: { to: string }) {
  const [answer, action, busy] = useActionState(login, null);
  const box = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(false);
  const Sign = shown ? EyeOff : Eye;
  const press = shown ? "Κρύψε τον κωδικό" : "Δείξε τον κωδικό";
  /* After a wrong one it is still there, for the eye to show what was wrong with it, and marked, so that typing again takes its place. */
  useEffect(() => {
    if (busy || !answer) return;
    box.current?.focus();
    box.current?.select();
  }, [busy, answer]);
  return (
    /* It is hidden again on its way in, or the browser would not know it for a password. */
    <form action={action} onSubmit={() => setShown(false)}>
      <input type="hidden" name="to" value={to} />
      {/* For the browser, so that it offers to remember the password. */}
      <input type="text" name="username" autoComplete="username" value="Mrs Meddy" readOnly hidden />
      <div>
        <label htmlFor="door-word" className="desk-label">Κωδικός</label>
        <div className="door-word">
          <input
            ref={box}
            id="door-word"
            type={shown ? "text" : "password"}
            name="password"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="current-password"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            autoFocus
            className="desk-box"
            aria-describedby="door-says"
          />
          {/* Pressing it leaves the box as it was, and a phone's keyboard open. */}
          <button type="button" aria-label={press} title={press} onPointerDown={(event) => event.preventDefault()} onClick={() => setShown(!shown)}>
            <Sign size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p id="door-says" role="status">{!busy && answer && says[answer]}</p>
      <button type="submit" className="desk-btn" disabled={busy}>{busy ? "Μια στιγμή…" : "Μπες μέσα"}</button>
    </form>
  );
}

"use client";

import { PAGES } from "@/lib/admin/frame";
import { useWordEdits } from "@/lib/admin/use-word-edits";
import { googleOf, LATER, mayBeEmpty } from "@/lib/admin/words";
import type { TextId } from "@/lib/data/texts";
import { useDesk } from "./desk";
import { Hint } from "./site-frame";

/** The phrases that cannot be pressed on the open site, because it does not show them by itself. */
export function LaterForm() {
  const { texts } = useWordEdits();
  return (
    <section className="words-form" aria-labelledby="later-title">
      <h2 id="later-title" className="desk-h">Καλάθι, φόρμες, Google</h2>
      <p className="desk-soft">Φράσεις που βγαίνουν μόνο όταν πατηθεί ή σταλεί κάτι, και όσα δείχνει το Google.</p>
      {LATER.map(({ title, hint, texts: some }) => (
        <section key={title} className="words-panel">
          <h3 className="desk-h">{title}</h3>
          {hint && <p className="desk-soft">{hint}</p>}
          <div className="words-lines">{some.map(([id, when]) => <Line key={id} id={id} label={when} />)}</div>
        </section>
      ))}
      <section className="words-panel">
        <h3 className="desk-h">Τι δείχνει το Google</h3>
        <p className="desk-soft">Για κάθε σελίδα ένας τίτλος και μία μικρή περιγραφή. Στον τίτλο μπαίνει μόνο του και το «| Mrs Meddy», εκτός από την Αρχική.</p>
        <div className="words-lines">
          {PAGES.map(({ path, name }) => {
            const [title, text] = googleOf(path);
            const page = name === "Αρχική" ? name : texts[name];
            return <div key={path}><Line id={title} label={page} /><Line id={text} label={`${page}: περιγραφή`} quiet /></div>;
          })}
        </div>
      </section>
    </section>
  );
}

function Line({ id, label, quiet = false }: { id: TextId; label: string; quiet?: boolean }) {
  const { firstTexts } = useDesk();
  const { texts, write } = useWordEdits();
  const text = texts[id];
  return (
    <label className="desk-field">
      {quiet ? <span className="sr-only">{label}</span> : <b>{label}</b>}
      <textarea
        className={`desk-box ${quiet ? "" : "desk-en"}`}
        lang="en"
        rows={1 + Math.floor(firstTexts[id].length / 46)}
        maxLength={1500}
        aria-invalid={!text.trim() && !mayBeEmpty(id)}
        value={text}
        onChange={(e) => write(id, e.target.value.replace(/\n/g, " "))}
      />
      {text !== firstTexts[id] && <span className="desk-hint"><Hint id={id} value={text} /></span>}
    </label>
  );
}

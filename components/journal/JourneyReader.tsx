"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/journal";

export default function JourneyReader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);
  const last = chapters.length - 1;
  const chapter = chapters[step];
  function start() {
    setStep(0);
    dialog.current?.showModal();
    setOpen(true);
  }
  function close() {
    dialog.current?.close();
  }
  useEffect(() => { if (open) heading.current?.focus(); }, [step, open]);
  return (
    <>
      <button ref={trigger} className="cta journey-launch" type="button" onClick={start}>Start the story <span aria-hidden="true">+</span></button>
      <dialog ref={dialog} className="journey-reader" aria-labelledby="reader-title" onClose={() => {setOpen(false);trigger.current?.focus();}} onClick={event=>{if(event.target===event.currentTarget) close();}}>
        <div className="reader-inner">
          <header className="reader-top">
            <span>LESLEY CHU / THE JOURNEY</span>
            <button type="button" className="reader-close" aria-label="Close story" onClick={close}>×</button>
          </header>
          <div className="reader-progress" role="progressbar" aria-label="Story progress" aria-valuemin={0} aria-valuemax={chapters.length} aria-valuenow={step+1}>
            <span style={{width:((step+1)/chapters.length*100)+"%"}} />
          </div>
          <div className="reader-content" key={step}>
            <div className="reader-index" aria-hidden="true">{String(step+1).padStart(2,"0")}</div>
            <div className="reader-copy">
              <span className="eyebrow">{chapter.period}</span>
              <h2 id="reader-title" ref={heading} tabIndex={-1}>{chapter.title}</h2>
              <p className="reader-place">{chapter.place}</p>
              <p>{chapter.text}</p>
            </div>
          </div>
          <footer className="reader-controls">
            <span aria-live="polite">Chapter {step+1} / {chapters.length}</span>
            <div>
              <button type="button" className="reader-back" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))}>Back</button>
              <button type="button" className="reader-next" onClick={()=>step===last?close():setStep(s=>Math.min(last,s+1))}>{step===last?"Finish":"Next"}</button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/journal";

const stops = [
  { target: "main", title: "Welcome to my world", text: "I’m Lesley. Come along as I share the chapters of my life, with Lens as your guide." },
  { target: "about", title: "A little about me", text: "There is more to my life than my professional journey." },
  ...chapters.map((chapter, i) => ({ target: "chapter-" + (i + 1), title: chapter.title, text: chapter.place + ". " + chapter.text })),
  { target: "life-map", title: "Beyond work", text: "Explore my university activities and volunteering on the life map." },
  { target: "memories", title: "The story continues", text: "Welcome to my journal, a collection of little moments beyond work." },
];

export default function JourneyReader() {
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);
  const [following, setFollowing] = useState(false);
  const launch = useRef<HTMLButtonElement>(null);
  const stop = stops[step];
  const last = stops.length - 1;

  useEffect(() => {
    if (!open || !following) return;
    const id=stops[step].target;
    if(id.startsWith("chapter-"))window.dispatchEvent(new CustomEvent("life-chapter",{detail:id}));
    const target = document.getElementById(id.startsWith("chapter-")?"life-map":id);
    if (!target) return;
    target.classList.add("guide-highlight");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    return () => target.classList.remove("guide-highlight");
  }, [step, open, following]);

  function move(next: number) {
    setFollowing(true);
    setStep(Math.max(0, Math.min(last, next)));
  }
  function dismiss() {
    setOpen(false);
    setFollowing(false);
    requestAnimationFrame(() => launch.current?.focus());
  }
  return (
    <aside className="lens-guide" aria-label="Interactive story guide">
      {open ? (
        <section className="lens-panel" id="lens-panel" aria-labelledby="lens-title">
          <header className="lens-head">
            <span className="lens-avatar" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="12" stroke="currentColor"/><circle cx="20" cy="20" r="6" stroke="currentColor"/><path d="M20 4v8m0 16v8M4 20h8m16 0h8" stroke="currentColor" strokeLinecap="round"/><circle cx="20" cy="20" r="2" fill="currentColor"/></svg></span>
            <div><strong>Lens</strong><small>Your story guide</small></div>
            <button type="button" className="lens-close" aria-label="Minimize story guide" onClick={dismiss}>−</button>
          </header>
          <div className="lens-message" aria-live="polite" aria-atomic="true">
            <span className="lens-kicker">{step===0?"WELCOME":step===last?"THE NEXT CHAPTER": "CHAPTER "+String(step).padStart(2,"0")}</span>
            <h2 id="lens-title">{stop.title}</h2><p>{stop.text}</p>
          </div>
          <div className="lens-progress" role="progressbar" aria-label="Story progress" aria-valuemin={0} aria-valuemax={last} aria-valuenow={step}><span style={{width:(step/last*100)+"%"}}/></div>
          <footer className="lens-controls">
            <span>{step} / {last}</span>
            <button type="button" onClick={()=>move(step-1)} disabled={step===0}>Back</button>
            <button className="lens-next" type="button" onClick={()=>step===last?dismiss():move(step+1)}>{step===0?"Start":step===last?"Finish":"Next"} <span aria-hidden="true">→</span></button>
          </footer>
        </section>
      ) : <button ref={launch} className="lens-reopen" type="button" onClick={()=>{setOpen(true);}}> <span aria-hidden="true">◎</span> Hi, I’m Lens <span aria-hidden="true">+</span></button>}
    </aside>
  );
}

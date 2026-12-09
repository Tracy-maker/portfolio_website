import Scene from "@/components/journal/scene";
import { site, chapters, entries, archiveNote } from "@/lib/journal";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <span className="eyebrow">A LIFE IN CHAPTERS</span>
          <h1 id="hero-title">Life, in the making.</h1>
          <p>A journal of beginnings, discoveries and the quiet process of becoming.</p>
          <a className="cta" href="#story">Explore the journey</a>
        </div>
        <Scene />
      </section>
      <section id="story" className="journal-section" aria-labelledby="story-title">
        <span className="eyebrow">01 / THE JOURNEY</span>
        <h2 id="story-title">One chapter at a time.</h2>
        <div className="timeline">
          {chapters.map(chapter => (
            <article className="chapter" key={chapter.period}>
              <time>{chapter.period}</time>
              <h3>{chapter.title}</h3>
              <span>{chapter.place}</span>
              <p>{chapter.text}</p>
            </article>
          ))}
        </div>
        <p className="archive-note">{archiveNote}</p>
      </section>
      <section id="memories" className="journal-section" aria-labelledby="memories-title">
        <span className="eyebrow">02 / MEMORIES</span>
        <h2 id="memories-title">A moment in time.</h2>
        <div className="memory">
          <img className="portrait" src={site.portrait} width={300} height={300} loading="lazy" alt="Portrait retained from the original website" />
          <div><p>A portrait from the original website. This space is reserved for photographs and stories shared with permission.</p></div>
        </div>
      </section>
      <section id="journal" className="journal-section" aria-labelledby="journal-title">
        <span className="eyebrow">03 / THE JOURNAL</span>
        <h2 id="journal-title">The next chapter.</h2>
        {entries.length === 0 ? <p>New stories will be added here when they are ready to share.</p> : entries.map(entry => (
          <article key={entry.id}>
            <time>{entry.date}</time><h3>{entry.title}</h3><p>{entry.body}</p>
            {entry.media?.kind === "photo" && <img src={entry.media.src} alt={entry.media.alt} loading="lazy" />}
            {entry.media?.kind === "video" && <video controls preload="metadata" aria-label={entry.media.alt} src={entry.media.src} />}
          </article>
        ))}
      </section>
    </>
  );
}

import Image from "next/image";
import JourneyReader from "@/components/journal/JourneyReader";
import { site, chapters, beyondWork, entries, archiveNote } from "@/lib/journal";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">LIFE, WORK &amp; EVERYTHING IN BETWEEN</span>
          <h1 id="hero-title">Lesley<br/>Chu<span>.</span></h1>
          <p className="hero-lead">Life is more than a job title.</p>
          <p className="hero-description">A record of education, professional growth and experiences beyond work.</p>
          <a className="cta" href="#story">Explore the journey</a>
        </div>
        <figure className="hero-photo">
          <Image src={site.portrait} alt="Portrait from Lesley Chu’s original website" fill priority unoptimized sizes="(max-width: 760px) 100vw, 45vw" className="hero-image" />
          <figcaption>01 / From the original archive</figcaption>
        </figure>
      </section>
      <section className="current-strip" aria-label="Current professional chapter">
        <div><span className="eyebrow">CURRENT CHAPTER</span><h2>{site.currentRole}</h2><p>{site.currentCompany}</p></div>
        <div><span className="eyebrow">BASED IN</span><p>{site.location}</p></div>
        <div><span className="eyebrow">BACKGROUND</span><p>{site.focus}</p></div>
      </section>
      <section id="about" className="about-spread" aria-labelledby="about-title">
        <figure className="about-photo"><Image src={site.aboutPortrait} alt="Personal photograph from the original About page" fill unoptimized sizes="(max-width: 760px) 100vw, 45vw" className="about-image"/><figcaption>02 / From the original archive</figcaption></figure>
        <div className="about-copy"><span className="eyebrow">ABOUT LESLEY</span><h2 id="about-title">More than<br/>the numbers.</h2><p>From studying accounting and finance at the University of Queensland to working in insurance and financial planning, Lesley’s journey is a record of learning, growing and taking on new responsibilities.</p><p>A qualified Australian CPA, she brings experience in financial reporting, analysis and process improvement.</p><a href="#story" className="cta">Discover the journey</a></div>
      </section>
      <section id="story" className="journal-section" aria-labelledby="story-title">
        <div className="section-head"><span className="eyebrow">01 / THE JOURNEY</span><h2 id="story-title">A journey<br/>through time.</h2><p>Education, first steps, new responsibilities and changing perspectives.</p></div>
        <div className="timeline">
          {chapters.map((chapter,i) => (
            <article className="chapter" id={"chapter-" + (i+1)} key={chapter.period}>
              <div className="chapter-date"><span className="chapter-number">{String(i+1).padStart(2,"0")}</span><time>{chapter.period}</time></div>
              <div className="chapter-copy"><h3>{chapter.title}</h3><p className="chapter-place">{chapter.place}</p><p>{chapter.text}</p></div>
            </article>
          ))}
        </div>
        <details className="archive-note"><summary>About the chronology</summary><p>{archiveNote}</p></details>
      </section>
      <section id="beyond" className="journal-section" aria-labelledby="beyond-title">
        <div className="section-head"><span className="eyebrow">02 / BEYOND WORK</span><h2 id="beyond-title">The wider<br/>picture.</h2><p>Community, learning and milestones beyond employment.</p></div>
        <div className="beyond-grid">{beyondWork.map(item=><article key={item.title}><span className="eyebrow">{item.period}</span><h3>{item.title}</h3><p className="chapter-place">{item.place}</p><p>{item.text}</p></article>)}</div>
      </section>
      <section id="memories" className="journal-section journal-last" aria-labelledby="journal-title">
        <div className="section-head"><span className="eyebrow">03 / THE JOURNAL</span><h2 id="journal-title">Life, ongoing.</h2><p>Photographs preserved from the original personal website.</p></div>
        <div className="archive-gallery" aria-label="Original photo gallery">
          {[1,8,6,7,5,2,4,3].map(n=><figure key={n}><Image src={`/archive/${n}.jpeg`} alt={`Original gallery photograph ${n}`} fill unoptimized sizes="(max-width: 760px) 46vw, 22vw" className="gallery-image"/></figure>)}
        </div>
        {entries.map(entry => (
          <article className="journal-entry" key={entry.id}>
            <time>{entry.date}</time><h3>{entry.title}</h3><p>{entry.body}</p>
            {entry.media?.kind === "photo" && <img src={entry.media.src} alt={entry.media.alt} loading="lazy" />}
            {entry.media?.kind === "video" && <video controls preload="metadata" aria-label={entry.media.alt} src={entry.media.src} />}
          </article>
        ))}
      </section>
      <JourneyReader />
    </>
  );
}

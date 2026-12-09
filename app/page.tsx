import Image from "next/image";
import ChapterIllustration from "@/components/journal/ChapterIllustration";
import BeyondJourney from "@/components/journal/BeyondJourney";
import MemoryJournal from "@/components/journal/MemoryJournal";
import JourneyReader from "@/components/journal/JourneyReader";
import { site, chapters, entries } from "@/lib/journal";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">LIFE, WORK &amp; EVERYTHING IN BETWEEN</span>
          <h1 id="hero-title">Lesley<br/>Chu<span>.</span></h1>
          <p className="hero-lead">Life is more than a job title.</p>
          <p className="hero-description">This is my little corner of the world — a place for my work, my growth and the moments in between.</p>
          <a className="cta" href="#story">Explore my journey</a>
        </div>
        <figure className="hero-photo">
          <Image src={site.aboutPortrait} alt="Portrait from Lesley Chu’s original website" fill priority unoptimized sizes="(max-width: 760px) 100vw, 45vw" className="hero-image" />
          <figcaption>A little introduction</figcaption>
        </figure>
      </section>
      <section className="current-strip" aria-label="Current professional chapter">
        <div><span className="eyebrow">CURRENT CHAPTER</span><h2>{site.currentRole}</h2><p>{site.currentCompany}</p></div>
        <div><span className="eyebrow">BASED IN</span><p>{site.location}</p></div>
        <div><span className="eyebrow">BACKGROUND</span><p>{site.focus}</p></div>
      </section>
      <section id="about" className="about-spread" aria-labelledby="about-title">
        <figure className="about-photo"><Image src={site.portrait} alt="Portrait from the original personal website" fill unoptimized sizes="(max-width: 760px) 100vw, 45vw" className="about-image"/><figcaption>A little more about me</figcaption></figure>
        <div className="about-copy"><span className="eyebrow">ABOUT ME</span><h2 id="about-title">More than<br/>the numbers.</h2><p>I came from China to Australia, where I studied accounting and finance at the University of Queensland. My career in insurance and financial planning has been a journey of learning, growing and taking on new responsibilities.</p><p>I am a qualified Australian CPA with experience in financial reporting, analysis and process improvement.</p><a href="#story" className="cta">Discover my journey</a></div>
      </section>
      <section id="story" className="journal-section story-spread" aria-labelledby="story-title">
        <div className="section-head"><span className="eyebrow">01 / THE JOURNEY</span><h2 id="story-title">The road I’ve travelled.</h2><p>From a suitcase and a university notebook to a career in finance — each chapter building on the last.</p></div>
        <nav className="story-index" aria-label="Jump to a life chapter"><a href="#arrival">The beginning</a>{chapters.map((c,i)=><a key={c.scene} href={"#chapter-"+(i+1)}>{["2010","2013","2014","2015","2017","2019","2022","2023","2024"][i]}</a>)}</nav><div className="story-river"><article id="arrival" className="river-chapter"><div className="river-art"><ChapterIllustration scene="arrival"/></div><div className="river-copy"><span className="eyebrow">THE BEGINNING</span><h3>A new country, a new chapter.</h3><p>My journey from China to Australia opened the door to a new chapter in education and life.</p></div><span className="river-node" aria-hidden="true"/></article>
          {chapters.map((chapter,i) => (
            <article className="river-chapter chapter" id={"chapter-" + (i+1)} key={chapter.scene}><div className="river-art"><ChapterIllustration scene={chapter.scene}/></div><div className="river-copy"><time>{chapter.period}</time><h3>{chapter.title}</h3><p className="chapter-place">{chapter.place}</p><p>{chapter.text}</p><p className="river-milestone">{chapter.milestone}</p></div><span className="river-node" aria-hidden="true"/></article>
          ))}
        </div>
      </section>
      <section id="beyond" className="journal-section beyond-spread" aria-labelledby="beyond-title">
        <div className="section-head"><span className="eyebrow">02 / BEYOND WORK</span><h2 id="beyond-title">The wider picture.</h2><p>My experiences beyond the office.</p></div>
        <BeyondJourney />
      </section>
      <section id="memories" className="journal-section journal-last" aria-labelledby="journal-title">
        <div className="section-head"><span className="eyebrow">03 / THE JOURNAL</span><h2 id="journal-title">Little things I keep.</h2><p>A few snapshots from my life outside work, and the little things worth keeping.</p></div>
        <MemoryJournal />
        {entries.map(entry => (
          <article className="journal-entry" key={entry.id}>
            <time>{entry.date}</time><h3>{entry.title}</h3><p>{entry.body}</p>
            {entry.media?.kind === "photo" && <img src={entry.media.src} alt={entry.media.alt} loading="lazy" />}
            {entry.media?.kind === "video" && <video controls preload="metadata" aria-label={entry.media.alt} src={entry.media.src} />}
          </article>
        ))}
      </section>
      <section className="ongoing"><span className="eyebrow">THE NEXT CHAPTER</span><h2>Still growing.<br/>Still becoming.</h2><p>My story is still unfolding.</p></section><JourneyReader />
    </>
  );
}

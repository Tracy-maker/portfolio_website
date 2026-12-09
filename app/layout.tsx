import type { Metadata } from "next";
import "./journal.css";
import { site } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Lesley Chu | Life in Chapters",
  description: "A journal of memories and growth.",
  icons: { icon: "/journal-mark.svg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="life">
        <a className="skip" href="#main">Skip to content</a>
        <header className="journal-nav">
          <a className="brand" href="/"><img src="/journal-mark.svg" width={44} height={44} alt="" /><span>{site.name}<small>Life in chapters</small></span></a>
          <nav aria-label="Main navigation">
            <a href="/#story">The journey</a>
            <a href="/#memories">Memories</a>
            <a href="/#journal">Journal</a>
          </nav>
        </header>
        <main className="journal-main" id="main">{children}</main>
        <footer className="journal-footer"><span>Lesley Chu · Life in chapters</span><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></footer>
      </body>
    </html>
  );
}

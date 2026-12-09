import type { Metadata } from "next";
import Link from "next/link";
import "./journal.css";
import { site } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Lesley Chu | Life & Work",
  description: "A personal record of education, professional growth and experiences beyond work.",
  icons: { icon: "/journal-mark.svg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="life">
        <a className="skip" href="#main">Skip to content</a>
        <header className="journal-nav">
          <Link className="brand" href="/"><img src="/journal-mark.svg" width={38} height={38} alt="" /><span>{site.name}</span></Link>
          <nav aria-label="Main navigation">
            <Link href="/#about">About</Link>
            <Link href="/#story">Journey</Link>
            <Link href="/#beyond">Beyond work</Link>
            <Link href="/#memories">Journal</Link>
          </nav>
          <a className="nav-linkedin" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </header>
        <main className="journal-main" id="main">{children}</main>
        <footer className="journal-footer"><span>Lesley Chu · Life &amp; Work</span><Link href="/#main">Back to top</Link></footer>
      </body>
    </html>
  );
}

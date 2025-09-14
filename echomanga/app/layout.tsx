export const metadata = { title: "EchoManga — Assignment UI", description: "Text to Speech mock" };
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container-max mx-auto px-6">
          <header className="flex items-center justify-between py-4">
            <div className="font-extrabold tracking-wide">IIElevenLabs</div>
            <div className="flex gap-3">
              <button className="btn btn-ghost">Log in</button>
              <button className="btn">Sign up</button>
            </div>
          </header>

          <section className="flex flex-col items-center gap-3 my-6">
            <h1 className="text-center text-4xl sm:text-5xl font-bold">
              The most realistic voice AI platform
            </h1>
            <p className="text-center text-[var(--muted)]">
              AI voice models and products for creators and enterprises
            </p>
          </section>

          <nav className="flex flex-wrap justify-center gap-2 my-4">
            <Link className="chip" href="/text-to-speech">Text to Speech</Link>
            <Link className="chip" href="/agents">Agents</Link>
            <Link className="chip" href="/music">Music</Link>
            <Link className="chip" href="/speech-to-text">Speech to Text</Link>
            <Link className="chip" href="/dubbing">Dubbing</Link>
            <Link className="chip" href="/voice-cloning">Voice Cloning</Link>
            <Link className="chip" href="/elevenreader">ElevenReader</Link>
          </nav>

          {children}
        </div>
      </body>
    </html>
  );
}

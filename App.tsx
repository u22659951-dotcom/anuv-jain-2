import { useEffect, useMemo, useState } from "react";

/* ---------------------------------- icons ---------------------------------- */

function IconHome({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M10 21v-6h4v6" />
    </svg>
  );
}

function IconNote({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

function IconEnvelope({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function IconInstagram({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconGuitar({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="m20 4-2.5 2.5" />
      <path d="M21 3l-1 1" />
      <path d="M17.5 6.5 14 10" />
      <path d="M13.5 8.5c-1-.5-2.7-.3-3.9.9-.7.7-.9 1.4-1 2.1-.1.7-.3 1.3-.9 1.9-1.5 1.5-1.7 3.7-.3 5.1s3.6 1.2 5.1-.3c.6-.6 1.2-.8 1.9-.9.7-.1 1.4-.3 2.1-1 1.2-1.2 1.4-2.9.9-3.9z" />
      <circle cx="10.5" cy="13.5" r="1.3" />
    </svg>
  );
}

function IconPlay({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

/* ------------------------------- background -------------------------------- */

function DustMotes() {
  const motes = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 5,
        duration: 14 + Math.random() * 22,
        delay: -Math.random() * 30,
        drift: (Math.random() - 0.5) * 140,
        opacity: 0.2 + Math.random() * 0.45,
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {motes.map((m) => (
        <span
          key={m.id}
          className="dust-mote"
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
            ["--mote-x" as string]: `${m.drift}px`,
            ["--mote-opacity" as string]: m.opacity,
          }}
        />
      ))}
    </div>
  );
}

function GuitarStrings() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex h-full justify-center gap-14 opacity-70 md:gap-24" aria-hidden>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="guitar-string h-full w-px bg-gradient-to-b from-transparent via-[#e8a87c] to-transparent"
          style={{ animationDuration: `${3.2 + i * 0.7}s`, animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </div>
  );
}

function AtticBackground() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden>
      {/* looping breathing image of the boy playing guitar */}
      <div
        className="animate-attic-breathe absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/attic-boy.jpg)" }}
      />
      {/* muted red wash + darkening for readability (~ keeps figure at low opacity) */}
      <div className="absolute inset-0 bg-[#0d0707]/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0707]/85 via-[#3d0a0a]/30 to-[#0d0707]/95" />
      {/* candle glow */}
      <div className="animate-candle-glow absolute left-1/2 top-1/3 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(199,0,57,0.16),rgba(232,168,124,0.08)_45%,transparent_70%)]" />
      <GuitarStrings />
      <DustMotes />
      {/* film grain vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

/* ------------------------------ scroll reveal ------------------------------ */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------------------------------- nav ------------------------------------ */

const NAV = [
  { label: "HOME", href: "#home", icon: IconHome },
  { label: "ABOUT", href: "#about", icon: IconGuitar },
  { label: "MUSIC", href: "#music", icon: IconNote },
  { label: "CONTACT", href: "#contact", icon: IconEnvelope },
];

function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass glass-sheen flex items-center gap-1 rounded-2xl px-2 py-2 sm:gap-2 sm:px-3">
        {NAV.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            className="group flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] font-light tracking-[0.2em] text-attic-cream/70 transition-all duration-300 hover:bg-white/5 hover:text-attic-ember sm:px-4"
          >
            <Icon className="h-4 w-4 text-attic-rose/80 transition-colors group-hover:text-attic-ember" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}

/* ---------------------------------- hero ----------------------------------- */

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      {/* credits — right at the start */}
      <div className="soft-fade mb-8 mt-16 sm:mt-0" style={{ animationDelay: "0.15s" }}>
        <div className="glass glass-sheen flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl px-5 py-2.5 text-[10px] font-light tracking-[0.2em] text-attic-cream/70 sm:text-[11px]">
          <span>
            MADE WITH <span className="animate-heartbeat text-attic-rose">❤</span> BY{" "}
            <a
              href="https://instagram.com/whyalways.utkarshh"
              target="_blank"
              rel="noreferrer"
              className="text-attic-ember transition-colors hover:text-attic-rose"
            >
              @WHYALWAYS.UTKARSHH
            </a>
          </span>
          <span className="hidden text-attic-rose/50 sm:inline">·</span>
          <a
            href="mailto:u1karshbuisness@gmail.com"
            className="text-attic-cream/50 transition-colors hover:text-attic-ember"
          >
            u1karshbuisness@gmail.com
          </a>
          <span className="hidden text-attic-rose/50 sm:inline">·</span>
          <span>
            FAVOURITE: <span className="font-serif italic tracking-normal text-attic-rose">RIHA</span> 🎸
          </span>
        </div>
      </div>

      <p className="soft-fade mb-6 font-hand text-2xl text-attic-ember/80" style={{ animationDelay: "0.3s" }}>
        a tribute to the songs of Anuv Jain…
      </p>

      <h1 className="rise-in font-serif text-5xl font-semibold leading-tight tracking-tight text-attic-cream sm:text-7xl md:text-8xl">
        THE ACOUSTIC
        <span className="mt-1 block bg-gradient-to-r from-attic-rose via-[#e05252] to-attic-ember bg-clip-text italic text-transparent">
          ATTIC
        </span>
      </h1>

      <p
        className="rise-in mt-8 max-w-md font-serif text-lg font-light italic text-attic-cream/60 sm:text-xl"
        style={{ animationDelay: "0.35s" }}
      >
        “Fifteen songs. One voice. A million quiet hearts.”
      </p>

      <div className="rise-in mt-12 flex items-center gap-4" style={{ animationDelay: "0.6s" }}>
        <a
          href="#music"
          className="glass glass-sheen group flex items-center gap-3 rounded-2xl px-8 py-4 text-sm font-light tracking-[0.25em] text-attic-cream"
        >
          <span className="glass-icon flex h-8 w-8 items-center justify-center rounded-full text-attic-ember">
            <IconPlay />
          </span>
          LISTEN
        </a>
      </div>

      {/* scroll hint */}
      <div className="soft-fade absolute bottom-10 flex flex-col items-center gap-3 text-attic-cream/40" style={{ animationDelay: "1.4s" }}>
        <span className="text-[10px] tracking-[0.4em]">SCROLL</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-attic-rose/70 to-transparent" />
      </div>
    </section>
  );
}

/* ---------------------------------- about ---------------------------------- */

function About() {
  return (
    <section id="about" className="relative mx-auto max-w-3xl px-6 py-28 text-center">
      <div className="reveal">
        <span className="glass-icon mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl text-attic-ember">
          <IconGuitar className="h-6 w-6" />
        </span>
        <h2 className="font-serif text-3xl font-medium text-attic-cream sm:text-4xl">
          The man who made silence
          <span className="block italic text-attic-rose"> sound like home.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-sm font-light leading-8 tracking-wide text-attic-cream/60">
          One boy, one guitar, and songs that feel like letters never sent. From "Baarishein" —
          written in college and re-recorded on faith — to "Husn" and "Jo Tum Mere Ho" topping
          every chart in India, Anuv Jain built an entire universe with just fifteen singles.
          No noise, no spectacle. Just a voice, soft strings, and the kind of honesty that
          makes strangers feel understood. This attic is for him.
        </p>
        <p className="mt-8 font-hand text-2xl text-attic-ember/70">— a fan's tribute, sung softly, felt loudly</p>
      </div>
    </section>
  );
}

/* ---------------------------------- music ---------------------------------- */

type Song = {
  title: string;
  year: string;
  note: string;
  favorite?: boolean;
  feat?: string;
  bars: number[];
  /** official Spotify track ID — plays the ORIGINAL song via Spotify's embed player */
  spotifyId?: string;
};

/** Official "This Is Anuv Jain" Spotify playlist (all 15 songs) */
const PLAYLIST_ID = "37i9dQZF1DZ06evO2uvBw6";

const SONGS: Song[] = [
  { title: "Baarishein", year: "2016", note: "where it all began — rain, and a voice", spotifyId: "3WLJ7D5kh44K5eJ1NqZQ6W", bars: [1.2, 0.8, 1.6, 1.0, 1.4] },
  { title: "Ocean", year: "2018", note: "his english-language, ukulele-strummed tide", spotifyId: "4BL4aEbddW0OGv6fFYYFUt", bars: [0.9, 1.3, 0.8, 1.5, 1.1] },
  { title: "Riha", year: "2019", note: "the sound of finally letting go", favorite: true, spotifyId: "5WwCo00BV7FyccUwr4tePX", bars: [0.9, 1.4, 0.7, 1.8, 1.1] },
  { title: "Maula", year: "2020", note: "written at 17, through his sister's eyes", spotifyId: "0Jig03WgcgNEW3MuX6a0jP", bars: [1.4, 1.0, 1.7, 0.8, 1.2] },
  { title: "Alag Aasmaan", year: "2020", note: "a whole different sky, just for two", spotifyId: "74kCarkFBzXYXNkkYJIsG0", bars: [0.8, 1.5, 1.0, 1.3, 0.9] },
  { title: "Mishri", year: "2020", note: "the rare happy one — sweet as its name", spotifyId: "6P1pBAEUoHwRMToeVoTPrg", bars: [1.1, 0.9, 1.4, 1.2, 0.7] },
  { title: "Gul", year: "2021", note: "a flower pressed between two chords", spotifyId: "6ivemTXTn27PwVjtd0oqDs", bars: [1.3, 1.1, 0.8, 1.6, 1.0] },
  { title: "Meri Baaton Mein Tu", year: "2022", note: "you, in everything he says", spotifyId: "1xSKxa1J5NHMQBX4wMZW2g", bars: [0.7, 1.4, 1.1, 0.9, 1.5] },
  { title: "Mazaak", year: "2022", note: "when love turns into a cruel joke", spotifyId: "0uBo93xl23O60oErtKvSAg", bars: [1.5, 0.9, 1.3, 1.1, 0.8] },
  { title: "Antariksh", year: "2023", note: "grief, floating somewhere in space", spotifyId: "3JJtci5fSMdxYCVoHRHX2h", bars: [1.0, 1.6, 0.8, 1.4, 1.2] },
  { title: "Husn", year: "2023", note: "no. 1 across india — the heartbreak anthem", spotifyId: "5BeEbHC0s0tBCnkAps7vNH", bars: [0.8, 1.2, 1.5, 0.9, 1.3] },
  { title: "Jo Tum Mere Ho", year: "2024", note: "100 million streams in two months", spotifyId: "0eCajpR75pDW0r64U6hP2x", bars: [1.2, 1.0, 0.7, 1.5, 1.1] },
  { title: "Afsos", year: "2025", feat: "ft. AP Dhillon", note: "regret, in two voices", spotifyId: "4Qm7r3ImER8S2Ori1gLMAf", bars: [1.4, 0.8, 1.2, 1.0, 1.6] },
  { title: "Arz Kiya Hai", year: "2025", feat: "Coke Studio Bharat", note: "a shayari set to strings", bars: [0.9, 1.5, 1.1, 1.3, 0.8] },
  { title: "Inaam", year: "2025", note: "his newest — love, as a reward", bars: [1.1, 1.3, 0.9, 1.6, 1.0] },
];

function SoundBars({ speeds, active }: { speeds: number[]; active: boolean }) {
  return (
    <div className="flex h-6 items-end gap-[3px]">
      {speeds.map((s, i) => (
        <span
          key={i}
          className={`sound-bar w-[3px] rounded-full bg-gradient-to-t from-attic-rose to-attic-ember ${active ? "" : "opacity-40"}`}
          style={{
            height: `${10 + (i % 3) * 6}px`,
            animationDuration: `${s}s`,
            animationDelay: `${i * 0.12}s`,
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </div>
  );
}

function Music() {
  const [selected, setSelected] = useState<Song>(SONGS[2]); // Riha by default
  const [showPlaylist, setShowPlaylist] = useState(false);

  const selectSong = (song: Song) => {
    setSelected(song);
    setShowPlaylist(!song.spotifyId);
    // bring the player into view so the user sees it load
    document.getElementById("attic-player")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const embedSrc =
    !showPlaylist && selected.spotifyId
      ? `https://open.spotify.com/embed/track/${selected.spotifyId}?utm_source=generator&theme=0`
      : `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}?utm_source=generator&theme=0`;

  return (
    <section id="music" className="relative mx-auto max-w-5xl px-6 py-28">
      <div className="reveal mb-10 text-center">
        <span className="glass-icon mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl text-attic-ember">
          <IconNote className="h-6 w-6" />
        </span>
        <p className="mb-3 text-[10px] font-light tracking-[0.45em] text-attic-ember/70">THE COMPLETE DISCOGRAPHY · 2016 — 2025</p>
        <h2 className="font-serif text-3xl font-medium text-attic-cream sm:text-4xl">
          Every Song by <span className="italic text-attic-rose">Anuv Jain</span>
        </h2>
        <p className="mt-4 text-sm font-light tracking-wide text-attic-cream/50">
          🔊 tap a song below — the official player loads the <span className="italic text-attic-ember">original track</span>, then press play
        </p>
      </div>

      {/* NOW PLAYING — official Spotify player (plays the original songs) */}
      <div id="attic-player" className="reveal mx-auto mb-6 max-w-2xl">
        <div className="glass rounded-3xl p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between px-2">
            <p className="text-[10px] font-light tracking-[0.35em] text-attic-ember/80">
              {showPlaylist || !selected.spotifyId ? "FULL DISCOGRAPHY · THIS IS ANUV JAIN" : `NOW LOADED · ${selected.title.toUpperCase()}`}
            </p>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-attic-rose" />
              <span className="text-[9px] tracking-[0.25em] text-attic-cream/40">ORIGINAL AUDIO</span>
            </span>
          </div>
          <iframe
            key={embedSrc}
            src={embedSrc}
            title={showPlaylist ? "This Is Anuv Jain — full playlist" : `${selected.title} — Anuv Jain on Spotify`}
            width="100%"
            height={showPlaylist ? 352 : 152}
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-2xl"
          />
        </div>
        <div className="mt-3 flex justify-center">
          <button
            onClick={() => setShowPlaylist((v) => !v)}
            className="glass glass-sheen rounded-xl px-5 py-2.5 text-[10px] font-light tracking-[0.3em] text-attic-cream/80 hover:text-attic-ember"
          >
            {showPlaylist ? "← BACK TO SINGLE TRACK" : "▶ PLAY THE FULL PLAYLIST (ALL 15)"}
          </button>
        </div>
      </div>

      <div className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SONGS.map((song) => {
          const active = !showPlaylist && selected.title === song.title;
          return (
            <button
              key={song.title}
              onClick={() => selectSong(song)}
              className={`glass glass-sheen group flex cursor-pointer items-center gap-4 rounded-2xl p-4 text-left ${
                active ? "!border-attic-ember/40" : ""
              }`}
            >
              {/* vinyl */}
              <span
                className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c0d0d] to-[#3d0a0a] shadow-inner transition-transform group-hover:scale-105 ${
                  active ? "animate-spin-slow" : ""
                }`}
                style={{ width: 52, height: 52 }}
              >
                <span className="absolute inset-[6px] rounded-full border border-attic-rose/25" />
                <span className="absolute inset-[11px] rounded-full border border-attic-rose/15" />
                <span className="h-3 w-3 rounded-full bg-gradient-to-br from-attic-rose to-attic-red" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate font-serif text-base text-attic-cream sm:text-lg">{song.title}</span>
                  {song.favorite && (
                    <span className="shrink-0 rounded-full border border-attic-ember/30 bg-attic-ember/10 px-2 py-0.5 text-[8px] tracking-[0.2em] text-attic-ember">
                      FAVOURITE 🎸
                    </span>
                  )}
                </span>
                <span className="mt-0.5 flex items-center gap-2 text-[10px] font-light tracking-[0.15em] text-attic-rose/70">
                  <span>{song.year}</span>
                  {song.feat && <span className="truncate text-attic-ember/70">· {song.feat}</span>}
                </span>
                <span className="mt-1 block truncate text-xs font-light italic text-attic-cream/45">{song.note}</span>
              </span>

              <SoundBars speeds={song.bars} active={active} />
            </button>
          );
        })}
      </div>

      <p className="reveal mt-10 text-center font-hand text-xl text-attic-cream/40">
        (fifteen songs, and every single one feels like a person you once knew)
      </p>
    </section>
  );
}

/* --------------------------------- contact --------------------------------- */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative mx-auto max-w-xl px-6 py-28">
      <div className="reveal text-center">
        <span className="glass-icon mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl text-attic-ember">
          <IconEnvelope className="h-6 w-6" />
        </span>
        <h2 className="font-serif text-3xl font-medium text-attic-cream sm:text-4xl">
          Write me <span className="italic text-attic-rose">a letter</span>
        </h2>
        <p className="mt-4 text-sm font-light tracking-wide text-attic-cream/50">
          tell me which Anuv Jain song found you at the right time.
        </p>
      </div>

      {sent ? (
        <div className="reveal is-visible glass mt-12 rounded-2xl p-10 text-center">
          <p className="font-serif text-xl italic text-attic-ember">Your words reached the attic. ♪</p>
          <p className="mt-3 text-xs font-light text-attic-cream/50">I read everything, slowly, like a good bridge section.</p>
        </div>
      ) : (
        <form
          className="reveal mt-12 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input
            required
            placeholder="Your name"
            className="glass w-full rounded-2xl bg-transparent px-5 py-4 text-sm font-light text-attic-cream placeholder-attic-cream/35 outline-none focus:border-attic-ember/40"
          />
          <input
            required
            type="email"
            placeholder="Your email"
            className="glass w-full rounded-2xl bg-transparent px-5 py-4 text-sm font-light text-attic-cream placeholder-attic-cream/35 outline-none focus:border-attic-ember/40"
          />
          <textarea
            required
            rows={4}
            placeholder="Say something soft…"
            className="glass w-full resize-none rounded-2xl bg-transparent px-5 py-4 text-sm font-light text-attic-cream placeholder-attic-cream/35 outline-none focus:border-attic-ember/40"
          />
          <button
            type="submit"
            className="glass glass-sheen w-full rounded-2xl py-4 text-sm font-light tracking-[0.3em] text-attic-cream hover:text-attic-ember"
          >
            SEND TO THE ATTIC
          </button>
        </form>
      )}
    </section>
  );
}

/* --------------------------------- footer ---------------------------------- */

function Footer() {
  return (
    <footer className="relative border-t border-attic-rose/10 px-6 py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        {/* social glass icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com/whyalways.utkarshh"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="glass-icon flex h-11 w-11 items-center justify-center rounded-xl text-attic-ember"
          >
            <IconInstagram />
          </a>
          <a
            href="mailto:u1karshbuisness@gmail.com"
            aria-label="Email"
            className="glass-icon flex h-11 w-11 items-center justify-center rounded-xl text-attic-ember"
          >
            <IconEnvelope />
          </a>
        </div>

        <div className="space-y-1.5 text-xs font-light tracking-wide text-attic-cream/55">
          <p>
            Designed with <span className="animate-heartbeat text-attic-rose">❤</span> by{" "}
            <a
              href="https://instagram.com/whyalways.utkarshh"
              target="_blank"
              rel="noreferrer"
              className="text-attic-ember/90 underline decoration-attic-rose/40 underline-offset-4 transition-colors hover:text-attic-ember"
            >
              @whyalways.utkarshh
            </a>
          </p>
          <p>
            Contact:{" "}
            <a
              href="mailto:u1karshbuisness@gmail.com"
              className="text-attic-ember/90 underline decoration-attic-rose/40 underline-offset-4 transition-colors hover:text-attic-ember"
            >
              u1karshbuisness@gmail.com
            </a>
          </p>
          {/* RIHA + hidden easter egg on hover */}
          <p className="riha-egg inline-block pt-1">
            <span className="riha-lyric glass rounded-xl px-4 py-2 font-hand text-base text-attic-ember">
              ♪ some songs set you free just by existing… ♪
            </span>
            Favourite Song: <span className="font-serif italic text-attic-rose">RIHA</span> 🎸
          </p>
        </div>

        <p className="max-w-md text-[10px] font-light leading-5 tracking-wide text-attic-cream/30">
          A fan-made tribute. All songs, titles &amp; music belong to Anuv Jain.
          Go stream them — every single one deserves it.
        </p>

        <p className="text-[10px] tracking-[0.35em] text-attic-cream/25">
          THE ACOUSTIC ATTIC · {new Date().getFullYear()} · A TRIBUTE TO ANUV JAIN
        </p>
      </div>
    </footer>
  );
}

/* ----------------------------------- app ----------------------------------- */

export default function App() {
  useReveal();
  return (
    <div className="relative min-h-screen font-sans text-attic-cream">
      <AtticBackground />
      <Nav />
      <main>
        <Hero />
        <About />
        <Music />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

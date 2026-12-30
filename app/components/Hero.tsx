"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { Space_Grotesk } from "next/font/google";

// ---------- Fonts ----------
const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Palette ----------
// midnight black: #0b0c10  |  off-white: #f1ede4  |  vivid red: #ff4040

// ---------- Content (edit these) ----------
const NAME = "Gutz";
const WORDS = ["websites", "web apps", "software"]; // typed after "I build"

// "desktop" = normal website screenshot (used in BOTH columns for now).
// Later, add real phone screenshots by adding a line like
//   mobile: "/projects/haven-mobile.png",
// to an item below. If that file is missing, the desktop one is used instead.
type Shot = { label: string; desktop: string; mobile?: string };

const SHOTS: Shot[] = [
  { label: "Haven", desktop: "/projects/haven.png", mobile: "/projects/haven-m.png" },
  { label: "Per Fumus", desktop: "/projects/perfumus.png", mobile: "/projects/perfumus-m.png" },
  { label: "GoTravel", desktop: "/projects/gotravel.png", mobile: "/projects/gotravel-m.png" },
];

// Floating chips. Positions are % of the Gutz "stage", so they always hug him.
const CHIPS: {
  text: string;
  style: CSSProperties;
  rot: string;
  delay: string;
  solid?: boolean;
}[] = [
  { text: "Next.js", style: { left: "-2%", top: "20%" }, rot: "-6deg", delay: "0s" },
  { text: "React", style: { right: "-3%", top: "30%" }, rot: "5deg", delay: "0.8s" },
  { text: "Webflow", style: { left: "-6%", bottom: "30%" }, rot: "-4deg", delay: "1.4s" },
  {
    text: "Open for work",
    style: { right: "-4%", bottom: "16%" },
    rot: "6deg",
    delay: "0.4s",
    solid: true,
  },
];

const TICKER = ["WEB DEV", "SOFTWARE DEV", "FULL STACK", "INTERACTIVE", "UI / UX"];

// Section ids used by the nav (must match the ids in your section components)
const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

// Slant of the desktop column. Negative = leans like "\"
const SLANT_DEG = -12;

const css = `
@keyframes hero-vert {
  from { transform: translateY(0); }
  to { transform: translateY(-50%); }
}
@keyframes hero-float {
  0%, 100% { transform: translateY(0) rotate(var(--r)); }
  50% { transform: translateY(-6px) rotate(var(--r)); }
}
@keyframes hero-tick {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.hero-vt { animation: hero-vert 30s linear infinite; }
.hero-chip { animation: hero-float 4s ease-in-out infinite; }
.hero-tk { display: flex; width: max-content; animation: hero-tick 30s linear infinite; }

/* Everything on the right scales with the size of its container (cq units).
   Plain fallbacks first, then the precise layout for browsers that support cq units. */
.hero-r { container-type: size; }
.hero-stage { width: min(100%, 80vh); aspect-ratio: 0.85; }
.hero-deskwrap { left: 1%; }
.hero-desk { width: 260px; }
.hero-phone { width: 110px; }
@supports (width: 1cqw) {
  .hero-r {
    --P: clamp(84px, 12cqw, 170px);   /* phone column width */
    --S: min(88cqw, 80cqh);           /* Gutz stage width */
    --D: clamp(150px, 24cqw, 340px);  /* slanted desktop column width */
    /* centre of the stage: pushed right so the slanted column has its own space */
    --C: max(calc(var(--S) / 2), calc(100cqw - var(--P) - 2cqw - 10px - var(--S) / 2));
    --AL: calc(var(--C) - 0.42 * var(--S));                           /* left edge of the arch */
    --TR: calc(48px + 3.4 * clamp(64px, 11vw, 128px) - 100cqw);       /* right edge of the text */
  }
  .hero-stage { width: var(--S); left: var(--C); }
  /* sits in the gap between the text and the arch, and may cross the page centre */
  .hero-deskwrap {
    left: max(calc(var(--TR) + 16px), calc(var(--AL) - 1.25 * var(--D) - 12px));
  }
  .hero-desk { width: var(--D); }
  .hero-phone { width: var(--P); }
}
/* stacked layout on phones: tuck it behind the arch */
@media (max-width: 767px) {
  .hero-r { --D: 46cqw; --P: 27cqw; }   /* wider columns so they fill the background */
  .hero-deskwrap { left: 5cqw; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-vt, .hero-chip, .hero-tk { animation: none; }
}
`;

const fade =
  "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)";
// softer, shorter fade for the slanted column (it is not clipped any more)
const fadeDesk =
  "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)";

// ---------- Smooth scroll helpers ----------
function goTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return; // section not on the page yet: let the browser handle the link
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goTop(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Typing hook ----------
function useTypewriter(words: string[]) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let c = words[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      const word = words[w];
      if (deleting) {
        c--;
        setText(word.slice(0, c));
        if (c <= 0) {
          deleting = false;
          w = (w + 1) % words.length;
          t = setTimeout(tick, 250);
          return;
        }
        t = setTimeout(tick, 55);
      } else {
        c++;
        setText(word.slice(0, c));
        if (c >= word.length) {
          deleting = true;
          t = setTimeout(tick, 1400);
          return;
        }
        t = setTimeout(tick, 90);
      }
    };

    // If the intro loader is playing, wait for it to finish before typing starts.
    const begin = () => {
      t = setTimeout(tick, 1400);
    };
    if (document.documentElement.dataset.loader === "active") {
      window.addEventListener("loader-done", begin, { once: true });
    } else {
      begin();
    }

    return () => {
      clearTimeout(t);
      window.removeEventListener("loader-done", begin);
    };
  }, [words]);

  return text;
}

// ---------- Main ----------
export default function Hero() {
  const word = useTypewriter(WORDS);

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#0b0c10] pt-[68px] text-[#f1ede4]">
      <style>{css}</style>

      {/* dot grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(241,237,228,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Nav />

      <div className="relative grid flex-1 md:grid-cols-2">
        {/* left: name first */}
        {/* if you bring back the mobile character, change justify-center to justify-start */}
        <div className="relative z-10 flex flex-col justify-center px-6 pb-10 pt-8 max-md:[text-shadow:0_2px_18px_rgba(11,12,16,0.95)] md:py-0 md:pl-10 md:pr-0">
          <span className="mb-5 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] tracking-[0.18em] text-[#f1ede4]/70">
            HELLO, I&apos;M
          </span>
          <h1
            className={`${display.className} text-[clamp(4rem,11vw,8rem)] font-bold leading-[0.95] tracking-tight max-md:text-[clamp(4.5rem,24vw,6.5rem)]`}
          >
            {NAME}
            <span className="text-[#ff4040]">.</span>
          </h1>
          <p className="mt-4 text-base text-[#f1ede4]/75 md:text-lg">
            I build <span className="font-medium text-[#ff4040]">{word}</span>{" "}
            <br className="md:hidden" />
            that feel good to use.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#work"
              onClick={(e) => goTo(e, "work")}
              className="rounded-full bg-[#ff4040] px-5 py-3 text-xs font-medium text-white transition hover:brightness-110"
            >
              See my work
            </a>
            <a
              href="#about"
              onClick={(e) => goTo(e, "about")}
              className="rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-[#f1ede4] transition hover:border-[#ff4040] hover:text-[#ff4040]"
            >
              About me
            </a>
          </div>
        </div>

        {/* right: columns behind, arch + Gutz + chips in front */}
        <div className="hero-r absolute inset-0 z-0 md:relative md:inset-auto md:z-auto md:min-h-[430px]">
          <DesktopColumn />
          <PhoneColumn />
          {/* phones only: darkens the carousels so the text stays readable */}
          <div className="pointer-events-none absolute inset-0 z-[5] bg-[#0b0c10]/55 md:hidden" />
          {/* mobile character: remove this comment wrapper to bring it back */}
          {/* <MobileGutz /> */}

          <div className="hero-stage absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 md:block">
            <div className="absolute bottom-0 left-1/2 h-[74%] w-[84%] -translate-x-1/2 rounded-t-full bg-[#ff4040]" />
            <Gutz />

            {CHIPS.map((c) => (
              <span
                key={c.text}
                className={`hero-chip absolute z-30 whitespace-nowrap rounded-full border px-[1.1em] py-[0.55em] ${
                  c.solid
                    ? "border-[#f1ede4] bg-[#f1ede4] font-medium text-[#0b0c10]"
                    : "border-white/15 bg-[#12141a] text-[#f1ede4]"
                }`}
                style={
                  {
                    ...c.style,
                    fontSize: "clamp(11px, 1.05vw, 15px)",
                    "--r": c.rot,
                    animationDelay: c.delay,
                  } as CSSProperties
                }
              >
                {c.text}
              </span>
            ))}
            {/* sparkle next to Gutz: remove this comment wrapper to bring it back
            <span
              aria-hidden="true"
              className="absolute right-[16%] top-[6%] z-30 text-xl text-[#ff4040]"
            >
              &#10022;
            </span>
            */}
          </div>
        </div>
      </div>

      {/* off-white ticker band */}
      <div className="relative z-10 overflow-hidden bg-[#f1ede4] py-4 text-[#0b0c10]">
        <div className="hero-tk">
          <TickerHalf />
          <TickerHalf />
        </div>
      </div>
    </section>
  );
}

// ---------- Nav (fixed, highlights the section you're in) ----------
function Nav() {
  const [active, setActive] = useState(""); // nothing selected at the top
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const line = window.innerHeight * 0.4; // "reading line" on the screen
      let current = "";
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      // at the very bottom of the page, keep the last section selected
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && document.getElementById("contact")) current = "contact";

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center px-5 py-3 transition-colors duration-300 md:px-10 ${
        scrolled
          ? "border-b border-white/5 bg-[#0b0c10]/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <a
        href="#"
        onClick={goTop}
        className={`${display.className} justify-self-start text-xl font-bold`}
      >
        G<span className="text-[#ff4040]">.</span>
      </a>

      <nav className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-[11px] md:text-xs">
        {NAV.map((item) => {
          const on = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => goTo(e, item.id)}
              aria-current={on ? "true" : undefined}
              className={`rounded-full px-3 py-1.5 transition-colors duration-200 md:px-4 md:py-2 ${
                on
                  ? "bg-[#ff4040]/15 font-medium text-[#ff6b6b]"
                  : "text-[#f1ede4]/70 hover:text-[#ff4040]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <a
        href="mailto:sherwin.guteza19@gmail.com"
        className="col-start-3 hidden justify-self-end text-xs text-[#f1ede4]/70 hover:text-[#f1ede4] sm:block"
      >
        sherwin.guteza19@gmail.com
      </a>
    </header>
  );
}

// Detects images that already failed before React took over the page
// (this is what caused the broken-image icons), then runs onFail.
function useImageFallback(onFail: () => void, dep: unknown) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) onFail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);
  return ref;
}

// ---------- Slanted column: desktop screenshots (16:10) ----------
function DesktopColumn() {
  const base = Array.from({ length: 6 }, (_, i) => SHOTS[i % SHOTS.length]);

  return (
    <div
      aria-hidden="true"
      className="hero-deskwrap pointer-events-none absolute -bottom-[12%] -top-[12%] z-0 opacity-80"
      style={{ transform: `rotate(${SLANT_DEG}deg)` }}
    >
      <div
        className="hero-desk h-full overflow-hidden"
        style={{ maskImage: fadeDesk, WebkitMaskImage: fadeDesk }}
      >
        <div className="hero-vt flex flex-col" style={{ animationDuration: "42s" }}>
          {[...base, ...base].map((shot, i) => (
            <DeskShot key={`${shot.label}-${i}`} shot={shot} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DeskShot({ shot }: { shot: Shot }) {
  const [hidden, setHidden] = useState(false);
  const ref = useImageFallback(() => setHidden(true), hidden);

  return (
    <div className="relative mb-4 aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#14161d]">
      <span className="absolute inset-0 flex items-center justify-center text-[10px] text-[#f1ede4]/30">
        {shot.label}
      </span>
      {!hidden && (
        <img
          ref={ref}
          src={shot.desktop}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={() => setHidden(true)}
        />
      )}
    </div>
  );
}

// ---------- Straight column: phone-shaped cards ----------
function PhoneColumn() {
  const base = Array.from({ length: 6 }, (_, i) => SHOTS[(i + 1) % SHOTS.length]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-[2%] top-0 z-0 opacity-70"
    >
      <div
        className="hero-phone h-full overflow-hidden"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        <div
          className="hero-vt flex flex-col"
          style={{ animationDuration: "50s", animationDirection: "reverse" }}
        >
          {[...base, ...base].map((shot, i) => (
            <PhoneShot key={`${shot.label}-${i}`} shot={shot} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneShot({ shot }: { shot: Shot }) {
  // uses the desktop screenshot unless a mobile one is set (and exists)
  const [src, setSrc] = useState(shot.mobile ?? shot.desktop);
  const [hidden, setHidden] = useState(false);

  const fail = () => {
    if (src !== shot.desktop) setSrc(shot.desktop);
    else setHidden(true);
  };
  const ref = useImageFallback(fail, src);

  return (
    <div className="relative mb-4 aspect-[9/19] w-full shrink-0 overflow-hidden rounded-[1.5rem] border-[3px] border-[#262830] bg-[#0b0c10]">
      <span className="absolute inset-0 flex items-center justify-center text-[10px] text-[#f1ede4]/30">
        {shot.label}
      </span>
      {!hidden && (
        <img
          ref={ref}
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={fail}
        />
      )}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1.5 z-10 h-1 w-1/4 -translate-x-1/2 rounded-full bg-black/70"
      />
    </div>
  );
}

// ---------- Gutz on phones: alone (no arch), centred under the text ----------
// Turned off for now. To bring it back, delete the opening and closing comment
// marks around the function and uncomment <MobileGutz /> in Hero above.
/*
function MobileGutz() {
  const [failed, setFailed] = useState(false);
  const ref = useImageFallback(() => setFailed(true), failed);

  if (failed) return null;

  return (
    <img
      ref={ref}
      src="/gutz.png"
      alt="Gutz, my personal mascot"
      onError={() => setFailed(true)}
      className="absolute bottom-0 left-1/2 z-[8] h-[50%] max-h-[440px] w-auto max-w-none -translate-x-1/2 object-contain object-bottom md:hidden"
    />
  );
}
*/

// ---------- Gutz ----------
function Gutz() {
  const [failed, setFailed] = useState(false);
  const ref = useImageFallback(() => setFailed(true), failed);

  if (failed) {
    return (
      <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 pb-12 text-center text-[11px] leading-relaxed text-[#0b0c10]/70">
        Put gutz.png
        <br />
        inside /public
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src="/gutz.png"
      alt="Gutz, my personal mascot"
      onError={() => setFailed(true)}
      // sits slightly low so his bottom edge tucks behind the white ticker
      className="absolute bottom-[-6%] left-1/2 z-20 h-[90%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
      // white sticker outline (change 3px to make it thicker or thinner)
      style={{
        filter:
          "drop-shadow(3px 0 0 #f1ede4) drop-shadow(-3px 0 0 #f1ede4) drop-shadow(0 3px 0 #f1ede4) drop-shadow(0 -3px 0 #f1ede4)",
      }}
    />
  );
}

function TickerHalf() {
  const items = [...TICKER, ...TICKER, ...TICKER];

  return (
    <>
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className={`${display.className} mr-8 flex items-center gap-8 whitespace-nowrap text-sm font-bold tracking-wide`}
        >
          {item}
          <span className="text-[#ff4040]">&#10022;</span>
        </span>
      ))}
    </>
  );
}

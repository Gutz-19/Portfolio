"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Content (edit these) ----------
const HANDLE = "Gutz";
const PHOTO = "/projects/me.jpg"; // shown when the card flips
const FLIP_BACK_MS = 3000; // how long the photo stays after a tap
const BIO =
  "I'm a web and software developer who enjoys turning ideas into functional, user-friendly digital experiences. I love exploring new technologies, solving problems, and building useful things.";
const ROLE = { title: "Full Stack Dev", sub: "Web + software" };
const CURRENTLY = {
  title: "Building digital experiences",
  sub: "Exploring new technologies\nImproving my craft", // \n = new line
};
const LOADOUT = ["Next.js", "React", "TypeScript", "Tailwind", "Webflow", "Git"];
const LINKS = [
  { label: "GitHub", href: "https://github.com/Gutz-19" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sherwin-guteza/" },
  { label: "Email", href: "mailto:sherwin.guteza19@gmail.com" },
];

// ---------- Section ----------
export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#0b0c10] px-6 py-24 text-[#f1ede4] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-[11px] tracking-[0.18em] text-[#ff4040]">ABOUT</p>
        <h2
          className={`${display.className} mb-10 text-[clamp(2.2rem,6vw,4.5rem)] font-bold leading-none tracking-tight md:mb-14`}
        >
          Player profile
        </h2>

        <div className="grid gap-8 md:grid-cols-[230px_1fr] md:gap-12">
          <ProfileCard />

          <div>
            <p className="mb-6 text-sm leading-relaxed text-[#f1ede4]/65 md:text-base">
              {BIO}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoBox label="CLASS" title={ROLE.title} sub={ROLE.sub} />
              <InfoBox
                label="CURRENTLY"
                title={CURRENTLY.title}
                sub={CURRENTLY.sub}
              />

              <div className="rounded-2xl border border-white/10 bg-[#12141a] p-4 transition-colors hover:border-[#ff4040] sm:col-span-2">
                <p className="mb-3 text-[10px] tracking-[0.16em] text-[#f1ede4]/40">
                  LOADOUT
                </p>
                <div className="flex flex-wrap gap-2">
                  {LOADOUT.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#f1ede4]/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#12141a] p-4 transition-colors hover:border-[#ff4040] sm:col-span-2">
                <p className="mb-3 text-[10px] tracking-[0.16em] text-[#f1ede4]/40">
                  FIND ME
                </p>
                <div className="flex flex-wrap gap-2">
                  {LINKS.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-[#f1ede4] transition hover:border-[#ff4040] hover:bg-[#ff4040] hover:text-white"
                    >
                      {l.label} &#8599;
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Pieces ----------
function ProfileCard() {
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const flipped = hovered || tapped;

  useEffect(() => () => clearTimeout(timer.current), []);

  const showPhotoBriefly = () => {
    clearTimeout(timer.current);
    setTapped(true);
    timer.current = setTimeout(() => setTapped(false), FLIP_BACK_MS);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#12141a] p-3.5">
      <button
        type="button"
        aria-label="Show my photo"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
        onClick={(e) => {
          // touch screens and keyboard: flip, then flip back by itself
          if (e.detail === 0 || window.matchMedia("(hover: none)").matches) {
            showPhotoBriefly();
          }
        }}
        className="block h-[260px] w-full cursor-pointer select-none [perspective:1000px] md:h-[290px]"
      >
        <span
          className={`relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* front: character */}
          <span className="absolute inset-0 flex items-end justify-center overflow-hidden rounded-2xl bg-[#0f1014] [-webkit-backface-visibility:hidden] [backface-visibility:hidden]">
            <span className="absolute inset-x-6 bottom-0 h-[70%] rounded-full bg-[#ff4040]" />
            {!failed ? (
              <img
                src="/gutz.png"
                alt="Gutz, my personal mascot"
                className="absolute inset-0 h-full w-full object-contain object-bottom"
                onError={() => setFailed(true)}
              />
            ) : (
              <span className="relative z-10 pb-8 text-center text-[11px] leading-relaxed text-[#0b0c10]/70">
                Put gutz.png
                <br />
                inside /public
              </span>
            )}
          </span>

          {/* back: photo */}
          <span className="absolute inset-0 overflow-hidden rounded-2xl bg-[#0f1014] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <img src={PHOTO} alt="Photo of me" className="h-full w-full object-cover" />
          </span>
        </span>
      </button>
      <div className="px-1 pb-0.5 pt-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] tracking-[0.16em] text-[#ff4040]">PLAYER 01</p>
          <span className="flex items-center gap-1.5 text-[10px] text-[#f1ede4]/50">
            <span className="h-[7px] w-[7px] rounded-full bg-[#22c55e]" />
            Online
          </span>
        </div>
        <p className={`${display.className} mt-0.5 text-lg font-bold`}>
          {HANDLE}
        </p>
      </div>
    </div>
  );
}

function InfoBox({
  label,
  title,
  sub,
}: {
  label: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12141a] p-4 transition-colors hover:border-[#ff4040]">
      <p className="mb-2 text-[10px] tracking-[0.16em] text-[#f1ede4]/40">
        {label}
      </p>
      <p className={`${display.className} text-base font-bold leading-snug`}>
        {title}
      </p>
      <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#f1ede4]/50">
        {sub}
      </p>
    </div>
  );
}
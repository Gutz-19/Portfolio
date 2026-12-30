"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Content (edit these) ----------
// A project with an `href` is "unlocked". One without it shows as locked / coming soon.
type Project = {
  name: string;
  host: string; // shown in the fake browser bar
  desc: string;
  tags: string[];
  href?: string;
  img?: string; // desktop screenshot in /public
  mobile?: string; // phone screenshot in /public
};

const PROJECTS: Project[] = [
  {
    name: "Haven Studio",
    host: "haven-b9dcdb.webflow.io",
    desc: "Photography studio site with a gallery, packages and a booking flow.",
    tags: ["Webflow", "UI design"],
    href: "https://haven-b9dcdb.webflow.io",
    img: "/projects/haven.png",
    mobile: "/projects/haven-m.png",
  },
  {
    name: "Per Fumus",
    host: "perfumus.webflow.io",
    desc: "Merch e-commerce store with categories, product pages, cart and checkout.",
    tags: ["Webflow", "E-commerce"],
    href: "https://perfumus-7a0571-817a2fdc189c725c4615a2d.webflow.io",
    img: "/projects/perfumus.png",
    mobile: "/projects/perfumus-m.png",
  },
  {
    name: "GoTravel",
    host: "gotravel-01.webflow.io",
    desc: "Adventure travel site with package cards, booking and video content.",
    tags: ["Webflow", "Booking"],
    href: "https://gotravel-01.webflow.io/",
    img: "/projects/gotravel.png",
    mobile: "/projects/gotravel-m.png",
  },
  {
    name: "???",
    host: "coming-soon",
    desc: "Something new is in the works.",
    tags: ["Next.js", "In development"],
  },
];

// ---------- Section ----------
export default function WorkSection() {
  const [active, setActive] = useState(0);
  const current = PROJECTS[active];
  const locked = !current.href;

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#0b0c10] px-6 py-24 text-[#f1ede4] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* header */}
        <div className="mb-10 flex items-end justify-between md:mb-14">
          <div>
            <p className="mb-3 text-[11px] tracking-[0.18em] text-[#ff4040]">
              WORK
            </p>
            <h2
              className={`${display.className} text-[clamp(2.2rem,6vw,4.5rem)] font-bold leading-none tracking-tight`}
            >
              Select a project
            </h2>
            {/* level count: mobile only, under the heading */}
            <p className="mt-3 text-xs text-[#f1ede4]/50 md:hidden">
              {String(PROJECTS.length).padStart(2, "0")} levels
            </p>
          </div>
          <span className="hidden text-xs text-[#f1ede4]/50 md:inline">
            {String(PROJECTS.length).padStart(2, "0")} levels
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-3 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:gap-x-6 md:grid-cols-[230px_1fr] md:gap-x-10">
          {/* level list: right of the preview on mobile, left of it on desktop */}
          <div
            role="tablist"
            aria-label="Projects"
            className="col-start-2 row-start-1 flex min-w-0 flex-col self-start md:col-start-1 md:row-span-2"
          >
            {PROJECTS.map((p, i) => {
              const on = i === active;
              const isLocked = !p.href;
              return (
                <button
                  key={p.name + i}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`relative border-l-2 py-3 pl-3 text-left transition-all md:py-4 md:pl-5 ${
                    on ? "border-[#ff4040]" : "border-white/10"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[9px] top-1/2 -translate-y-1/2 bg-[#0b0c10] text-xs text-[#ff4040] transition-opacity ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    &#9654;
                  </span>
                  <span
                    className={`mb-1 block text-[9px] tracking-[0.12em] md:text-[10px] md:tracking-[0.16em] ${
                      on ? "text-[#ff4040]" : "text-[#f1ede4]/40"
                    }`}
                  >
                    LEVEL {String(i + 1).padStart(2, "0")}
                    {isLocked ? " \u00B7 LOCKED" : ""}
                  </span>
                  <span
                    className={`${display.className} block whitespace-nowrap text-sm font-bold transition-transform sm:text-xl ${
                      on ? "text-[#f1ede4] md:translate-x-1" : isLocked ? "text-[#f1ede4]/30" : "text-[#f1ede4]/55"
                    }`}
                  >
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* preview */}
          <div className="col-start-1 row-span-2 row-start-1 min-w-0 md:col-start-2 md:row-span-1">
            <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#12141a] md:h-auto">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="ml-3 min-w-0 truncate rounded-full bg-[#0b0c10] px-3 py-1 text-[10px] text-[#f1ede4]/45">
                  {current.host}
                </span>
              </div>

              <div className="relative min-h-[380px] flex-1 md:aspect-[2/1] md:min-h-0 md:flex-none">
                {PROJECTS.map((p, i) => (
                  <div
                    key={p.name + i}
                    aria-hidden={i !== active}
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      i === active ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    {p.href ? (
                      <>
                        <span className="absolute inset-0 flex items-center justify-center text-xs text-[#f1ede4]/25">
                          {p.name}
                        </span>
                        {p.img && (
                          <picture>
                            {p.mobile && (
                              <source media="(max-width: 767px)" srcSet={p.mobile} />
                            )}
                            <img
                              src={p.img}
                              alt={`${p.name} website preview`}
                              className="absolute inset-0 h-full w-full object-cover object-top"
                              onError={(e) => {
                                // missing mobile file: fall back to the desktop one
                                const source =
                                  e.currentTarget.parentElement?.querySelector("source");
                                if (source) source.remove();
                                else e.currentTarget.style.display = "none";
                              }}
                            />
                          </picture>
                        )}
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#f1ede4]/30">
                        <span
                          className={`${display.className} text-2xl font-bold tracking-wide`}
                        >
                          LOCKED
                        </span>
                        <span className="px-6 text-center text-xs">
                          Coming soon
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* details: beside the preview on mobile, below it on desktop */}
          <div className="col-start-2 row-start-2 mt-6 min-w-0 self-start md:mt-0">
              <div className="flex flex-col items-start gap-3 md:mt-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                  {current.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#f1ede4]/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {locked ? (
                  <span className="rounded-full border border-dashed border-white/20 px-5 py-2.5 text-xs text-[#f1ede4]/40">
                    Coming soon
                  </span>
                ) : (
                  <a
                    href={current.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#ff4040] px-5 py-2.5 text-xs font-medium text-white transition hover:brightness-110"
                  >
                    Visit site &#8599;
                  </a>
                )}
              </div>

              <p className="mt-3 max-w-md text-xs leading-relaxed text-[#f1ede4]/50">
                {current.desc}
              </p>
            </div>
        </div>
      </div>
    </section>
  );
}
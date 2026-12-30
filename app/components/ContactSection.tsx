"use client";

import { useState } from "react";
import { Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Content (edit these) ----------
const EMAIL = "sherwin.guteza19@gmail.com";
const BLURB =
  "Have an idea or project in mind? Let's build something meaningful together.\nFeel free to reach out. Let's make it happen!";

// id="contact" is what the "Contact" link in the nav scrolls to.
export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available, the mailto button still works
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0c10] px-6 py-28 text-center text-[#f1ede4] md:px-10 md:py-40"
    >
      {/* dot grid texture, same as the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(241,237,228,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-4xl">
        <p className="mb-5 text-[11px] tracking-[0.18em] text-[#ff4040]">
          CONTACT
        </p>

        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] text-[#f1ede4]/70">
          <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[#22c55e]" />
          Open for work
        </span>

        <h2
          className={`${display.className} text-[clamp(2.8rem,10vw,7.5rem)] font-bold leading-[0.95] tracking-tight`}
        >
          Let&apos;s work
          <br />
          <span className="text-[#ff4040]">together.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl whitespace-pre-line text-sm leading-relaxed text-[#f1ede4]/60 md:text-base">
          {BLURB}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-[#ff4040] px-7 py-4 text-sm font-medium text-white transition hover:brightness-110"
          >
            {EMAIL} &#8599;
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="rounded-full border border-white/20 px-6 py-4 text-sm font-medium text-[#f1ede4] transition hover:border-[#ff4040] hover:text-[#ff4040]"
          >
            {copied ? "Copied \u2713" : "Copy email"}
          </button>
        </div>
      </div>
    </section>
  );
}
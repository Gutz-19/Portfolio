import { Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Content (edit these) ----------
const NAME = "Sherwin Guteza";
const TAGLINE = "Web and software developer passionate about building useful, engaging, and well-crafted digital experiences.";
const EMAIL = "sherwin.guteza19@gmail.com";

const PAGES = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const FIND_ME = [
  { label: "GitHub \u2197", href: "https://github.com/Gutz-19" },
  { label: "LinkedIn \u2197", href: "https://www.linkedin.com/in/sherwin-guteza/" },
  { label: EMAIL, href: `mailto:${EMAIL}` },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0c10] px-6 text-[#f1ede4] md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className={`${display.className} mb-2 text-2xl font-bold`}>
              G<span className="text-[#ff4040]">.</span>
            </p>
            <p className="max-w-[240px] text-xs leading-relaxed text-[#f1ede4]/50">
              {TAGLINE}
            </p>
          </div>

          <div>
            <p className="mb-3 text-[10px] tracking-[0.16em] text-[#f1ede4]/40">
              PAGES
            </p>
            <ul className="flex flex-col gap-2.5">
              {PAGES.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="inline-block text-sm text-[#f1ede4]/70 transition hover:translate-x-1 hover:text-[#ff4040]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[10px] tracking-[0.16em] text-[#f1ede4]/40">
              FIND ME
            </p>
            <ul className="flex flex-col gap-2.5">
              {FIND_ME.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-[#f1ede4]/70 transition hover:translate-x-1 hover:text-[#ff4040]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 py-5 text-[11px] text-[#f1ede4]/40">
          <span>
            &copy; {new Date().getFullYear()} {NAME} &middot; Built with Next.js
          </span>
          <a
            href="#"
            className="rounded-full bg-[#ff4040] px-4 py-2 text-[11px] font-medium text-white transition hover:brightness-110"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
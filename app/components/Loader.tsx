"use client";
/* eslint-disable @next/next/no-img-element */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { AnimationEvent } from "react";
import { Space_Grotesk } from "next/font/google";

// ---------- Fonts ----------
const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });

// ---------- Settings (edit these) ----------
const KEY = "gutz-intro-seen"; // remembered for the current browser tab/session
const SEGMENTS = 24; // blocks in the loading bar
const BAR_DELAY = 100; // ms before the bar starts filling
const BAR_DURATION = 1300; // ms the bar takes to reach 100%
const HERO_SIGNAL_MS = 3450; // when the hero may start its typing (doors start opening)
const SAFETY_MS = 6500; // the loader always closes by this time, whatever happens

// The bar does not fill evenly, it stalls a little so it feels like real loading.
// [time 0..1, progress 0..1]
const PROGRESS: [number, number][] = [
  [0, 0],
  [0.22, 0.26],
  [0.45, 0.5],
  [0.58, 0.56],
  [0.78, 0.9],
  [1, 1],
];

function progressAt(t: number) {
  for (let i = 1; i < PROGRESS.length; i++) {
    if (t <= PROGRESS[i][0]) {
      const [t0, p0] = PROGRESS[i - 1];
      const [t1, p1] = PROGRESS[i];
      let u = (t - t0) / (t1 - t0);
      u = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; // ease in-out
      return p0 + (p1 - p0) * u;
    }
  }
  return 1;
}

// Plays once per visit. Add ?intro to the address to force it (handy for testing).
function shouldPlay() {
  try {
    if (new URLSearchParams(window.location.search).has("intro")) return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem(KEY) !== "1";
  } catch {
    return true;
  }
}

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const css = `
.ldr {
  position: fixed; inset: 0; z-index: 100;
  --aw: clamp(200px, 40vmin, 520px);          /* arch width */
  --ah: min(72vh, calc(var(--aw) * 1.6));     /* arch height */
}
.ldr-main { position: absolute; inset: 0; z-index: 3; overflow: hidden; background: #0b0c10; }
.ldr-dots {
  position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(rgba(241,237,228,0.07) 1px, transparent 1px);
  background-size: 28px 28px;
}

/* boot lines + loading bar */
.ldr-lines {
  position: absolute; left: clamp(24px, 9vw, 200px); right: 24px; top: 50%;
  transform: translateY(-50%);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(12px, 1.5vw, 19px); line-height: 2.1;
  color: rgba(241,237,228,0.7);
}
.ldr-lines .l { opacity: 0; transform: translateX(-12px); }
.ldr-lines .l em { font-style: normal; color: #ff4040; }
.ldr-lines .l b { color: #f1ede4; font-weight: 500; }
.ldr-bx { margin-top: 1.4em; width: min(100%, 560px); opacity: 0; }
.ldr-bl { font-size: 0.62em; letter-spacing: 0.3em; color: rgba(241,237,228,0.45); margin-bottom: 0.9em; line-height: 1; }
.ldr-row { display: flex; align-items: center; gap: 0.9em; line-height: 1; }
.ldr-segs { flex: 1; display: flex; gap: 0.3em; }
.ldr-segs i { flex: 1; height: 1.5em; border-radius: 0.25em; background: rgba(255,255,255,0.1); transition: background 0.12s; }
.ldr-segs i.on { background: #ff4040; }
.ldr-pc { min-width: 3.2em; text-align: right; color: #f1ede4; }

/* G. logo */
.ldr-logo {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-size: clamp(110px, 26vmin, 300px); font-weight: 700; letter-spacing: -0.03em;
  color: #f1ede4; opacity: 0;
}
.ldr-logo i { font-style: normal; color: #ff4040; }

/* red arch door with Gutz */
.ldr-arch {
  position: absolute; left: 50%; bottom: 0; width: var(--aw); height: 0;
  transform: translateX(-50%); transform-origin: 50% 100%;
  border-radius: 999px 999px 0 0; background: #ff4040;
}
.ldr-g {
  position: absolute; left: 50%; bottom: 0; width: 112%; height: auto; max-width: none;
  transform: translateX(-50%);
}

/* doors that open at the end */
.ldr-doors { position: absolute; inset: 0; z-index: 4; opacity: 0; pointer-events: none; }
.ldr-dl, .ldr-dr { position: absolute; top: 0; bottom: 0; width: 50%; background: #ff4040; }
.ldr-dl { left: 0; border-right: 1px solid rgba(0,0,0,0.25); }
.ldr-dr { right: 0; border-left: 1px solid rgba(0,0,0,0.25); }

/* timeline (seconds) */
.ldr-play .l { animation: ldrLine 0.3s ease forwards; }
.ldr-play .l:nth-child(1) { animation-delay: 0.1s; }
.ldr-play .l:nth-child(2) { animation-delay: 0.45s; }
.ldr-play .l:nth-child(3) { animation-delay: 0.8s; }
.ldr-play .l:nth-child(4) { animation-delay: 1.25s; }
.ldr-play .ldr-bx { animation: ldrOn 0.3s ease 0.1s forwards; }
.ldr-play .ldr-lines { animation: ldrOut 0.2s ease 1.6s forwards; }
.ldr-play .ldr-logo {
  animation: ldrPop 0.35s cubic-bezier(0.3, 1.5, 0.5, 1) 1.7s forwards,
             ldrGOut 0.2s ease 2.15s forwards;
}
.ldr-play .ldr-arch {
  animation: ldrGrow 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) 2.1s forwards,
             ldrFill 0.6s cubic-bezier(0.6, 0, 0.9, 0.4) 2.85s forwards;
}
.ldr-play .ldr-g { animation: ldrOut 0.15s ease 2.8s forwards; }
.ldr-play .ldr-main { animation: ldrOut 0.01s linear 3.45s forwards; }
.ldr-play .ldr-doors { animation: ldrOn 0.01s linear 3.45s forwards; }
.ldr-play .ldr-dl { animation: ldrDl 0.75s cubic-bezier(0.7, 0, 0.2, 1) 3.5s forwards; }
.ldr-play .ldr-dr { animation: ldrDr 0.75s cubic-bezier(0.7, 0, 0.2, 1) 3.5s forwards; }

@keyframes ldrLine { to { opacity: 1; transform: none; } }
@keyframes ldrOn { to { opacity: 1; } }
@keyframes ldrOut { from { opacity: 1; } to { opacity: 0; } }
@keyframes ldrPop { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
@keyframes ldrGOut { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(1.08) translateY(-1vmin); } }
@keyframes ldrGrow { from { height: 0; } to { height: var(--ah); } }
@keyframes ldrFill {
  from { transform: translateX(-50%) scale(1); }
  to { transform: translateX(-50%) scale(24); }
}
@keyframes ldrDl { to { transform: translateX(-101%); } }
@keyframes ldrDr { to { transform: translateX(101%); } }
`;

export default function Loader() {
  const [phase, setPhase] = useState<"wait" | "play" | "done">("wait");
  const doneRef = useRef(false);
  const segsRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  // Tell the rest of the page that the intro is over (the hero starts typing).
  const announce = useCallback(() => {
    if (document.documentElement.dataset.loader !== "done") {
      document.documentElement.dataset.loader = "done";
      window.dispatchEvent(new Event("loader-done"));
    }
  }, []);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // storage not available: the intro will just play again next time
    }
    document.body.style.overflow = "";
    announce();
    setPhase("done");
  }, [announce]);

  // Decide before the first paint, so returning visitors never see the intro.
  useIsoLayoutEffect(() => {
    if (shouldPlay()) {
      document.documentElement.dataset.loader = "active";
      document.body.style.overflow = "hidden"; // lock scrolling while it plays
      setPhase("play");
    } else {
      document.documentElement.dataset.loader = "done";
      setPhase("done");
    }
  }, []);

  // Drive the loading bar and the timers.
  useEffect(() => {
    if (phase !== "play") return;

    let raf = 0;
    let start: number | null = null;

    const render = (p: number) => {
      const pct = Math.round(p * 100);
      if (pctRef.current) pctRef.current.textContent = `${pct}%`;
      const segs = segsRef.current?.children;
      if (segs) {
        const on = Math.round(p * SEGMENTS);
        for (let i = 0; i < segs.length; i++) {
          segs[i].classList.toggle("on", i < on);
        }
      }
    };

    const step = (ts: number) => {
      if (start === null) start = ts;
      const t = (ts - start - BAR_DELAY) / BAR_DURATION;
      if (t >= 1) {
        render(1);
        return;
      }
      render(t <= 0 ? 0 : progressAt(t));
      raf = requestAnimationFrame(step);
    };
    render(0);
    raf = requestAnimationFrame(step);

    const heroTimer = setTimeout(announce, HERO_SIGNAL_MS);
    const safetyTimer = setTimeout(finish, SAFETY_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(heroTimer);
      clearTimeout(safetyTimer);
    };
  }, [phase, announce, finish]);

  // Always give scrolling back if this component disappears.
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`ldr ${phase === "play" ? "ldr-play" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <style>{css}</style>

      <div className="ldr-doors" aria-hidden="true">
        <div className="ldr-dl" />
        <div
          className="ldr-dr"
          onAnimationEnd={(e: AnimationEvent<HTMLDivElement>) => {
            if (e.animationName === "ldrDr") finish();
          }}
        />
      </div>

      <div className="ldr-main">
        <div className="ldr-dots" />

        <div className="ldr-lines">
          <div className="l">&gt; booting portfolio.exe</div>
          <div className="l">
            &gt; loading sections ........ <em>ok</em>
          </div>
          <div className="l">
            &gt; mounting gutz.png ........ <em>ok</em>
          </div>
          <div className="l">
            &gt; <b>player 01 ready</b>
          </div>
          <div className="ldr-bx">
            <div className="ldr-bl">LOADING</div>
            <div className="ldr-row">
              <div className="ldr-segs" ref={segsRef}>
                {Array.from({ length: SEGMENTS }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <span className="ldr-pc" ref={pctRef}>
                0%
              </span>
            </div>
          </div>
        </div>

        <div className={`ldr-logo ${display.className}`}>
          G<i>.</i>
        </div>

        <div className="ldr-arch">
          <img
            className="ldr-g"
            //src="/gutz.png"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <button
          type="button"
          onClick={finish}
          className="absolute bottom-6 right-6 z-10 text-[11px] tracking-[0.2em] text-[#f1ede4]/40 transition hover:text-[#f1ede4]"
        >
          SKIP &rsaquo;
        </button>
      </div>
    </div>
  );
}

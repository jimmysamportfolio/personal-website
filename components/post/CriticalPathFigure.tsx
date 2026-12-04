"use client";

import { useEffect, useRef } from "react";
import { animateWhileVisible, ease, lerp, useReducedMotion } from "./util";

const JOBS = ["Unit tests", "Lint", "Build and typecheck", "Database tests"];
/** Seconds per job at each step, in JOBS order. Medians from our main service's CircleCI runs, rounded. */
const STEPS: { label: string; note: string; s: number[] }[] = [
  { label: "Before", note: "Jobs run side by side. The slowest sets the wait.", s: [630, 435, 365, 175] },
  { label: "TypeScript 7", note: "Typecheck got 6x faster. The wait didn't move.", s: [630, 435, 90, 175] },
  { label: "Unit tests fixed", note: "Now lint sets the wait.", s: [200, 435, 90, 175] },
  { label: "Lint cache fixed", note: "Unit tests set it again.", s: [200, 190, 90, 175] },
  { label: "Round 2", note: "Three jobs finish within 25 s of each other.", s: [160, 151, 90, 136] },
];
const HOLD = 2.4, MOVE = 0.8, PER = HOLD + MOVE, TOTAL = STEPS.length * PER;
const L = 150, R = 590, MAX = 760, TOP = 52, ROW = 34, BH = 16;
const X = (s: number) => L + (s / MAX) * (R - L);
const fmt = (s: number) => `${(s / 60).toFixed(1)} min`;

/** Four CI jobs in parallel. Speeding up a job that isn't the slowest leaves the check time where it was. */
export function CriticalPathFigure() {
  const ref = useRef<SVGSVGElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const svg = ref.current!;
    const bars = [...svg.querySelectorAll<SVGRectElement>("[data-bar]")];
    const vals = [...svg.querySelectorAll<SVGTextElement>("[data-val]")];
    const wall = svg.querySelector<SVGLineElement>("[data-wall]")!;
    const wallT = svg.querySelector<SVGTextElement>("[data-wall-t]")!;
    const stepT = svg.querySelector<SVGTextElement>("[data-step]")!;
    const noteT = svg.querySelector<SVGTextElement>("[data-note]")!;

    const frame = (t: number) => {
      const i = Math.floor(t / PER) % STEPS.length;
      const into = t - i * PER;
      const prev = STEPS[(i + STEPS.length - 1) % STEPS.length];
      const cur = STEPS[i];
      const k = i === 0 ? 1 : ease(Math.min(1, into / MOVE));
      const s = cur.s.map((v, j) => lerp(prev.s[j], v, k));
      const top = Math.max(...s);
      bars.forEach((b, j) => {
        b.setAttribute("width", Math.max(0, X(s[j]) - L).toFixed(1));
        b.classList.toggle("slowest", s[j] >= top - 0.5);
      });
      vals.forEach((v, j) => {
        v.setAttribute("x", (X(s[j]) + 8).toFixed(1));
        v.textContent = fmt(s[j]);
      });
      wall.setAttribute("x1", X(top).toFixed(1));
      wall.setAttribute("x2", X(top).toFixed(1));
      wallT.setAttribute("x", X(top).toFixed(1));
      wallT.textContent = `Check time ${fmt(top)}`;
      stepT.textContent = cur.label;
      noteT.textContent = cur.note;
    };

    let stop = () => {};
    if (still) frame(PER + MOVE + 0.01);
    else {
      let tt = 0;
      stop = animateWhileVisible(svg, (dt) => { tt = (tt + dt) % TOTAL; frame(tt); });
    }
    return stop;
  }, [still]);

  return (
    <figure>
      <div className="frame"><div className="inner">
        <svg ref={ref} viewBox="0 0 600 206" role="img" aria-label="Four CI jobs run side by side, and the slowest one sets the check time. Making typecheck 6 times faster left the check at 10.5 minutes, because unit tests were slower. Fixing unit tests made lint the slowest, and fixing lint brought the check to about 3 minutes.">
          <text data-step className="sh-n" x="0" y="20">{STEPS[0].label}</text>
          <text data-note className="small" x="600" y="20" textAnchor="end">{STEPS[0].note}</text>
          {JOBS.map((j, i) => (
            <g key={j}>
              <text className="lbl" x="0" y={TOP + i * ROW + BH - 3}>{j}</text>
              <rect className="track" x={L} y={TOP + i * ROW} width={R - L} height={BH} rx="4" />
              <rect data-bar className={i === 0 ? "cp-bar slowest" : "cp-bar"} x={L} y={TOP + i * ROW} width={X(STEPS[0].s[i]) - L} height={BH} rx="4" />
              <text data-val className="small" x={X(STEPS[0].s[i]) + 8} y={TOP + i * ROW + BH - 3}>{fmt(STEPS[0].s[i])}</text>
            </g>
          ))}
          <line data-wall className="wall" x1={X(630)} x2={X(630)} y1={TOP - 12} y2={TOP + JOBS.length * ROW - 6} />
          <text data-wall-t className="lbl strong" x={X(630)} y={TOP + JOBS.length * ROW + 12} textAnchor="middle">Check time {fmt(630)}</text>
        </svg>
      </div></div>
      <figcaption>Job medians from our main service&apos;s CircleCI runs, rounded. The build time before TypeScript 7 is estimated from its typecheck step.</figcaption>
    </figure>
  );
}

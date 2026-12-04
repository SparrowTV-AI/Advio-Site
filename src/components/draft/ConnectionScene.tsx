"use client";
import { useRef } from "react";
import { DRAFT } from "@/lib/draft";
import { motion, useInView } from "motion/react";

type Kind = "first" | "mid" | "last";
const pieces: { kind: Kind; id: string; label: string; title: string; body: string; from: string; to: string; stroke: string }[] = [
  { kind: "first", id: "pc1", label: "Broadcasters", title: "Premium inventory. Commercial authority.", body: "Authorize eligible inventory and set advertiser rules.", from: "#13235e", to: "#3651c9", stroke: "rgba(150,175,255,0.35)" },
  { kind: "mid", id: "pc2", label: "Advio", title: "The intelligence that connects.", body: "Eligibility · Activation · Measurement", from: "#f2f5ff", to: "#9fb4ff", stroke: "rgba(255,255,255,0.9)" },
  { kind: "last", id: "pc3", label: "Distributors", title: "Audience delivery. Network capability.", body: "Enable supported delivery and define participation.", from: "#4f6dff", to: "#16255c", stroke: "rgba(150,175,255,0.35)" },
];
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The two businesses come together and ADVIO locks in between.
 * Desktop: three pieces side by side. Phones: the same pieces stacked, so the text stays readable.
 * Nothing pins: the pieces assemble once, as the section comes into view.
 */
export default function ConnectionScene() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="connection" ref={ref} className="bg-modern relative overflow-hidden py-24 md:py-32">
      {DRAFT === 1 && (
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_55%,black,transparent_72%)]" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 mx-auto mb-10 max-w-4xl px-5 text-center md:mb-16"
      >
        <p className="eyebrow mb-4 text-steel">The connection that creates opportunity</p>
        <h2 className="display text-4xl text-silver md:text-6xl lg:text-7xl">A shared path to incremental value.</h2>
      </motion.div>

      {/* Phones: stacked, knobs on the top and bottom edges */}
      <div className="relative mx-auto w-full max-w-md px-5 md:hidden">
        {pieces.map((pc, i) => (
          <motion.div
            key={pc.id}
            initial={{ y: pc.kind === "mid" ? 0 : pc.kind === "first" ? -40 : 40, opacity: 0, scale: pc.kind === "mid" ? 0.94 : 1 }}
            animate={inView ? { y: 0, opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.9, delay: pc.kind === "mid" ? 0.7 : 0.15 + i * 0.05, ease }}
            className={`relative aspect-[340/230] w-full ${pc.kind === "mid" ? "z-20" : "z-10"}`}
          >
            <PieceV kind={pc.kind} id={`${pc.id}v`} from={pc.from} to={pc.to} stroke={pc.stroke} glow={pc.kind === "mid"} />
            <div className={`force-dark relative flex h-full flex-col justify-center px-6 py-5 ${pc.kind === "mid" ? "text-ink" : "text-white"}`}>
              <p className={`eyebrow text-[10px] ${pc.kind === "mid" ? "text-ink/70" : "text-steel"}`}>{pc.label}</p>
              <p className="display mt-2 max-w-[72%] text-lg leading-tight">{pc.title}</p>
              <p className={`mt-2 max-w-[72%] text-sm leading-snug ${pc.kind === "mid" ? "text-ink/70" : "text-white/70"}`}>{pc.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tablet and desktop: side by side, knobs on the vertical edges */}
      <div className="relative mx-auto hidden w-full max-w-7xl px-5 md:block md:px-10">
        <div className="relative mx-auto aspect-[900/270] w-full">
          {pieces.map((pc, i) => (
            <motion.div
              key={pc.id}
              initial={pc.kind === "mid" ? { y: "-30%", opacity: 0 } : { x: pc.kind === "first" ? "-40%" : "40%", opacity: 0 }}
              animate={inView ? { x: "0%", y: "0%", opacity: 1 } : undefined}
              transition={{ duration: pc.kind === "mid" ? 0.9 : 1.1, delay: pc.kind === "mid" ? 0.85 : 0.15, ease }}
              className={`absolute top-0 h-full w-1/3 ${pc.kind === "mid" ? "z-20" : "z-10"}`}
              style={{ left: `${(i * 100) / 3}%` }}
            >
              <PieceH kind={pc.kind} id={`${pc.id}h`} from={pc.from} to={pc.to} stroke={pc.stroke} glow={pc.kind === "mid"} />
              <div
                className={`force-dark relative flex h-full flex-col justify-between py-7 lg:py-9 ${
                  pc.kind === "mid" ? "items-center px-[17%] text-center text-ink" : pc.kind === "last" ? "pl-[15%] pr-7 text-white lg:pr-9" : "pl-7 pr-[12%] text-white lg:pl-9"
                }`}
              >
                <p className={`eyebrow text-[11px] lg:text-xs ${pc.kind === "mid" ? "text-ink/70" : "text-steel"}`}>{pc.label}</p>
                <div>
                  <p className="display text-xl leading-tight lg:text-[1.75rem]">{pc.title}</p>
                  <p className={`mt-3 text-sm leading-relaxed lg:text-base ${pc.kind === "mid" ? "text-ink/70" : "text-white/70"}`}>{pc.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.5 }}
          className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-gem/50 blur-3xl"
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="relative mx-auto mt-12 max-w-2xl px-5 text-center text-muted md:mt-16"
      >
        The opportunity works when the parties agree on permissions, technical responsibilities, measurement and
        economics. Advio brings those decisions into one coordinated operating model.
      </motion.p>
    </section>
  );
}

/* ---------- Puzzle pieces ---------- */
// Knobs interlock exactly: a "first" piece's tab fills the "mid" piece's socket, and the "last" piece's tab fills the other.
// In each path, arc flag sweep=1 bulges outward (a tab) and sweep=0 bulges inward (a socket).
const CR = 22;

// Side by side: 300 x 270 units per piece, knobs centred on the vertical edges.
const HW = 300, HH = 270, HR = 30, HK = HR * 0.62, HCY = HH / 2;
function pathH(kind: Kind) {
  const right = kind === "last" ? `V ${HH - CR}` : `V ${HCY - HK} A ${HR} ${HR} 0 1 ${kind === "first" ? 1 : 0} ${HW} ${HCY + HK} V ${HH - CR}`;
  const left = kind === "first" ? `V ${CR}` : `V ${HCY + HK} A ${HR} ${HR} 0 1 ${kind === "last" ? 1 : 0} 0 ${HCY - HK} V ${CR}`;
  return `M ${CR} 0 H ${HW - CR} Q ${HW} 0 ${HW} ${CR} ${right} Q ${HW} ${HH} ${HW - CR} ${HH} H ${CR} Q 0 ${HH} 0 ${HH - CR} ${left} Q 0 0 ${CR} 0 Z`;
}

// Stacked (phones): 340 x 230 units per piece, knobs on the top and bottom edges, set right of the text.
const VW = 340, VH = 230, VR = 24, VK = VR * 0.62, VX = VW * 0.86;
function pathV(kind: Kind) {
  const top = kind === "first" ? `H ${VW - CR}` : `H ${VX - VK} A ${VR} ${VR} 0 1 ${kind === "last" ? 1 : 0} ${VX + VK} 0 H ${VW - CR}`;
  const bottom = kind === "last" ? `H ${CR}` : `H ${VX + VK} A ${VR} ${VR} 0 1 ${kind === "first" ? 1 : 0} ${VX - VK} ${VH} H ${CR}`;
  return `M ${CR} 0 ${top} Q ${VW} 0 ${VW} ${CR} V ${VH - CR} Q ${VW} ${VH} ${VW - CR} ${VH} ${bottom} Q 0 ${VH} 0 ${VH - CR} V ${CR} Q 0 0 ${CR} 0 Z`;
}

type PieceProps = { kind: Kind; id: string; from: string; to: string; stroke: string; glow?: boolean };
const PieceH = (p: PieceProps) => <PieceSvg {...p} w={HW} h={HH} d={pathH(p.kind)} />;
const PieceV = (p: PieceProps) => <PieceSvg {...p} w={VW} h={VH} d={pathV(p.kind)} />;

function PieceSvg({ id, from, to, stroke, glow, w, h, d }: PieceProps & { w: number; h: number; d: string }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} stroke={stroke} strokeWidth={1.5} style={glow ? { filter: "drop-shadow(0 24px 50px rgba(36,87,255,0.55))" } : undefined} />
    </svg>
  );
}

"use client";
import { useRef } from "react";
import { DRAFT } from "@/lib/draft";
import { motion, useInView } from "motion/react";
import { useIsDesktop } from "@/lib/useIsDesktop";

/**
 * The two businesses slide together and ADVIO locks in between.
 * Nothing pins: the pieces assemble once, as the section comes into view.
 */
export default function ConnectionScene() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  // Phones have no side margin, so a smaller slide-in keeps every piece on screen.
  const desktop = useIsDesktop();
  const off = desktop ? 40 : 18;
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="connection" ref={ref} className="bg-modern relative overflow-hidden py-24 md:py-32">
      {DRAFT === 1 && (
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_55%,black,transparent_72%)]" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 mx-auto mb-12 max-w-4xl px-5 text-center md:mb-16"
      >
        <p className="eyebrow mb-4 text-steel">The connection that creates opportunity</p>
        <h2 className="display text-4xl text-silver md:text-7xl">A shared path to incremental value.</h2>
      </motion.div>

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="relative mx-auto aspect-[900/340] w-full">
          <motion.div
            initial={{ x: `-${off}%`, opacity: 0 }}
            animate={inView ? { x: "0%", opacity: 1 } : undefined}
            transition={{ duration: 1.1, delay: 0.15, ease }}
            className="absolute left-0 top-0 z-10 h-full w-1/3"
          >
            <Piece kind="left" id="pl" from="#13235e" to="#3651c9" stroke="rgba(150,175,255,0.35)" />
            <PieceText label="Broadcasters" title="Premium inventory. Commercial authority." body="Authorize eligible inventory and set advertiser rules." />
          </motion.div>
          <motion.div
            initial={{ y: "-35%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : undefined}
            transition={{ duration: 0.9, delay: 0.85, ease }}
            className="absolute left-1/3 top-0 z-20 h-full w-1/3"
          >
            <Piece kind="mid" id="pm" from="#f2f5ff" to="#9fb4ff" stroke="rgba(255,255,255,0.9)" glow />
            <PieceText dark mid label="ADVIO" title="The intelligence that connects." body="Eligibility · Activation · Measurement" />
          </motion.div>
          <motion.div
            initial={{ x: `${off}%`, opacity: 0 }}
            animate={inView ? { x: "0%", opacity: 1 } : undefined}
            transition={{ duration: 1.1, delay: 0.15, ease }}
            className="absolute left-2/3 top-0 z-10 h-full w-1/3"
          >
            <Piece kind="right" id="pr" from="#4f6dff" to="#16255c" stroke="rgba(150,175,255,0.35)" />
            <PieceText right label="Distributors" title="Audience delivery. Network capability." body="Enable supported delivery and define participation." />
          </motion.div>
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
        className="relative mx-auto mt-16 max-w-2xl px-5 text-center text-muted"
      >
        The opportunity works when the parties agree on permissions, technical responsibilities, measurement and
        economics. Advio brings those decisions into one coordinated operating model.
      </motion.p>
    </section>
  );
}

/* ---------- Puzzle pieces ---------- */
// Each piece is 300 x 340 user units; knobs sit on the vertical edges and interlock exactly.
const PW = 300, PH = 340, R = 46, CY = PH / 2, K = R * 0.62, CR = 22;

function piecePath(kind: "left" | "mid" | "right") {
  const top = `M ${CR} 0 H ${PW - CR} Q ${PW} 0 ${PW} ${CR}`;
  // right edge (going down)
  const rightEdge =
    kind === "left"
      ? `V ${CY - K} A ${R} ${R} 0 1 1 ${PW} ${CY + K} V ${PH - CR}` // tab out
      : kind === "mid"
        ? `V ${CY - K} A ${R} ${R} 0 1 0 ${PW} ${CY + K} V ${PH - CR}` // socket in
        : `V ${PH - CR}`;
  const bottom = `Q ${PW} ${PH} ${PW - CR} ${PH} H ${CR} Q 0 ${PH} 0 ${PH - CR}`;
  // left edge (going up)
  const leftEdge =
    kind === "left"
      ? `V ${CR}`
      : kind === "mid"
        ? `V ${CY + K} A ${R} ${R} 0 1 0 0 ${CY - K} V ${CR}` // socket in
        : `V ${CY + K} A ${R} ${R} 0 1 1 0 ${CY - K} V ${CR}`; // tab out
  return `${top} ${rightEdge} ${bottom} ${leftEdge} Q 0 0 ${CR} 0 Z`;
}

function Piece({ kind, id, from, to, stroke, glow }: { kind: "left" | "mid" | "right"; id: string; from: string; to: string; stroke: string; glow?: boolean }) {
  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path
        d={piecePath(kind)}
        fill={`url(#${id})`}
        stroke={stroke}
        strokeWidth={1.5}
        style={glow ? { filter: "drop-shadow(0 24px 50px rgba(36,87,255,0.55))" } : undefined}
      />
    </svg>
  );
}

function PieceText({ label, title, body, dark, right, mid }: { label: string; title: string; body: string; dark?: boolean; right?: boolean; mid?: boolean }) {
  return (
    <div className={`force-dark relative flex h-full flex-col justify-between p-2.5 sm:p-5 md:p-8 ${right ? "md:pl-12" : ""} ${mid ? "!px-[20%] md:!px-[27%] text-center items-center" : ""} ${dark ? "text-ink" : "text-white"}`}>
      <p className={`eyebrow text-[7px] max-sm:tracking-[0em]! sm:text-[10px] md:text-xs ${dark ? "text-ink/70" : "text-steel"}`}>{label}</p>
      <div>
        <p className="display text-[11px] leading-tight sm:text-lg md:text-[22px] lg:text-2xl">{title}</p>
        <p className={`mt-3 hidden text-sm leading-relaxed md:block ${dark ? "text-ink/70" : "text-white/70"}`}>{body}</p>
      </div>
    </div>
  );
}

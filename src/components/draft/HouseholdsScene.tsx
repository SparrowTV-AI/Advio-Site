"use client";
import { useEffect, useRef, useState } from "react";
import { SCROLL_MODE } from "@/lib/scrollMode";
import { DRAFT } from "@/lib/draft";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from "motion/react";

const COLS = 25;
const ROWS = 8;
const TOTAL = COLS * ROWS; // each dot ≈ 5 households
// deterministic pseudo-random order so the split looks organic
const order = Array.from({ length: TOTAL }, (_, i) => i).sort(
  (a, b) => ((a * 7919) % 211) - ((b * 7919) % 211)
);
const rank = new Map(order.map((v, i) => [v, i]));

const steps = [
  {
    eyebrow: "Today",
    title: "One commercial.",
    body: "Linear television generally delivers the same commercial to every household — 1,000 homes, one ad.",
    stat: "1,000",
    label: "households, same ad",
  },
  {
    eyebrow: "Intended audience",
    title: "Some homes fit the plan.",
    body: "600 households match the original advertiser's intended audience. Their commercial stays exactly as agreed.",
    stat: "600",
    label: "receive the original ad",
  },
  {
    eyebrow: "Different needs",
    title: "Others don't.",
    body: "400 households sit outside the intended audience. Today, that delivery is simply absorbed.",
    stat: "400",
    label: "outside the intended audience",
  },
  {
    eyebrow: "Selective opportunity",
    title: "That's the opening.",
    body: "Where permissions, demand, audience rules and technical conditions qualify, those impressions can be evaluated for an approved opportunity.",
    stat: "+",
    label: "eligible impressions, evaluated",
  },
];

function colorFor(step: number, r: number) {
  const intended = r < TOTAL * 0.6;
  const eligible = !intended && r % 2 === 0;
  if (step === 0) return "var(--dot-base)";
  if (step === 1) return intended ? "var(--dot-intended)" : "var(--dot-dim)";
  if (step === 2) return intended ? "var(--dot-intended-dim)" : "var(--dot-outside)";
  return intended ? "var(--dot-intended-dim)" : eligible ? "var(--dot-eligible)" : "var(--dot-ineligible)";
}

export default function HouseholdsScene() {
  return SCROLL_MODE === "quick" ? <PinnedHouseholds /> : <AutoHouseholds />;
}

/** Quick mode: pinned, but the four steps play out over about two scrolls. */
function PinnedHouseholds() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(3, Math.floor(v * 4))));
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="bg-modern sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <Scene step={step} />
        <div className="absolute bottom-0 left-0 h-0.5 w-full bg-white/5">
          <motion.div style={{ width: bar }} className="h-full bg-gem" />
        </div>
      </div>
    </section>
  );
}

/** Static mode: nothing pins. The steps play on their own once the section is in view; the dots jump to any step. */
function AutoHouseholds() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!inView || touched || step >= 3) return;
    const t = setTimeout(() => setStep((v) => Math.min(3, v + 1)), 2600);
    return () => clearTimeout(t);
  }, [inView, touched, step]);
  const go = (next: number) => {
    setTouched(true);
    setStep(((next % steps.length) + steps.length) % steps.length);
  };
  return (
    <section
      ref={ref}
      className="bg-modern relative overflow-hidden py-24 md:py-32"
      // Swipe left or right anywhere on the section to change stage.
      onTouchStart={(e) => { swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        const start = swipe.current;
        swipe.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(step + (dx < 0 ? 1 : -1));
      }}
    >
      <Scene
        step={step}
        prev={<StepArrow className="hidden md:grid" dir={-1} onClick={() => go(step - 1)} disabled={step === 0} />}
        next={<StepArrow className="hidden md:grid" dir={1} onClick={() => go(step + 1)} pulse={!touched} replay={step === steps.length - 1} />}
        stages={
          <div className="mt-4 flex flex-col items-center gap-1">
            <div className="flex items-center gap-4">
            {/* Phones: arrows sit beside the stage lines. Desktop: they flank the grid instead. */}
            <StepArrow className="grid md:hidden" dir={-1} onClick={() => go(step - 1)} disabled={step === 0} />
            <div className="flex items-center gap-2" role="tablist" aria-label="Opportunity stages">
              {steps.map((st, i) => (
                <button
                  key={st.eyebrow}
                  role="tab"
                  aria-selected={i === step}
                  aria-label={`Stage ${i + 1}: ${st.eyebrow}, ${st.title}`}
                  onClick={() => go(i)}
                  className="grid h-8 place-items-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-10 bg-gem" : "w-4 bg-white/25 hover:bg-white/45"}`} />
                </button>
              ))}
            </div>
            <StepArrow className="grid md:hidden" dir={1} onClick={() => go(step + 1)} pulse={!touched} replay={step === steps.length - 1} />
            </div>
            <p className="text-xs text-white/60" aria-live="polite">
              <span className="font-semibold text-white">{step + 1}</span> / {steps.length}
              <span className="hidden md:inline"> · Use the arrows to see each stage</span>
              <span className="md:hidden"> · Tap the arrows or swipe</span>
            </p>
          </div>
        }
      />
    </section>
  );
}

function StepArrow({ dir, onClick, disabled, pulse, replay, className = "grid" }: { dir: 1 | -1; onClick: () => void; disabled?: boolean; pulse?: boolean; replay?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir < 0 ? "Previous stage" : replay ? "Start over" : "Next stage"}
      className={`${className} relative h-11 w-11 shrink-0 place-items-center rounded-full border md:h-12 md:w-12 transition disabled:opacity-25 ${
        dir > 0 ? "border-gem bg-gem text-white hover:brightness-110" : "border-white/25 text-white hover:border-white/50"
      }`}
    >
      {pulse && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-gem/40" />}
      <span aria-hidden className="relative text-base leading-none sm:text-lg">{dir < 0 ? "←" : replay ? "↺" : "→"}</span>
    </button>
  );
}

function Scene({ step, prev, next, stages }: { step: number; prev?: React.ReactNode; next?: React.ReactNode; stages?: React.ReactNode }) {
  const s = steps[step];
  return (
    <>
        {DRAFT === 1 && (
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_55%,black,transparent_72%)]" />
        )}
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 md:px-10">
          {/* Header on top */}
          <p className="eyebrow mb-4 text-steel">The opportunity</p>
          <h2 className="display max-w-4xl text-3xl text-white md:text-5xl">
            Not every household matches the advertiser&apos;s <span className="text-silver">intended audience.</span>
          </h2>

          {/* Step caption */}
          <div className="mt-6 min-h-[110px] md:mt-8 md:min-h-[96px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10"
              >
                <div>
                  <p className="text-xl font-semibold text-white md:text-2xl">
                    <span className="mr-2 text-steel">{s.eyebrow} ·</span>
                    {s.title}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{s.body}</p>
                </div>
                <div className="flex shrink-0 items-baseline gap-3">
                  <span className="display text-4xl text-silver md:text-6xl">{s.stat}</span>
                  <span className="max-w-[9rem] text-xs text-white/60">{s.label}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Squares below the header, with the stage arrows on either side when present */}
          <div className={`mt-6 flex items-center md:gap-4 ${prev ? "lg:-mx-16" : ""}`}>
          {prev}
          <div
            className="grid min-w-0 flex-1 gap-[3px] sm:gap-1 md:gap-1.5"
            style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
            aria-hidden
          >
            {Array.from({ length: TOTAL }, (_, i) => {
              const r = rank.get(i)!;
              return (
                <span
                  key={i}
                  className="aspect-square rounded-[3px] transition-all duration-700"
                  style={{
                    background: colorFor(step, r),
                    transitionDelay: `${(r % 40) * 12}ms`,
                    boxShadow: step === 3 && r >= TOTAL * 0.6 && r % 2 === 0 ? "0 0 14px rgba(36,87,255,0.85)" : "none",
                  }}
                />
              );
            })}
          </div>
          {next}
          </div>
          {stages}
          <div className={`mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/60 ${stages ? "justify-center" : ""}`}>
            <Legend c="var(--dot-intended)" t="Intended audience" />
            <Legend c="var(--dot-outside)" t="Outside intended audience" />
            <Legend c="var(--dot-eligible)" t="Eligible opportunity" />
          </div>
          <p className={`mt-3 text-xs text-white/35 ${stages ? "text-center" : ""}`}>
            Illustration only — 1,000 households. Not a revenue claim. Out-of-target does not automatically mean eligible.
          </p>
        </div>
    </>
  );
}

function Legend({ c, t }: { c: string; t: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />
      {t}
    </span>
  );
}

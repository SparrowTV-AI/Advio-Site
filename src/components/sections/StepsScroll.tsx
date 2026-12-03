"use client";
import Image from "next/image";
import { motion } from "motion/react";

type Step = { n?: string; title: string; body: string; icon?: string };

/** The steps fade in as they come into view. Nothing pins, so every step is always reachable. */
export default function StepsScroll({ eyebrow, title, body, steps, id }: { eyebrow: string; title: string; body?: string; steps: Step[]; id?: string }) {
  return (
    <section id={id} className="relative scroll-mt-20 bg-mist py-20 text-ink md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">
        <Heading eyebrow={eyebrow} title={title} body={body} />
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.75rem] bg-ink p-7 text-white shadow-[0_20px_60px_-30px_rgba(7,27,58,0.35)] md:p-10"
            >
              <CardBody s={s} i={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Heading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <>
      <p className="eyebrow mb-5 text-electric">{eyebrow}</p>
      <h2 className="display max-w-4xl text-4xl md:text-6xl">{title}</h2>
      {body && <p className="mt-6 max-w-2xl text-lg text-ink/70">{body}</p>}
    </>
  );
}

function CardBody({ s, i }: { s: Step; i: number }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="display text-sm opacity-50">{s.n ?? String(i + 1).padStart(2, "0")}</span>
        {s.icon && (
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[#a7bcff]">
            <Image src={s.icon} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
          </span>
        )}
      </div>
      <h3 className="display mt-8 text-3xl md:text-5xl">{s.title}</h3>
      <p className="mt-5 text-lg leading-relaxed opacity-75">{s.body}</p>
    </>
  );
}

"use client"

import { motion } from "framer-motion"

const moments = [
  {
    time: "08:00 AM",
    phase: "Morning Start",
    outfit: "Everyday Essentials",
    summary:
      "Start your routine in 100% pure cotton with a soft, breathable feel built for regular daily wear.",
  },
  {
    time: "12:30 PM",
    phase: "Midday Errands",
    outfit: "Relaxed Daily Fit",
    summary:
      "Stay cool and comfortable through warm afternoons in lightweight, airy cotton jersey.",
  },
  {
    time: "05:00 PM",
    phase: "Evening Hangout",
    outfit: "Signature Kodisiya Tee",
    summary:
      "Clean, crisp everyday T-shirt styling that keeps its shape from morning till evening.",
  },
  {
    time: "09:00 PM",
    phase: "Home & Unwind",
    outfit: "All-Day Cotton Comfort",
    summary:
      "End the day in the same effortless softness—100% cotton made purely for daily living.",
  },
]

export function LookbookSection() {
  return (
    <section className="relative overflow-hidden border-t border-black/10 bg-[#efe9df]/20 py-28 transition-colors duration-300 dark:border-white/10 dark:bg-[#0b0a09]/25 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.3em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              Day-To-Night Lookbook
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#141210] dark:text-white sm:text-5xl md:text-6xl">
              One Wardrobe. Every Hour.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#141210]/70 dark:text-white/65 md:text-lg">
            Designed around the rhythm of modern ambition—from first light to
            after-hours.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.01 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {moments.map((moment) => (
            <motion.div
              key={moment.time}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white/80 p-7 shadow-[0_18px_45px_rgba(0,0,0,0.06)] backdrop-blur-md transition-colors duration-300 hover:border-[#9d7942]/45 dark:border-white/12 dark:bg-white/[0.04] dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)] dark:hover:border-[#d4b483]/45"
            >
              <div>
                <span className="inline-block rounded-md bg-[#9d7942]/12 px-2.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#9d7942] dark:bg-[#d4b483]/15 dark:text-[#d4b483]">
                  {moment.time}
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#141210] dark:text-white">
                  {moment.phase}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#141210]/50 uppercase dark:text-white/50">
                  {moment.outfit}
                </p>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-[#141210]/70 dark:text-white/70">
                {moment.summary}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


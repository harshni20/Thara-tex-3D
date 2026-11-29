"use client"

import { motion } from "framer-motion"

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-black/10 bg-[#f7f4ef]/20 py-32 transition-colors duration-300 dark:border-white/10 dark:bg-[#080808]/25 md:py-44">
      {/* Subtle angled architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -skew-y-3 bg-[linear-gradient(135deg,rgba(235,227,214,0.45)_0%,rgba(247,244,239,0.55)_60%,rgba(157,121,66,0.1)_100%)] dark:bg-[linear-gradient(135deg,rgba(41,34,28,0.4)_0%,rgba(8,8,8,0.55)_60%,rgba(212,180,131,0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4b483]/15 blur-[140px] dark:bg-[#d4b483]/10"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-black/10 bg-white/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.1)] backdrop-blur-md dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_30px_90px_rgba(0,0,0,0.65)] md:-rotate-1 md:p-16"
        >
          <div className="md:rotate-1">
            <span className="text-xs font-semibold tracking-[0.32em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              THARA TEX Launch Campaign
            </span>
            <h2 className="mt-5 text-4xl leading-[1.02] font-bold tracking-tight text-[#141210] dark:text-white sm:text-6xl md:text-8xl">
              Your style.
              <br />
              Your statement.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#141210]/75 dark:text-white/80 md:text-2xl">
              Step into confidence with THARA TEX.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#collection"
                className="inline-flex items-center gap-3 rounded-xl bg-[#141210] px-8 py-4 text-base font-semibold tracking-wide text-[#f7f4ef] shadow-[0_0_30px_rgba(20,18,16,0.2)] transition-all duration-300 hover:scale-[1.03] hover:bg-black dark:bg-[#e8dcc8] dark:text-[#080808] dark:shadow-[0_0_30px_rgba(232,220,200,0.28)] dark:hover:bg-white dark:hover:shadow-[0_0_42px_rgba(255,255,255,0.4)]"
              >
                <span>Discover THARA TEX</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#home"
                className="inline-flex items-center rounded-xl border border-black/15 bg-black/5 px-7 py-4 text-sm font-medium tracking-wide text-[#141210]/85 transition-colors duration-300 hover:bg-black/10 hover:text-[#141210] dark:border-white/20 dark:bg-white/5 dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white"
              >
                Replay Transformation
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


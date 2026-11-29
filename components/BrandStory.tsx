"use client"

import { motion } from "framer-motion"

const pillars = [
  {
    number: "01",
    title: "Elevated Essentials",
    detail: "Breathable heavyweight cotton engineered for all-day structure.",
  },
  {
    number: "02",
    title: "100% Pure Cotton",
    detail: "Soft, breathable cotton made strictly for regular daily T-shirt wear.",
  },
  {
    number: "03",
    title: "Signature Finish",
    detail: "Refined textures and precision seams built to last every season.",
  },
]

export function BrandStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden border-t border-black/10 bg-[#f7f4ef]/20 py-28 transition-colors duration-300 dark:border-white/10 dark:bg-[#080808]/25 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#d4b483]/15 blur-[120px] dark:bg-[#d4b483]/10"
      />

      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[#9d7942] uppercase dark:text-[#d4b483]">
            Our Story
          </span>
          <h2 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-[#141210] dark:text-white sm:text-6xl md:text-7xl">
            Fashion that defines you.
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#141210]/75 dark:text-white/75 md:text-2xl">
            THARA TEX brings together everyday comfort and professional elegance,
            creating styles that help you express confidence wherever you go.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.01 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.14 },
            },
          }}
          className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-3 md:gap-8"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.number}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="rounded-2xl border border-black/10 bg-white/70 p-8 backdrop-blur-md transition-colors duration-300 hover:border-black/20 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-[#9d7942] dark:text-[#d4b483]">
                {pillar.number}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#141210] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#141210]/70 dark:text-white/65 md:text-base">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


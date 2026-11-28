"use client"

import { motion } from "framer-motion"

interface CollectionItem {
  index: string
  category: string
  title: string
  description: string
  details: string
}

const collections: CollectionItem[] = [
  {
    index: "01",
    category: "Core Foundation",
    title: "Everyday Essentials",
    description:
      "Precision-cut crewnecks and elevated tees crafted from ultra-soft, structured jersey for effortless daily wear.",
    details: "Heavyweight 260 GSM · Tailored Drape",
  },
  {
    index: "02",
    category: "Versatile Transition",
    title: "Smart Casual",
    description:
      "Minimalist knitwear, structured overshirts, and refined layers designed to bridge relaxed mornings and evening meetings.",
    details: "Architectural Fit · Warm Neutral Palette",
  },
  {
    index: "03",
    category: "Executive Tailoring",
    title: "Business Professional",
    description:
      "Sharp blazers, pleated trousers, and commanding suiting engineered for presence, movement, and modern authority.",
    details: "Wrinkle-Resistant Weave · Bespoke Silhouette",
  },
]

export function CollectionSection() {
  return (
    <section
      id="collection"
      className="relative border-t border-black/10 bg-gradient-to-b from-[#f7f4ef] via-[#efe8dc] to-[#f7f4ef] py-28 transition-colors duration-300 dark:border-white/10 dark:from-[#080808] dark:via-[#120f0d] dark:to-[#080808] md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.3em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              Curated Wardrobe
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#141210] dark:text-white sm:text-5xl md:text-6xl">
              The Collection
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#141210]/70 dark:text-white/65 md:text-lg">
            Three signature chapters designed to take you from effortless comfort
            to unmistakable professional presence.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.16 },
            },
          }}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {collections.map((item) => (
            <motion.article
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ y: -8 }}
              className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white/75 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-md transition-colors duration-500 hover:border-[#9d7942]/45 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] dark:hover:border-[#d4b483]/45 dark:hover:bg-white/[0.08]"
            >
              {/* Clean Typographic Visual Placeholder */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.26em] text-[#9d7942] uppercase dark:text-[#d4b483]">
                    {item.category}
                  </span>
                  <span className="text-sm font-medium text-[#141210]/35 transition-colors duration-300 group-hover:text-[#9d7942] dark:text-white/35 dark:group-hover:text-[#d4b483]">
                    {item.index}
                  </span>
                </div>

                <div className="my-8 flex h-36 items-center justify-center rounded-xl border border-black/10 bg-[linear-gradient(135deg,rgba(20,18,16,0.04)_0%,rgba(157,121,66,0.12)_100%)] px-4 text-center transition-transform duration-500 group-hover:scale-[1.02] dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,rgba(212,180,131,0.08)_100%)]">
                  <span className="text-2xl font-bold tracking-[0.18em] text-[#141210]/30 uppercase transition-colors duration-500 group-hover:text-[#141210]/55 dark:text-white/25 dark:group-hover:text-white/45">
                    {item.title}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-[#141210] dark:text-white md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141210]/75 dark:text-white/75 md:text-base">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5 dark:border-white/10">
                <span className="text-xs tracking-wider text-[#141210]/55 dark:text-white/50">
                  {item.details}
                </span>
                <span className="text-sm font-semibold text-[#9d7942] transition-transform duration-300 group-hover:translate-x-1 dark:text-[#e8dcc8]">
                  →
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


"use client"

import { motion } from "framer-motion"

interface ProcessStep {
  step: string
  title: string
  materialNote: string
  description: string
}

const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Cotton",
    materialNote: "100% Pure Raw Cotton",
    description:
      "We begin by selecting pure, natural long-staple cotton fibers for natural breathability and skin-friendly daily comfort.",
  },
  {
    step: "02",
    title: "Fabrication",
    materialNote: "Combed & Knitted",
    description:
      "The cotton yarn is combed and knitted into smooth, even-tension fabric that feels soft while staying strong for regular use.",
  },
  {
    step: "03",
    title: "Dyeing",
    materialNote: "Colorfast & Skin-Safe",
    description:
      "Fabric rolls undergo controlled dyeing with rich, wash-fast shades so colors stay fresh without fading or bleeding.",
  },
  {
    step: "04",
    title: "Steaming",
    materialNote: "Pre-Shrunk & Smooth Finish",
    description:
      "High-precision steaming and compacting relax the fibers, minimize shrinkage, and lock in a crisp, smooth surface.",
  },
  {
    step: "05",
    title: "Cutting",
    materialNote: "Precision Patterning",
    description:
      "Each layer of fabric is accurately cut to pattern so every size delivers a consistent, comfortable daily regular fit.",
  },
  {
    step: "06",
    title: "Stitching",
    materialNote: "Reinforced Seams",
    description:
      "Skilled tailors assemble each piece with durable collar ribbing and double-stitched hems built for everyday wear and washing.",
  },
  {
    step: "07",
    title: "Final Format",
    materialNote: "Inspected & Ready to Wear",
    description:
      "Every finished T-shirt is quality-checked, steamed, folded, and formatted—ready for daily wear straight out of the box.",
  },
]

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-black/10 bg-[#efe9df]/20 py-28 transition-colors duration-300 dark:border-white/10 dark:bg-[#0b0a09]/25 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.3em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              How It Is Made
            </span>
            <h2 className="mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-[#141210] dark:text-white sm:text-5xl md:text-6xl">
              From Pure Cotton to Your Everyday T-Shirt.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#141210]/70 dark:text-white/65 md:text-lg">
            Every stage is transparent—from raw cotton selection to final
            format—so you know exactly what goes into your daily T-shirt.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/80 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#9d7942]/50 dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] dark:hover:border-[#d4b483]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#9d7942]/12 px-2.5 py-1 text-xs font-bold tracking-[0.2em] text-[#9d7942] dark:bg-[#d4b483]/15 dark:text-[#d4b483]">
                    STEP {item.step}
                  </span>
                  {idx < processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-sm text-[#141210]/30 transition-transform duration-300 group-hover:translate-x-1 dark:text-white/30"
                    >
                      →
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#141210] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#9d7942] uppercase dark:text-[#d4b483]">
                  {item.materialNote}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#141210]/70 dark:text-white/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

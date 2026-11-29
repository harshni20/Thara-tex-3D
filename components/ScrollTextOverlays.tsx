"use client"

import { motion } from "framer-motion"

interface TransformationStep {
  id: string
  tag: string
  headline: string
  paragraph: string
  ctaLabel?: string
  ctaHref?: string
}

const transformationSteps: TransformationStep[] = [
  {
    id: "beginning",
    tag: "01 / The Beginning",
    headline: "Style begins here.",
    paragraph:
      "Every great look starts with a single piece. Discover the transformation of everyday fashion.",
  },
  {
    id: "movement",
    tag: "02 / The Movement",
    headline: "Move with confidence.",
    paragraph:
      "From effortless comfort to a bold new presence. Style that moves with you.",
  },
  {
    id: "transformation",
    tag: "03 / The Transformation",
    headline: "Redefine your look.",
    paragraph:
      "More than a T-shirt. A transformation into confidence, sophistication and professional style.",
  },
  {
    id: "reveal",
    tag: "04 / The Reveal",
    headline: "Meet THARA TEX.",
    paragraph:
      "Where everyday fashion meets professional elegance. Designed to make every impression count.",
  },
  {
    id: "philosophy",
    tag: "05 / Brand Philosophy",
    headline: "Confidence is your best outfit.",
    paragraph:
      "Thoughtfully styled. Effortlessly comfortable. Made for people who want to stand out.",
  },
  {
    id: "cta",
    tag: "06 / Own The Moment",
    headline: "Own your style.",
    paragraph:
      "Upgrade your wardrobe. Elevate your presence. Experience THARA TEX.",
    ctaLabel: "Explore Collection",
    ctaHref: "#collection",
  },
]

const easeCurve = [0.22, 1, 0.36, 1] as const

export function ScrollTextOverlays() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col">
      {transformationSteps.map((step, index) => (
        <div
          key={step.id}
          id={step.id === "philosophy" ? "philosophy" : undefined}
          className={`flex h-screen w-full flex-col items-center px-4 sm:px-8 md:px-12 ${
            index === 0
              ? "justify-between pt-20 pb-16 sm:pt-24 sm:pb-20 md:justify-center md:pt-32 md:pb-0"
              : "justify-end pb-16 sm:pb-20 md:justify-center md:pb-0"
          }`}
        >
          {index === 0 && (
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeCurve }}
              className="pointer-events-auto mb-4 rounded-2xl border border-white/80 bg-white/65 px-5 py-3 text-center shadow-[0_20px_60px_rgba(20,18,16,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:mb-8 sm:px-8 sm:py-5 dark:border-white/30 dark:bg-gradient-to-br dark:from-white/22 dark:via-[#e8dcc8]/14 dark:to-white/10 dark:shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.28)] md:mb-10 md:px-12 md:py-6"
            >
              <span className="mb-1 block text-[10px] font-semibold tracking-[0.26em] text-[#9d7942] uppercase sm:mb-1.5 sm:text-xs sm:tracking-[0.3em] dark:text-[#e8dcc8]">
                THARA TEX · Brand
              </span>
              <h1 className="text-2xl font-black tracking-[0.1em] text-[#141210] uppercase sm:text-4xl sm:tracking-[0.12em] dark:text-white md:text-6xl">
                KODISIYA T-SHIRT
              </h1>
            </motion.div>
          )}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.14,
                },
              },
            }}
            className="grid w-full max-w-7xl grid-cols-1 items-center gap-3.5 sm:gap-6 md:grid-cols-2 md:gap-8 lg:gap-16"
          >
            {/* Left Headline Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -48 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.8, ease: easeCurve },
                },
              }}
              className="pointer-events-auto rounded-2xl border border-white/80 bg-white/65 p-5 text-left shadow-[0_20px_60px_rgba(20,18,16,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-7 dark:border-white/30 dark:bg-gradient-to-br dark:from-white/22 dark:via-[#e8dcc8]/14 dark:to-white/10 dark:shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.28)] lg:p-10"
            >
              <span className="mb-2 block text-[10px] font-semibold tracking-[0.24em] text-[#9d7942] uppercase sm:mb-3 sm:text-xs sm:tracking-[0.28em] dark:text-[#e8dcc8]">
                {step.tag}
              </span>
              <h2 className="text-2xl leading-[1.08] font-bold tracking-tight text-[#141210] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl dark:text-white">
                {step.headline}
              </h2>
            </motion.div>

            {/* Right Paragraph Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 48 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.8, ease: easeCurve },
                },
              }}
              className="pointer-events-auto rounded-2xl border border-white/80 bg-white/65 p-5 text-left shadow-[0_20px_60px_rgba(20,18,16,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-7 dark:border-white/30 dark:bg-gradient-to-br dark:from-white/22 dark:via-[#e8dcc8]/14 dark:to-white/10 dark:shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.28)] lg:p-10"
            >
              <p className="text-sm leading-relaxed text-[#141210]/80 sm:text-base md:text-lg dark:text-white/80 lg:text-xl">
                {step.paragraph}
              </p>

              {step.ctaLabel && step.ctaHref && (
                <div className="mt-6">
                  <a
                    href={step.ctaHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#141210] px-6 py-3 text-sm font-semibold tracking-wide text-[#f7f4ef] shadow-[0_0_24px_rgba(20,18,16,0.18)] transition-all duration-300 hover:scale-[1.02] hover:bg-black dark:bg-[#e8dcc8] dark:text-[#080808] dark:shadow-[0_0_24px_rgba(232,220,200,0.22)] dark:hover:bg-white dark:hover:shadow-[0_0_32px_rgba(255,255,255,0.35)]"
                  >
                    <span>{step.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

"use client"

import { motion } from "framer-motion"

const highlights = [
  {
    metric: "100%",
    label: "Pure Combed Cotton",
  },
  {
    metric: "Tiruppur",
    label: "Crafted in India's Textile Capital",
  },
  {
    metric: "5 Colors",
    label: "Per Wholesale Packet · 100% Cotton",
  },
]

const testimonials = [
  {
    quote:
      "The 100% cotton fabric feels super soft right from day one. It is my go-to T-shirt for regular daily wear and holds its shape after every wash.",
    author: "Arjun K.",
    role: "Daily Wear Customer",
  },
  {
    quote:
      "Kodisiya T-shirts from THARA TEX are unbeatable for everyday comfort—breathable, clean fit, and pure cotton.",
    author: "Vikram S.",
    role: "Verified Buyer",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden border-t border-black/10 bg-[#f7f4ef]/20 py-24 transition-colors duration-300 dark:border-white/10 dark:bg-[#080808]/25 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Brand Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-8 border-b border-black/10 pb-16 sm:grid-cols-3 dark:border-white/10"
        >
          {highlights.map((item) => (
            <div key={item.metric}>
              <p className="text-4xl font-bold tracking-tight text-[#141210] dark:text-white md:text-5xl">
                {item.metric}
              </p>
              <p className="mt-2 text-sm font-medium tracking-wide text-[#141210]/60 dark:text-white/60">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Client Voices */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {testimonials.map((t, index) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.75,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white/75 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/12 dark:bg-white/[0.04] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:p-10"
            >
              <p className="text-lg leading-relaxed text-[#141210]/85 dark:text-white/85 md:text-xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5 dark:border-white/10">
                <span className="text-sm font-bold text-[#141210] dark:text-white">
                  {t.author}
                </span>
                <span className="text-xs text-[#9d7942] dark:text-[#d4b483]">
                  · {t.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}


"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface CollectionItem {
  index: string
  category: string
  title: string
  description: string
  details: string
  image: string
}

const collections: CollectionItem[] = [
  {
    index: "01",
    category: "Daily Regular Wear",
    title: "Everyday Essentials",
    description:
      "Soft 100% pure cotton crewnecks built for regular daily use, delivering breathable comfort from morning to night.",
    details: "100% Pure Cotton · Daily Regular Fit",
    image: "/tshirt/everyday-essentials.jpg",
  },
  {
    index: "02",
    category: "Casual Comfort",
    title: "Relaxed Daily Fit",
    description:
      "Pre-shrunk, lightweight cotton tees with an effortless drape made strictly for everyday casual wear and repeated washes.",
    details: "Breathable Jersey · Pre-Shrunk Finish",
    image: "/tshirt/relaxed-daily-fit.jpg",
  },
  {
    index: "03",
    category: "Flagship Line",
    title: "Signature Kodesiya Tees",
    description:
      "Our signature 100% cotton daily-use T-shirts crafted in Tiruppur for lasting softness, collar retention, and all-day ease.",
    details: "100% Combed Cotton · Tiruppur Craft",
    image: "/tshirt/kodesiya-tees.jpg",
  },
]

const wholesaleSwatches = [
  { name: "Pakistan Green", hex: "#01411C" },
  { name: "Dark Orange", hex: "#C2410C" },
  { name: "Dark Navy", hex: "#0F172A" },
  { name: "Dark Blue", hex: "#1E3A8A" },
  { name: "Dark Maroon", hex: "#581C1C" },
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
            Three 100% cotton T-shirt lines supplied in wholesale packets—each
            packet includes 5 assorted colors for regular daily wear.
          </p>
        </motion.div>

        {/* Wholesale 5-Color Packet Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-[#9d7942]/35 bg-white/80 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.06)] backdrop-blur-md sm:flex-row sm:items-center dark:border-[#d4b483]/35 dark:bg-gradient-to-br dark:from-white/15 dark:via-[#e8dcc8]/10 dark:to-white/5 dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)] md:p-8"
        >
          <div>
            <span className="inline-block rounded-lg bg-[#9d7942]/15 px-3 py-1 text-xs font-bold tracking-[0.22em] text-[#9d7942] uppercase dark:bg-[#d4b483]/15 dark:text-[#d4b483]">
              Wholesale Supply
            </span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#141210] dark:text-white md:text-3xl">
              1 Bundle = 30 Pieces (5 Assorted Colors)
            </h3>
            <p className="mt-1.5 text-sm text-[#141210]/70 dark:text-white/70 md:text-base">
              Buyers can purchase only in full wholesale bundles—each bundle
              contains 30 pieces across 5 assorted 100% pure cotton T-shirt
              colors, ready for retail and bulk distribution.
            </p>
            <p className="mt-2 text-xs font-medium tracking-wide text-[#9d7942] dark:text-[#d4b483]">
              * Colors may vary based on the available stock in each batch.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-wider text-[#141210]/65 uppercase dark:text-white/65">
                Sizes:
              </span>
              {["M", "L", "XL", "2XL", "3XL"].map((size) => (
                <span
                  key={size}
                  className="rounded-md border border-black/15 bg-black/5 px-2.5 py-0.5 text-xs font-semibold text-[#141210] dark:border-white/20 dark:bg-white/10 dark:text-white"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap shrink-0 items-center gap-3.5">
            {wholesaleSwatches.map((swatch) => (
              <span
                key={swatch.name}
                aria-hidden="true"
                style={{ backgroundColor: swatch.hex }}
                className="h-9 w-9 rounded-full border border-black/20 shadow-sm dark:border-white/30"
              />
            ))}
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {collections.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className="group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white/75 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-md transition-colors duration-500 hover:border-[#9d7942]/45 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] dark:hover:border-[#d4b483]/45 dark:hover:bg-white/[0.08]"
            >
              {/* Product Photo */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.26em] text-[#9d7942] uppercase dark:text-[#d4b483]">
                    {item.category}
                  </span>
                  <span className="text-sm font-medium text-[#141210]/35 transition-colors duration-300 group-hover:text-[#9d7942] dark:text-white/35 dark:group-hover:text-[#d4b483]">
                    {item.index}
                  </span>
                </div>

                <div className="relative my-6 h-48 overflow-hidden rounded-xl border border-black/10 bg-[#ebe3d6]/40 dark:border-white/10 dark:bg-white/[0.03]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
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
        </div>
      </div>
    </section>
  )
}


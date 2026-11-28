"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface GarmentSpec {
  id: string
  name: string
  tagline: string
  description: string
  specs: { label: string; value: string }[]
}

const garmentSpecs: GarmentSpec[] = [
  {
    id: "tee",
    name: "Signature Essential Tee",
    tagline: "Structured 260 GSM Combed Cotton",
    description:
      "Engineered in Tiruppur with double-mercerized long-staple cotton for a crisp drape that holds its neckline and silhouette from morning to night.",
    specs: [
      { label: "Fabric Weight", value: "260 GSM Heavy Jersey" },
      { label: "Composition", value: "100% Combed Organic Cotton" },
      { label: "Collar", value: "High-Recovery Ribbed Crew" },
      { label: "Silhouette", value: "Relaxed Architectural Cut" },
    ],
  },
  {
    id: "overshirt",
    name: "Smart Casual Overshirt",
    tagline: "Hybrid Tailoring Meets Everyday Ease",
    description:
      "A versatile mid-layer built with subtle four-way stretch and concealed placket stitching—bridging effortless comfort and sharp studio polish.",
    specs: [
      { label: "Weave", value: "Twill Cotton-Modal Blend" },
      { label: "Mobility", value: "4-Way Natural Recovery" },
      { label: "Hardware", value: "Matte Horn-Finish Buttons" },
      { label: "Fit", value: "Tailored Modern Layer" },
    ],
  },
  {
    id: "blazer",
    name: "Executive Suiting",
    tagline: "Unmistakable Boardroom Presence",
    description:
      "Lightweight, wrinkle-resistant suiting crafted with breathable natural fibers so you command every room without sacrificing movement.",
    specs: [
      { label: "Construction", value: "Half-Canvas Breathable Lining" },
      { label: "Performance", value: "Crease-Resistant Finish" },
      { label: "Lapel", value: "Sharp Modern Notch" },
      { label: "Origin", value: "Crafted by THARA TEX · Tiruppur" },
    ],
  },
]

export function CraftsmanshipSection() {
  const [activeId, setActiveId] = useState<string>(garmentSpecs[0].id)
  const activeSpec =
    garmentSpecs.find((item) => item.id === activeId) ?? garmentSpecs[0]

  return (
    <section
      id="craftsmanship"
      className="relative overflow-hidden border-t border-black/10 bg-[#f7f4ef] py-28 transition-colors duration-300 dark:border-white/10 dark:bg-[#080808] md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[#9d7942] uppercase dark:text-[#d4b483]">
            Material & Tailoring
          </span>
          <h2 className="mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-[#141210] dark:text-white sm:text-5xl md:text-6xl">
            Engineered from thread to silhouette.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#141210]/70 dark:text-white/70 md:text-xl">
            Every THARA TEX garment begins with precision textile engineering in
            Tiruppur—combining soft natural hand-feel with structured tailoring.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Selector Tabs */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {garmentSpecs.map((item, idx) => {
              const isActive = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#9d7942] bg-white shadow-[0_18px_45px_rgba(0,0,0,0.08)] dark:border-[#d4b483]/60 dark:bg-white/10 dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                      : "border-black/10 bg-white/50 hover:border-black/20 hover:bg-white/80 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.25em] text-[#9d7942] uppercase dark:text-[#d4b483]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-xs transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#9d7942] dark:text-[#d4b483]"
                          : "text-[#141210]/30 dark:text-white/30"
                      }`}
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#141210] dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#141210]/60 dark:text-white/60">
                    {item.tagline}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active Spec Card */}
          <motion.div
            key={activeSpec.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-black/15 bg-white/80 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/15 dark:bg-white/[0.05] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] md:p-10 lg:col-span-7"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.28em] text-[#9d7942] uppercase dark:text-[#d4b483]">
                Garment Specification
              </span>
              <h3 className="mt-4 text-3xl font-bold tracking-tight text-[#141210] dark:text-white md:text-4xl">
                {activeSpec.name}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#141210]/75 dark:text-white/75 md:text-lg">
                {activeSpec.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-black/10 pt-8 sm:grid-cols-2 dark:border-white/10">
              {activeSpec.specs.map((spec) => (
                <div key={spec.label}>
                  <span className="block text-xs font-medium tracking-[0.2em] text-[#141210]/50 uppercase dark:text-white/50">
                    {spec.label}
                  </span>
                  <span className="mt-1.5 block text-base font-semibold text-[#141210] dark:text-white">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


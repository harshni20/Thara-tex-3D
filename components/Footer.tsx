"use client"

import { useState, type FormEvent } from "react"
import { motion } from "framer-motion"

const footerColumns = [
  {
    title: "Brand",
    links: [
      { label: "Kodisiya", href: "#home" },
      { label: "THARA TEX", href: "#home" },
      { label: "Campaign Film", href: "#home" },
      { label: "Philosophy", href: "#philosophy" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "Everyday Essentials", href: "#collection" },
      { label: "Relaxed Daily Fit", href: "#collection" },
      { label: "Signature Kodisiya Tees", href: "#collection" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "#story" },
      { label: "Craftsmanship", href: "#story" },
      { label: "Lookbook", href: "#collection" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Size Guide", href: "#collection" },
      { label: "Shipping & Returns", href: "#contact" },
      { label: "Care Instructions", href: "#story" },
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer
      id="contact"
      className="border-t border-black/10 bg-[#efe9df]/45 pt-20 pb-12 text-[#141210] transition-colors duration-300 dark:border-white/10 dark:bg-[#050505]/45 dark:text-white"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Highlighted Glassmorphic Contact Card above THARA TEX & Private Access */}
        <div className="mb-14 rounded-2xl border border-white/80 bg-white/65 p-8 shadow-[0_24px_60px_rgba(20,18,16,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/30 dark:bg-gradient-to-br dark:from-white/20 dark:via-[#e8dcc8]/14 dark:to-white/10 dark:shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] md:p-10">
          <h2 className="inline-block rounded-lg bg-[#9d7942]/15 px-3.5 py-1.5 text-xl font-bold tracking-[0.2em] text-[#9d7942] uppercase dark:bg-[#d4b483]/15 dark:text-[#d4b483] md:text-2xl">
            Contact
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            <div>
              <span className="block text-xs font-medium tracking-[0.22em] text-[#141210]/60 uppercase dark:text-white/60">
                Phone
              </span>
              <a
                href="tel:+919442003819"
                className="mt-2 inline-block text-lg font-bold tracking-wide text-[#141210] transition-colors hover:text-[#9d7942] dark:text-white dark:hover:text-[#e8dcc8] md:text-xl"
              >
                9442003819
              </a>
            </div>

            <div>
              <span className="block text-xs font-medium tracking-[0.22em] text-[#141210]/60 uppercase dark:text-white/60">
                Address 1 · Tiruppur
              </span>
              <address className="mt-2 not-italic text-base font-bold leading-relaxed text-[#141210] dark:text-white">
                72/32, Nesavalar Colony 2nd St, near Mariyamman Temple,
                Thirumalai Nagar, Nesavalar Colony, Tiruppur, Tamil Nadu 641602
              </address>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=THARA+TEX%2C+48HW%2B94+Tiruppur%2C+Tamil+Nadu+641602"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#141210] px-3.5 py-1.5 text-xs font-semibold text-[#f7f4ef] transition-transform hover:scale-[1.02] dark:bg-[#e8dcc8] dark:text-[#080808]"
              >
                <span>Get Directions</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div>
              <span className="block text-xs font-medium tracking-[0.22em] text-[#141210]/60 uppercase dark:text-white/60">
                Address 2 · Erode
              </span>
              <address className="mt-2 not-italic text-base font-bold leading-relaxed text-[#141210] dark:text-white">
                CK Baniyan Market, 194/50D, Bhavani Main Rd, Ashokapuram,
                Erode, Tamil Nadu 638004
              </address>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=CK+Baniyan+Market%2C+194%2F50D%2C+Bhavani+Main+Rd%2C+Ashokapuram%2C+Erode%2C+Tamil+Nadu+638004"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#141210] px-3.5 py-1.5 text-xs font-semibold text-[#f7f4ef] transition-transform hover:scale-[1.02] dark:bg-[#e8dcc8] dark:text-[#080808]"
              >
                <span>Get Directions</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Top Row: Brand & Minimal Newsletter */}
        <div className="flex flex-col justify-between gap-10 border-b border-black/10 pb-14 dark:border-white/10 lg:flex-row lg:items-end">
          <div className="max-w-md">
            <a
              href="#home"
              className="text-xl font-bold tracking-[0.28em] text-[#141210] uppercase dark:text-white"
            >
              THARA TEX
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#141210]/65 dark:text-white/60">
              100% pure cotton T-shirts crafted for everyday comfort and regular
              daily wear.
            </p>
          </div>

          <div className="w-full max-w-md">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              Private Access
            </p>
            <p className="mt-2 text-sm text-[#141210]/70 dark:text-white/70">
              Receive launch updates and seasonal collection previews.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#141210] placeholder:text-[#141210]/40 focus:border-[#9d7942] focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#d4b483]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#141210] px-6 py-3 text-sm font-semibold text-[#f7f4ef] transition-colors hover:bg-black dark:bg-[#e8dcc8] dark:text-[#080808] dark:hover:bg-white"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#9d7942] dark:text-[#d4b483]">
                Thank you. You are on the THARA TEX private list.
              </p>
            )}
          </div>
        </div>

        {/* 4 Columns: Brand, Shop, About, Support */}
        <div className="grid grid-cols-2 gap-10 py-14 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold tracking-[0.25em] text-[#141210]/90 uppercase dark:text-white/90">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#141210]/60 transition-colors duration-200 hover:text-[#141210] dark:text-white/55 dark:hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Zooming Interactive Google Maps Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mb-12 overflow-hidden rounded-2xl border border-black/15 bg-white/60 shadow-[0_24px_60px_rgba(0,0,0,0.12)] backdrop-blur-md dark:border-white/20 dark:bg-white/5 dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          <div className="relative h-72 w-full overflow-hidden sm:h-80 md:h-96">
            <iframe
              title="THARA TEX Location on Google Maps"
              src="https://www.google.com/maps?q=THARA+TEX,+72/32,+Nesavalar+Colony+2nd+St,+Tiruppur,+Tamil+Nadu+641602&hl=en&z=18&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="pointer-events-none h-full w-full border-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Clickable overlay & floating Google Maps Directions bar */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=THARA+TEX%2C+48HW%2B94+Tiruppur%2C+Tamil+Nadu+641602"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Directions to THARA TEX in Google Maps"
              className="absolute inset-0 z-20 flex items-end justify-between bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent p-5 transition-colors duration-300 hover:from-[#080808]/90 md:p-7"
            >
              <div>
                <span className="text-xs font-semibold tracking-[0.25em] text-[#d4b483] uppercase">
                  Visit Store
                </span>
                <p className="mt-1 text-base font-bold text-white md:text-lg">
                  THARA TEX · Tiruppur
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-xl bg-[#e8dcc8] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#080808] shadow-[0_0_24px_rgba(232,220,200,0.3)] transition-all duration-300 group-hover:scale-105 group-hover:bg-white md:text-sm">
                <span>Get Directions</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Bottom Copyright, Socials & Google Maps Location */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-8 text-xs text-[#141210]/55 dark:border-white/10 dark:text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} THARA TEX · Kodisiya. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=THARA+TEX%2C+48HW%2B94+Tiruppur%2C+Tamil+Nadu+641602"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9d7942] transition-colors hover:text-[#141210] dark:text-[#d4b483] dark:hover:text-white"
            >
              Get Directions on Google Maps →
            </a>
            <a href="#contact" className="transition-colors hover:text-[#141210] dark:hover:text-white/80">
              Instagram
            </a>
            <a href="#contact" className="transition-colors hover:text-[#141210] dark:hover:text-white/80">
              X / Twitter
            </a>
            <a href="#contact" className="transition-colors hover:text-[#141210] dark:hover:text-white/80">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}


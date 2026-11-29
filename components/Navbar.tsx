"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useTheme } from "next-themes"

const emptySubscribe = () => () => {}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Collection", href: "#collection" },
  { label: "Contact", href: "#contact" },
]

function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-9 rounded-xl border border-black/10 bg-black/5 dark:border-white/15 dark:bg-white/5"
      />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/15 bg-black/5 text-[#141210] transition-colors hover:bg-black/10 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/15"
    >
      {isDark ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 text-[#e8dcc8]"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 text-[#141210]"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2"
    >
      <nav
        aria-label="Primary Navigation"
        className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 backdrop-blur-md transition-all duration-500 sm:px-5 sm:py-3.5 md:px-8 ${
          scrolled
            ? "border-black/15 bg-[#f7f4ef]/85 shadow-[0_12px_40px_rgba(0,0,0,0.1)] dark:border-white/15 dark:bg-[#080808]/80 dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "border-black/10 bg-white/40 dark:border-white/10 dark:bg-white/[0.04]"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-1.5 text-sm font-bold tracking-[0.18em] text-[#141210] uppercase transition-opacity hover:opacity-85 sm:gap-2.5 sm:text-base sm:tracking-[0.24em] dark:text-white md:text-lg"
        >
          <span className="whitespace-nowrap">THARA TEX</span>
          <span className="whitespace-nowrap rounded-lg border border-black/15 bg-black/5 px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#9d7942] sm:px-2.5 sm:text-[10px] sm:tracking-[0.16em] dark:border-white/20 dark:bg-white/10 dark:text-[#e8dcc8] md:text-xs">
            Shop No: A108
          </span>
        </a>

        {/* Desktop Links (lg+ so 768px tablets never wrap) */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="whitespace-nowrap text-sm font-medium tracking-wide text-[#141210]/75 transition-colors duration-300 hover:text-[#141210] dark:text-white/75 dark:hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggleButton />

          <a
            href="#contact"
            className="whitespace-nowrap rounded-xl bg-[#141210] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#f7f4ef] shadow-[0_0_24px_rgba(20,18,16,0.16)] transition-all duration-300 hover:scale-[1.02] hover:bg-black dark:bg-[#e8dcc8] dark:text-[#080808] dark:shadow-[0_0_24px_rgba(232,220,200,0.22)] dark:hover:bg-white dark:hover:shadow-[0_0_32px_rgba(255,255,255,0.35)]"
          >
            Inquire Now
          </a>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggleButton />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 bg-black/5 text-[#141210] transition-colors hover:bg-black/10 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                  mobileOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-2 rounded-2xl border border-black/15 bg-[#f7f4ef]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-white/15 dark:bg-[#0d0c0b]/95 dark:shadow-[0_20px_50px_rgba(0,0,0,0.75)] lg:hidden"
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#141210]/80 transition-colors hover:bg-black/5 hover:text-[#141210] dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 block w-full rounded-xl bg-[#141210] py-3 text-center text-sm font-semibold tracking-wide text-[#f7f4ef] transition-colors hover:bg-black dark:bg-[#e8dcc8] dark:text-[#080808] dark:hover:bg-white"
            >
              Inquire Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

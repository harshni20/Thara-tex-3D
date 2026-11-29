"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

const VIDEO_SRC = "/tshirt/T-shirt_unfurls_with_fabric_waves_8e441455.mp4"
const FAST_PASS_FRAMES = 36
const FULL_PASS_FRAMES = 140

interface HeroVideoScrollProps {
  children?: ReactNode
}

export function HeroVideoScroll({ children }: HeroVideoScrollProps) {
  const containerRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  const durationRef = useRef<number>(0)
  const targetProgressRef = useRef<number>(0)
  const smoothProgressRef = useRef<number>(0)
  const targetTimeRef = useRef<number>(0)
  const framesRef = useRef<ImageBitmap[]>([])
  const lastDrawnFloatRef = useRef<number>(-1)
  const lastTickTimeRef = useRef<number>(0)
  const isHeroInViewRef = useRef<boolean>(true)
  const rafIdRef = useRef<number | null>(null)

  const [isReady, setIsReady] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let cancelled = false

    const updateTargetFromScroll = () => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      isHeroInViewRef.current = rect.bottom > 0 && rect.top < window.innerHeight

      const scrollableDistance = container.offsetHeight - window.innerHeight
      if (scrollableDistance <= 0) return

      const rawProgress = -rect.top / scrollableDistance
      const progress = Math.min(1, Math.max(0, rawProgress))
      targetProgressRef.current = progress

      if (durationRef.current > 0) {
        targetTimeRef.current = Math.min(
          progress * durationRef.current,
          Math.max(0, durationRef.current - 0.02)
        )
      }
    }

    const drawBlendedFrameToCanvas = (exactFrame: number) => {
      const canvas = canvasRef.current
      const frames = framesRef.current
      if (!canvas || frames.length === 0) return

      const maxIdx = frames.length - 1
      const clamped = Math.min(maxIdx, Math.max(0, exactFrame))
      const floorIdx = Math.floor(clamped)
      const ceilIdx = Math.min(maxIdx, floorIdx + 1)
      const blend = clamped - floorIdx

      const baseBitmap = frames[floorIdx]
      if (!baseBitmap) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const cw = canvas.width
      const ch = canvas.height
      if (cw === 0 || ch === 0) return

      ctx.clearRect(0, 0, cw, ch)

      // Full-bleed cover across all screen sizes (desktop, tablet, and mobile)
      // with a subtle 1.06 scale to push the corner watermark out cleanly.
      const scale =
        Math.max(cw / baseBitmap.width, ch / baseBitmap.height) * 1.06
      const drawW = baseBitmap.width * scale
      const drawH = baseBitmap.height * scale
      const drawX = (cw - drawW) / 2
      const drawY = (ch - drawH) / 2

      ctx.globalAlpha = 1
      ctx.drawImage(baseBitmap, drawX, drawY, drawW, drawH)

      // Sub-frame cross-fade between adjacent frames for zero-step smoothness
      const nextBitmap = frames[ceilIdx]
      if (nextBitmap && ceilIdx !== floorIdx && blend > 0.01) {
        ctx.globalAlpha = blend
        ctx.drawImage(nextBitmap, drawX, drawY, drawW, drawH)
        ctx.globalAlpha = 1
      }
    }

    const resizeCanvas = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const isMobile = window.innerWidth < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w > 0 && h > 0) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        if (lastDrawnFloatRef.current >= 0) {
          drawBlendedFrameToCanvas(lastDrawnFloatRef.current)
        }
      }
    }

    // Two-stage progressive frame extractor:
    // Pass 1 (36 frames) activates <canvas> cross-fade scrubbing in ~0.5s
    // Pass 2 (140 frames) upgrades silently for ultra-dense sub-frame smoothness
    const capturePass = async (
      extractor: HTMLVideoElement,
      count: number,
      duration: number
    ): Promise<ImageBitmap[]> => {
      const captured: ImageBitmap[] = []
      const safeMaxTime = Math.max(0, duration - 0.03)
      const isMobile = window.innerWidth < 768
      const maxW = isMobile ? 720 : 1280
      const targetWidth = Math.min(extractor.videoWidth || maxW, maxW)

      for (let i = 0; i < count; i++) {
        if (cancelled) break
        const t = (i / (count - 1)) * safeMaxTime

        await new Promise<void>((resolve) => {
          let settled = false
          const done = () => {
            if (settled) return
            settled = true
            extractor.removeEventListener("seeked", done)
            window.clearTimeout(timer)
            resolve()
          }
          const timer = window.setTimeout(done, 160)
          extractor.addEventListener("seeked", done)
          extractor.currentTime = t
        })

        if (cancelled) break
        try {
          const bitmap = await createImageBitmap(extractor, {
            resizeWidth: targetWidth,
            resizeQuality: "medium",
          })
          captured.push(bitmap)
        } catch {
          break
        }
      }

      return captured
    }

    const extractFramesInBackground = async (duration: number) => {
      // Mobile browsers (especially iOS Safari) often return blank frames from
      // offscreen unattached <video> elements; keep direct <video> playback on mobile.
      if (
        window.innerWidth < 768 ||
        typeof window.createImageBitmap !== "function"
      ) {
        return
      }

      const extractor = document.createElement("video")
      extractor.src = VIDEO_SRC
      extractor.muted = true
      extractor.playsInline = true
      extractor.preload = "auto"

      await new Promise<void>((resolve, reject) => {
        const onLoaded = () => {
          cleanup()
          resolve()
        }
        const onErr = () => {
          cleanup()
          reject(new Error("Extractor failed"))
        }
        const cleanup = () => {
          extractor.removeEventListener("loadeddata", onLoaded)
          extractor.removeEventListener("error", onErr)
        }
        extractor.addEventListener("loadeddata", onLoaded)
        extractor.addEventListener("error", onErr)
        extractor.load()
      }).catch(() => undefined)

      if (cancelled || extractor.readyState < 2) return

      // Pass 1: Fast activation
      const fastFrames = await capturePass(extractor, FAST_PASS_FRAMES, duration)
      if (cancelled) {
        fastFrames.forEach((b) => b.close())
        return
      }

      if (fastFrames.length >= 16) {
        framesRef.current = fastFrames
        resizeCanvas()
        const initialFloat = Math.min(
          fastFrames.length - 1,
          Math.max(0, smoothProgressRef.current * (fastFrames.length - 1))
        )
        lastDrawnFloatRef.current = initialFloat
        drawBlendedFrameToCanvas(initialFloat)
        setCanvasReady(true)
      } else {
        fastFrames.forEach((b) => b.close())
        return
      }

      // Pass 2: Full ultra-dense frame upgrade (72 frames on mobile to prevent memory stalls, 140 on desktop)
      const isMobile = window.innerWidth < 768
      const fullCount = isMobile ? 72 : FULL_PASS_FRAMES
      const fullFrames = await capturePass(extractor, fullCount, duration)
      if (cancelled) {
        fullFrames.forEach((b) => b.close())
        return
      }

      if (fullFrames.length >= 40) {
        const oldFrames = framesRef.current
        framesRef.current = fullFrames
        const upgradedFloat = Math.min(
          fullFrames.length - 1,
          Math.max(0, smoothProgressRef.current * (fullFrames.length - 1))
        )
        lastDrawnFloatRef.current = upgradedFloat
        drawBlendedFrameToCanvas(upgradedFloat)
        oldFrames.forEach((b) => b.close())
      } else {
        fullFrames.forEach((b) => b.close())
      }
    }

    const syncDuration = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        const firstLoad = durationRef.current === 0
        durationRef.current = video.duration
        setIsReady(true)
        updateTargetFromScroll()
        if (firstLoad) {
          void extractFramesInBackground(video.duration)
        }
      }
    }

    if (video.readyState >= 1) {
      syncDuration()
    }

    const seekFallbackVideo = () => {
      const vid = videoRef.current
      if (!vid || durationRef.current <= 0 || vid.readyState < 1 || vid.seeking) {
        return
      }
      const current = vid.currentTime
      const diff = targetTimeRef.current - current
      if (Math.abs(diff) > 0.016) {
        const step = Math.abs(diff) > 0.6 ? diff * 0.25 : diff * 0.16
        vid.currentTime = Math.min(
          Math.max(0, current + step),
          Math.max(0, durationRef.current - 0.02)
        )
      }
    }

    const tick = (now: number) => {
      const dt =
        lastTickTimeRef.current > 0
          ? Math.min(0.05, (now - lastTickTimeRef.current) / 1000)
          : 0.016
      lastTickTimeRef.current = now

      if (isHeroInViewRef.current) {
        // Frame-rate independent exponential smoothing (silky inertia across 60/120/144Hz)
        const alpha = 1 - Math.exp(-7 * dt)
        smoothProgressRef.current +=
          (targetProgressRef.current - smoothProgressRef.current) * alpha

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${smoothProgressRef.current})`
        }

        const frames = framesRef.current
        if (frames.length > 0) {
          const exactFrame = Math.min(
            frames.length - 1,
            Math.max(0, smoothProgressRef.current * (frames.length - 1))
          )
          if (Math.abs(exactFrame - lastDrawnFloatRef.current) > 0.004) {
            lastDrawnFloatRef.current = exactFrame
            drawBlendedFrameToCanvas(exactFrame)
          }
        } else {
          seekFallbackVideo()
        }
      }

      rafIdRef.current = window.requestAnimationFrame(tick)
    }

    const onScroll = () => {
      updateTargetFromScroll()
    }

    const onResize = () => {
      resizeCanvas()
      updateTargetFromScroll()
    }

    resizeCanvas()
    video.addEventListener("loadedmetadata", syncDuration)
    video.addEventListener("seeked", seekFallbackVideo)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize, { passive: true })

    updateTargetFromScroll()
    rafIdRef.current = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      video.removeEventListener("loadedmetadata", syncDuration)
      video.removeEventListener("seeked", seekFallbackVideo)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current)
      }
      framesRef.current.forEach((b) => b.close())
      framesRef.current = []
    }
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="THARA TEX Transformation Showcase"
      className="relative w-full"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden bg-[#f7f4ef] transition-colors duration-300 dark:bg-[#080808]">
        {/* Subtle studio radial backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(157,121,66,0.1)_0%,rgba(235,227,214,0.35)_45%,#f7f4ef_80%)] dark:bg-[radial-gradient(circle_at_center,rgba(212,180,131,0.12)_0%,rgba(41,34,28,0.32)_38%,#080808_78%)]"
        />

        {/* Scroll-driven transformation stage (Canvas 120fps buffer + instant video fallback) */}
        {!hasError ? (
          <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              onLoadedMetadata={(e) => {
                const vid = e.currentTarget
                if (Number.isFinite(vid.duration) && vid.duration > 0) {
                  durationRef.current = vid.duration
                  if (vid.currentTime === 0) {
                    vid.currentTime = 0.001
                  }
                  setIsReady(true)
                }
              }}
              onLoadedData={() => setIsReady(true)}
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover object-center transition-opacity duration-500 md:scale-[1.06] ${
                !canvasReady ? "opacity-100" : "opacity-0"
              }`}
            />

            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
                canvasReady ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Soft bottom-right corner blend to ensure no Gemini watermark is visible */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 z-20 h-40 w-64 bg-[radial-gradient(ellipse_at_bottom_right,#f7f4ef_52%,transparent_82%)] dark:bg-[radial-gradient(ellipse_at_bottom_right,#080808_52%,transparent_82%)]"
            />
          </div>
        ) : (
          <div className="relative z-10 flex max-w-md flex-col items-center rounded-2xl border border-black/15 bg-black/5 p-8 text-center backdrop-blur-md dark:border-white/15 dark:bg-white/5">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9d7942] uppercase dark:text-[#d4b483]">
              THARA TEX
            </p>
            <p className="mt-3 text-base text-[#141210]/80 dark:text-white/80">
              The transformation reel could not be loaded. Please refresh or scroll to explore the collection below.
            </p>
          </div>
        )}

        {/* Subtle loading state */}
        {!isReady && !hasError && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3"
          >
            <span className="text-xs font-medium tracking-[0.35em] text-[#141210]/60 uppercase dark:text-white/60">
              THARA TEX
            </span>
            <div className="h-px w-24 overflow-hidden bg-black/15 dark:bg-white/15">
              <div className="h-full w-1/2 animate-pulse bg-[#9d7942] dark:bg-[#d4b483]" />
            </div>
          </div>
        )}

        {/* Top and bottom edge gradients for seamless section transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#f7f4ef]/80 to-transparent dark:from-[#080808]/80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#f7f4ef] via-[#f7f4ef]/40 to-transparent dark:from-[#080808] dark:via-[#080808]/40"
        />

        {/* Scroll cue & smooth progress indicator at bottom of sticky stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex w-48 -translate-x-1/2 flex-col items-center gap-2 text-[#141210]/55 dark:text-white/55"
        >
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase">
            Scroll to Transform
          </span>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full w-full origin-left bg-[#9d7942] will-change-transform dark:bg-[#d4b483]"
            />
          </div>
        </div>
      </div>

      {/* Scroll-triggered overlays & story/process sections layered over the pinned video */}
      <div className="relative z-30 -mt-[100dvh]">{children}</div>
    </section>
  )
}

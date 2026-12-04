"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { BlogPost } from "@/content/blog"
import styles from "./writing-stack.module.css"

interface WritingStackProps {
  posts: BlogPost[]
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1)
  return t * t * (3 - 2 * t)
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function extractPaperSections(markdown: string): string[] {
  const headings: string[] = []
  const lines = markdown.split("\n")
  for (const rawLine of lines) {
    const match = rawLine.match(/^##\s+(.+)$/)
    if (!match) continue
    const cleaned = match[1]
      .replace(/\*\*/g, "")
      .replace(/^\d+(?:\.\d+)?\.?\s*/, "")
      .trim()
    if (cleaned && cleaned.toLowerCase() !== "opening") {
      headings.push(cleaned)
    }
    if (headings.length >= 3) break
  }
  return headings
}

export default function WritingStack({ posts }: WritingStackProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const sheetRefs = useRef<(HTMLElement | null)[]>([])
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([])
  const activeRef = useRef(0)
  const targetFloatRef = useRef(0)
  const currentFloatRef = useRef(0)
  const rafIdRef = useRef(0)
  const lastTimeRef = useRef(0)

  const total = posts.length

  const paperSections = useMemo(
    () => posts.map((post) => extractPaperSections(post.content)),
    [posts],
  )

  const applyPaperTransforms = useCallback(
    (floatIndex: number, isReduced: boolean) => {
      const clampedFloat = Math.min(Math.max(floatIndex, 0), Math.max(total - 1, 0))
      const width = typeof window !== "undefined" ? window.innerWidth : 1440
      const isMobile = width < 768
      const sweepX = width >= 1200 ? 790 : width >= 768 ? 640 : 410
      const sweepRot = isMobile ? -6.5 : -8.2
      const peekX = isMobile ? 10 : 18
      const peekY = isMobile ? 9 : 13

      for (let i = 0; i < total; i++) {
        const sheet = sheetRefs.current[i]
        const shade = shadeRefs.current[i]
        if (!sheet) continue

        if (isReduced) {
          const isCurrent = Math.round(clampedFloat) === i
          sheet.style.transform = "none"
          sheet.style.opacity = isCurrent ? "1" : "0"
          sheet.style.visibility = isCurrent ? "visible" : "hidden"
          sheet.style.pointerEvents = isCurrent ? "auto" : "none"
          sheet.style.zIndex = isCurrent ? String(total + 2) : "0"
          if (shade) shade.style.opacity = "0"
          continue
        }

        const delta = i - clampedFloat
        sheet.style.zIndex = String(total + 2 - i)

        if (delta >= 0) {
          const d = Math.min(delta, 3)
          const restRot = i % 2 === 0 ? -0.55 : 0.4
          const x = d * peekX
          const y = d * peekY
          const rot = restRot * (1 - Math.min(d, 1)) + d * 1.85
          const scale = 1 - d * 0.024

          sheet.style.visibility = "visible"
          sheet.style.opacity = "1"
          sheet.style.pointerEvents = "auto"
          sheet.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`

          if (shade) {
            shade.style.opacity = Math.min(0.12, d * 0.06).toFixed(3)
          }
        } else {
          const t = Math.min(-delta, 1.05)
          const restRot = i % 2 === 0 ? -0.55 : 0.4

          if (t >= 0.99) {
            sheet.style.opacity = "0"
            sheet.style.visibility = "hidden"
            sheet.style.pointerEvents = "none"
            sheet.style.transform = `translate3d(${(-sweepX).toFixed(1)}px, 18px, 0) rotate(${(restRot + sweepRot).toFixed(2)}deg) scale(0.99)`
            if (shade) shade.style.opacity = "0"
          } else {
            const eased = easeInOutCubic(Math.min(t, 1))
            const x = -sweepX * eased
            const y = -Math.sin(Math.min(t, 1) * Math.PI * 0.72) * 14 + eased * 16
            const rot = restRot + sweepRot * eased
            const scale = 1 + Math.sin(Math.min(t, 1) * Math.PI) * 0.018
            // Stay 100% solid opaque paper until completely clear of the sheet beneath
            const opacity = 1 - smoothstep(0.84, 0.99, t)

            sheet.style.visibility = "visible"
            sheet.style.opacity = opacity.toFixed(3)
            sheet.style.pointerEvents = t < 0.45 ? "auto" : "none"
            sheet.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`

            if (shade) {
              shade.style.opacity = "0"
            }
          }
        }
      }

      const nearest = Math.min(total - 1, Math.max(0, Math.round(clampedFloat)))
      if (nearest !== activeRef.current) {
        activeRef.current = nearest
        setActiveIndex(nearest)
      }
    },
    [total],
  )

  const startAnimationLoop = useCallback(() => {
    if (rafIdRef.current) return
    lastTimeRef.current = 0

    const tick = (now: number) => {
      const dt = lastTimeRef.current ? Math.min((now - lastTimeRef.current) / 1000, 0.05) : 1 / 60
      lastTimeRef.current = now

      const target = targetFloatRef.current
      const current = currentFloatRef.current
      const diff = target - current

      if (Math.abs(diff) < 0.0005) {
        currentFloatRef.current = target
        applyPaperTransforms(target, false)
        rafIdRef.current = 0
        lastTimeRef.current = 0
        return
      }

      // Frame-rate-independent exponential damping (60Hz & 120Hz silky glide)
      const alpha = 1 - Math.exp(-dt * 12)
      const next = current + diff * alpha
      currentFloatRef.current = next
      applyPaperTransforms(next, false)
      rafIdRef.current = requestAnimationFrame(tick)
    }

    rafIdRef.current = requestAnimationFrame(tick)
  }, [applyPaperTransforms])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setReducedMotion(mq.matches)
    updateMotion()
    mq.addEventListener("change", updateMotion)
    return () => mq.removeEventListener("change", updateMotion)
  }, [])

  useEffect(() => {
    if (total <= 1) return
    if (reducedMotion) {
      applyPaperTransforms(activeRef.current, true)
      return
    }

    const readTargetFromViewport = () => {
      const el = rootRef.current
      if (!el) return 0

      // Natural document-flow scrub: ZERO sticky pinning & ZERO extra blank space below.
      // As the papers pass across the center-to-upper viewport (both tabs & papers 100% visible),
      // Paper 01 smoothly glides aside to unveil Paper 02 while the next section sits naturally below.
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const isMobile = window.innerWidth < 768
      const startTop = isMobile ? vh * 0.34 : Math.min(vh * 0.38, 350)
      const endTop = isMobile ? 76 : 84
      const span = Math.max(startTop - endTop, 1)
      const ratio = Math.min(Math.max((startTop - rect.top) / span, 0), 1)
      return ratio * (total - 1)
    }

    const onScroll = () => {
      targetFloatRef.current = readTargetFromViewport()
      startAnimationLoop()
    }

    const initial = readTargetFromViewport()
    targetFloatRef.current = initial
    currentFloatRef.current = initial
    applyPaperTransforms(initial, false)

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = 0
      }
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [total, reducedMotion, applyPaperTransforms, startAnimationLoop])

  const goToSheet = (targetIndex: number) => {
    const wrapped = (targetIndex + total) % total

    if (reducedMotion) {
      activeRef.current = wrapped
      setActiveIndex(wrapped)
      applyPaperTransforms(wrapped, true)
      return
    }

    // Smoothly sift in place with zero page jump
    targetFloatRef.current = wrapped
    startAnimationLoop()
  }

  return (
    <div ref={rootRef} className={styles.wrapper} role="region" aria-label="Selected writing papers">
      <div className={styles.sheetNav}>
        <span className={styles.hint}>Scroll or click tabs to sift papers</span>
        <div className={styles.navRight}>
          <div className={styles.tabs} role="tablist" aria-label="Select writing paper">
            {posts.map((post, i) => {
              const num = String(i + 1).padStart(2, "0")
              const isFront = activeIndex === i
              return (
                <button
                  key={post.slug}
                  type="button"
                  role="tab"
                  aria-selected={isFront}
                  onClick={() => goToSheet(i)}
                  className={`${styles.tab} ${isFront ? styles.tabActive : ""}`}
                >
                  <span className={styles.tabNum}>{num}</span>
                  <span className={styles.tabLabel}>{post.tags[0] ?? "Essay"}</span>
                </button>
              )
            })}
          </div>
          <div className={styles.stepper}>
            <button
              type="button"
              onClick={() => goToSheet(activeRef.current - 1)}
              className={styles.stepBtn}
              aria-label="Previous paper"
            >
              <ArrowLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => goToSheet(activeRef.current + 1)}
              className={styles.stepBtn}
              aria-label="Next paper"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.paperDesk}>
        {/* Subtle linen archive folder base resting underneath the papers */}
        <div className={styles.folderBase} aria-hidden="true">
          <span className={styles.folderTab}>FOLIO · {String(total).padStart(2, "0")} PAPERS</span>
        </div>

        <div className={styles.paperStack}>
          {posts.map((post, index) => {
            const sheetNum = String(index + 1).padStart(2, "0")
            const totalNum = String(total).padStart(2, "0")
            const isFront = index === activeIndex
            const sections = paperSections[index] ?? []

            return (
              <article
                key={post.slug}
                ref={(el) => {
                  sheetRefs.current[index] = el
                }}
                role="tabpanel"
                aria-hidden={!isFront}
                onClick={() => {
                  if (!isFront) goToSheet(index)
                }}
                className={`${styles.sheet} ${isFront ? styles.sheetFront : styles.sheetBehind}`}
              >
                {/* Folded top-right paper corner dog-ear */}
                <span className={styles.dogEar} aria-hidden="true" />
                <div
                  ref={(el) => {
                    shadeRefs.current[index] = el
                  }}
                  className={styles.sheetShade}
                  aria-hidden="true"
                />

                <div className={styles.sheetTop}>
                  <div className={styles.sheetFolio}>
                    <span className={styles.folioBadge}>
                      PAPER {sheetNum} / {totalNum}
                    </span>
                    <span className={styles.sheetRef}>REF · {post.slug}</span>
                  </div>
                  <span className={styles.sheetTime}>{post.readingTime}</span>
                </div>

                <div className={styles.sheetBody}>
                  <h3 className={styles.sheetTitle}>
                    <Link
                      href={`/blog/${post.slug}`}
                      tabIndex={isFront ? 0 : -1}
                      className={styles.titleLink}
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className={styles.sheetExcerpt}>{post.excerpt}</p>

                  {sections.length > 0 && (
                    <div className={styles.sectionOutline} aria-label="Paper sections">
                      <span className={styles.outlineLabel}>INSIDE</span>
                      <div className={styles.outlineItems}>
                        {sections.map((heading, sIdx) => (
                          <span key={heading} className={styles.outlineItem}>
                            <span className={styles.outlineNum}>§{sIdx + 1}</span>
                            {heading}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className={styles.sheetFooter}>
                  <div className={styles.sheetTags}>
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    tabIndex={isFront ? 0 : -1}
                    className={styles.readLink}
                    aria-label={`Read essay: ${post.title}`}
                  >
                    <span>Read paper</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

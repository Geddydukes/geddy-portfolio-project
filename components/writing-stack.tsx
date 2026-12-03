"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { BlogPost } from "@/content/blog"
import styles from "./writing-stack.module.css"

interface WritingStackProps {
  posts: BlogPost[]
}

const STICKY_TOP_DESKTOP = 86
const STICKY_TOP_MOBILE = 72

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

  const trackRef = useRef<HTMLDivElement | null>(null)
  const sheetRefs = useRef<(HTMLElement | null)[]>([])
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([])
  const activeRef = useRef(0)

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
      const pullX = width >= 1200 ? 245 : width >= 768 ? 165 : 118
      const pullY = isMobile ? -12 : -14
      const pullRot = isMobile ? -5.2 : -6.6
      const peekX = isMobile ? 10 : 18
      const peekY = isMobile ? 9 : 13
      const tuckedX = isMobile ? -11 : -24
      const tuckedY = isMobile ? 10 : 14

      for (let i = 0; i < total; i++) {
        const sheet = sheetRefs.current[i]
        const shade = shadeRefs.current[i]
        if (!sheet) continue

        if (isReduced) {
          const isCurrent = Math.round(clampedFloat) === i
          sheet.style.transform = "none"
          sheet.style.opacity = isCurrent ? "1" : "0"
          sheet.style.visibility = isCurrent ? "visible" : "hidden"
          sheet.style.zIndex = isCurrent ? String(total + 2) : "0"
          sheet.style.boxShadow = ""
          if (shade) shade.style.opacity = "0"
          continue
        }

        const delta = i - clampedFloat
        sheet.style.visibility = "visible"
        sheet.style.opacity = "1"

        if (delta >= 0) {
          // Active sheet on top (delta = 0) or sheets fanned underneath waiting to be sifted
          const d = Math.min(delta, 3)
          const restRot = i % 2 === 0 ? -0.6 : 0.45
          const x = d * peekX
          const y = d * peekY
          const rot = restRot * (1 - Math.min(d, 1)) + d * 1.9
          const scale = 1 - d * 0.024

          sheet.style.zIndex = String(total * 2 - i)
          sheet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
          sheet.style.boxShadow =
            d < 0.08
              ? "0 20px 38px -24px rgba(20, 20, 19, 0.28), 0 2px 6px -2px rgba(20, 20, 19, 0.08)"
              : "0 12px 24px -20px rgba(20, 20, 19, 0.22), 0 1px 4px -1px rgba(20, 20, 19, 0.06)"

          if (shade) {
            shade.style.opacity = Math.min(0.14, d * 0.065).toFixed(3)
          }
        } else {
          // Physical two-phase paper sift:
          // Phase 1 (0 -> 0.52): Lift sheet off top of stack & slide out to the left
          // Phase 2 (0.52 -> 1.0): Drop z-index behind active sheet & tuck neatly under the pile
          const t = -delta
          const split = 0.52
          const restRot = i % 2 === 0 ? -0.6 : 0.45

          if (t < split) {
            const u = t / split
            const easeOut = 1 - Math.pow(1 - u, 2.2)
            const x = -pullX * easeOut
            const y = pullY * Math.sin(u * Math.PI * 0.65)
            const rot = restRot + (pullRot - restRot) * easeOut
            const scale = 1 + 0.022 * easeOut
            const shadowAlpha = (0.28 + 0.16 * easeOut).toFixed(3)
            const shadowY = (20 + 18 * easeOut).toFixed(1)
            const shadowBlur = (38 + 22 * easeOut).toFixed(1)

            sheet.style.zIndex = String(total * 2 + 2 - i)
            sheet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
            sheet.style.boxShadow = `0 ${shadowY}px ${shadowBlur}px -18px rgba(20, 20, 19, ${shadowAlpha}), 0 4px 10px -4px rgba(20, 20, 19, 0.1)`

            if (shade) {
              shade.style.opacity = "0"
            }
          } else if (t <= 1) {
            const v = (t - split) / (1 - split)
            const easeInOut = v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2
            const x = -pullX + (tuckedX + pullX) * easeInOut
            const peakY = pullY * Math.sin(Math.PI * 0.65)
            const y = peakY + (tuckedY - peakY) * easeInOut
            const rot = pullRot + (-2.3 - pullRot) * easeInOut
            const scale = 1.022 + (0.972 - 1.022) * easeInOut

            // Drops behind the newly uncovered front sheet right at the turn!
            sheet.style.zIndex = String(Math.max(1, total - 1 - i))
            sheet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
            sheet.style.boxShadow =
              "0 12px 24px -20px rgba(20, 20, 19, 0.2), 0 1px 4px -1px rgba(20, 20, 19, 0.06)"

            if (shade) {
              shade.style.opacity = (0.11 * easeInOut).toFixed(3)
            }
          } else {
            // Already tucked neatly under the back-left of the stack
            const extra = Math.min(t - 1, 2)
            const x = tuckedX - extra * 9
            const y = tuckedY + extra * 6
            const rot = -2.3 - extra * 0.8
            const scale = 0.972 - extra * 0.016

            sheet.style.zIndex = String(Math.max(1, total - Math.ceil(t)))
            sheet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
            sheet.style.boxShadow =
              "0 10px 20px -18px rgba(20, 20, 19, 0.18), 0 1px 3px -1px rgba(20, 20, 19, 0.05)"

            if (shade) {
              shade.style.opacity = Math.min(0.16, 0.11 + extra * 0.03).toFixed(3)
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

    let rafId = 0

    const syncFromScroll = () => {
      const track = trackRef.current
      if (!track) return

      const stickyTop = window.innerWidth < 768 ? STICKY_TOP_MOBILE : STICKY_TOP_DESKTOP
      const rect = track.getBoundingClientRect()
      const stickyEl = track.firstElementChild as HTMLElement | null
      const stickyHeight = stickyEl ? stickyEl.offsetHeight : 480
      const scrollable = Math.max(track.offsetHeight - stickyHeight, 1)
      const scrolled = Math.min(Math.max(stickyTop - rect.top, 0), scrollable)
      const ratio = scrolled / scrollable
      const floatIndex = ratio * (total - 1)

      applyPaperTransforms(floatIndex, false)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(syncFromScroll)
    }

    syncFromScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [total, reducedMotion, applyPaperTransforms])

  const scrollToSheet = (targetIndex: number) => {
    const wrapped = (targetIndex + total) % total

    if (reducedMotion) {
      activeRef.current = wrapped
      setActiveIndex(wrapped)
      applyPaperTransforms(wrapped, true)
      return
    }

    const track = trackRef.current
    if (!track || total <= 1) return

    const stickyTop = window.innerWidth < 768 ? STICKY_TOP_MOBILE : STICKY_TOP_DESKTOP
    const stickyEl = track.firstElementChild as HTMLElement | null
    const stickyHeight = stickyEl ? stickyEl.offsetHeight : 480
    const scrollable = Math.max(track.offsetHeight - stickyHeight, 0)
    if (scrollable <= 0) {
      applyPaperTransforms(wrapped, false)
      return
    }

    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const targetY = trackTop - stickyTop + (wrapped / (total - 1)) * scrollable
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  return (
    <div
      ref={trackRef}
      className={styles.scrollTrack}
      style={{ ["--paper-steps" as string]: Math.max(total - 1, 1) }}
    >
      <div className={styles.stickyPin} role="region" aria-label="Selected writing papers">
        <div className={styles.sheetNav}>
          <span className={styles.hint}>Scroll or click a sheet to sift papers</span>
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
                    onClick={() => scrollToSheet(i)}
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
                onClick={() => scrollToSheet(activeRef.current - 1)}
                className={styles.stepBtn}
                aria-label="Previous paper"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSheet(activeRef.current + 1)}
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
                    if (!isFront) scrollToSheet(index)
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
    </div>
  )
}

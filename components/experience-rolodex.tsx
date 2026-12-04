"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Layers, List } from "lucide-react"
import type { ExperienceItem } from "@/content/portfolio"
import styles from "./experience-rolodex.module.css"

interface ExperienceRolodexProps {
  items: ExperienceItem[]
}

export default function ExperienceRolodex({ items }: ExperienceRolodexProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([])
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const activeRef = useRef(0)
  const targetFloatRef = useRef(0)
  const currentFloatRef = useRef(0)
  const rafIdRef = useRef(0)
  const lastTimeRef = useRef(0)

  const total = items.length

  const applyCardTransforms = useCallback(
    (floatIndex: number, isReduced: boolean) => {
      const clampedFloat = Math.min(Math.max(floatIndex, 0), Math.max(total - 1, 0))
      const isCompact = typeof window !== "undefined" && window.innerWidth < 768
      const stackStepY = isCompact ? 12 : 16
      const stackStepZ = isCompact ? 22 : 30

      for (let i = 0; i < total; i++) {
        const card = cardRefs.current[i]
        const shade = shadeRefs.current[i]
        if (!card) continue

        const delta = i - clampedFloat

        if (isReduced) {
          const isCurrent = Math.round(clampedFloat) === i
          card.style.transform = "none"
          card.style.opacity = isCurrent ? "1" : "0"
          card.style.visibility = isCurrent ? "visible" : "hidden"
          card.style.pointerEvents = isCurrent ? "auto" : "none"
          card.style.zIndex = isCurrent ? String(total) : "0"
          if (shade) shade.style.opacity = "0"
          continue
        }

        // Card is monotonically layered so earlier cards flip IN FRONT of later cards
        card.style.zIndex = String(total - i)

        if (delta < 0) {
          // Flipping forward & down over the locked bottom spindle toward the viewer
          const t = -delta
          if (t >= 1.02) {
            card.style.opacity = "0"
            card.style.visibility = "hidden"
            card.style.pointerEvents = "none"
            card.style.transform = "translate3d(0, 0, 0) rotateX(-106deg)"
            if (shade) shade.style.opacity = "0.3"
          } else {
            const easedT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
            const angle = -(t * 0.45 + easedT * 0.55) * 106
            const opacity = t < 0.68 ? 1 : Math.max(0, 1 - (t - 0.68) / 0.26)

            card.style.visibility = "visible"
            card.style.opacity = opacity.toFixed(3)
            card.style.pointerEvents = t < 0.35 ? "auto" : "none"
            card.style.transform = `translate3d(0, 0, 0) rotateX(${angle.toFixed(2)}deg)`

            if (shade) {
              shade.style.opacity = Math.min(0.28, t * 0.34).toFixed(3)
            }
          }
        } else {
          // Waiting in the deck behind the active card — visibly stepping forward
          if (delta > 3.85) {
            card.style.opacity = "0"
            card.style.visibility = "hidden"
            card.style.pointerEvents = "none"
            card.style.transform = `translate3d(0, ${(-3.85 * stackStepY).toFixed(1)}px, ${(-3.85 * stackStepZ).toFixed(1)}px) scale(0.88)`
            if (shade) shade.style.opacity = "0.18"
          } else {
            const clamped = Math.min(delta, 3.85)
            const y = -clamped * stackStepY
            const z = -clamped * stackStepZ
            const scale = 1 - clamped * 0.032
            const opacity = delta <= 2.9 ? 1 : Math.max(0, 1 - (delta - 2.9) / 0.95)

            card.style.visibility = "visible"
            card.style.opacity = opacity.toFixed(3)
            card.style.pointerEvents = delta < 0.35 ? "auto" : "none"
            card.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(4)})`

            if (shade) {
              shade.style.opacity = Math.min(0.16, clamped * 0.055).toFixed(3)
            }
          }
        }
      }

      if (progressBarRef.current) {
        const pct = total > 1 ? ((clampedFloat + 1) / total) * 100 : 100
        progressBarRef.current.style.width = `${pct.toFixed(2)}%`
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
        applyCardTransforms(target, false)
        rafIdRef.current = 0
        lastTimeRef.current = 0
        return
      }

      // Frame-rate-independent exponential damping (silky 60Hz & 120Hz flip)
      const alpha = 1 - Math.exp(-dt * 12)
      const next = current + diff * alpha
      currentFloatRef.current = next
      applyCardTransforms(next, false)
      rafIdRef.current = requestAnimationFrame(tick)
    }

    rafIdRef.current = requestAnimationFrame(tick)
  }, [applyCardTransforms])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setReducedMotion(mq.matches)
    updateMotion()
    mq.addEventListener("change", updateMotion)
    return () => mq.removeEventListener("change", updateMotion)
  }, [])

  useEffect(() => {
    if (showAll || total <= 1) return

    if (reducedMotion) {
      applyCardTransforms(activeRef.current, true)
      return
    }

    const readTargetFromViewport = () => {
      const el = rootRef.current
      if (!el) return 0

      // Compact natural-flow scrub: ZERO sticky runway and ZERO extra blank space below.
      // Dynamically accounts for page bottom so Card 06 is reachable on any viewport height.
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const isMobile = window.innerWidth < 768
      const maxScrollY = Math.max(document.documentElement.scrollHeight - vh, 1)
      const elDocTop = rect.top + window.scrollY
      const minPossibleTop = elDocTop - maxScrollY

      const startTop = isMobile ? vh * 0.62 : Math.min(vh * 0.56, 520)
      const endTop = Math.max(isMobile ? 74 : 84, minPossibleTop + 24)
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
    applyCardTransforms(initial, false)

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
  }, [showAll, total, reducedMotion, applyCardTransforms, startAnimationLoop])

  const flipToIndex = (targetIndex: number) => {
    const wrapped = (targetIndex + total) % total

    if (reducedMotion) {
      activeRef.current = wrapped
      setActiveIndex(wrapped)
      applyCardTransforms(wrapped, true)
      return
    }

    // Smoothly riffle the physical 3D cards in place with zero scroll jump
    targetFloatRef.current = wrapped
    startAnimationLoop()
  }

  const goTo = (nextIndex: number) => flipToIndex(nextIndex)
  const handlePrev = () => flipToIndex(activeRef.current - 1)
  const handleNext = () => flipToIndex(activeRef.current + 1)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (showAll) return
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault()
      handleNext()
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault()
      handlePrev()
    }
  }

  if (showAll) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.modeBar}>
          <span className={styles.modeMeta}>Showing all {total} roles</span>
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className={styles.modeToggle}
          >
            <Layers size={14} />
            Switch to Rolodex
          </button>
        </div>
        <ol className={styles.fullList}>
          {items.map((item, idx) => (
            <li key={`${item.company}-${idx}`} className={styles.listRow}>
              <div className={styles.listRange}>{item.range}</div>
              <div className={styles.listContent}>
                <div className={styles.listRoleLine}>
                  <h3 className={styles.listRole}>{item.role}</h3>
                  <span className={styles.listCompany}>{item.company}</span>
                </div>
                <p className={styles.listSummary}>{item.summary}</p>
              </div>
              <div className={styles.listImpactCol}>
                <span className={styles.impactPill}>{item.impactTag}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={styles.wrapper}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Work history Rolodex"
    >
      <div className={styles.topRow}>
        <span className={styles.scrollHint}>Scroll or click tabs to flip cards</span>
      </div>

      {/* Die-cut Rolodex index rail */}
      <div className={styles.tabRail} role="tablist" aria-label="Select role card">
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex
          const num = String(idx + 1).padStart(2, "0")
          return (
            <button
              key={`${item.company}-${idx}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => goTo(idx)}
              className={`${styles.indexTab} ${isSelected ? styles.indexTabActive : ""}`}
            >
              <span className={styles.indexNum}>{num}</span>
              <span className={styles.indexCompany}>{item.company}</span>
            </button>
          )
        })}
      </div>

      {/* True 3D Stacked Rolodex Deck */}
      <div className={styles.deckStage}>
        <div className={styles.cardStack}>
          {items.map((item, idx) => {
            const num = String(idx + 1).padStart(2, "0")
            const isCurrent = idx === activeIndex
            return (
              <article
                key={`${item.company}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                role="tabpanel"
                aria-hidden={!isCurrent}
                className={styles.rolodexCard}
              >
                <div
                  ref={(el) => {
                    shadeRefs.current[idx] = el
                  }}
                  className={styles.cardShade}
                  aria-hidden="true"
                />

                <div className={styles.cardHeader}>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardNum}>
                      CARD {num} / {String(total).padStart(2, "0")}
                    </span>
                    <span className={styles.cardRange}>{item.range}</span>
                  </div>
                  <span className={styles.impactPill}>{item.impactTag}</span>
                </div>

                <div className={styles.cardMain}>
                  <div className={styles.roleLine}>
                    <h3 className={styles.roleTitle}>{item.role}</h3>
                    <span className={styles.companyName}>{item.company}</span>
                  </div>
                  <p className={styles.summary}>{item.summary}</p>
                </div>

                <div className={styles.punchRail} aria-hidden="true">
                  <span className={styles.punchNotch} />
                  <span className={styles.punchNotch} />
                </div>
              </article>
            )
          })}
        </div>

        {/* Desk Rolodex horizontal spindle + twin axle collars */}
        <div className={styles.spindleAssembly} aria-hidden="true">
          <div className={styles.spindle}>
            <div ref={progressBarRef} className={styles.spindleProgress} />
          </div>
          <div className={styles.axleCollars}>
            <span className={styles.axleCollar} />
            <span className={styles.axleCollar} />
          </div>
        </div>
      </div>

      {/* Tactile Controls + Recruiter "View all" toggle */}
      <div className={styles.controls}>
        <div className={styles.flipButtons}>
          <button
            type="button"
            onClick={handlePrev}
            className={styles.flipBtn}
            aria-label="Previous role card"
          >
            <ChevronLeft size={16} />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className={styles.flipBtnPrimary}
            aria-label="Next role card"
          >
            <span>Flip next</span>
            <ChevronRight size={16} />
          </button>
          <span className={styles.counter} aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowAll(true)}
          className={styles.modeToggle}
        >
          <List size={14} />
          View all as list
        </button>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Shuffle } from "lucide-react"
import styles from "./project-workbench-demos.module.css"

const TINY_VIEWS = [
  {
    id: "find",
    tab: "CLI · find",
    rows: [
      { key: "PROMPT", val: '"pdfs modified in last 7 days"', tone: "muted" as const },
      { key: "OUTPUT", val: "find . -name '*.pdf' -mtime -7", tone: "code" as const },
      { key: "RESULT", val: "93.94% exact match · 67M", tone: "pass" as const },
    ],
  },
  {
    id: "logs",
    tab: "CLI · logs",
    rows: [
      { key: "PROMPT", val: '"count 500s in app.log"', tone: "muted" as const },
      { key: "OUTPUT", val: "awk '$9>=500' app.log | wc -l", tone: "code" as const },
      { key: "RESULT", val: "exact syntax · SwiGLU", tone: "pass" as const },
    ],
  },
  {
    id: "train",
    tab: "Pretrain",
    rows: [
      { key: "HARDWARE", val: "M4 Mac Mini (24GB) · 13h", tone: "muted" as const },
      { key: "LOSS", val: "60.0 → 3.59 · 204.8M tokens", tone: "code" as const },
      { key: "COST", val: "< $0.50 power · replay gate", tone: "pass" as const },
    ],
  },
] as const

export function TinyLLMMicroDemo() {
  const [activeId, setActiveId] = useState<(typeof TINY_VIEWS)[number]["id"]>("find")
  const active = TINY_VIEWS.find((v) => v.id === activeId) ?? TINY_VIEWS[0]

  return (
    <div className={styles.frame} aria-label="Interactive TinyLLM CLI evaluation and training summary">
      <div className={styles.topBar}>
        <span className={styles.topLabel}>TINYLLM</span>
        <div className={styles.tabs} role="tablist" aria-label="Select TinyLLM view">
          {TINY_VIEWS.map((view) => {
            const isSelected = view.id === activeId
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveId(view.id)}
                onClick={() => setActiveId(view.id)}
                className={`${styles.tab} ${isSelected ? styles.tabActive : ""}`}
              >
                {view.tab}
              </button>
            )
          })}
        </div>
      </div>

      <div className={styles.grid} role="tabpanel">
        {active.rows.map((row) => (
          <div key={row.key} className={styles.row}>
            <span className={styles.rowKey}>{row.key}</span>
            {row.tone === "pass" ? (
              <span className={styles.rowHighlight}>
                {row.val} <span className={styles.pass}>✓</span>
              </span>
            ) : row.tone === "code" ? (
              <span className={styles.rowCode}>{row.val}</span>
            ) : (
              <span className={styles.rowMuted}>{row.val}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

const AGENTFT_RUNS = [
  {
    id: "pass",
    tab: "v2.4 Pass",
    rows: [
      { key: "SPREAD", val: "0.98 (+0.02)", badge: "PASS ✓", tone: "pass" as const },
      { key: "CITE", val: "1.00 ( 0.00)", badge: "PASS ✓", tone: "pass" as const },
      { key: "GATE", val: "0 regressions · ship ok", badge: "OPEN", tone: "pass" as const },
    ],
  },
  {
    id: "block",
    tab: "v2.5 Diff",
    rows: [
      { key: "SPREAD", val: "0.97 (-0.01)", badge: "PASS ✓", tone: "pass" as const },
      { key: "CITE", val: "0.81 (-0.19)", badge: "FAIL ✕", tone: "warn" as const },
      { key: "GATE", val: "blocked · trace af_94c2", badge: "HALT", tone: "warn" as const },
    ],
  },
] as const

export function AgentFTMicroDemo() {
  const [activeId, setActiveId] = useState<(typeof AGENTFT_RUNS)[number]["id"]>("pass")
  const active = AGENTFT_RUNS.find((r) => r.id === activeId) ?? AGENTFT_RUNS[0]

  return (
    <div className={styles.frame} aria-label="Interactive AgentFT regression gate diff">
      <div className={styles.topBar}>
        <span className={styles.topLabel}>EVAL GATE</span>
        <div className={styles.tabs} role="tablist" aria-label="Select AgentFT evaluation run">
          {AGENTFT_RUNS.map((run) => {
            const isSelected = run.id === activeId
            const isWarnSelected = isSelected && run.id === "block"
            return (
              <button
                key={run.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveId(run.id)}
                onClick={() => setActiveId(run.id)}
                className={`${styles.tab} ${
                  isWarnSelected
                    ? styles.tabWarn
                    : isSelected
                      ? styles.tabActive
                      : ""
                }`}
              >
                {run.tab}
              </button>
            )
          })}
        </div>
      </div>

      <div className={styles.grid} role="tabpanel">
        {active.rows.map((row) => (
          <div key={row.key} className={styles.diffRow}>
            <span className={styles.rowKey}>{row.key}</span>
            <span className={row.tone === "warn" ? styles.rowWarnText : styles.rowCode}>
              {row.val}
            </span>
            <span
              className={
                row.tone === "warn" ? styles.statusWarn : styles.statusPass
              }
            >
              {row.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const REGION_ORDERS: readonly (readonly [string, string, string, string])[] = [
  ["Kanto", "Johto", "Hoenn", "Sinnoh"],
  ["Hoenn", "Kanto", "Sinnoh", "Johto"],
  ["Sinnoh", "Hoenn", "Johto", "Kanto"],
  ["Johto", "Sinnoh", "Kanto", "Hoenn"],
  ["Kanto", "Hoenn", "Sinnoh", "Johto"],
  ["Hoenn", "Sinnoh", "Johto", "Kanto"],
  ["Sinnoh", "Kanto", "Hoenn", "Johto"],
  ["Johto", "Kanto", "Hoenn", "Sinnoh"],
  ["Kanto", "Sinnoh", "Johto", "Hoenn"],
  ["Hoenn", "Johto", "Kanto", "Sinnoh"],
  ["Sinnoh", "Johto", "Kanto", "Hoenn"],
  ["Johto", "Hoenn", "Sinnoh", "Kanto"],
  ["Kanto", "Johto", "Sinnoh", "Hoenn"],
  ["Hoenn", "Kanto", "Johto", "Sinnoh"],
  ["Sinnoh", "Hoenn", "Kanto", "Johto"],
  ["Johto", "Sinnoh", "Hoenn", "Kanto"],
  ["Kanto", "Hoenn", "Johto", "Sinnoh"],
  ["Hoenn", "Sinnoh", "Kanto", "Johto"],
  ["Sinnoh", "Kanto", "Johto", "Hoenn"],
  ["Johto", "Kanto", "Sinnoh", "Hoenn"],
  ["Kanto", "Sinnoh", "Hoenn", "Johto"],
  ["Hoenn", "Johto", "Sinnoh", "Kanto"],
  ["Sinnoh", "Johto", "Hoenn", "Kanto"],
  ["Johto", "Hoenn", "Kanto", "Sinnoh"],
]

interface ConcordMicroDemoProps {
  image: {
    src: string
    alt: string
    width: number
    height: number
  }
}

export function ConcordMicroDemo({ image }: ConcordMicroDemoProps) {
  const [orderIndex, setOrderIndex] = useState(0)
  const order = REGION_ORDERS[orderIndex]

  const shuffleOrder = () => {
    setOrderIndex((prev) => (prev + 1) % REGION_ORDERS.length)
  }

  return (
    <div className={styles.concordFrame} aria-label="Interactive Pokémon Legacy Concord campaign order preview">
      <div className={styles.concordInner}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className={styles.concordThumb}
          loading="lazy"
        />

        <div className={styles.concordSpec}>
          <div className={styles.concordHeader}>
            <span className={styles.specKicker}>
              ORDER {String(orderIndex + 1).padStart(2, "0")} / 24
            </span>
            <button
              type="button"
              onClick={shuffleOrder}
              className={styles.shuffleBtn}
              aria-label="Cycle through the 24 playable four-region campaign orders"
            >
              <Shuffle size={12} />
              <span>Shuffle</span>
            </button>
          </div>

          <ol className={styles.routeList} aria-live="polite">
            {order.map((region, idx) => (
              <li key={region} className={styles.routeItem}>
                <span className={styles.routeStep}>{idx + 1}</span>
                <span className={styles.routeRegion}>{region}</span>
                <span className={styles.routeScale}>Lv.{14 + idx * 22}</span>
              </li>
            ))}
          </ol>

          <span className={styles.specVerified}>
            <span className={styles.verifiedDot} />
            256 Gym variants · ARM tests
          </span>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import styles from "./provenance-micro-demo.module.css"

const TRACES = [
  {
    id: "dscr",
    label: "DSCR",
    value: "1.38x",
    source: "Audit FY24 · p.14 ($4.28M)",
    rule: "min_dscr >= 1.20x",
    citation: "memo [fact_04]",
  },
  {
    id: "net_assets",
    label: "Net Assets",
    value: "$1.92M",
    source: "Audit FY24 · p.09 ($1.92M)",
    rule: "assets - liab = net_assets",
    citation: "memo [fact_11]",
  },
] as const

export default function ProvenanceMicroDemo() {
  const [activeId, setActiveId] = useState<(typeof TRACES)[number]["id"]>("dscr")
  const active = TRACES.find((t) => t.id === activeId) ?? TRACES[0]

  return (
    <div className={styles.frame} aria-label="Interactive Provenance source-citation trace">
      <div className={styles.topBar}>
        <span className={styles.topLabel}>TRACE</span>
        <div className={styles.tabs} role="tablist" aria-label="Select financial metric to trace">
          {TRACES.map((item) => {
            const isSelected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`${styles.tab} ${isSelected ? styles.tabActive : ""}`}
              >
                <span className={styles.tabKey}>{item.label}</span>
                <span className={styles.tabVal}>{item.value}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className={styles.traceGrid} role="tabpanel">
        <div className={styles.traceRow}>
          <span className={styles.rowKey}>SOURCE</span>
          <span className={styles.rowHighlight}>{active.source}</span>
        </div>
        <div className={styles.traceRow}>
          <span className={styles.rowKey}>CHECK</span>
          <span className={styles.rowCode}>
            {active.rule} <span className={styles.pass}>✓</span>
          </span>
        </div>
        <div className={styles.traceRow}>
          <span className={styles.rowKey}>MEMO</span>
          <span className={styles.rowMuted}>{active.citation}</span>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"
import { ArrowRight, ArrowUpRight, BookOpen, ExternalLink, Gamepad2, Github, Package } from "lucide-react"
import type { Project, ProjectLink } from "@/content/portfolio"
import ProvenanceMicroDemo from "@/components/provenance-micro-demo"
import styles from "./work-card.module.css"

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "provenance") {
    return (
      <div className={`${styles.mediaFrame} ${styles.mediaFrameInteractive}`}>
        <ProvenanceMicroDemo />
      </div>
    )
  }

  if (project.visual === "concord" && project.image) {
    return (
      <div className={`${styles.mediaFrame} ${styles.concordMatte}`}>
        <div className={styles.concordInner}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            className={styles.concordThumb}
            loading="lazy"
          />
          <div className={styles.concordSpec} aria-hidden="true">
            <span className={styles.specKicker}>GBA · C / ARM</span>
            <span className={styles.specMain}>4 Regions</span>
            <span className={styles.specLine}>24 campaign orders</span>
            <span className={styles.specLine}>versioned save format</span>
            <span className={styles.specVerified}>
              <span className={styles.verifiedDot} />
              mGBA ARM suite
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (project.visual === "tiny-llm") {
    return (
      <div className={`${styles.mediaFrame} ${styles.schematic}`}>
        <svg viewBox="0 0 420 200" className={styles.svg} role="img" aria-label="TinyLLM training curve and accuracy metrics">
          <rect x="0" y="0" width="420" height="200" fill="#F2EFE9" />
          <g stroke="#E2DDD3" strokeWidth="1">
            <line x1="24" y1="46" x2="396" y2="46" />
            <line x1="24" y1="86" x2="396" y2="86" />
            <line x1="24" y1="126" x2="396" y2="126" />
            <line x1="24" y1="164" x2="396" y2="164" />
          </g>
          <text x="24" y="29" fontSize="12.5" fill="#57534C" fontFamily="monospace">67M PARAMS · M4 MAC MINI</text>
          <path
            d="M28 58 C 86 64, 122 114, 184 134 C 242 150, 304 154, 392 156"
            fill="none"
            stroke="#8D867A"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M28 154 C 92 142, 150 92, 222 64 C 280 48, 336 46, 392 45"
            fill="none"
            stroke="#1F4E3D"
            strokeWidth="2.6"
          />
          <circle cx="392" cy="45" r="4.5" fill="#1F4E3D" />
          <rect x="200" y="64" width="192" height="48" rx="4" fill="#FAF9F5" stroke="#D5CEC2" />
          <text x="214" y="83" fontSize="11.5" fill="#57534C" fontFamily="monospace">CLI EXACT MATCH</text>
          <text x="214" y="102" fontSize="14.5" fill="#141413" fontWeight="600" fontFamily="monospace">93.94% · SwiGLU</text>
          <text x="24" y="186" fontSize="12" fill="#57534C" fontFamily="monospace">step 0</text>
          <text x="158" y="186" fontSize="12" fill="#57534C" fontFamily="monospace">replay buffer</text>
          <text x="322" y="186" fontSize="12" fill="#57534C" fontFamily="monospace">eval gate</text>
        </svg>
      </div>
    )
  }

  return (
    <div className={`${styles.mediaFrame} ${styles.schematic}`}>
      <svg viewBox="0 0 420 200" className={styles.svg} role="img" aria-label="AgentFT async evaluation trace">
        <rect x="0" y="0" width="420" height="200" fill="#F2EFE9" />
        <rect x="18" y="18" width="384" height="164" rx="4" fill="#FAF9F5" stroke="#D5CEC2" />
        <line x1="18" y1="54" x2="402" y2="54" stroke="#E4DFD5" />
        <text x="32" y="41" fontSize="12.5" fill="#57534C" fontFamily="monospace">$ agentft run --compare base</text>
        <text x="32" y="84" fontSize="13" fill="#1F4E3D" fontFamily="monospace">PASS</text>
        <text x="78" y="84" fontSize="13" fill="#141413" fontFamily="monospace">balance_sheet  0.98 (+0.02)</text>
        <text x="32" y="112" fontSize="13" fill="#1F4E3D" fontFamily="monospace">PASS</text>
        <text x="78" y="112" fontSize="13" fill="#141413" fontFamily="monospace">citations      1.00 ( 0.00)</text>
        <text x="32" y="140" fontSize="13" fill="#57534C" fontFamily="monospace">GATE</text>
        <text x="78" y="140" fontSize="13" fill="#43403A" fontFamily="monospace">regressions    0 blocked</text>
        <line x1="32" y1="154" x2="388" y2="154" stroke="#E4DFD5" />
        <text x="32" y="172" fontSize="12" fill="#57534C" fontFamily="monospace">trace af_94c2 · PyPI</text>
      </svg>
    </div>
  )
}

function LinkIcon({ type }: { type: ProjectLink["type"] }) {
  switch (type) {
    case "github":
      return <Github size={14} />
    case "pypi":
    case "npm":
      return <Package size={14} />
    case "blog":
    case "case-study":
    case "writeup":
      return <BookOpen size={14} />
    case "playtest":
      return <Gamepad2 size={14} />
    default:
      return <ExternalLink size={14} />
  }
}

export default function WorkCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0")

  return (
    <article className={styles.card}>
      <div className={styles.indexRow}>
        <span className={styles.indexNum}>{num}</span>
        <span className={styles.label}>{project.label}</span>
      </div>

      <ProjectVisual project={project} />

      <div className={styles.body}>
        <h3 className={styles.title}>{project.name}</h3>
        <p className={styles.impact}>{project.impactStatement}</p>
        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.metricRow}>
          <span className={styles.metric}>
            <span className={styles.metricDot} aria-hidden="true" />
            {project.metric}
          </span>
        </div>

        <div className={styles.footer}>
          <p className={styles.stack}>{project.stack.join(" · ")}</p>
          <div className={styles.links}>
            {project.links.map((link, idx) => {
              const isPrimary = idx === 0
              const isInternal = link.href.startsWith("/")
              const ariaLabel = `${project.name} — ${link.label}`
              const className = isPrimary ? styles.linkPrimary : styles.link

              if (isInternal) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={className}
                    aria-label={ariaLabel}
                  >
                    <LinkIcon type={link.type} />
                    <span>{link.label}</span>
                    {isPrimary && <ArrowRight size={13} />}
                  </Link>
                )
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  aria-label={ariaLabel}
                >
                  <LinkIcon type={link.type} />
                  <span>{link.label}</span>
                  <ArrowUpRight size={12} className={styles.extArrow} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </article>
  )
}

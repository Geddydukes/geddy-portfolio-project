import Link from "next/link"
import { ArrowRight, ArrowUpRight, BookOpen, ExternalLink, Gamepad2, Github, Package } from "lucide-react"
import type { Project, ProjectLink } from "@/content/portfolio"
import ProvenanceMicroDemo from "@/components/provenance-micro-demo"
import {
  AgentFTMicroDemo,
  ConcordMicroDemo,
  TinyLLMMicroDemo,
} from "@/components/project-workbench-demos"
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
      <div className={`${styles.mediaFrame} ${styles.mediaFrameInteractive}`}>
        <ConcordMicroDemo image={project.image} />
      </div>
    )
  }

  if (project.visual === "tiny-llm") {
    return (
      <div className={`${styles.mediaFrame} ${styles.mediaFrameInteractive}`}>
        <TinyLLMMicroDemo />
      </div>
    )
  }

  return (
    <div className={`${styles.mediaFrame} ${styles.mediaFrameInteractive}`}>
      <AgentFTMicroDemo />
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

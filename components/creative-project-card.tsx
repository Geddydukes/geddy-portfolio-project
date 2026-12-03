import Link from "next/link"
import { ExternalLink, Gamepad2, Github } from "lucide-react"
import type { CreativeProject } from "@/content/creative"
import styles from "./featured-project-card.module.css"

function LinkIcon({ href, label }: { href: string; label: string }) {
  if (href.includes("github.com")) return <Github size={15} />
  if (href.startsWith("/")) return <Gamepad2 size={15} aria-label={label} />
  return <ExternalLink size={15} />
}

export default function CreativeProjectCard({
  name,
  label,
  kind,
  impactStatement,
  description,
  highlights,
  stack,
  links,
  image,
  disclaimer,
}: CreativeProject) {
  return (
    <article className={styles.card}>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className={styles.bannerImage}
        />
      )}
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <h1 className={styles.title}>{name}</h1>
        <p className={styles.kind}>{kind}</p>
        <p className={styles.impactStatement}>{impactStatement}</p>
      </div>

      <div className={styles.content}>
        <p className={styles.description}>{description}</p>

        <div className={styles.capabilitiesSection}>
          <h2 className={styles.capabilitiesTitle}>Design &amp; engineering highlights</h2>
          <ul className={styles.capabilitiesList}>
            {highlights.map((item, index) => (
              <li key={index} className={styles.capability}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {disclaimer && <p className={styles.disclaimer}>{disclaimer}</p>}

      <div className={styles.footer}>
        <div className={styles.stackSection}>
          <span className={styles.techLabel}>Tech:</span>
          <span className={styles.techStack}>{stack.join(" · ")}</span>
        </div>

        <div className={styles.linksSection}>
          <span className={styles.linksLabel}>Links:</span>
          <div className={styles.links}>
            {links.map((link, index) =>
              link.href.startsWith("/") ? (
                <Link key={index} href={link.href} className={styles.linkButton}>
                  <LinkIcon href={link.href} label={link.label} />
                  {link.label}
                </Link>
              ) : (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkButton}
                >
                  <LinkIcon href={link.href} label={link.label} />
                  {link.label}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

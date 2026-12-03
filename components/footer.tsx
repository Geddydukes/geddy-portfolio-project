import Link from "next/link"
import { me } from "@/content/portfolio"
import styles from "./footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={styles.name}>{me.name}</span>
            <span className={styles.sep} aria-hidden="true">·</span>
            <span className={styles.meta}>SF Bay Area</span>
          </div>
          <div className={styles.links}>
            <a href={`mailto:${me.email}`} className={styles.link}>
              {me.email}
            </a>
            <a
              href={me.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label="Geddy Dukes GitHub profile"
            >
              GitHub
            </a>
            <a
              href={me.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label="Geddy Dukes LinkedIn profile"
            >
              LinkedIn
            </a>
            <Link href="/blog" className={styles.link}>
              Writing
            </Link>
            <Link href="/creative" className={styles.link}>
              Creative
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"
import { me } from "@/content/portfolio"
import styles from "./hero.module.css"

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.primary}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowName}>{me.name}</span>
              <span aria-hidden="true"> · </span>
              <span>{me.roleLine}</span>
            </p>
            <h1 className={styles.title}>
              {me.headlineLead}{" "}
              <span className={styles.titleAccent}>{me.headlineAccent}</span>
            </h1>
            <p className={styles.intro}>{me.intro}</p>

            <div className={styles.actions}>
              <a href={`mailto:${me.email}`} className={styles.primaryBtn}>
                <Mail size={15} strokeWidth={1.8} />
                Email me
              </a>
              <Link href="/blog" className={styles.secondaryBtn}>
                Read my writing
              </Link>
              <div className={styles.inlineLinks}>
                <a
                  href={me.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.textLink}
                  aria-label="Geddy Dukes on GitHub"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
                <a
                  href={me.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.textLink}
                  aria-label="Geddy Dukes on LinkedIn"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <aside className={styles.marginNote} aria-label="Working principle and current focus">
            <div className={styles.noteHeader}>
              <span className={styles.noteDot} aria-hidden="true" />
              <span className={styles.noteLabel}>Working principle</span>
            </div>
            <blockquote className={styles.quote}>
              &ldquo;{me.principleQuote}&rdquo;
            </blockquote>
            <Link href={me.principleHref} className={styles.quoteLink}>
              {me.principleSource} →
            </Link>

            <div className={styles.divider} />

            <p className={styles.nowHeading}>Right now</p>
            <dl className={styles.nowList}>
              {me.now.map((item) => (
                <div key={item.label} className={styles.nowRow}>
                  <dt className={styles.nowKey}>{item.label}</dt>
                  <dd className={styles.nowVal}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}

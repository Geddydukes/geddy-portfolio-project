import Link from "next/link"
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react"
import Hero from "@/components/hero"
import WorkCard from "@/components/work-card"
import AnalyticsTracker from "@/components/analytics-tracker"
import { contactInfo, experience, me, projects, story } from "@/content/portfolio"
import { blogPosts } from "@/content/blog"
import styles from "./page.module.css"

export default function Home() {
  const featuredWork = projects.filter((project) => project.featured)

  return (
    <div className={styles.page}>
      <AnalyticsTracker page="home" />
      <Hero />

      {/* How I Got Here */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.sectionLabelCol}>
              <p className={styles.kicker}>Background</p>
              <h2 className={styles.sectionHeading}>{story.heading}</h2>
            </div>
            <div className={styles.storyBody}>
              {story.paragraphs.map((paragraph, index) => (
                <p key={index} className={styles.storyParagraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work — 2x2 shared hairline ledger grid */}
      <section id="work" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.kicker}>Selected work</p>
              <h2 className={styles.sectionHeading}>Things I&apos;ve built</h2>
            </div>
            <Link href="/creative" className={styles.sectionLink}>
              Creative builds <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.workGrid}>
            {featuredWork.map((project, index) => (
              <WorkCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Selected Writing */}
      <section id="writing" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.kicker}>Writing</p>
              <h2 className={styles.sectionHeading}>Selected writing</h2>
            </div>
            <Link href="/blog" className={styles.sectionLink}>
              All writing <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.writingList}>
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={styles.writingRow}
                aria-label={post.title}
              >
                <div className={styles.writingDate}>
                  <span>{post.tags[0] ?? "Essay"}</span>
                  <span className={styles.writingTime}>{post.readingTime}</span>
                </div>
                <div className={styles.writingMain}>
                  <h3 className={styles.writingTitle}>{post.title}</h3>
                  <p className={styles.writingExcerpt}>{post.excerpt}</p>
                </div>
                <span className={styles.writingArrow} aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Career Path — 3-column scannable timeline */}
      <section id="path" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.kicker}>Experience</p>
              <h2 className={styles.sectionHeading}>Where I&apos;ve worked</h2>
            </div>
            <a
              href={me.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sectionLink}
              aria-label="Full work history for Geddy Dukes on LinkedIn"
            >
              Full history on LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>

          <ol className={styles.timeline}>
            {experience.map((item, index) => (
              <li key={`${item.company}-${index}`} className={styles.timelineRow}>
                <div className={styles.timelineRange}>{item.range}</div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineRoleLine}>
                    <h3 className={styles.timelineRole}>{item.role}</h3>
                    <span className={styles.timelineCompany}>{item.company}</span>
                  </div>
                  <p className={styles.timelineSummary}>{item.summary}</p>
                </div>
                <div className={styles.timelineImpactCol}>
                  <span className={styles.timelineImpact}>{item.impactTag}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Un-boxed Contact section breathing directly on paper */}
      <section id="contact" className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactRow}>
            <div className={styles.contactText}>
              <p className={styles.kicker}>Contact</p>
              <h2 className={styles.contactHeading}>{contactInfo.heading}</h2>
              <p className={styles.contactBody}>{contactInfo.body}</p>
            </div>
            <div className={styles.contactActions}>
              <a href={`mailto:${me.email}`} className={styles.contactPrimary}>
                <Mail size={15} />
                {me.email}
              </a>
              <span className={styles.contactMeta}>{contactInfo.location}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

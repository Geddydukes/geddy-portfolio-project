import type { Metadata } from "next"
import BlogCard from "@/components/blog-card"
import AnalyticsTracker from "@/components/analytics-tracker"
import { blogPosts } from "@/content/blog"
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Writing | Geddy Dukes",
  description:
    "Technical essays and field notes on audit-first AI systems, training small language models from scratch, and building software for regulated workflows.",
}

export default function BlogPage() {
  return (
    <div className={styles.pageWrapper}>
      <AnalyticsTracker page="blog" />
      <section className={styles.heroSection}>
        <div className="container">
          <p className={styles.kicker}>Writing &amp; field notes</p>
          <h1 className={styles.title}>Essays on building reliable systems</h1>
          <p className={styles.subtitle}>
            Long-form notes on training small models on modest hardware, neuro-symbolic architecture, and shipping AI where errors actually cost something.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          {blogPosts.length > 0 ? (
            <div className={styles.postsGrid}>
              {blogPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p className={styles.emptyStateText}>No essays published yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

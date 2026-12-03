import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { BlogPost } from "@/content/blog"
import styles from "./blog-card.module.css"

interface BlogCardProps {
  post: BlogPost
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card} aria-label={post.title}>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{formatDate(post.publishedAt)}</span>
          <span className={styles.metaSeparator}>·</span>
          <span>{post.readingTime}</span>
        </div>

        <h2 className={styles.title}>{post.title}</h2>
        <p className={styles.excerpt}>{post.excerpt}</p>

        <div className={styles.tagsContainer}>
          {post.tags.slice(0, 4).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.readMore}>
          <span>Read essay</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </Link>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { getBlogPost, blogPosts } from "@/content/blog"
import BlogPostContent from "./blog-post-content"
import styles from "./page.module.css"

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

interface PageProps {
  params: { slug: string }
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPost(params.slug)
  if (!post) {
    return { title: "Post Not Found | Geddy Dukes" }
  }
  return {
    title: `${post.title} | Geddy Dukes`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPost(params.slug)

  if (!post) {
    return (
      <div className={styles.pageWrapper}>
        <div className="container">
          <div className={styles.notFound}>
            <h1 className={styles.notFoundTitle}>Post Not Found</h1>
            <p className={styles.notFoundText}>
              The essay you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link href="/blog" className={styles.notFoundLink}>
              ← Back to Writing
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return <BlogPostContent post={post} />
}

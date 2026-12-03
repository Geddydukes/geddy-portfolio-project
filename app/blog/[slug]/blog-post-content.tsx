"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Check, Clock, Linkedin, Share2, Twitter } from "lucide-react"
import { BlogPost } from "@/content/blog"
import AnalyticsTracker from "@/components/analytics-tracker"
import styles from "./page.module.css"

function generateHeaderId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

function parseMarkdown(content: string): string {
  let html = content

  const codeBlocks: string[] = []
  const mermaidBlocks: string[] = []

  html = html.replace(/```mermaid\n([\s\S]*?)```/g, (_, mermaidCode) => {
    const index = mermaidBlocks.length
    mermaidBlocks.push(mermaidCode.trim())
    return `___MERMAID_BLOCK_${index}___`
  })

  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const index = codeBlocks.length
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
    const langClass = lang ? ` class="language-${lang}"` : ""
    codeBlocks.push(`<pre><code${langClass}>${escaped}</code></pre>`)
    return `___CODE_BLOCK_${index}___`
  })

  const inlineCodes: string[] = []
  html = html.replace(/`([^`]+)`/g, (_, code) => {
    const index = inlineCodes.length
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
    inlineCodes.push(`<code>${escaped}</code>`)
    return `___INLINE_CODE_${index}___`
  })

  const refImageRegex = /\[([^\]]+)\]:\s*<([^>]+)>/g
  const imageRefs: { [key: string]: string } = {}
  let match
  while ((match = refImageRegex.exec(content)) !== null) {
    imageRefs[match[1]] = match[2]
  }

  html = html.replace(/!\[([^\]]*)\]\[([^\]]+)\]/g, (_, alt, ref) => {
    const src = imageRefs[ref]
    if (src) {
      return `<img src="${src}" alt="${alt || ref}" />`
    }
    return `[Image: ${ref}]`
  })

  html = html.replace(/\[([^\]]+)\]:\s*<[^>]+>/g, "")

  html = html.replace(/^### (.*$)/gim, (_, headerText) => {
    const id = generateHeaderId(headerText)
    return `<h3 id="${id}">${headerText}</h3>`
  })
  html = html.replace(/^## (.*$)/gim, (_, headerText) => {
    const id = generateHeaderId(headerText)
    return `<h2 id="${id}">${headerText}</h2>`
  })
  html = html.replace(/^# (.*$)/gim, (_, headerText) => {
    const id = generateHeaderId(headerText)
    return `<h1 id="${id}">${headerText}</h1>`
  })

  html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>")
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>")

  html = html.replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>")

  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
    if (href.startsWith("#")) {
      return `<a href="${href}">${text}</a>`
    }
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
  })

  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
  html = html.replace(/^---$/gim, "<hr />")

  html = html.replace(/^\* (.*$)/gim, "<li>$1</li>")
  html = html.replace(/^- (.*$)/gim, "<li>$1</li>")
  html = html.replace(/^\d+\. (.*$)/gim, "<li>$1</li>")
  html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>")

  const lines = html.split("\n")
  html = lines
    .map((line) => {
      const trimmed = line.trim()
      if (
        trimmed &&
        !trimmed.startsWith("<h") &&
        !trimmed.startsWith("<ul") &&
        !trimmed.startsWith("<li") &&
        !trimmed.startsWith("<pre") &&
        !trimmed.startsWith("<blockquote") &&
        !trimmed.startsWith("<hr") &&
        !trimmed.startsWith("<img") &&
        !trimmed.startsWith("<div") &&
        !trimmed.startsWith("___")
      ) {
        return `<p>${trimmed}</p>`
      }
      return line
    })
    .join("\n")

  html = html.replace(/<p><\/p>/g, "")

  inlineCodes.forEach((code, index) => {
    html = html.replace(`___INLINE_CODE_${index}___`, code)
  })
  codeBlocks.forEach((block, index) => {
    html = html.replace(`___CODE_BLOCK_${index}___`, block)
  })
  mermaidBlocks.forEach((code, index) => {
    html = html.replace(
      `___MERMAID_BLOCK_${index}___`,
      `<div class="mermaid">${code}</div>`
    )
  })

  return html
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}

interface BlogPostContentProps {
  post: BlogPost
}

export default function BlogPostContent({ post }: BlogPostContentProps) {
  const [shareUrl, setShareUrl] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setShareUrl(window.location.href)

    const initMermaid = async () => {
      const mermaidElements = document.querySelectorAll(".mermaid")
      if (mermaidElements.length > 0) {
        const mermaid = (await import("mermaid")).default
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          themeVariables: {
            primaryColor: "#F3EFE7",
            primaryTextColor: "#1A1917",
            primaryBorderColor: "#1F4E3D",
            lineColor: "#48453E",
            secondaryColor: "#FAF8F4",
            tertiaryColor: "#FFFFFF",
            background: "#FFFFFF",
            mainBkg: "#FAF8F4",
            secondBkg: "#F3EFE7",
            textColor: "#1A1917",
            nodeBorder: "#1F4E3D",
            clusterBkg: "#F3EFE7",
            clusterBorder: "#CFC6B5",
            edgeLabelBackground: "#FAF8F4",
          },
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: "basis",
          },
        })

        try {
          await mermaid.run({ nodes: Array.from(mermaidElements) as HTMLElement[] })
        } catch (error) {
          console.error("Mermaid rendering error:", error)
        }
      }
    }

    const timer = setTimeout(initMermaid, 100)
    return () => clearTimeout(timer)
  }, [post.content])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  return (
    <div className={styles.pageWrapper}>
      <AnalyticsTracker slug={post.slug} />
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerInner}>
            <Link href="/blog" className={styles.backLink}>
              <ArrowLeft size={15} />
              Back to Writing
            </Link>

            <div className={styles.meta}>
              <span className={styles.metaItem}>
                <Calendar size={13} />
                {formatDate(post.publishedAt)}
              </span>
              <span className={styles.metaSeparator}>·</span>
              <span className={styles.metaItem}>
                <Clock size={13} />
                {post.readingTime}
              </span>
            </div>

            <h1 className={styles.title}>{post.title}</h1>

            <div className={styles.tagsContainer}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          <article
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
          />

          <div className={styles.shareSection}>
            <p className={styles.shareTitle}>Share this essay</p>
            <div className={styles.shareButtons}>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shareButton}
              >
                <Twitter size={15} />
                X / Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shareButton}
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <button type="button" className={styles.shareButton} onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

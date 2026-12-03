import Link from "next/link"
import type { CreativeProject } from "@/content/creative"
import styles from "./featured-project-card.module.css"

export default function CreativeListCard({
  slug,
  name,
  label,
  kind,
  impactStatement,
  image,
}: CreativeProject) {
  return (
    <Link href={`/creative/${slug}`} className={styles.card} aria-label={name}>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className={styles.bannerImage}
        />
      )}
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title}>{name}</h2>
      <p className={styles.kind}>{kind}</p>
      <p className={styles.impactStatement}>{impactStatement}</p>
      <span className={styles.readMoreLink}>Read project notes →</span>
    </Link>
  )
}

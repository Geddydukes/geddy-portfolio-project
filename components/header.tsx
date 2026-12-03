"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import styles from "./header.module.css"

const navItems = [
  { label: "Work", href: "/#work", matchPrefix: null },
  { label: "Writing", href: "/blog", matchPrefix: "/blog" },
  { label: "Creative", href: "/creative", matchPrefix: "/creative" },
  { label: "Path", href: "/#path", matchPrefix: null },
  { label: "Contact", href: "/#contact", matchPrefix: null },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isActive = (matchPrefix: string | null) => {
    if (!matchPrefix) return false
    if (matchPrefix === "/creative" && pathname.startsWith("/playtest")) return true
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`)
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Geddy Dukes
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className={styles.mobileButton}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="site-nav"
        >
          {isOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
        </button>

        {isOpen && (
          <div
            className={styles.scrim}
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />
        )}

        <nav id="site-nav" className={`${styles.nav} ${isOpen ? styles.navOpen : ""}`}>
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const active = isActive(item.matchPrefix)
              return (
                <li key={item.label} className={styles.navItem}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

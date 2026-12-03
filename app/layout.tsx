import type React from "react"
import type { Metadata } from "next"
import { Inter, Newsreader, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import styles from "./layout.module.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: false,
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://geddydukes.com"),
  title: "Geddy Dukes — ML & Sales Engineer",
  description:
    "ML and Sales Engineer building auditable AI systems for regulated work. Previously underwrote $3M community-development loans and managed $100M in housing & catalytic capital programs.",
  openGraph: {
    type: "website",
    url: "https://geddydukes.com",
    siteName: "Geddy Dukes",
    title: "Geddy Dukes — ML & Sales Engineer",
    description:
      "AI systems for messy, regulated work where hallucinations aren't an option. Building at Danti; previously CDFI credit underwriting & catalytic capital.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geddy Dukes — ML & Sales Engineer",
    description:
      "AI systems for messy, regulated work where hallucinations aren't an option.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className={styles.body}>
        <a href="#main-content" className="skipLink">
          Skip to main content
        </a>
        <div className={styles.layoutWrapper}>
          <Header />
          <main id="main-content" className={styles.main}>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

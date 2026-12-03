import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Geddy Dukes — ML & Sales Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F4",
          color: "#1A1917",
          padding: "72px 84px",
          borderTop: "12px solid #1F4E3D",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#1F4E3D",
            fontFamily: "monospace",
          }}
        >
          <span>GEDDY DUKES</span>
          <span>ML &amp; SALES ENGINEER · SF BAY AREA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.12,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              maxWidth: 980,
            }}
          >
            AI systems for messy, regulated work where hallucinations aren&apos;t an option.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#48453E",
              fontFamily: "sans-serif",
              maxWidth: 900,
            }}
          >
            Geospatial AI &amp; Sales Engineering at Danti · Ex-CDFI Credit Analyst ($3M deals, $100M programs) · Provenance, TinyLLM &amp; AgentFT
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E4DDD0",
            paddingTop: 24,
            fontSize: 22,
            color: "#57534C",
            fontFamily: "monospace",
          }}
        >
          <span>geddydukes.com</span>
          <span style={{ color: "#1F4E3D" }}>Deterministic math · Auditable AI</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

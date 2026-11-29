import { ImageResponse } from "next/og";

// Branded 1200x630 share image for /cyber-monday-deals. No third-party art.
export const dynamic = "force-static";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0f172a",
          color: "#f8fafc",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#fbbf24",
          }}
        >
          Gadgets Finds
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            letterSpacing: -1.5,
            marginTop: 24,
            lineHeight: 1.12,
          }}
        >
          The Best Cyber Monday
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            letterSpacing: -1.5,
            lineHeight: 1.12,
          }}
        >
          Tech Deals
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, color: "#fbbf24", marginTop: 12 }}>Starting at 40% Off</div>
        <div style={{ fontSize: 26, marginTop: 36, color: "#cbd5e1" }}>www.gadgets-finds.com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

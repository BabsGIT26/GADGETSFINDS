import { ImageResponse } from "next/og";

// Branded 1200x630 share image for /black-friday-50-off. No third-party art.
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
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: -2,
            marginTop: 24,
            lineHeight: 1.1,
          }}
        >
          Black Friday Deals
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: "#fbbf24", marginTop: 8 }}>50% Off or More</div>
        <div style={{ fontSize: 26, marginTop: 36, color: "#cbd5e1" }}>www.gadgets-finds.com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

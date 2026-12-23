import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          padding: "64px",
          background: "linear-gradient(135deg, #070E1A 0%, #0A1628 60%, #1E3A8A 100%)",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, fontWeight: 800 }}>
            <span>ADS</span>
            <span style={{ color: "#60A5FA", marginLeft: 10 }}>PULSE</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#93C5FD",
              border: "1px solid rgba(147,197,253,0.35)",
              borderRadius: 999,
              padding: "8px 18px",
            }}
          >
            EUROPEAN MEDIA BUYING
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 800, lineHeight: 1.08 }}>
            Data-driven user acquisition at global scale.
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#CBD5E1" }}>
            Performance Marketing • Creative Strategy • Analytics &amp; CRO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            fontSize: 20,
            color: "#93C5FD",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
          }}
        >
          <span>2019</span>
          <span>•</span>
          <span>35+ Markets</span>
          <span>•</span>
          <span>DE / PL / CZ / IT</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

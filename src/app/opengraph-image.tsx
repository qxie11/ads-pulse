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
          background: "#FFFFFF",
          color: "#0A1628",
          borderTop: "8px solid #1D4ED8",
        }}
      >
        {/* Left Column: Hero Copy */}
        <div
          style={{
            width: "58%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 48px 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#0A1628",
                color: "#60A5FA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              P
            </div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 800 }}>
              <span>ADS</span>
              <span style={{ color: "#1D4ED8", marginLeft: 8 }}>PULSE</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                fontSize: 14,
                fontWeight: 700,
                color: "#1D4ED8",
                background: "#EFF6FF",
                border: "1px solid #BFDBFE",
                borderRadius: 999,
                padding: "6px 16px",
              }}
            >
              EUROPEAN PERFORMANCE MARKETING
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.08,
                color: "#0A1628",
              }}
            >
              Data-driven user acquisition at global scale.
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 19,
                color: "#475569",
                lineHeight: 1.4,
              }}
            >
              Empirical testing, creative strategy, and strict unit-economics accountability since 2019.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#0A1628",
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: 700,
              padding: "14px 28px",
              borderRadius: 12,
            }}
          >
            Launch a Campaign →
          </div>
        </div>

        {/* Right Column: Navy 3D Card */}
        <div
          style={{
            width: "42%",
            height: "100%",
            background: "#F8FAFC",
            borderLeft: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 40,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 28,
              background: "linear-gradient(145deg, #0A1628 0%, #1E3A8A 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              padding: 32,
              boxShadow: "0 24px 48px -12px rgba(10, 22, 40, 0.35)",
            }}
          >
            {/* Stylized 3D Wireframe Globe */}
            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: 999,
                border: "2px solid rgba(96, 165, 250, 0.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(10,22,40,0) 70%)",
              }}
            >
              <div
                style={{
                  width: 130,
                  height: 130,
                  borderRadius: 999,
                  border: "1.5px dashed rgba(147, 197, 253, 0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                35+
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 18,
                color: "#93C5FD",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              <span>2019</span>
              <span>•</span>
              <span>DE / PL / CZ / IT</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(isValidLocale(locale) ? locale : "en");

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
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            ADS <span style={{ color: "#60A5FA", marginLeft: 8 }}>PULSE</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#93C5FD",
              border: "1px solid rgba(147,197,253,0.35)",
              borderRadius: 999,
              padding: "8px 18px",
              textTransform: "uppercase",
            }}
          >
            {locale.toUpperCase()} • EU
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            {dict.hero.titleStart} {dict.hero.titleAccent}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#CBD5E1",
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            {dict.hero.badge}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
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
          <span>•</span>
          <span>adspulse.eu</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

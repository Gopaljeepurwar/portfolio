import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#111827",
          padding: 72,
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div style={{ color: "#2563EB", fontSize: 28, letterSpacing: 6, textTransform: "uppercase" }}>
          Full Stack Engineering Leadership
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, fontWeight: 800, lineHeight: 1.02, letterSpacing: -4 }}>
            Gopal Jee Purwar
          </div>
          <div style={{ marginTop: 28, maxWidth: 930, color: "#6B7280", fontSize: 36, lineHeight: 1.25 }}>
            Senior Technical Lead & Full Stack Engineering Leader.
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, color: "#111827", fontSize: 28 }}>
          <span>11+ Years</span>
          <span>•</span>
          <span>9+ Engineers Mentored</span>
          <span>•</span>
          <span>99.99% Uptime</span>
        </div>
      </div>
    ),
    size,
  );
}

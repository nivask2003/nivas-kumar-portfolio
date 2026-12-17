import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#07080C",
          color: "#FF6B1A",
          border: "8px solid #FF6B1A",
          borderRadius: 36,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1 }}>
          {"</>"}
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: "#FAFAFA",
          }}
        >
          NIVAS
        </div>
      </div>
    ),
    { ...size }
  );
}

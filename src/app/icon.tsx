import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: "#07080C",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FF6B1A",
          fontWeight: 800,
          borderRadius: 6,
          border: "2px solid #FF6B1A",
        }}
      >
        {"</>"}
      </div>
    ),
    { ...size }
  );
}

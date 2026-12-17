import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ size: "192" }, { size: "512" }];
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ size: string }> }
) {
  const { size: rawSize } = await context.params;
  const px = rawSize === "512" ? 512 : 192;
  const codeFontSize = Math.round(px * 0.34);
  const labelFontSize = Math.round(px * 0.125);
  const borderWidth = Math.max(4, Math.round(px * 0.03));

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
          border: `${borderWidth}px solid #FF6B1A`,
          borderRadius: Math.round(px * 0.2),
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: codeFontSize, fontWeight: 900, lineHeight: 1 }}>
          {"</>"}
        </div>
        <div
          style={{
            marginTop: Math.round(px * 0.04),
            fontSize: labelFontSize,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: "#FAFAFA",
          }}
        >
          NIVAS
        </div>
      </div>
    ),
    { width: px, height: px }
  );
}

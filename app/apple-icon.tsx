import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#006cac",
          borderRadius: 40,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 124,
            height: 124,
            borderRadius: 999,
            background: "#1c2333",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 124,
              height: 34,
              marginTop: 18,
              background: "#e63946",
              borderTop: "6px solid #c1121f",
            }}
          />
          <div
            style={{
              display: "flex",
              gap: 22,
              marginTop: 22,
            }}
          >
            <div
              style={{
                width: 28,
                height: 12,
                borderRadius: 6,
                background: "#f1f5f9",
              }}
            />
            <div
              style={{
                width: 28,
                height: 12,
                borderRadius: 6,
                background: "#f1f5f9",
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
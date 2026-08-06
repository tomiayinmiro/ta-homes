import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: "#16130E",
          border: "1.5px solid #B08D57",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F5EFE3",
          fontSize: 13,
          fontFamily: "serif",
        }}
      >
        TA
      </div>
    ),
    { ...size }
  );
}

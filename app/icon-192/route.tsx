import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#004ac6",
          borderRadius: 32,
        }}
      >
        <svg width="110" height="110" viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2L4.5 14H11L10 22L19.5 9H13L14 2Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    ),
    { width: 192, height: 192 }
  );
}

import { ImageResponse } from "next/og";
import { profile } from "./data";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#02060d";
const CYAN = "#22d3ee";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: `radial-gradient(circle at 25% 40%, rgba(34,211,238,0.28) 0%, rgba(34,211,238,0.06) 45%, ${BG} 75%)`,
          backgroundColor: BG,
          color: CYAN,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 8,
            color: "rgba(34,211,238,0.75)",
            marginBottom: 28,
          }}
        >
          {`[ ${profile.handle} // PORTFOLIO ]`}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 1.05,
            color: CYAN,
            textShadow: "0 0 24px rgba(34,211,238,0.9), 0 0 60px rgba(34,211,238,0.5)",
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 44,
            color: "#e2f8fc",
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            width: 200,
            height: 4,
            background: CYAN,
            boxShadow: "0 0 18px rgba(34,211,238,0.9)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}

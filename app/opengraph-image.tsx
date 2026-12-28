import { ImageResponse } from "next/og";
import { profile } from "./data";

export const alt = `${profile.name} - ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A still of the site's liquid mesh, as an SVG data URI. */
function meshImage() {
  const edge = 26;
  const col = Math.sqrt(3) * edge;
  const cells: string[] = [];
  // Same idea as the WebGL sheet: lift each point by a wave, then project it.
  const project = (x: number, y: number) => {
    const wave = 46 * Math.sin(x / 210 + 1.4 * Math.sin(y / 190)) + 26 * Math.sin(y / 120 + x / 300);
    const depth = 0.45 + (y / 1100) * 1.15;
    return `${(600 + (x - 600) * depth).toFixed(1)} ${(y * 0.72 * depth - wave * depth + 90).toFixed(1)}`;
  };
  for (let r = 0; r < 28; r++) {
    for (let c = -14; c < 42; c++) {
      const cx = (c + (r % 2) / 2) * col;
      const cy = r * edge * 1.5;
      const points = Array.from({ length: 6 }, (_, k) => {
        const a = (Math.PI / 3) * k + Math.PI / 6;
        return project(cx + Math.cos(a) * edge, cy + Math.sin(a) * edge);
      });
      cells.push(`M${points.join("L")}Z`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="630"><stop stop-color="#56dcff"/><stop offset="1" stop-color="#8668ff"/></linearGradient><linearGradient id="q" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#060b1f" stop-opacity=".92"/><stop offset=".55" stop-color="#060b1f" stop-opacity=".62"/><stop offset="1" stop-color="#060b1f" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="#060b1f"/><path d="${cells.join("")}" fill="none" stroke="url(#g)" stroke-width="1.2" stroke-opacity=".75"/><rect width="1200" height="630" fill="url(#q)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 80px 76px",
          backgroundColor: "#060b1f",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not run inside ImageResponse */}
        <img src={meshImage()} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ display: "flex", fontSize: 112, fontWeight: 700, lineHeight: 1.05, letterSpacing: -4, color: "#fff" }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 44, color: "#56dcff" }}>{profile.role}</div>
      </div>
    ),
    { ...size },
  );
}

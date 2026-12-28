/**
 * Icons drawn by lighting cells of a small lattice.
 * "#" is a lit cell, "+" a softer one, "." an empty one. Odd rows sit half a cell right.
 */
const ART: Record<string, string[]> = {
  // Play button above an audio waveform
  "Beez Video Studio": [
    "...............",
    ".....##........",
    ".....####......",
    ".....######....",
    ".....####......",
    ".....##........",
    "...............",
    ".+..+...+..+.+.",
    ".++.++.+++.+++.",
    ".+..+...+..+.+.",
  ],
  // Two overlapping pages
  "Beez PDF Studio": [
    "...............",
    "...######......",
    "...#....#......",
    "...#.##.#+++...",
    "...#....#..+...",
    "...#.##.#..+...",
    "...#....#..+...",
    "...######..+...",
    "......++++++...",
    "...............",
  ],
  // Open padlock
  "PDF Decoder": [
    "......+++......",
    ".....+...+.....",
    ".....+.........",
    ".....+.........",
    "....#######....",
    "....#######....",
    "....###.###....",
    "....###.###....",
    "....#######....",
    "...............",
  ],
};

const SIZE = 10;
const W = Math.sqrt(3) * SIZE;
const round = (n: number) => Math.round(n * 100) / 100;

const hexPath = (cx: number, cy: number) =>
  `M${Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k + Math.PI / 6;
    return `${round(cx + Math.cos(a) * SIZE * 0.9)} ${round(cy + Math.sin(a) * SIZE * 0.9)}`;
  }).join("L")}Z`;

export default function HexArt({ name }: { name: string }) {
  const rows = ART[name] ?? Array<string>(10).fill(".".repeat(15));
  const paths = { "#": "", "+": "", ".": "" };
  rows.forEach((row, r) => {
    [...row].forEach((cell, c) => {
      paths[cell as keyof typeof paths] += hexPath((c + (r % 2) / 2) * W, r * SIZE * 1.5);
    });
  });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${round(14.5 * W)} ${9 * SIZE * 1.5}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <path d={paths["."]} fill="none" stroke="var(--hud-2)" strokeOpacity="0.35" strokeWidth="0.8" />
      <path d={paths["+"]} fill="var(--hud-2)" fillOpacity="0.85" />
      <path d={paths["#"]} fill="var(--hud)" />
    </svg>
  );
}

import { brandIcons } from "../brand-icons";

/** Line icons drawn for this site, on a 24 x 24 grid. */
const LINES = {
  arrowDown: "M12 4v16M5.5 13.5 12 20l6.5-6.5",
  arrowUp: "M12 20V4M5.5 10.5 12 4l6.5 6.5",
  external: "M8 6h10v10M18 6 6 18",
  download: "M12 4v11M6.5 10 12 15.5 17.5 10M5 20h14",
  mail: "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5ZM3.8 7.2l8.2 6 8.2-6",
  phone: "M7.6 3.5 10 8.3 7.9 10.2a13 13 0 0 0 5.9 5.9l1.9-2.1 4.8 2.4v2.8a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 2.8 5.6a2 2 0 0 1 2-2.1Z",
  pin: "M12 21.5s7-6.2 7-11.7a7 7 0 1 0-14 0c0 5.500 7 11.700 7 11.700ZM12 12.300a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  send: "M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500 21 3Z",
  pause: "M8.500 5v14M15.500 5v14",
  play: "M7.500 4.500v15l12-7.500-12-7.500Z",
  sparkle: "M12 3c.8 5.500 3.500 8.200 9 9-5.500.8-8.200 3.500-9 9-.8-5.500-3.500-8.200-9-9 5.500-.8 8.200-3.500 9-9Z",
} as const;

export type IconName = keyof typeof LINES;

/** Decorative: always place it next to a visible or screen-reader label. */
export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={LINES[name]} />
    </svg>
  );
}

export function BrandIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const path = brandIcons[name];
  if (!path) return null;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor">
      <path d={path} />
    </svg>
  );
}

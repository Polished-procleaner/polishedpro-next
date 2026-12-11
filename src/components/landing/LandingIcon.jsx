import { cn } from "@/lib/utils";

// Line icons drawn for the reference design (24×24 grid, stroked).
const ICONS = {
  phone: <path d="m7 3 3 5-3 2a16 16 0 0 0 7 7l2-3 5 3-1 4C10 22 2 14 3 4Z" />,
  check: <path d="m5 12 4 4L20 5" />,
  shield: (
    <>
      <path d="m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  star: <path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" />,
  heart: <path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1s-1 7 8 15C21 12 23 8 20 5Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v5h4M10 12h4m-4 4h4" />
    </>
  ),
  moon: <path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z" />,
  list: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 3h6v4H9Zm0 9 1 1 2-2m-3 6 1 1 2-2m2-4h2m-2 5h2" />
    </>
  ),
  leaf: <path d="M20 4C8 2 2 7 6 15c8 4 15-1 14-11ZM4 21l11-11" />,
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  sparkle: (
    <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" />
  ),
};

export default function LandingIcon({ name, strokeWidth = 1.6, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5.5 flex-none", className)}
    >
      {ICONS[name]}
    </svg>
  );
}

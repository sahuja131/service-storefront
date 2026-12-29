import type { Slug } from "./catalogue";

const paths = {
  automation: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M14 6.5h2a2 2 0 0 1 2 2v2M6 14v2a2 2 0 0 0 2 2h2"/></>,
  analytics: <><path d="M4 4v16h16M9 15v-4m5 4V5m5 10V8"/></>,
  web: <><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M3 9h18M6 6.5h.1M9 6.5h.1M8.5 9v11"/></>,
  engineering: <><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13a8 3 0 0 0 16 0v-13M4 12a8 3 0 0 0 16 0"/></>,
  ai: <><path d="M10 4c1.2 6.2 2.8 7.8 9 9-6.2 1.2-7.8 2.8-9 9-1.2-6.2-2.8-7.8-9-9 6.2-1.2 7.8-2.8 9-9ZM19 2v6m-3-3h6"/></>,
  software: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>,
  upRight: <path d="M5 19 19 5M6 5h13v13"/>,
  down: <path d="M12 3v18m-7-7 7 7 7-7"/>,
  next: <path d="M3 12h18m-7-7 7 7-7 7"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
} satisfies Record<Slug | "upRight" | "down" | "next" | "close", React.ReactNode>;

export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Mark() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
      {[0, 7, 14].map((offset, index) => (
        <path key={offset} d="M1 11 18 2l17 9-17 9Z" transform={`translate(0 ${14 - offset})`}
          fill={["#102f96", "#5785ff", "#2253f3"][index]} stroke="#fff" strokeWidth="1.4" />
      ))}
    </svg>
  );
}

import type { ReactNode } from "react";

export function Flourish({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={`flourish ${className}`}
      viewBox="0 0 150 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M3 20c12 0 17-11 27-11 7 0 11 4 11 9 0 4-3.5 6.5-7.5 5.5-3.5-.9-4.5-5.5-.5-7 5-1.8 10.5 1.2 14.5 3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M39 16c-5-7 1-13 9-13-1 7-3 11-9 13ZM57 25c5-7 14-8 21-4-4 6-12 8-21 4ZM23 24c-5-5-5-10-2-14 4 4 5 9 2 14Z"
        fill="currentColor"
        opacity=".72"
      />
      <circle cx="68" cy="20" r="3.2" fill="currentColor" />
      <circle cx="77" cy="20" r="1.6" fill="currentColor" opacity=".7" />
      <path
        d="M3 25c8 0 12 4 18 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}

export function SectionTitle({
  children,
  id,
  className = "",
  as: Tag = "h2",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={`section-title ${className}`}>
      <Flourish className="section-title-flourish" />
      <Tag id={id} className="section-title-text">
        {children}
      </Tag>
      <Flourish className="section-title-flourish" flip />
    </div>
  );
}

export function CornerOrnaments() {
  return (
    <div className="corner-ornaments" aria-hidden="true">
      <svg viewBox="0 0 110 110" className="corner corner-tl" fill="none">
        <path
          d="M4 54C4 26 26 4 54 4M4 40c0-20 16-36 36-36M4 72c2 18 10 26 24 34 8 4 20 0 16-10-3-8-14-7-16 1-2 9 8 13 16 9"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M18 46c4 8 12 10 20 6-3-8-11-11-20-6ZM38 20c8 3 12 10 9 18-8-2-12-9-9-18ZM54 6c3 5 9 7 14 5"
          fill="currentColor"
        />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 110 110" className="corner corner-tr" fill="none">
        <g transform="translate(110 0) scale(-1 1)">
          <path
            d="M4 54C4 26 26 4 54 4M4 40c0-20 16-36 36-36M4 72c2 18 10 26 24 34 8 4 20 0 16-10-3-8-14-7-16 1-2 9 8 13 16 9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 46c4 8 12 10 20 6-3-8-11-11-20-6ZM38 20c8 3 12 10 9 18-8-2-12-9-9-18ZM54 6c3 5 9 7 14 5"
            fill="currentColor"
          />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </g>
      </svg>
      <svg viewBox="0 0 110 110" className="corner corner-bl" fill="none">
        <g transform="translate(0 110) scale(1 -1)">
          <path
            d="M4 54C4 26 26 4 54 4M4 40c0-20 16-36 36-36M4 72c2 18 10 26 24 34 8 4 20 0 16-10-3-8-14-7-16 1-2 9 8 13 16 9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 46c4 8 12 10 20 6-3-8-11-11-20-6ZM38 20c8 3 12 10 9 18-8-2-12-9-9-18ZM54 6c3 5 9 7 14 5"
            fill="currentColor"
          />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </g>
      </svg>
      <svg viewBox="0 0 110 110" className="corner corner-br" fill="none">
        <g transform="translate(110 110) scale(-1 -1)">
          <path
            d="M4 54C4 26 26 4 54 4M4 40c0-20 16-36 36-36M4 72c2 18 10 26 24 34 8 4 20 0 16-10-3-8-14-7-16 1-2 9 8 13 16 9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 46c4 8 12 10 20 6-3-8-11-11-20-6ZM38 20c8 3 12 10 9 18-8-2-12-9-9-18ZM54 6c3 5 9 7 14 5"
            fill="currentColor"
          />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}

export function Mandala({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1.6">
        <circle cx="100" cy="100" r="94" />
        <circle cx="100" cy="100" r="84" />
        <circle cx="100" cy="100" r="42" />
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="14" />
        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <ellipse cx="100" cy="62" rx="10" ry="24" />
            <ellipse cx="100" cy="33" rx="6" ry="14" />
            <path d="M100 14v6M100 180v6" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <circle cx="100" cy="100" r="6" fill="currentColor" />
    </svg>
  );
}

export function Wheat({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M32 60V22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M32 46c-9 0-15-5-16-13 9 0 15 5 16 13ZM32 46c9 0 15-5 16-13-9 0-15 5-16 13ZM32 34c-9 0-15-5-16-13 9 0 15 5 16 13ZM32 34c9 0 15-5 16-13-9 0-15 5-16 13ZM32 22c-6-1-10-5-10-12 6 1 10 5 10 12ZM32 22c6-1 10-5 10-12-6 1-10 5-10 12Z"
        fill="currentColor"
        opacity=".85"
      />
      <path d="M22 54c-6 0-10-2-13-6M42 54c6 0 10-2 13-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

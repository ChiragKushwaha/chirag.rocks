import React from "react";

interface DalalIconProps {
  size?: number;
  className?: string;
}

/**
 * Dalal logo, as drawn in the header of https://dalal.wtf/
 * (blue gradient tile with a scroll glyph). The site ships no favicon.
 */
export const DalalIcon: React.FC<DalalIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dalal-bg" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#3730a3" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#dalal-bg)" />
        <g
          transform="translate(14 14) scale(1.5)"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 17V5a2 2 0 0 0-2-2H4" />
          <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
        </g>
      </svg>
    </div>
  );
};

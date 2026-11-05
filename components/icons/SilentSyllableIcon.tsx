import React from "react";

interface SilentSyllableIconProps {
  size?: number;
  className?: string;
}

/**
 * Official Silent Syllable logo
 * (from https://silentsyllable.vercel.app/icons/icon.svg).
 */
export const SilentSyllableIcon: React.FC<SilentSyllableIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 512 512"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ss-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#92a463" />
            <stop offset="55%" stopColor="#6d8a2a" />
            <stop offset="100%" stopColor="#4a6800" />
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="112" fill="url(#ss-bg)" />
        <rect
          x="28"
          y="28"
          width="456"
          height="456"
          rx="92"
          fill="none"
          stroke="#fdfdf9"
          strokeOpacity="0.24"
          strokeWidth="6"
        />
        <g
          transform="translate(56 56) scale(16.6667)"
          fill="none"
          stroke="#fdfdf9"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9.5 12.5V5.8a1.3 1.3 0 0 1 2.6 0v5.1" />
          <path d="M12.1 10.4V4.6a1.3 1.3 0 0 1 2.6 0v6" />
          <path d="M14.7 10.8V6.4a1.3 1.3 0 1 1 2.6 0v7.4a6 6 0 0 1-6 6h-.6a5 5 0 0 1-4.2-2.4L4 13.6a1.4 1.4 0 0 1 2.2-1.7l1.6 1.8" />
        </g>
      </svg>
    </div>
  );
};

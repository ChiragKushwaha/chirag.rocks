import React from "react";

interface ThePdfIconProps {
  size?: number;
  className?: string;
}

/**
 * Official thePDF logo (from https://thepdf.tech/icon.svg).
 */
export const ThePdfIcon: React.FC<ThePdfIconProps> = ({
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
        <rect x="0" y="0" width="64" height="64" rx="14" fill="#fff" />
        <g
          transform="translate(7.04 7.04) scale(0.78)"
          fill="none"
          stroke="#111"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M14 7.4c8-.9 16.8-.5 25 0L51 19.6c.7 11.6.2 24.4-.4 37.4-11.6.8-24.6.6-37-.2C12.8 41 13.2 24 14 7.4Z"
            fill="#fff"
            strokeWidth="3.4"
          />
          <path d="M39 7.4c-.5 4-.2 8.3.4 12.3 3.7-.4 7.6-.3 11.6-.1" strokeWidth="3" />
          <path d="M42.6 12.2l4.6 4.8M41.2 15.6l3 3.2" strokeWidth="1.6" />
          <path
            d="M21 28c5-.6 10 .3 16-.2M21 36c4.6-.5 8.6.2 13-.1M21 44c3-.3 5.4.1 8-.1"
            strokeWidth="2.6"
          />
          <path
            d="M36.5 50.5l15-15 5.6 5.5-15 15.2-7.6 2.2Z"
            fill="#fff"
            strokeWidth="3"
          />
          <path d="M36.5 50.5l5.6 5.7M34.5 58.4l1.2-4.2 3 3Z" strokeWidth="2.2" fill="#111" />
        </g>
      </svg>
    </div>
  );
};

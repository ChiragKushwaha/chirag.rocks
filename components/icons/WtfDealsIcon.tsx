import React from "react";

interface WtfDealsIconProps {
  size?: number;
  className?: string;
}

/**
 * Official WTF Deals logo (from https://wtfdeals.in/icon.svg).
 */
export const WtfDealsIcon: React.FC<WtfDealsIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] bg-[#1f2a52] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#1f2a52" />
        <text
          x="32"
          y="41"
          textAnchor="middle"
          fontFamily="Arial Black,Arial,sans-serif"
          fontWeight="900"
          fontSize="21"
          fill="#f6c453"
        >
          WTF
        </text>
      </svg>
    </div>
  );
};

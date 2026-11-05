import React from "react";

interface MyNetaIconProps {
  size?: number;
  className?: string;
}

/**
 * Official MyNeta logo (from https://myneta.vercel.app/icon.svg).
 */
export const MyNetaIcon: React.FC<MyNetaIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] bg-[#171009] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 512 512"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="16"
          width="480"
          height="480"
          fill="#171009"
          stroke="#a67c22"
          strokeWidth="32"
        />
        <g
          fill="none"
          stroke="#a67c22"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M144 196 256 140 368 196 Z" />
          <path d="M184 244v88" />
          <path d="M232 244v88" />
          <path d="M280 244v88" />
          <path d="M328 244v88" />
          <path d="M152 372h208" />
        </g>
      </svg>
    </div>
  );
};

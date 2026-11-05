import React from "react";

interface PhiliaIconProps {
  size?: number;
  className?: string;
}

/**
 * Official Philia logo (from https://thephilia.in/icon.svg).
 */
export const PhiliaIcon: React.FC<PhiliaIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] bg-[#171717] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#171717" />
        <path
          d="M19 52V17h16c10 0 17 6 17 15s-7 15-17 15H24"
          fill="none"
          stroke="#fff4e8"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35.5 39s-9-4.9-9-10.1c0-4.5 6.1-6.7 9-3.2 2.9-3.5 9-1.3 9 3.2C44.5 34.1 35.5 39 35.5 39Z"
          fill="#f587cf"
          stroke="#171717"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M52 10v8M48 14h8"
          fill="none"
          stroke="#ffd34e"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

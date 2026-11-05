import React from "react";

interface AdWizzIconProps {
  size?: number;
  className?: string;
}

/**
 * Official AdWizz logo (from https://chiragkushwaha.github.io/AdWizz/img/icon-192.png).
 * Pixel art, so it is scaled without smoothing.
 */
export const AdWizzIcon: React.FC<AdWizzIconProps> = ({
  size = 112,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[22%] bg-[#dce5ee] ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/adwizz.webp"
        alt=""
        width={192}
        height={192}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover [image-rendering:pixelated]"
      />
    </div>
  );
};

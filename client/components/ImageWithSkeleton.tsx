"use client";

import type { ImageWithSkeletonProps } from "@/types";
import Image from "next/image";
import { useState } from "react";

export default function ImageWithSkeleton({
  src,
  alt,
  width,
  height,
  className,
  skeletonClassName,
  priority = false,
  onClick,
  loading,
}: ImageWithSkeletonProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Enhanced Skeleton with animated shimmer effect */}
      {isLoading && (
        <div
          className={`absolute inset-0 rounded-[5px] overflow-hidden bg-gray-200 ${skeletonClassName}`}
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          {/* Animated shimmer bar sliding from left to right */}
          <div
            className="absolute inset-0 animate-[shimmer_1.5s_ease-in-out_infinite]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
              backgroundPosition: "-200% 0",
            }}
          />
        </div>
      )}

      {/* Actual Image */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`
          transition-opacity duration-500 ease-out
          ${isLoading ? "opacity-0" : "opacity-100"}
          ${className}
        `}
        onLoad={() => setIsLoading(false)}
        priority={priority}
        onClick={onClick}
        loading={loading}
      />
    </div>
  );
}

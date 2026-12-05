"use client";

import React, { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
}

export default function GradientText({
  children,
  className = "",
  colors = ["#FF7A1A", "#FFC21A", "#FF3D7F", "#19E6C1", "#FF7A1A"],
  animationSpeed = 6,
  showBorder = false,
}: GradientTextProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <span
      className={`relative inline-flex max-w-fit items-center justify-center rounded-xl ${
        showBorder ? "p-[1.5px]" : ""
      } ${className}`}
    >
      {showBorder && (
        <span
          className="pointer-events-none absolute inset-0 rounded-xl bg-[length:300%_100%] animate-gradient"
          style={gradientStyle}
        />
      )}
      <span
        className="relative inline-block bg-[length:300%_100%] bg-clip-text text-transparent animate-gradient"
        style={{
          ...gradientStyle,
          WebkitBackgroundClip: "text",
        }}
      >
        {children}
      </span>
    </span>
  );
}

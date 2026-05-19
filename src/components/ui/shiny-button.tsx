"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "brand" | "white";
}

export function ShinyButton({
  children,
  className,
  variant = "brand",
  ...props
}: ShinyButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 font-semibold text-base transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "brand" && [
          "text-white",
          "bg-[linear-gradient(110deg,#7A1010,#C41818_30%,#D85020_60%,#F5A000)]",
          "shadow-[0_0_0_1px_rgba(196,24,24,0.4),0_4px_24px_rgba(196,24,24,0.35)]",
          "hover:shadow-[0_0_0_1px_rgba(245,160,0,0.5),0_6px_32px_rgba(216,80,32,0.45)]",
          "hover:scale-[1.02]",
          "active:scale-[0.98]",
          "before:absolute before:inset-0 before:rounded-full before:opacity-0 before:transition-opacity before:duration-300",
          "before:bg-[linear-gradient(110deg,#F5A000,#D85020_30%,#C41818_60%,#7A1010)]",
          "hover:before:opacity-100",
        ],
        variant === "white" && [
          "text-gray-900 bg-white",
          "shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_4px_24px_rgba(0,0,0,0.12)]",
          "hover:shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_8px_32px_rgba(0,0,0,0.18)]",
          "hover:scale-[1.02] active:scale-[0.98]",
        ],
        className
      )}
      {...props}
    >
      {/* Shimmer overlay */}
      {variant === "brand" && (
        <span
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
            animation: "shimmer-slide 2.5s linear infinite",
          }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>

      <style jsx>{`
        @keyframes shimmer-slide {
          from { background-position: 200% center; }
          to   { background-position: -200% center; }
        }
      `}</style>
    </button>
  );
}

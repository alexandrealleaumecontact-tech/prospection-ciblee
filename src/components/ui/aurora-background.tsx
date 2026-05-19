"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface AuroraBackgroundProps {
  children: ReactNode;
  className?: string;
  showRadialGradient?: boolean;
}

function Blob({
  className,
  xRange,
  yRange,
  scale,
  duration,
  delay = 0,
}: {
  className?: string;
  xRange: [number, number, number, number];
  yRange: [number, number, number, number];
  scale: [number, number, number, number];
  duration: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={cn(
        "absolute rounded-full blur-3xl pointer-events-none will-change-transform",
        className
      )}
      animate={{
        x: xRange,
        y: yRange,
        scale,
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

export function AuroraBackground({
  children,
  className,
}: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "relative bg-[#080505] text-white overflow-hidden",
        className
      )}
    >
      {/* ── Moving light blobs ── */}

      {/* Large deep crimson — top-right, dominant glow */}
      <Blob
        className="w-[750px] h-[550px] bg-[#8C1212]/35 -top-32 -right-32"
        xRange={[0, 110, -50, 0]}
        yRange={[0, 90, -70, 0]}
        scale={[1, 1.18, 0.88, 1]}
        duration={18}
      />

      {/* Mid crimson — left drift */}
      <Blob
        className="w-[500px] h-[420px] bg-[#6B0A0A]/28 top-[30%] -left-24"
        xRange={[0, -90, 70, 0]}
        yRange={[0, -110, 60, 0]}
        scale={[1, 0.92, 1.14, 1]}
        duration={22}
        delay={5}
      />

      {/* Brighter red — bottom-right pulse */}
      <Blob
        className="w-[420px] h-[360px] bg-[#C41818]/18 bottom-0 right-[15%]"
        xRange={[0, 70, -100, 0]}
        yRange={[0, -80, 50, 0]}
        scale={[1, 1.12, 0.86, 1]}
        duration={26}
        delay={10}
      />

      {/* Burgundy accent — centre */}
      <Blob
        className="w-[280px] h-[280px] bg-[#5C0808]/35 top-[55%] left-[40%]"
        xRange={[0, 50, -60, 0]}
        yRange={[0, -60, 30, 0]}
        scale={[1, 1.25, 0.8, 1]}
        duration={15}
        delay={2}
      />

      {/* Noise grain for depth */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}

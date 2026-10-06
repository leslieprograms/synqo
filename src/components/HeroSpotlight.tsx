"use client";

import { useRef } from "react";

/**
 * Wraps hero content with a soft radial glow that follows the pointer.
 * Pure visual flourish — tracks mouse position via a CSS custom property
 * on a ref instead of React state, so it never triggers a re-render.
 */
export function HeroSpotlight({ children }: { children: React.ReactNode }) {
  const glowRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const el = glowRef.current;
        if (!el) return;
        const rect = e.currentTarget.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
      }}
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={
          {
            "--x": "50%",
            "--y": "40%",
            background:
              "radial-gradient(480px circle at var(--x) var(--y), color-mix(in oklab, var(--color-foreground) 7%, transparent), transparent 70%)",
          } as React.CSSProperties
        }
      />
      {children}
    </div>
  );
}

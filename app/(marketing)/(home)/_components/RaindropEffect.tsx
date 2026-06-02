"use client";

import { useEffect, useState } from "react";

export default function RaindropEffect() {
  const [drops, setDrops] = useState<
    { id: number; left: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    // Generate raindrops purely on the client-side to prevent hydration mismatch
    const _drops = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8, // Increase stagger for more irregular, organic feel
      duration: Math.random() * 6 + 7, // Fall duration between 7s to 13s for a subtle drift
    }));

    const frame = requestAnimationFrame(() => {
      setDrops(_drops);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute top-[-10vh] w-px h-7.5 bg-linear-to-b from-transparent via-blue-500/40 to-blue-300 drop-shadow-[0_0_5px_rgba(59,130,246,0.6)]"
          style={{
            left: `${drop.left}%`,
            animation: `raindrop-fall ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes raindrop-fall {
          0% {
            transform: translateY(0vh);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateY(110vh);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

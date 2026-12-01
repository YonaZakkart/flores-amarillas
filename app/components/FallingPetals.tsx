"use client";

import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  cream: boolean;
}

function createPetals(count: number): Petal[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 98 + 1,
    size: Number((Math.random() * 7 + 6).toFixed(1)),
    duration: Number((Math.random() * 14 + 16).toFixed(1)),
    delay: Number((Math.random() * -30).toFixed(1)),
    drift: Number((Math.random() * 140 - 70).toFixed(1)),
    cream: Math.random() > 0.55,
  }));
}

export default function FallingPetals({ count = 14 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    setPetals(createPetals(count));
  }, [count]);

  return (
    <div className="petal-rain" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className={petal.cream ? "falling-petal falling-petal--cream" : "falling-petal"}
          style={
            {
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.size * 0.72}px`,
              "--duration": `${petal.duration}s`,
              "--delay": `${petal.delay}s`,
              "--drift": `${petal.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

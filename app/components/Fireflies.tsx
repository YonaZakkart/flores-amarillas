"use client";

import { useEffect, useState } from "react";

interface Firefly {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
  warm: boolean;
}

function createFireflies(count: number): Firefly[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 96 + 2,
    top: Math.random() * 76 + 8,
    size: Number((Math.random() * 4 + 2.5).toFixed(1)),
    duration: Number((Math.random() * 7 + 6).toFixed(1)),
    delay: Number((Math.random() * -10).toFixed(1)),
    dx: Number((Math.random() * 90 - 45).toFixed(1)),
    dy: Number((Math.random() * -70 - 20).toFixed(1)),
    warm: Math.random() > 0.25,
  }));
}

export default function Fireflies({ count = 26 }: { count?: number }) {
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    setFireflies(createFireflies(count));
  }, [count]);

  return (
    <div className="fireflies" aria-hidden="true">
      {fireflies.map((firefly) => (
        <span
          key={firefly.id}
          className={firefly.warm ? "firefly firefly--warm" : "firefly"}
          style={
            {
              left: `${firefly.left}%`,
              top: `${firefly.top}%`,
              width: `${firefly.size}px`,
              height: `${firefly.size}px`,
              "--duration": `${firefly.duration}s`,
              "--delay": `${firefly.delay}s`,
              "--dx": `${firefly.dx}px`,
              "--dy": `${firefly.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

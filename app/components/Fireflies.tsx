import { mulberry32 } from "../lib/random";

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

const random = mulberry32(7103);

const fireflies: Firefly[] = Array.from({ length: 26 }, (_, id) => ({
  id,
  left: random() * 96 + 2,
  top: random() * 76 + 8,
  size: Number((random() * 4 + 2.5).toFixed(1)),
  duration: Number((random() * 7 + 6).toFixed(1)),
  delay: Number((random() * -10).toFixed(1)),
  dx: Number((random() * 90 - 45).toFixed(1)),
  dy: Number((random() * -70 - 20).toFixed(1)),
  warm: random() > 0.25,
}));

export default function Fireflies() {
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

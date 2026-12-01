import { mulberry32 } from "../lib/random";

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  cream: boolean;
}

const random = mulberry32(48271);

const petals: Petal[] = Array.from({ length: 14 }, (_, id) => ({
  id,
  left: random() * 98 + 1,
  size: Number((random() * 7 + 6).toFixed(1)),
  duration: Number((random() * 14 + 16).toFixed(1)),
  delay: Number((random() * -30).toFixed(1)),
  drift: Number((random() * 140 - 70).toFixed(1)),
  cream: random() > 0.55,
}));

export default function FallingPetals() {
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

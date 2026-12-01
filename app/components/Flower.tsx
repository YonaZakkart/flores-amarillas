import { SPECIES, type FlowerData } from "../lib/flowers";

interface FlowerProps {
  flower: FlowerData;
}

export default function Flower({ flower }: FlowerProps) {
  const { x, y, scale, swayDelay, species, tilt } = flower;
  const config = SPECIES[species];
  const petals = Array.from({ length: config.petals }, (_, i) => i);

  return (
    <div
      className="flower-wrapper"
      style={
        {
          left: `${x}px`,
          top: `${y}px`,
          "--flower-scale": scale,
          "--stem-height": `${config.stemHeight}px`,
          "--center-size": `${config.centerSize}px`,
        } as React.CSSProperties
      }
    >
      <div
        className="flower"
        data-species={species}
        style={
          {
            "--petals": config.petals,
            "--sway-delay": `${swayDelay}s`,
            "--sway-duration": `${3.8 + swayDelay * 0.35}s`,
            "--head-tilt": `${tilt}deg`,
          } as React.CSSProperties
        }
      >
        <span className="flower-halo" aria-hidden="true" />

        <span className="flower-stem" aria-hidden="true">
          <span className="flower-leaf flower-leaf--left" />
          <span className="flower-leaf flower-leaf--right" />
        </span>

        <span className="flower-tuft" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className="flower-head">
          {petals.map((index) => (
            <span
              key={index}
              className="petal"
              style={{ "--i": index } as React.CSSProperties}
            />
          ))}
          <span className="flower-center" />
        </span>
      </div>
    </div>
  );
}

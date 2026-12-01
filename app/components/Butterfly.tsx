interface ButterflyProps {
  left: string;
  top: string;
  duration?: number;
  variant?: 1 | 2 | 3;
  palette?: "rose" | "violet" | "amber";
  scale?: number;
}

export default function Butterfly({
  left,
  top,
  duration = 16,
  variant = 1,
  palette = "rose",
  scale = 1,
}: ButterflyProps) {
  return (
    <div
      className="butterfly"
      data-variant={variant}
      data-palette={palette}
      style={
        {
          left,
          top,
          "--fly-duration": `${duration}s`,
          "--bf-scale": scale,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <span className="butterfly-inner">
        <svg className="bf-svg" viewBox="0 0 100 80" aria-hidden="true">
          <g className="bf-side bf-side--left">
            <path
              className="bf-fore"
              d="M50 40 C 36 14, 14 2, 7 15 C 0 29, 20 42, 47 43 Z"
            />
            <path
              className="bf-hind"
              d="M48 45 C 33 45, 16 52, 18 65 C 21 78, 40 72, 48 56 Z"
            />
            <circle className="bf-spot" cx="24" cy="20" r="3.6" />
            <circle className="bf-spot bf-spot--small" cx="14" cy="30" r="2" />
          </g>
          <g className="bf-side bf-side--right">
            <path
              className="bf-fore"
              d="M50 40 C 64 14, 86 2, 93 15 C 100 29, 80 42, 53 43 Z"
            />
            <path
              className="bf-hind"
              d="M52 45 C 67 45, 84 52, 82 65 C 79 78, 60 72, 52 56 Z"
            />
            <circle className="bf-spot" cx="76" cy="20" r="3.6" />
            <circle className="bf-spot bf-spot--small" cx="86" cy="30" r="2" />
          </g>
          <ellipse className="bf-body-svg" cx="50" cy="42" rx="2.8" ry="18" />
          <path
            className="bf-antennae"
            d="M50 26 C 44 16, 38 12, 33 9 M50 26 C 56 16, 62 12, 67 9"
          />
        </svg>
      </span>
    </div>
  );
}

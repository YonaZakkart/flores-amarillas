/* Escenario de fondo: cielo, estrellas, nubes, colinas y hierba. */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20240921);

const stars = Array.from({ length: 78 }, (_, i) => {
  const bright = random() > 0.86;
  return {
    id: i,
    left: Number((random() * 100).toFixed(2)),
    top: Number((random() * 72).toFixed(2)),
    size: bright ? Number((random() * 1.6 + 2).toFixed(2)) : Number((random() * 1.4 + 1).toFixed(2)),
    opacity: Number((random() * 0.5 + 0.35).toFixed(2)),
    delay: Number((random() * 6).toFixed(2)),
    duration: Number((random() * 3 + 3).toFixed(2)),
    bright,
  };
});

const blades = Array.from({ length: 92 }, (_, i) => ({
  id: i,
  left: Number((random() * 100).toFixed(2)),
  height: Number((random() * 24 + 12).toFixed(1)),
  width: Number((random() * 2 + 1.6).toFixed(1)),
  rotate: Number((random() * 26 - 13).toFixed(1)),
  delay: Number((random() * 3).toFixed(2)),
  duration: Number((random() * 2.4 + 2.6).toFixed(2)),
  tone: random() > 0.5 ? "blade-a" : "blade-b",
}));

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="sky" />
      <div className="sky-glow" />

      <div className="stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className={star.bright ? "star star--bright" : "star"}
            style={
              {
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                "--twinkle-delay": `${star.delay}s`,
                "--twinkle-duration": `${star.duration}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="celestial">
        <div className="moon" />
        <div className="sun" />
      </div>

      <div className="clouds">
        <span className="cloud cloud--1" />
        <span className="cloud cloud--2" />
        <span className="cloud cloud--3" />
      </div>

      <svg
        className="hills hills--far"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b2c45" />
            <stop offset="100%" stopColor="#0e1a2c" />
          </linearGradient>
        </defs>
        <path
          d="M0 306 C 170 256 306 318 470 300 C 654 280 768 212 936 252 C 1104 292 1230 244 1440 302 L1440 420 L0 420 Z"
          fill="url(#hillFar)"
        />
      </svg>

      <svg
        className="hills hills--near"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1524" />
            <stop offset="100%" stopColor="#050a13" />
          </linearGradient>
        </defs>
        <path
          d="M0 348 C 214 306 330 368 528 346 C 726 324 848 386 1032 352 C 1210 320 1332 374 1440 352 L1440 420 L0 420 Z"
          fill="url(#hillNear)"
        />
      </svg>

      <div className="meadow">
        {blades.map((blade) => (
          <span
            key={blade.id}
            className={`blade ${blade.tone}`}
            style={
              {
                left: `${blade.left}%`,
                height: `${blade.height}px`,
                width: `${blade.width}px`,
                "--blade-rotate": `${blade.rotate}deg`,
                "--blade-delay": `${blade.delay}s`,
                "--blade-duration": `${blade.duration}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="vignette" />
      <div className="grain" />
    </div>
  );
}

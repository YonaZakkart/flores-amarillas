'use client';

import { useState, useEffect, useRef } from 'react';
import Backdrop from './components/Backdrop';
import Butterfly from './components/Butterfly';
import FallingPetals from './components/FallingPetals';
import Fireflies from './components/Fireflies';
import Flower from './components/Flower';
import Icon from './components/Icon';
import Toolbar from './components/Toolbar';
import { createFlower, pickPosition, type FlowerData } from './lib/flowers';

const MAX_FLOWERS = 120;

// 1. Sonido individual para plantado simple (1 nota brillante)
const playBloomSound = () => {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    const note = notes[Math.floor(Math.random() * notes.length)];

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.5);
  } catch {
    // Si la interacción previa no se ha registrado
  }
};

// 2. Sonido mágico multitono en arpegio ascendente para Llenar y Dedicatoria
const playMagicChimeSound = () => {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioCtx = new AudioContextClass();

    // Arpegio mágico (Mi mayor brillante: E5, G#5, B5, E6, G#6, B6)
    const notes = [659.25, 830.61, 987.77, 1318.51, 1661.22, 1975.53];

    notes.forEach((freq, index) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // Desfase de tiempo entre notas (80ms entre cada una)
      const startTime = audioCtx.currentTime + index * 0.08;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  } catch {
    // En caso de que el navegador restrinja audio
  }
};

export default function Home() {
  const [flowers, setFlowers] = useState<FlowerData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState<'night' | 'day'>('night');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setFlowers([
        {
          id: 1,
          x: window.innerWidth / 2,
          y: window.innerHeight * 0.66,
          scale: 1.05,
          swayDelay: 0,
          species: 'sunflower',
          tilt: 0,
        },
      ]);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // Recuerda el ambiente elegido por la persona
  useEffect(() => {
    const stored = window.localStorage.getItem('flores-theme');
    if (stored === 'day' || stored === 'night') setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('flores-theme', theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'day' ? '#ffe9bd' : '#060a14');
  }, [theme]);

  // Paralaje suave del escenario al mover el puntero
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        document.documentElement.style.setProperty('--parallax-x', x.toFixed(3));
        document.documentElement.style.setProperty('--parallax-y', y.toFixed(3));
      });
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((previous) => (previous === 'night' ? 'day' : 'night'));
  };

  const appendFlowers = (newFlowers: FlowerData[]) => {
    setFlowers((prev) => [...prev, ...newFlowers].slice(-MAX_FLOWERS));
  };

  // Función genérica para plantar una cantidad determinada de flores
  const spawnRandomFlowers = (count: number) => {
    const newFlowers: FlowerData[] = [];
    const now = Date.now();

    for (let i = 0; i < count; i++) {
      const { x, y } = pickPosition([...flowers, ...newFlowers]);
      newFlowers.push(createFlower(x, y, now + i + Math.random()));
    }

    appendFlowers(newFlowers);
  };

  const handleGardenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flowers.length >= MAX_FLOWERS) return;

    const headerBottom =
      headerRef.current?.getBoundingClientRect().bottom ?? 170;
    if (e.clientY < headerBottom + 14 || e.clientY > window.innerHeight - 90) {
      return;
    }

    playBloomSound();

    appendFlowers([createFlower(e.clientX, e.clientY)]);
  };

  const fillGarden = (e: React.MouseEvent) => {
    e.stopPropagation();
    playMagicChimeSound();
    spawnRandomFlowers(10);
  };

  // Al abrir dedicatoria: Sonido mágico + Llenar x3 (30 flores)
  const openDedicatoria = (e: React.MouseEvent) => {
    e.stopPropagation();
    playMagicChimeSound();
    spawnRandomFlowers(30);
    setIsModalOpen(true);
  };

  const clearGarden = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlowers([]);
  };

  return (
    <main className="garden-shell">
      <Backdrop />

      <div className="garden-canvas" onClick={handleGardenClick}>
        <header className="site-header" ref={headerRef}>
          <span className="eyebrow">
            <Icon name="flower" size={14} />
            Un jardín hecho de luz
          </span>
          <h1 className="site-title">
            Flores <em>Amarillas</em>
          </h1>
          <p className="site-subtitle">
            Toca el jardín y deja que brote una flor. Cada una guarda un deseo
            para alguien especial.
          </p>
        </header>

        {/* Polen y luciérnagas */}
        <Fireflies />

        {/* Mariposas */}
        <Butterfly left="12%" top="24%" duration={19} variant={1} palette="rose" scale={1.35} />
        <Butterfly left="76%" top="34%" duration={24} variant={2} palette="violet" scale={1.15} />
        <Butterfly left="30%" top="36%" duration={21} variant={3} palette="amber" scale={1.25} />

        {/* Flores */}
        {flowers.map((flower) => (
          <Flower key={flower.id} flower={flower} />
        ))}
      </div>

      <div className="garden-counter" aria-live="polite" aria-atomic="true">
        <span className="counter-dot" aria-hidden="true" />
        <span>
          <span className="counter-value">{flowers.length}</span>{" "}
          {flowers.length === 1 ? "flor" : "flores"}
        </span>
      </div>

      <Toolbar
        flowerCount={flowers.length}
        theme={theme}
        onFill={fillGarden}
        onOpenLetter={openDedicatoria}
        onClear={clearGarden}
        onToggleTheme={toggleTheme}
      />

      <FallingPetals />

      {/* Modal de Dedicatoria */}
      {isModalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            e.stopPropagation();
            setIsModalOpen(false);
          }}
        >
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dedicatoria-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Cerrar dedicatoria"
              onClick={() => setIsModalOpen(false)}
            >
              <Icon name="close" size={18} />
            </button>

            <span className="modal-seal" aria-hidden="true">
              <Icon name="flower" size={28} />
            </span>

            <h2 id="dedicatoria-title">Un regalo para ti</h2>
            <p>
              Que este jardín de flores amarillas ilumine tu día con la misma
              calidez, alegría y luz con la que el sol abraza a los girasoles.
            </p>

            <button
              type="button"
              className="close-btn"
              onClick={() => setIsModalOpen(false)}
            >
              <Icon name="heart" size={16} />
              Cerrar carta
            </button>
          </div>
        </div>
      )}

      {/* shhhh */}
      <a
        href="https://github.com/YonaZakkart"
        target="_blank"
        rel="noopener noreferrer"
        className="author-credit"
      >
        by YonaZakkart
      </a>
    </main>
  );
}

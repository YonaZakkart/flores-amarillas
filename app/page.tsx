'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Backdrop from './components/Backdrop';
import Butterfly from './components/Butterfly';
import DedicationModal from './components/DedicationModal';
import FallingPetals from './components/FallingPetals';
import Fireflies from './components/Fireflies';
import Flower from './components/Flower';
import Icon from './components/Icon';
import SettingsSheet from './components/SettingsSheet';
import Toolbar from './components/Toolbar';
import { playBloom, playChime, playSparkle, playSweep } from './lib/audio';
import { createFlower, pickPosition, type FlowerData } from './lib/flowers';
import {
  readPreference,
  subscribeNever,
  subscribePreferences,
  writePreference,
} from './lib/preferences';

const MAX_FLOWERS = 120;
const THEME_KEY = 'flores-theme';
const SOUND_KEY = 'flores-sound';
const RECIPIENT_KEY = 'flores-recipient';

interface ToastMessage {
  id: number;
  text: string;
}

export default function Home() {
  const [flowers, setFlowers] = useState<FlowerData[]>([]);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const theme = useSyncExternalStore(
    subscribePreferences,
    () => (readPreference(THEME_KEY, 'night') === 'day' ? 'day' : 'night'),
    () => 'night' as const,
  );

  const soundEnabled = useSyncExternalStore(
    subscribePreferences,
    () => readPreference(SOUND_KEY, 'on') !== 'off',
    () => true,
  );

  const canShare = useSyncExternalStore(
    subscribeNever,
    () => typeof navigator !== 'undefined' && Boolean(navigator.share),
    () => false,
  );
  const headerRef = useRef<HTMLElement>(null);

  const notify = (text: string) => {
    setToast({ id: Date.now(), text });
  };

  const gardenTop = () =>
    (headerRef.current?.getBoundingClientRect().bottom ?? 170) + 96;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const sharedName = params.get('para')?.trim().slice(0, 32);

      const centerpiece: FlowerData = {
        id: 1,
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.66,
        scale: 1.05,
        swayDelay: 0,
        species: 'sunflower',
        tilt: 0,
      };

      if (sharedName) {
        const now = Date.now();
        const bouquet: FlowerData[] = [];

        const top = (headerRef.current?.getBoundingClientRect().bottom ?? 170) + 96;

        for (let index = 0; index < 28; index++) {
          const { x, y } = pickPosition(bouquet, 96, top);
          bouquet.push(createFlower(x, y, now + index));
        }

        setRecipient(sharedName);
        setFlowers([centerpiece, ...bouquet]);
        setIsLetterOpen(true);
        return;
      }

      setFlowers([centerpiece]);

      const storedRecipient = window.localStorage.getItem(RECIPIENT_KEY);
      if (storedRecipient) setRecipient(storedRecipient);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'day' ? '#ffe9bd' : '#060a14');
  }, [theme]);

  useEffect(() => {
    if (recipient.trim()) {
      window.localStorage.setItem(RECIPIENT_KEY, recipient.trim());
    }
  }, [recipient]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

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

  const spawnRandomFlowers = (count: number) => {
    const top = gardenTop();

    setFlowers((previous) => {
      const next = [...previous];
      const now = Date.now();

      for (let index = 0; index < count; index++) {
        if (next.length >= MAX_FLOWERS) break;
        const { x, y } = pickPosition(next, 96, top);
        next.push(createFlower(x, y, now + index + Math.random()));
      }

      return next.slice(-MAX_FLOWERS);
    });
  };

  const plantAt = (x: number, y: number) => {
    if (soundEnabled) playBloom();

    setFlowers((previous) => {
      if (previous.length >= MAX_FLOWERS) return previous;
      return [...previous, createFlower(x, y)].slice(-MAX_FLOWERS);
    });
  };

  const plantRandom = () => {
    if (flowers.length >= MAX_FLOWERS) {
      notify('El jardín ya está completo');
      return;
    }

    const top = gardenTop();

    setFlowers((previous) => {
      if (previous.length >= MAX_FLOWERS) return previous;
      const { x, y } = pickPosition(previous, 96, top);
      return [...previous, createFlower(x, y)].slice(-MAX_FLOWERS);
    });

    if (soundEnabled) playBloom();
  };

  const handleGardenClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (flowers.length >= MAX_FLOWERS) {
      notify('El jardín ya está completo');
      return;
    }

    const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 170;
    if (
      event.clientY < headerBottom + 96 ||
      event.clientY > window.innerHeight - 90
    ) {
      return;
    }

    plantAt(event.clientX, event.clientY);
  };

  const fillGarden = (event?: React.MouseEvent) => {
    event?.stopPropagation();

    if (flowers.length >= MAX_FLOWERS) {
      notify('El jardín ya está completo');
      return;
    }

    if (soundEnabled) playChime();
    spawnRandomFlowers(10);
    notify('Han brotado diez flores nuevas');
  };

  const openDedicatoria = (event?: React.MouseEvent) => {
    event?.stopPropagation();

    if (soundEnabled) playChime();
    spawnRandomFlowers(24);
    setIsLetterOpen(true);
  };

  const clearGarden = (event?: React.MouseEvent) => {
    event?.stopPropagation();

    if (flowers.length === 0) return;
    if (soundEnabled) playSweep();
    setFlowers([]);
    notify('El jardín quedó en calma');
  };

  const handleThemeChange = (nextTheme: 'night' | 'day') => {
    writePreference(THEME_KEY, nextTheme);
    if (soundEnabled) playSparkle();
    notify(nextTheme === 'day' ? 'Hora dorada activada' : 'Noche estrellada activada');
  };

  const handleSoundChange = (enabled: boolean) => {
    writePreference(SOUND_KEY, enabled ? 'on' : 'off');

    if (enabled) {
      playSparkle();
      notify('Sonido activado');
    } else {
      notify('Sonido silenciado');
    }
  };

  const shareUrl = () => {
    const url = new URL(window.location.href);
    const name = recipient.trim();

    if (name) url.searchParams.set('para', name);
    else url.searchParams.delete('para');

    return url.toString();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      notify('Enlace copiado al portapapeles');
    } catch {
      notify('No se pudo copiar el enlace');
    }
  };

  const shareLink = async () => {
    if (!navigator.share) return;

    try {
      await navigator.share({
        title: 'Flores Amarillas',
        text: 'Un jardín de flores amarillas para ti',
        url: shareUrl(),
      });
    } catch {
      // La persona canceló el diálogo de compartir
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"]',
        )
      ) {
        return;
      }

      // Deja que Espacio y Enter activen el control que tiene el foco.
      const onControl = target?.closest(
        'button, a, summary, [role="button"]',
      );
      if (onControl && (event.key === ' ' || event.key === 'Enter')) return;

      if (isLetterOpen || isSettingsOpen) return;

      switch (event.key.toLowerCase()) {
        case 'p':
        case ' ':
          event.preventDefault();
          plantRandom();
          break;
        case 'l':
          fillGarden();
          break;
        case 'd':
          openDedicatoria();
          break;
        case 'c':
          clearGarden();
          break;
        case 't':
          handleThemeChange(theme === 'night' ? 'day' : 'night');
          break;
        case 's':
          handleSoundChange(!soundEnabled);
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <main className="garden-shell">
      <Backdrop />

      <div className="skip-links">
        <button
          type="button"
          className="skip-link"
          onClick={plantRandom}
          aria-keyshortcuts="P"
        >
          Plantar una flor al azar
        </button>
        <a className="skip-link" href="#garden-tools">
          Ir a las herramientas
        </a>
      </div>

      <div
        className="garden-canvas"
        onClick={handleGardenClick}
        role="region"
        aria-label="Jardín interactivo de flores amarillas"
      >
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
          <span className="counter-value">{flowers.length}</span>{' '}
          {flowers.length === 1 ? 'flor' : 'flores'}
          {flowers.length >= MAX_FLOWERS && (
            <span className="counter-full"> · jardín completo</span>
          )}
        </span>
      </div>

      <Toolbar
        flowerCount={flowers.length}
        onFill={fillGarden}
        onOpenLetter={openDedicatoria}
        onClear={clearGarden}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <FallingPetals />

      <DedicationModal
        open={isLetterOpen}
        recipient={recipient}
        copied={copied}
        canShare={canShare}
        onRecipientChange={setRecipient}
        onCopyLink={copyLink}
        onShare={shareLink}
        onClose={() => setIsLetterOpen(false)}
      />

      <SettingsSheet
        open={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={handleThemeChange}
        soundEnabled={soundEnabled}
        onSoundChange={handleSoundChange}
        onPlantRandom={plantRandom}
        onOpenLetter={() => {
          setIsSettingsOpen(false);
          openDedicatoria();
        }}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite" key={toast.id}>
          {toast.text}
        </div>
      )}

      {/* shhhh */}
      <a
        href="https://github.com/YonaZakkart"
        target="_blank"
        rel="noopener noreferrer"
        className="author-credit"
        aria-label="Perfil de YonaZakkart en GitHub"
      >
        by YonaZakkart
      </a>
    </main>
  );
}

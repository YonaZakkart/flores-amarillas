"use client";

import { useEffect, useRef } from "react";
import Icon from "./Icon";

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  theme: "night" | "day";
  onThemeChange: (theme: "night" | "day") => void;
  soundEnabled: boolean;
  onSoundChange: (enabled: boolean) => void;
  onPlantRandom: () => void;
  onOpenLetter: () => void;
}

const shortcuts = [
  ["P", "Plantar una flor al azar"],
  ["L", "Llenar el jardín"],
  ["D", "Abrir la dedicatoria"],
  ["C", "Limpiar el jardín"],
  ["T", "Cambiar el ambiente"],
  ["S", "Activar o silenciar el sonido"],
  ["Esc", "Cerrar paneles"],
];

export default function SettingsSheet({
  open,
  onClose,
  theme,
  onThemeChange,
  soundEnabled,
  onSoundChange,
  onPlantRandom,
  onOpenLetter,
}: SettingsSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }

    void document.documentElement.requestFullscreen?.().catch(() => {});
  };

  return (
    <dialog
      ref={dialogRef}
      className="sheet"
      aria-labelledby="settings-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="sheet-card">
        <header className="sheet-head">
          <div>
            <p className="sheet-eyebrow">Tu jardín</p>
            <h2 id="settings-title">Ajustes</h2>
          </div>
          <button
            type="button"
            className="sheet-close"
            onClick={onClose}
            aria-label="Cerrar ajustes"
          >
            <Icon name="close" size={18} />
          </button>
        </header>

        <section className="sheet-section">
          <h3>Ambiente</h3>
          <div className="segmented" role="group" aria-label="Ambiente del jardín">
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={theme === "night"}
              onClick={() => onThemeChange("night")}
            >
              <Icon name="moon" size={16} />
              Noche
            </button>
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={theme === "day"}
              onClick={() => onThemeChange("day")}
            >
              <Icon name="sun" size={16} />
              Día
            </button>
          </div>
        </section>

        <section className="sheet-section">
          <h3>Sonido</h3>
          <div className="sheet-row">
            <div className="sheet-row-text">
              <p className="sheet-row-title">Sonidos del jardín</p>
              <p className="sheet-row-hint">
                Notas suaves al plantar y al abrir la carta.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              aria-label="Sonidos del jardín"
              className="switch"
              onClick={() => onSoundChange(!soundEnabled)}
            >
              <span className="switch-thumb" />
            </button>
          </div>
        </section>

        <section className="sheet-section">
          <h3>Acciones</h3>
          <div className="sheet-actions">
            <button type="button" className="ghost-btn" onClick={onPlantRandom}>
              <Icon name="sparkles" size={16} />
              Plantar flor
            </button>
            <button type="button" className="ghost-btn" onClick={onOpenLetter}>
              <Icon name="mail" size={16} />
              Abrir carta
            </button>
            <button type="button" className="ghost-btn" onClick={toggleFullscreen}>
              <Icon name="expand" size={16} />
              Pantalla completa
            </button>
          </div>
        </section>

        <section className="sheet-section">
          <h3>Atajos de teclado</h3>
          <dl className="shortcuts">
            {shortcuts.map(([key, description]) => (
              <div className="shortcut" key={key}>
                <dt>
                  <kbd>{key}</kbd>
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </dialog>
  );
}

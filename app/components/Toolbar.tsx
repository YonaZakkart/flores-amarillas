import { MAX_FLOWERS } from "../lib/flowers";
import Icon from "./Icon";

interface ToolbarProps {
  flowerCount: number;
  onFill: (event: React.MouseEvent) => void;
  onOpenLetter: (event: React.MouseEvent) => void;
  onClear: (event: React.MouseEvent) => void;
  onOpenSettings: () => void;
}

export default function Toolbar({
  flowerCount,
  onFill,
  onOpenLetter,
  onClear,
  onOpenSettings,
}: ToolbarProps) {
  return (
    <div
      className="toolbar"
      id="garden-tools"
      role="toolbar"
      aria-label="Herramientas del jardín"
      tabIndex={-1}
    >
      <button
        type="button"
        className="tool-btn"
        onClick={onFill}
        disabled={flowerCount >= MAX_FLOWERS}
        aria-label="Llenar el jardín de flores"
        aria-keyshortcuts="L"
      >
        <Icon name="sparkles" />
        <span className="tool-btn__label">Llenar</span>
      </button>

      <button
        type="button"
        className="tool-btn tool-btn--primary"
        onClick={onOpenLetter}
        aria-label="Abrir la dedicatoria"
        aria-keyshortcuts="D"
      >
        <Icon name="mail" />
        <span className="tool-btn__label">Dedicatoria</span>
      </button>

      <button
        type="button"
        className="tool-btn"
        onClick={onClear}
        disabled={flowerCount === 0}
        aria-label="Limpiar el jardín"
        aria-keyshortcuts="C"
      >
        <Icon name="broom" />
        <span className="tool-btn__label">Limpiar</span>
      </button>

      <span className="toolbar-divider" aria-hidden="true" />

      <button
        type="button"
        className="tool-btn tool-btn--icon"
        onClick={onOpenSettings}
        aria-label="Abrir los ajustes del jardín"
        title="Ajustes del jardín"
      >
        <Icon name="settings" />
      </button>
    </div>
  );
}

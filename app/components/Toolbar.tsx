import Icon from "./Icon";

interface ToolbarProps {
  flowerCount: number;
  onFill: (event: React.MouseEvent) => void;
  onOpenLetter: (event: React.MouseEvent) => void;
  onClear: (event: React.MouseEvent) => void;
}

export default function Toolbar({
  flowerCount,
  onFill,
  onOpenLetter,
  onClear,
}: ToolbarProps) {
  return (
    <div className="toolbar" role="toolbar" aria-label="Herramientas del jardín">
      <button
        type="button"
        className="tool-btn"
        onClick={onFill}
        disabled={flowerCount >= 140}
        aria-label="Llenar el jardín de flores"
      >
        <Icon name="sparkles" />
        <span className="tool-btn__label">Llenar</span>
      </button>

      <button type="button" className="tool-btn tool-btn--primary" onClick={onOpenLetter}
        aria-label="Abrir la dedicatoria">
        <Icon name="mail" />
        <span className="tool-btn__label">Dedicatoria</span>
      </button>

      <button
        type="button"
        className="tool-btn"
        onClick={onClear}
        disabled={flowerCount === 0}
        aria-label="Limpiar el jardín"
      >
        <Icon name="broom" />
        <span className="tool-btn__label">Limpiar</span>
      </button>
    </div>
  );
}

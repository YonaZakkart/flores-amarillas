"use client";

import { useEffect, useRef } from "react";
import Icon from "./Icon";

interface DedicationModalProps {
  open: boolean;
  recipient: string;
  copied: boolean;
  canShare: boolean;
  onRecipientChange: (value: string) => void;
  onCopyLink: () => void;
  onShare: () => void;
  onClose: () => void;
}

export default function DedicationModal({
  open,
  recipient,
  copied,
  canShare,
  onRecipientChange,
  onCopyLink,
  onShare,
  onClose,
}: DedicationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const name = recipient.trim();

  return (
    <dialog
      ref={dialogRef}
      className="letter-dialog"
      aria-labelledby="dedicatoria-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Cerrar dedicatoria"
          onClick={onClose}
        >
          <Icon name="close" size={18} />
        </button>

        <span className="modal-seal" aria-hidden="true">
          <Icon name="flower" size={28} />
        </span>

        <h2 id="dedicatoria-title">
          {name ? `Para ${name}` : "Un regalo para ti"}
        </h2>

        <p>
          Que este jardín de flores amarillas ilumine tu día con la misma
          calidez, alegría y luz con la que el sol abraza a los girasoles.
        </p>

        <div className="recipient-field">
          <label htmlFor="recipient">Para</label>
          <input
            id="recipient"
            type="text"
            value={recipient}
            maxLength={32}
            placeholder="Escribe un nombre"
            autoComplete="off"
            onChange={(event) => onRecipientChange(event.target.value)}
          />
        </div>

        <div className="letter-actions">
          <button type="button" className="close-btn" onClick={onCopyLink}>
            <Icon name={copied ? "check" : "copy"} size={16} />
            {copied ? "Enlace copiado" : "Copiar enlace"}
          </button>

          {canShare && (
            <button type="button" className="ghost-btn ghost-btn--letter" onClick={onShare}>
              <Icon name="share" size={16} />
              Compartir
            </button>
          )}

          <button type="button" className="ghost-btn ghost-btn--letter" onClick={onClose}>
            <Icon name="heart" size={16} />
            Cerrar carta
          </button>
        </div>

        <p className="letter-note">
          El enlace guarda el nombre para que la carta se abra igual en otro
          dispositivo.
        </p>
      </div>
    </dialog>
  );
}

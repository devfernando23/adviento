import { useEffect, useRef, useState } from "react";
import { Lock, X } from "lucide-react";
import { ADVENT_CONFIG } from "../data/adventData";
import { CountdownParts, getCountdownToDay } from "../utils/adventDate";

interface LockedDayModalProps {
  day: number | null;
  onClose: () => void;
}

export function LockedDayModal({ day, onClose }: LockedDayModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [countdown, setCountdown] = useState<CountdownParts | null>(() =>
    day ? getCountdownToDay(day) : null
  );

  useEffect(() => {
    if (!day) {
      setCountdown(null);
      return;
    }

    setCountdown(getCountdownToDay(day));
    closeBtnRef.current?.focus();

    const interval = window.setInterval(() => {
      setCountdown(getCountdownToDay(day));
    }, 1000);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [day, onClose]);

  if (!day || !countdown) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article
        className="glass-card locked-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="locked-modal-title"
      >
        <header className="modal-header">
          <span className="day-pill is-locked">
            <Lock size={14} aria-hidden="true" />
            Día {day} de diciembre
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Cerrar aviso"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <h2 id="locked-modal-title" className="editorial-title">
          Todavía falta un poquito, {ADVENT_CONFIG.recipientName}
        </h2>
        <p className="editorial-message locked-message">
          Esta cajita guarda un detalle pensado especialmente para el {day} de
          diciembre. Prometo que la espera valdrá la pena.
        </p>

        <div className="countdown-grid" aria-live="polite">
          <div className="countdown-cell">
            <span className="countdown-num">{countdown.days}</span>
            <span className="countdown-unit">
              {countdown.days === 1 ? "día" : "días"}
            </span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-num">
              {String(countdown.hours).padStart(2, "0")}
            </span>
            <span className="countdown-unit">horas</span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-num">
              {String(countdown.minutes).padStart(2, "0")}
            </span>
            <span className="countdown-unit">min</span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-num">
              {String(countdown.seconds).padStart(2, "0")}
            </span>
            <span className="countdown-unit">seg</span>
          </div>
        </div>

        <button type="button" className="secondary-btn" onClick={onClose}>
          Seguir explorando la cabaña
        </button>
      </article>
    </div>
  );
}

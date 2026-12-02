import { useEffect, useRef, useState } from "react";
import {
  CalendarHeart,
  Check,
  Gift,
  Heart,
  MailOpen,
  Sparkles,
  X,
} from "lucide-react";
import type { AdventDay, SurpriseType } from "../data/adventData";
import { resolvePublicUrl } from "../utils/storage";

interface SurpriseModalProps {
  dayData: AdventDay | null;
  isRedeemed: boolean;
  onToggleRedeem: (day: number) => void;
  onClose: () => void;
}

function TypeIcon({ type }: { type: SurpriseType }) {
  switch (type) {
    case "Cupón":
      return <Gift size={15} aria-hidden="true" />;
    case "Recuerdo":
      return <Heart size={15} aria-hidden="true" />;
    case "Cita":
      return <CalendarHeart size={15} aria-hidden="true" />;
    case "Carta":
      return <MailOpen size={15} aria-hidden="true" />;
  }
}

export function SurpriseModal({
  dayData,
  isRedeemed,
  onToggleRedeem,
  onClose,
}: SurpriseModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [dayData?.day]);

  useEffect(() => {
    if (!dayData) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dayData, onClose]);

  if (!dayData) return null;

  const resolvedPhotoUrl = resolvePublicUrl(dayData.photoUrl);
  const showPhoto = Boolean(resolvedPhotoUrl) && !photoFailed;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article
        className="glass-card surprise-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="surprise-modal-title"
        style={
          {
            "--card-accent": dayData.accentColor,
          } as React.CSSProperties
        }
      >
        <div className="card-glow-edge" aria-hidden="true" />

        <header className="modal-header">
          <div className="modal-meta-row">
            <span className="day-pill">
              <Sparkles size={14} aria-hidden="true" />
              Día {dayData.day} de diciembre
            </span>
            <span className="type-pill">
              <TypeIcon type={dayData.type} />
              {dayData.type}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Cerrar tarjeta de sorpresa"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="modal-scroll-body">
          <h2 id="surprise-modal-title" className="editorial-title">
            {dayData.title}
          </h2>
          <p className="editorial-subtitle">{dayData.subtitle}</p>

          {showPhoto ? (
            <figure className="photo-frame">
              <img
                src={resolvedPhotoUrl}
                alt={dayData.photoCaption || dayData.title}
                loading="lazy"
                onError={() => setPhotoFailed(true)}
              />
              {dayData.photoCaption ? (
                <figcaption>{dayData.photoCaption}</figcaption>
              ) : null}
            </figure>
          ) : null}

          <p className="editorial-message">{dayData.message}</p>

          {/* Bloque especial para Cupón */}
          {dayData.type === "Cupón" && dayData.couponTitle ? (
            <section className="detail-panel coupon-panel" aria-label="Cupón canjeable">
              <div className="coupon-header">
                <span className="detail-label">Cupón especial</span>
                {isRedeemed ? (
                  <span className="redeemed-stamp">
                    <Check size={14} aria-hidden="true" />
                    Canjeado
                  </span>
                ) : null}
              </div>
              <h3 className="coupon-title">{dayData.couponTitle}</h3>
              {dayData.couponTerms ? (
                <p className="coupon-terms">{dayData.couponTerms}</p>
              ) : null}
              <button
                type="button"
                className={
                  isRedeemed ? "redeem-btn is-redeemed" : "redeem-btn"
                }
                onClick={() => onToggleRedeem(dayData.day)}
              >
                {isRedeemed ? "Canjeado con amor" : "Canjear este cupón"}
              </button>
            </section>
          ) : null}

          {/* Bloque especial para Recuerdo */}
          {dayData.highlights && dayData.highlights.length > 0 ? (
            <section className="detail-panel" aria-label="Lista de recuerdos">
              <span className="detail-label">Para guardar en el corazón</span>
              <ul className="memory-list">
                {dayData.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Bloque especial para Cita */}
          {dayData.dateDetails ? (
            <section className="detail-panel" aria-label="Plan de nuestra cita">
              <span className="detail-label">Nuestro plan</span>
              <p className="detail-copy">{dayData.dateDetails}</p>
            </section>
          ) : null}

          {/* Firma para Cartas o Nochebuena */}
          {dayData.signature ? (
            <p className="letter-signature">{dayData.signature}</p>
          ) : null}
        </div>
      </article>
    </div>
  );
}

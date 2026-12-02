import { useEffect, useRef } from "react";
import { Lock, Sparkles, X } from "lucide-react";
import { ADVENT_DAYS } from "../data/adventData";

interface DaysDrawerProps {
  open: boolean;
  openedDays: ReadonlySet<number>;
  isDayUnlocked: (day: number) => boolean;
  onSelectDay: (day: number) => void;
  onClose: () => void;
}

export function DaysDrawer({
  open,
  openedDays,
  isDayUnlocked,
  onSelectDay,
  onClose,
}: DaysDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="glass-card days-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="days-drawer-title"
      >
        <header className="modal-header">
          <div>
            <h2 id="days-drawer-title" className="drawer-title">
              Las 24 cajitas de diciembre
            </h2>
            <p className="drawer-caption">
              Toca cualquier día para enfocarlo y abrirlo en la escena 3D
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Cerrar índice de días"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="days-grid">
          {ADVENT_DAYS.map((entry) => {
            const unlocked = isDayUnlocked(entry.day);
            const opened = openedDays.has(entry.day);
            const statusText = opened
              ? "abierta"
              : unlocked
                ? "disponible"
                : "bloqueada";

            return (
              <button
                key={entry.day}
                type="button"
                className={`day-tile ${opened ? "is-opened" : unlocked ? "is-available" : "is-locked"}`}
                aria-label={`Día ${entry.day}, ${statusText}`}
                onClick={() => {
                  onClose();
                  onSelectDay(entry.day);
                }}
              >
                <span className="day-tile-num">{entry.day}</span>
                <span className="day-tile-state" aria-hidden="true">
                  {opened ? (
                    <Sparkles size={13} />
                  ) : !unlocked ? (
                    <Lock size={12} />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

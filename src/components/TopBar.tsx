import { Eye, Calendar, Volume2, VolumeX } from "lucide-react";
import { ADVENT_CONFIG } from "../data/adventData";

interface TopBarProps {
  openedCount: number;
  previewMode: boolean;
  showPreviewToggle: boolean;
  isMusicPlaying: boolean;
  onTogglePreviewMode: () => void;
  onToggleMusic: () => void;
}

export function TopBar({
  openedCount,
  previewMode,
  showPreviewToggle,
  isMusicPlaying,
  onTogglePreviewMode,
  onToggleMusic,
}: TopBarProps) {
  return (
    <header className="hud-top">
      <div className="brand-block">
        <h1 className="brand-title">{ADVENT_CONFIG.calendarTitle}</h1>
        <p className="brand-progress" aria-live="polite">
          <span className="progress-num">{openedCount}</span> / 24 sorpresas abiertas
        </p>
      </div>

      <div className="hud-controls">
        {/* Interruptor discreto Modo Real / Modo Vista Previa (visible en local o con ?fer=1) */}
        {showPreviewToggle ? (
          <button
            type="button"
            role="switch"
            aria-checked={previewMode}
            className={`mode-switch ${previewMode ? "is-preview" : ""}`}
            onClick={onTogglePreviewMode}
            title={
              previewMode
                ? "Cambiar a Modo Real (desbloqueo por fecha de diciembre)"
                : "Activar Modo Vista Previa para probar los 24 días"
            }
          >
            <span className="mode-switch-icon" aria-hidden="true">
              {previewMode ? <Eye size={15} /> : <Calendar size={15} />}
            </span>
            <span className="mode-switch-label label-full">
              {previewMode ? "Modo Vista Previa" : "Modo Real"}
            </span>
            <span className="mode-switch-label label-compact" aria-hidden="true">
              {previewMode ? "Vista Previa" : "Modo Real"}
            </span>
            <span className="switch-track" aria-hidden="true">
              <span className="switch-thumb" />
            </span>
          </button>
        ) : null}

        {/* Botón de música ambiental navideña */}
        <button
          type="button"
          className={`music-btn ${isMusicPlaying ? "is-playing" : ""}`}
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={
            isMusicPlaying
              ? "Silenciar música ambiental navideña"
              : "Reproducir música ambiental navideña"
          }
          title={
            isMusicPlaying ? "Silenciar música navideña" : "Música navideña"
          }
        >
          {isMusicPlaying ? (
            <Volume2 size={18} aria-hidden="true" />
          ) : (
            <VolumeX size={18} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
